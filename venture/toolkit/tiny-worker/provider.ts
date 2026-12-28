import type { ApiProvider, CallApiContextParams, ProviderOptions, ProviderResponse } from "promptfoo";
import { addSpent, budgetLeft } from "./eval/budget.ts";
import { PRICES, type Model } from "./src/prices.ts";
import { categorize } from "./src/worker.ts";

// The worker itself, called by Promptfoo once for each case. The model comes from promptfooconfig.yaml.
export default class WorkerProvider implements ApiProvider {
  private readonly model: Model;

  constructor(options: ProviderOptions) {
    const model = (options.config as { model?: string } | undefined)?.model ?? "";
    if (!Object.hasOwn(PRICES, model)) throw new Error(`No price for the model "${model}".`);
    this.model = model as Model;
  }

  id(): string {
    return `worker:${this.model}`;
  }

  async callApi(_prompt: string, context?: CallApiContextParams): Promise<ProviderResponse> {
    if (!budgetLeft()) return { error: "The eval's budget is spent." };
    const result = await categorize(String(context?.vars.bankLine), this.model);
    addSpent(result.totalDollars);
    // A failed call says nothing about the model's quality, so it isn't scored or sent to the judge.
    if (result.stopped === "api_error") return { error: result.detail, cost: result.totalDollars };
    const input = result.calls.reduce((sum, call) => sum + call.inputTokens, 0);
    const output = result.calls.reduce((sum, call) => sum + call.outputTokens, 0);
    return {
      // Any other run with no answer is a wrong answer, not a missing one, so it stays in the score.
      output: result.answer ?? `NO ANSWER: ${result.detail}`,
      cost: result.totalDollars,
      tokenUsage: { prompt: input, completion: output, total: input + output },
      metadata: { stopped: result.stopped, turns: result.calls.length },
    };
  }
}
