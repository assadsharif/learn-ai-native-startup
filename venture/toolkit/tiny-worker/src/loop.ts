import type Anthropic from "@anthropic-ai/sdk";

// The founder's caps (venture/docs/decision-log.md, step 2).
export const CAPS = { maxTurns: 5, maxDollars: 0.05 };

// Claude Haiku 5.5, dollars per million tokens, for prompts up to 100,000 tokens (checked 2026-12-26):
// https://platform.claude.com/docs/en/about-claude/pricing
const PRICE = { input: 0.1, output: 0.5 };

// The model and the tools are passed in, so a test can replace the model with saved answers.
export type CallModel = (messages: Anthropic.MessageParam[]) => Promise<Anthropic.Message>;
export type Tools = Record<string, (input: unknown) => string>;

export type StopReason = "answered" | "turn_cap" | "dollar_cap" | "api_error" | "tool_failed" | "incomplete";

// One row per model call: what it used, what it cost, and why the model stopped.
export interface TraceCall {
  turn: number;
  inputTokens: number;
  outputTokens: number;
  dollars: number;
  milliseconds: number;
  modelStopReason: string | null;
  tools: { name: string; input: unknown; failed: boolean }[];
}

export interface RunResult {
  stopped: StopReason;
  detail: string;
  answer: string | null;
  totalDollars: number;
  calls: TraceCall[];
}

// The API reports the tokens it billed, so the cost is worked out from them after each call.
export function costOf(usage: { input_tokens: number; output_tokens: number }): number {
  return (usage.input_tokens * PRICE.input + usage.output_tokens * PRICE.output) / 1_000_000;
}

export async function runWorker(
  task: string,
  callModel: CallModel,
  tools: Tools,
  caps = CAPS,
): Promise<RunResult> {
  // The model remembers nothing between calls, so every call resends this whole conversation.
  const messages: Anthropic.MessageParam[] = [{ role: "user", content: task }];
  const calls: TraceCall[] = [];
  let totalDollars = 0;

  const stop = (stopped: StopReason, detail: string, answer: string | null = null): RunResult => ({
    stopped,
    detail,
    answer,
    totalDollars,
    calls,
  });

  while (true) {
    // Both caps are checked before every call, so a confused model can't start one more.
    if (calls.length >= caps.maxTurns) {
      return stop("turn_cap", `Stopped after ${calls.length} turns (cap ${caps.maxTurns}) with no answer.`);
    }
    if (totalDollars >= caps.maxDollars) {
      return stop("dollar_cap", `Stopped at $${totalDollars.toFixed(6)} (cap $${caps.maxDollars}) with no answer.`);
    }

    // One turn is one model call.
    const startedAt = Date.now();
    let response: Anthropic.Message;
    try {
      response = await callModel(messages);
    } catch (error) {
      // Keep the error's type and status only: its message could repeat part of the request.
      const { name, status } = error as { name?: string; status?: number };
      return stop("api_error", `Model call ${calls.length + 1} failed: ${name ?? "Error"} ${status ?? ""}`.trim());
    }

    const dollars = costOf(response.usage);
    totalDollars += dollars;
    const call: TraceCall = {
      turn: calls.length + 1,
      inputTokens: response.usage.input_tokens,
      outputTokens: response.usage.output_tokens,
      dollars,
      milliseconds: Date.now() - startedAt,
      modelStopReason: response.stop_reason,
      tools: [],
    };
    calls.push(call);

    // The model finished: its text is the answer, unless its last tool request failed. Then the answer is a guess,
    // and a wrong category would corrupt the books, so hold it back (decision log, step 2).
    if (response.stop_reason === "end_turn") {
      const lastTools = calls.findLast((earlier) => earlier.tools.length > 0)?.tools ?? [];
      if (lastTools.some((tool) => tool.failed)) {
        return stop("tool_failed", "A tool failed, so no category is suggested. Please try again or contact support.");
      }
      const answer = response.content.map((block) => (block.type === "text" ? block.text : "")).join("");
      return stop("answered", "The model gave its answer.", answer);
    }
    // Anything else that isn't a tool request (cut off, refused) is not an answer, so say so.
    if (response.stop_reason !== "tool_use") {
      return stop("incomplete", `The model stopped early: ${response.stop_reason}.`);
    }

    // The model asked for a tool: run it, and add the request and the result to the conversation.
    const results: Anthropic.ToolResultBlockParam[] = [];
    for (const block of response.content) {
      if (block.type !== "tool_use") continue;
      const result = runTool(tools, block.name, block.input);
      call.tools.push({ name: block.name, input: block.input, failed: result.failed });
      results.push({ type: "tool_result", tool_use_id: block.id, content: result.content, is_error: result.failed });
    }
    messages.push({ role: "assistant", content: response.content }, { role: "user", content: results });
  }
}

// A failing tool doesn't crash the worker: the model is told, and can try again within the caps.
function runTool(tools: Tools, name: string, input: unknown): { content: string; failed: boolean } {
  const tool = Object.hasOwn(tools, name) ? tools[name] : undefined;
  if (!tool) return { content: `Unknown tool: ${name}`, failed: true };
  try {
    return { content: tool(input), failed: false };
  } catch (error) {
    return { content: `Tool failed: ${error instanceof Error ? error.message : "unknown error"}`, failed: true };
  }
}
