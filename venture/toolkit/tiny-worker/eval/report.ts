import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { readCategory } from "./answer.ts";

// One case on one model, taken from Promptfoo's results file.
export interface Row {
  id: string;
  kind: string;
  model: string;
  bankLine: string;
  expected: string;
  got: string;
  right: boolean;
  reasonScore: number | null;
  reasonNote: string;
  input: number;
  output: number;
  dollars: number;
  judgeDollars: number;
}

interface Component {
  assertion?: { metric?: string };
  score?: number;
  reason?: string;
  metadata?: { judgeDollars?: number };
}

interface Result {
  provider: { label?: string; id?: string };
  vars: { bankLine: string; expected: string };
  testCase: { metadata?: { id?: string; kind?: string } };
  response?: { output?: unknown; tokenUsage?: { prompt?: number; completion?: number } };
  cost?: number;
  error?: string | null;
  gradingResult?: { componentResults?: Component[] } | null;
}

export function toRows(file: { results: { results: Result[] } }): Row[] {
  return file.results.results
    .map((result): Row => {
      const answer = typeof result.response?.output === "string" ? result.response.output : "";
      const category = readCategory(answer);
      const judged = result.gradingResult?.componentResults?.find((one) => one.assertion?.metric === "reason");
      return {
        id: result.testCase.metadata?.id ?? "?",
        kind: result.testCase.metadata?.kind ?? "?",
        model: result.provider.label ?? result.provider.id ?? "?",
        bankLine: result.vars.bankLine,
        expected: result.vars.expected,
        got: category ?? (answer ? "no category in the agreed form" : `error: ${result.error ?? "no answer"}`),
        right: category === result.vars.expected,
        reasonScore: judged?.score ?? null,
        reasonNote: judged?.reason ?? "",
        input: result.response?.tokenUsage?.prompt ?? 0,
        output: result.response?.tokenUsage?.completion ?? 0,
        dollars: result.cost ?? 0,
        judgeDollars: judged?.metadata?.judgeDollars ?? 0,
      };
    })
    .sort((a, b) => a.model.localeCompare(b.model) || a.id.localeCompare(b.id));
}

const usd = (dollars: number) => `$${dollars.toFixed(6)}`;
const sum = (rows: Row[], pick: (row: Row) => number) => rows.reduce((total, row) => total + pick(row), 0);
const table = (head: string[], rows: (string | number)[][]) =>
  [head, head.map(() => "---"), ...rows].map((cells) => `| ${cells.join(" | ")} |`).join("\n");

function scores(rows: Row[], models: string[]): string {
  return table(
    ["Model", "Category right", "Reason sound", "Weak", "Wrong", "Cost per bank line", "Cost of these lines"],
    models.map((model) => {
      const mine = rows.filter((row) => row.model === model);
      const graded = (score: number) => mine.filter((row) => row.reasonScore === score).length;
      const dollars = sum(mine, (row) => row.dollars);
      return [model, `${mine.filter((row) => row.right).length} of ${mine.length}`, graded(1), graded(0.5), graded(0), usd(dollars / mine.length), usd(dollars)];
    }),
  );
}

export function report(improve: Row[], heldOut: Row[], date: string): string {
  const models = [...new Set([...improve, ...heldOut].map((row) => row.model))];
  const all = [...improve, ...heldOut];
  const wrong = improve.filter((row) => !row.right);
  const failedOn = (model: string) => new Set(all.filter((row) => row.model === model && !row.right).map((row) => row.id));
  const perThousand = (model: string) => {
    const mine = all.filter((row) => row.model === model);
    return ((sum(mine, (row) => row.dollars) / mine.length) * 1000).toFixed(2);
  };
  const [cheap, dear] = [...models].sort((a, b) =>
    sum(all.filter((row) => row.model === a), (row) => row.dollars) - sum(all.filter((row) => row.model === b), (row) => row.dollars));
  const added = cheap && dear ? [...failedOn(cheap)].filter((id) => !failedOn(dear).has(id)) : [];

  return `# Eval report

Made by \`npm run report\` from Promptfoo's results on ${date}. All bank lines are made up. The category is checked by code against the founder's answer; the reason is graded by a judge model and doesn't change the score, so a reason can be sound for a category that is wrong. One job is one bank line. Costs are the worker's model calls, without the judge's.

## Score on the ${new Set(improve.map((row) => row.id)).size} cases used for improving

${scores(improve, models)}

## Score on the ${new Set(heldOut.map((row) => row.id)).size} held-out cases

${heldOut.length ? scores(heldOut, models) : "Not run yet."}

Held-out failures, without the bank line or the reason, so that nobody tunes the worker to them: ${heldOut.filter((row) => !row.right).map((row) => `${row.id} on ${row.model} (answered ${row.got}, right answer ${row.expected})`).join("; ") || "none"}.

## Each failure on the cases used for improving

${wrong.length ? table(["Case", "Kind", "Model", "Bank line", "Worker's answer", "Right answer"], wrong.map((row) => [row.id, row.kind, row.model, row.bankLine, row.got, row.expected])) : "None."}

## What the cheaper model costs in quality

${cheap && dear ? `\`${cheap}\` costs ${usd(sum(all.filter((row) => row.model === cheap), (row) => row.dollars))} for all its lines and \`${dear}\` ${usd(sum(all.filter((row) => row.model === dear), (row) => row.dollars))}. A thousand bank lines would cost $${perThousand(cheap)} and $${perThousand(dear)}. Failures that only the cheaper model made: ${added.join(", ") || "none"}.` : "Only one model was run."}

## Reasons that weren't sound

${improve.some((row) => row.reasonScore !== 1) ? table(["Case", "Model", "Score", "The judge's note"], improve.filter((row) => row.reasonScore !== 1).map((row) => [row.id, row.model, row.reasonScore ?? "not graded", row.reasonNote.replace(/\s+/g, " ").replaceAll("|", "/")])) : "None."}

## Tokens and cost of each case

${table(["Case", "Model", "Input tokens", "Output tokens", "Cost"], all.map((row) => [row.id, row.model, row.input, row.output, usd(row.dollars)]))}

The judge cost ${usd(sum(all, (row) => row.judgeDollars))} for these runs, on top of the worker.
`;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const read = (path: string) => (existsSync(path) ? toRows(JSON.parse(readFileSync(path, "utf8"))) : []);
  writeFileSync("eval-report.md", report(read("results/improve.json"), read("results/heldout.json"), new Date().toISOString().slice(0, 10)));
  console.log("Wrote eval-report.md");
}
