import { expect, test } from "vitest";
import { readCategory } from "../eval/answer.ts";
import { parseCases } from "../eval/cases.ts";
import checkCategory from "../eval/check-category.ts";
import { report, toRows } from "../eval/report.ts";
import { costOf } from "../src/prices.ts";

test.each([
  ["CATEGORY: 5000 Ingredients\nREASON: flour", "5000"],
  ["CATEGORY: ASK\nREASON: unknown payee", "ASK"],
  ["I think CATEGORY: 5000", null],
  ["CATEGORY: 9999 Invented", null],
  ["CATEGORY: 50001 Ingredients", null],
  ["", null],
])("reads the category from %j", (answer, code) => {
  expect(readCategory(answer)).toBe(code);
});

test("only the exact category passes", () => {
  const vars = { expected: "ASK" };
  expect(checkCategory("CATEGORY: ASK\nREASON: x", { vars }).pass).toBe(true);
  expect(checkCategory("CATEGORY: 5000 Ingredients", { vars }).pass).toBe(false);
  expect(checkCategory("NO ANSWER: stopped", { vars }).pass).toBe(false);
});

test("a case with no expected answer stops the eval", () => {
  const line = (expected: string) => JSON.stringify({ id: "case-01", kind: "common", held_out: false, input: "x", expected });
  expect(() => parseCases(line(""))).toThrow(/case-01 has no valid/);
  expect(() => parseCases(line("5000") + "\n" + line("5000"))).toThrow(/share an id/);
  expect(parseCases(line("5000"))).toHaveLength(1);
});

test("each model has its own price", () => {
  const usage = { input_tokens: 1_000, output_tokens: 100 };
  expect(costOf(usage, "claude-haiku-5-5")).toBeCloseTo(0.00015, 10);
  expect(costOf(usage, "claude-sonnet-5-6")).toBeCloseTo(0.003, 10);
});

const result = (id: string, label: string, code: string, expected: string, cost: number, reasonScore: number) => ({
  provider: { label },
  vars: { bankLine: `LINE ${id}`, expected },
  testCase: { metadata: { id, kind: "common" } },
  response: { output: `CATEGORY: ${code}\nREASON: x`, tokenUsage: { prompt: 10, completion: 5 } },
  cost,
  gradingResult: { componentResults: [{ assertion: { metric: "reason" }, score: reasonScore, reason: "weak: vague" }] },
});

test("the report keeps the held-out score apart and shows no held-out bank line", () => {
  const improve = toRows({ results: { results: [
    result("case-01", "dear", "5000", "5000", 0.004, 1),
    result("case-01", "cheap", "5100", "5000", 0.0002, 0.5),
  ] } });
  const heldOut = toRows({ results: { results: [result("case-04", "cheap", "ASK", "5100", 0.0002, 1)] } });
  const text = report(improve, heldOut, "2026-12-28");
  expect(text).toContain("| case-01 | common | cheap | LINE case-01 | 5100 | 5000 |");
  expect(text).toContain("Failures that only the cheaper model made: case-01, case-04.");
  expect(text).toContain("case-04 on cheap (answered ASK, right answer 5100)");
  expect(text).not.toContain("LINE case-04");
});
