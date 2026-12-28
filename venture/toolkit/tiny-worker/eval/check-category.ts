import { readCategory } from "./answer.ts";

// The code check: the category is exactly the founder's answer, or it is wrong.
export default function checkCategory(output: string, context: { vars: Record<string, unknown> }) {
  const got = readCategory(output);
  const pass = got === context.vars.expected;
  return { pass, score: pass ? 1 : 0, reason: `Got ${got ?? "no category"}, expected ${String(context.vars.expected)}` };
}
