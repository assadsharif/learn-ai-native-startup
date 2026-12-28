export const ANSWERS = ["5000", "5100", "6000", "6100", "6200", "4000", "4100", "ASK"];

// Reads the worker's first line. Anything not in the agreed form is null, which counts as wrong, never as a guess.
export function readCategory(answer: string): string | null {
  const code = /^CATEGORY: *(\d{4}|ASK)\b/.exec(answer.trim())?.[1];
  return code !== undefined && ANSWERS.includes(code) ? code : null;
}
