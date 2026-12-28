// The types come from SPEC.md. The function isn't written yet, so every test fails first.
export interface BankLine {
  amount: number;
  currency: string;
  date: string;
  direction: "money_in" | "money_out";
  reference?: string;
}

export interface RecordedTransaction extends BankLine {
  id: string;
}

export type MatchResult =
  | { status: "matched"; transaction: RecordedTransaction }
  | { status: "ambiguous" | "currency_mismatch"; transactions: RecordedTransaction[] }
  | { status: "no_match" };

export function matchBankLine(_bankLine: BankLine, _recorded: RecordedTransaction[]): MatchResult {
  throw new Error("not written yet");
}
