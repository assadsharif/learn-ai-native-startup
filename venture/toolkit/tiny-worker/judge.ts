import Anthropic from "@anthropic-ai/sdk";
import type { ApiProvider, ProviderResponse } from "promptfoo";
import { addSpent, budgetLeft } from "./eval/budget.ts";
import { costOf } from "./src/prices.ts";

// Grades only the reason. It is neither of the two models it grades.
const MODEL = "claude-opus-5-6";

export default class JudgeProvider implements ApiProvider {
  private readonly client = new Anthropic({ maxRetries: 0 });

  id(): string {
    return `judge:${MODEL}`;
  }

  async callApi(prompt: string): Promise<ProviderResponse> {
    if (!budgetLeft()) return { error: "The eval's budget is spent." };
    const response = await this.client.messages.create({
      model: MODEL,
      max_tokens: 2048,
      output_config: { effort: "low" },
      messages: [{ role: "user", content: prompt }],
    });
    const cost = costOf(response.usage, MODEL);
    addSpent(cost);
    const { input_tokens, output_tokens } = response.usage;
    return {
      output: response.content.map((block) => (block.type === "text" ? block.text : "")).join(""),
      cost,
      tokenUsage: { prompt: input_tokens, completion: output_tokens, total: input_tokens + output_tokens },
      metadata: { judgeDollars: cost },
    };
  }
}
