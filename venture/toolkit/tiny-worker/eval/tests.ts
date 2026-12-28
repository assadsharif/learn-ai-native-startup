import { loadCases } from "./cases.ts";

// Turns golden/cases.jsonl into Promptfoo's tests. "split" lets a run leave the held-out cases alone.
export default function tests() {
  return loadCases().map(({ id, kind, held_out, input, expected }) => ({
    description: id,
    vars: { bankLine: input, expected },
    metadata: { id, kind, split: held_out ? "heldout" : "improve" },
  }));
}
