// Dollars per million tokens, read on 2026-12-28 from https://platform.claude.com/docs/en/about-claude/pricing
// Haiku 5.5 costs more for prompts over 100,000 tokens. A bank line uses under 2,000, so that price isn't here.
export const PRICES = {
  "claude-haiku-5-5": { input: 0.1, output: 0.5 },
  "claude-sonnet-5-6": { input: 2, output: 10 },
  "claude-opus-5-6": { input: 4, output: 20 },
};

export type Model = keyof typeof PRICES;

// The API reports the tokens it billed, so the cost is worked out from them after each call.
export function costOf(usage: { input_tokens: number; output_tokens: number }, model: Model = "claude-haiku-5-5"): number {
  const price = PRICES[model];
  return (usage.input_tokens * price.input + usage.output_tokens * price.output) / 1_000_000;
}
