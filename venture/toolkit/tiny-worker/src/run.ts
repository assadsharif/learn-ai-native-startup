import { writeFileSync } from "node:fs";
import Anthropic from "@anthropic-ai/sdk";
import { runWorker } from "./loop.ts";
import { lookupCategories, lookupCategoriesTool } from "./tool.ts";

const TASK = "Suggest a category for the bank line 'METRO FLOUR SUPPLY 4,250.00 DR' and say why";

if (!process.env.ANTHROPIC_API_KEY) {
  console.error("No ANTHROPIC_API_KEY. Paste it into .env (never into the chat), then run again.");
  process.exit(1);
}

// No automatic retries: a hidden retry would be a call the turn cap never counted.
const client = new Anthropic({ maxRetries: 0 });
const recorded: Anthropic.Message[] = [];

const result = await runWorker(
  TASK,
  async (messages) => {
    const response = await client.messages.create({
      model: "claude-haiku-5-5",
      max_tokens: 1024, // limits how far the last call can go past the dollar cap
      thinking: { type: "disabled" }, // keeps this first trace short and easy to read
      system: "You are a bookkeeping assistant for a small bakery. Suggest one category from its own list, and say why in two sentences.",
      tools: [lookupCategoriesTool],
      messages,
    });
    recorded.push(response);
    return response;
  },
  { lookupCategories },
);

// The trace is the record of what ran and what it cost. The recorded answers let the tests replay this run.
writeFileSync("trace.json", JSON.stringify({ task: TASK, ...result }, null, 2) + "\n");
if (result.stopped === "answered") {
  writeFileSync("test/recorded-run.json", JSON.stringify(recorded, null, 2) + "\n");
}
console.log(JSON.stringify(result, null, 2));
