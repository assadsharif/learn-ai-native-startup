import Anthropic from "@anthropic-ai/sdk";
import { CAPS, runWorker, type RunResult } from "./loop.ts";
import type { Model } from "./prices.ts";
import { lookupCategories, lookupCategoriesTool } from "./tool.ts";

// The first line has a fixed form, so code can check the category exactly. ASK is for a line the bookkeeper
// shouldn't decide alone (decision log, step 4).
const SYSTEM = `You are a bookkeeping assistant for a small bakery. Suggest one category from its own list for a bank line.
Answer in exactly this form:
CATEGORY: <code> <name>
REASON: <why, in at most two sentences>
If no category on the list fits, or the line doesn't tell you enough to choose one, write CATEGORY: ASK and say in the reason what the owner must tell you.`;

let client: Anthropic | undefined;

export function categorize(
  bankLine: string,
  model: Model,
  onResponse: (response: Anthropic.Message) => void = () => {},
): Promise<RunResult> {
  // No automatic retries: a hidden retry would be a call the turn cap never counted.
  client ??= new Anthropic({ maxRetries: 0 });
  const api = client;
  return runWorker(
    `Suggest a category for the bank line '${bankLine}' and say why`,
    async (messages) => {
      const response = await api.messages.create({
        model,
        max_tokens: 2048, // limits how far the last call can go past the dollar cap
        // Sonnet 5.6 can't turn thinking off, so both models think, at the lowest effort. Thinking counts as output tokens.
        output_config: { effort: "low" },
        system: SYSTEM,
        tools: [lookupCategoriesTool],
        messages,
      });
      onResponse(response);
      return response;
    },
    { lookupCategories },
    CAPS,
    model,
  );
}
