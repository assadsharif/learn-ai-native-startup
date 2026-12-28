import { readFileSync } from "node:fs";
import { ANSWERS } from "./answer.ts";

export interface Case {
  id: string;
  kind: "common" | "awkward" | "costly";
  held_out: boolean;
  input: string;
  expected: string;
}

// The founder fills in "expected". A case with no answer, or one the worker can't give, stops the eval.
export function parseCases(jsonl: string): Case[] {
  const cases = jsonl.split("\n").filter((line) => line.trim() !== "").map((line) => JSON.parse(line) as Case);
  for (const { id, expected } of cases) {
    if (!ANSWERS.includes(expected)) throw new Error(`${id} has no valid expected answer: "${expected}"`);
  }
  if (new Set(cases.map((one) => one.id)).size !== cases.length) throw new Error("Two cases share an id.");
  return cases;
}

export function loadCases(): Case[] {
  return parseCases(readFileSync(new URL("../golden/cases.jsonl", import.meta.url), "utf8"));
}
