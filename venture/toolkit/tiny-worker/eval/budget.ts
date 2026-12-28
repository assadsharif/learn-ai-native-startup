// The founder approved at most $0.50 for all paid runs, and one run stops at $0.30. Every worker and judge call in one eval adds to this sum,
// and nothing new starts once the limit is reached. Promptfoo may load a file twice, so the sum is kept globally.
const store = globalThis as { evalDollars?: number };

export function spent(): number {
  return store.evalDollars ?? 0;
}

export function addSpent(dollars: number): void {
  store.evalDollars = spent() + dollars;
}

export function budgetLeft(limit = Number(process.env.EVAL_BUDGET_DOLLARS ?? "0.3")): boolean {
  return spent() < limit;
}
