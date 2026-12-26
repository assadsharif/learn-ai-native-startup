import type Anthropic from "@anthropic-ai/sdk";

// What the model sees. It picks a tool from this name, description and schema, so they say when to use it.
export const lookupCategoriesTool: Anthropic.Tool = {
  name: "lookupCategories",
  description:
    "Returns this business's own bookkeeping categories (its chart of accounts). " +
    "Use it before suggesting a category for a bank line, because each business has its own list.",
  input_schema: {
    type: "object",
    properties: {
      direction: {
        type: "string",
        enum: ["money_out", "money_in"],
        description: "money_out for a payment (DR on a bank statement), money_in for a receipt (CR).",
      },
    },
    required: ["direction"],
  },
};

// Made-up data for a made-up bakery. The model never chooses the business: later steps take it from the sign-in.
const chartOfAccounts = {
  money_out: [
    { code: "5000", name: "Ingredients", covers: "flour, sugar, butter, yeast" },
    { code: "5100", name: "Packaging", covers: "boxes, bags, labels" },
    { code: "6000", name: "Rent", covers: "shop rent" },
    { code: "6100", name: "Utilities", covers: "electricity, gas, water" },
    { code: "6200", name: "Equipment repairs", covers: "oven and mixer servicing" },
  ],
  money_in: [
    { code: "4000", name: "Counter sales", covers: "walk-in customers" },
    { code: "4100", name: "Catering orders", covers: "advance and bulk orders" },
  ],
};

// What your code runs. The model's input is untrusted, so check it before using it.
export function lookupCategories(input: unknown): string {
  const direction = (input as { direction?: unknown } | null)?.direction;
  if (direction !== "money_out" && direction !== "money_in") {
    throw new Error('direction must be "money_out" or "money_in"');
  }
  return JSON.stringify(chartOfAccounts[direction]);
}
