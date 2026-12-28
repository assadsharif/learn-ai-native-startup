import { readFileSync } from "node:fs";
import type Anthropic from "@anthropic-ai/sdk";
import { expect, test, vi } from "vitest";
import { CAPS, runWorker, type CallModel } from "../src/loop.ts";
import { costOf } from "../src/prices.ts";
import { lookupCategories } from "../src/tool.ts";

// Most model answers here are written by hand; the last two tests replay the real run. No test uses a key or the network.
const usage = { input_tokens: 800, output_tokens: 100 };

const message = (stop_reason: string, content: unknown[], used = usage) =>
  ({ stop_reason, content, usage: used }) as unknown as Anthropic.Message;
const answer = (text: string) => message("end_turn", [{ type: "text", text }]);
const askTool = (input: unknown = { direction: "money_out" }, name = "lookupCategories", used = usage) =>
  message("tool_use", [{ type: "tool_use", id: "toolu_test", name, input }], used);

// Plays the answers in order, repeats the last one for ever, and keeps a copy of what each call was sent.
function fakeModel(...answers: Anthropic.Message[]) {
  const sent: Anthropic.MessageParam[][] = [];
  const callModel: CallModel = async (messages) => {
    sent.push(structuredClone(messages));
    return answers[Math.min(sent.length, answers.length) - 1]!;
  };
  return { callModel, sent };
}

test("the founder's caps are 5 turns and $0.05", () => {
  expect(CAPS).toEqual({ maxTurns: 5, maxDollars: 0.05 });
});

test("cost matches a sum done by hand", () => {
  // 20,000 x $0.10 / 1M = $0.002, plus 1,000 x $0.50 / 1M = $0.0005
  expect(costOf({ input_tokens: 20_000, output_tokens: 1_000 })).toBeCloseTo(0.0025, 10);
});

test("a normal run calls the tool once with the right input, then stops for the answer", async () => {
  const tool = vi.fn(lookupCategories);
  const { callModel, sent } = fakeModel(askTool(), answer("5000 Ingredients"));

  const result = await runWorker("task", callModel, { lookupCategories: tool });

  expect(result).toMatchObject({ stopped: "answered", answer: "5000 Ingredients" });
  expect(tool.mock.calls).toEqual([[{ direction: "money_out" }]]);
  expect(result.calls.map((call) => call.turn)).toEqual([1, 2]);
  expect(result.totalDollars).toBeCloseTo(2 * costOf(usage), 10);
  // The second call carried the tool's result back to the model.
  expect(JSON.stringify(sent[1])).toContain("Ingredients");
});

test("a model that keeps asking for the tool is stopped at the turn cap", async () => {
  const { callModel, sent } = fakeModel(askTool());

  const result = await runWorker("task", callModel, { lookupCategories });

  expect(sent).toHaveLength(5);
  expect(result).toMatchObject({ stopped: "turn_cap", answer: null });
  expect(result.detail).toContain("5 turns");
});

test("reaching exactly $0.05 stops the worker before another call", async () => {
  // Each call costs 50,000 x $0.50 / 1M = $0.025, so the second one reaches the cap.
  const { callModel, sent } = fakeModel(askTool(undefined, undefined, { input_tokens: 0, output_tokens: 50_000 }));

  const result = await runWorker("task", callModel, { lookupCategories });

  expect(sent).toHaveLength(2);
  expect(result).toMatchObject({ stopped: "dollar_cap", answer: null, totalDollars: 0.05 });
});

test("one call can pass the dollar cap, but no other call starts after it", async () => {
  const { callModel, sent } = fakeModel(askTool(undefined, undefined, { input_tokens: 0, output_tokens: 120_000 }));

  const result = await runWorker("task", callModel, { lookupCategories });

  expect(sent).toHaveLength(1);
  expect(result.stopped).toBe("dollar_cap");
  expect(result.totalDollars).toBeCloseTo(0.06, 10);
});

test.each([
  ["bad input", askTool({ direction: "sideways" })],
  ["an unknown tool", askTool({}, "deleteEverything")],
])("%s is reported to the model as an error, and a guess after it is held back", async (_name, badCall) => {
  const { callModel, sent } = fakeModel(badCall, answer("Probably 5000 Ingredients"));

  const result = await runWorker("task", callModel, { lookupCategories });

  expect(sent[1]?.at(-1)?.content).toMatchObject([{ type: "tool_result", is_error: true }]);
  expect(result).toMatchObject({ stopped: "tool_failed", answer: null });
  expect(result.detail).toContain("A tool failed");
  // The guess must not reach the shop owner through any field.
  expect(JSON.stringify(result)).not.toContain("Probably");
  expect(result.calls[0]?.tools[0]?.failed).toBe(true);
});

test("a tool that fails once and then works still gives an answer", async () => {
  const { callModel } = fakeModel(askTool({ direction: "sideways" }), askTool(), answer("5000 Ingredients"));

  const result = await runWorker("task", callModel, { lookupCategories });

  expect(result).toMatchObject({ stopped: "answered", answer: "5000 Ingredients" });
});

test("a tool that always fails still ends at the turn cap", async () => {
  const { callModel, sent } = fakeModel(askTool());
  const broken = () => {
    throw new Error("down");
  };

  const result = await runWorker("task", callModel, { lookupCategories: broken });

  expect(sent).toHaveLength(5);
  expect(result.stopped).toBe("turn_cap");
});

test("a failed API call ends the run, keeps the trace and hides the error's message", async () => {
  let calls = 0;
  const callModel: CallModel = async () => {
    calls += 1;
    if (calls === 2) throw new Error("secret-detail");
    return askTool();
  };

  const result = await runWorker("task", callModel, { lookupCategories });

  expect(calls).toBe(2);
  expect(result.stopped).toBe("api_error");
  expect(result.calls).toHaveLength(1);
  expect(JSON.stringify(result)).not.toContain("secret-detail");
});

test("an answer cut off by max_tokens is not reported as an answer", async () => {
  const { callModel } = fakeModel(message("max_tokens", [{ type: "text", text: "The category is" }]));

  const result = await runWorker("task", callModel, { lookupCategories });

  expect(result).toMatchObject({ stopped: "incomplete", answer: null });
});

// The model's own answers, saved by src/run.ts from one real run.
const recorded = JSON.parse(readFileSync(new URL("./recorded-run.json", import.meta.url), "utf8")) as Anthropic.Message[];

test("replaying the real run calls the tool once with the right input and stops for the answer", async () => {
  const tool = vi.fn(lookupCategories);
  const { callModel, sent } = fakeModel(...recorded);

  const result = await runWorker("task", callModel, { lookupCategories: tool });

  expect(tool.mock.calls).toEqual([[{ direction: "money_out" }]]);
  expect(sent).toHaveLength(recorded.length);
  expect(result.stopped).toBe("answered");
  expect(result.answer).toContain("5000 Ingredients");
});

test("the real tool request, repeated for ever, stops at the turn cap with a clear reason", async () => {
  const { callModel, sent } = fakeModel(recorded[0]!);

  const result = await runWorker("task", callModel, { lookupCategories });

  expect(sent).toHaveLength(5);
  expect(result.stopped).toBe("turn_cap");
  expect(result.detail).toContain("cap 5");
});
