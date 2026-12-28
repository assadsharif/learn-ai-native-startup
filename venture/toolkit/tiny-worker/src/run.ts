import { writeFileSync } from "node:fs";
import type Anthropic from "@anthropic-ai/sdk";
import { categorize } from "./worker.ts";

const TASK = "METRO FLOUR SUPPLY 4,250.00 DR";

if (!process.env.ANTHROPIC_API_KEY) {
  console.error("No ANTHROPIC_API_KEY. Paste it into .env (never into the chat), then run again.");
  process.exit(1);
}

// No automatic retries: a hidden retry would be a call the turn cap never counted.
const recorded: Anthropic.Message[] = [];
const result = await categorize(TASK, "claude-haiku-5-5", (response) => recorded.push(response));

// The trace is the record of what ran and what it cost. The recorded answers let the tests replay this run.
writeFileSync("trace.json", JSON.stringify({ task: TASK, ...result }, null, 2) + "\n");
if (result.stopped === "answered") {
  writeFileSync("test/recorded-run.json", JSON.stringify(recorded, null, 2) + "\n");
}
console.log(JSON.stringify(result, null, 2));
