// Matches one bank line to the transaction already recorded for it. The rules are numbered as in SPEC.md.
export interface BankLine {
  amount: number; // a positive whole number in the currency's smallest unit (paisa, cents)
  currency: string; // three letters, such as PKR
  date: string; // YYYY-MM-DD
  direction: "money_in" | "money_out";
  reference?: string | null;
}

export interface RecordedTransaction extends BankLine {
  id: string;
}

export type MatchResult =
  | { status: "matched" | "needs_confirmation"; transaction: RecordedTransaction }
  | { status: "ambiguous" | "currency_mismatch"; transactions: RecordedTransaction[] }
  | { status: "no_match" };

const MAX_DAYS_APART = 3;
const MS_PER_DAY = 24 * 60 * 60 * 1000;

export function matchBankLine(bankLine: BankLine, recorded: RecordedTransaction[]): MatchResult {
  // Rule 8: check everything first, so bad data is never reported as "no match".
  checkInput(bankLine, "Bank line");
  for (const transaction of recorded) checkInput(transaction, `Recorded transaction ${transaction.id}`);

  // Every transaction that passes all the rules except the one about currency.
  const candidates = recorded.filter((transaction) => fitsApartFromCurrency(bankLine, transaction));
  const sameCurrency = candidates.filter((transaction) => sameText(transaction.currency, bankLine.currency));

  // Rule 5: a person chooses between several. Rule 4: without a shared reference, the owner confirms even a single one.
  const [first, ...others] = sameCurrency;
  if (first && others.length === 0) {
    const sharesReference = hasText(bankLine.reference) && hasText(first.reference);
    return { status: sharesReference ? "matched" : "needs_confirmation", transaction: first };
  }
  if (first) return { status: "ambiguous", transactions: sameCurrency };

  // Rule 6: nothing in the bank line's own currency fits, so any candidate left differs only in currency.
  if (candidates.length > 0) return { status: "currency_mismatch", transactions: candidates };
  return { status: "no_match" };
}

// Rules 1, 2, 3 and 7: amount, date window, reference and direction.
function fitsApartFromCurrency(bankLine: BankLine, transaction: RecordedTransaction): boolean {
  return (
    transaction.amount === bankLine.amount &&
    transaction.direction === bankLine.direction &&
    Math.abs(Date.parse(transaction.date) - Date.parse(bankLine.date)) <= MAX_DAYS_APART * MS_PER_DAY &&
    referencesAgree(bankLine.reference, transaction.reference)
  );
}

// Rule 3: references disagree only when both are there and differ.
function referencesAgree(a: BankLine["reference"], b: BankLine["reference"]): boolean {
  return !hasText(a) || !hasText(b) || sameText(a, b);
}

function hasText(value: string | null | undefined): value is string {
  return value != null && value.trim() !== "";
}

function sameText(a: string, b: string): boolean {
  return a.trim().toLowerCase() === b.trim().toLowerCase();
}

// Rule 8. Real data doesn't always follow the types above, so every field is checked when the code runs.
function checkInput({ amount, currency, date, direction, reference }: BankLine, label: string): void {
  if (!Number.isSafeInteger(amount) || amount <= 0) {
    throw new Error(`${label}: amount must be a positive whole number, got ${amount}`);
  }
  if (typeof currency !== "string" || !/^[a-z]{3}$/i.test(currency)) {
    throw new Error(`${label}: currency must be three letters, got ${currency}`);
  }
  if (!isRealDate(date)) throw new Error(`${label}: date must be a real YYYY-MM-DD date, got ${date}`);
  if (direction !== "money_in" && direction !== "money_out") {
    throw new Error(`${label}: direction must be money_in or money_out, got ${direction}`);
  }
  if (reference != null && typeof reference !== "string") {
    throw new Error(`${label}: reference must be text, got a ${typeof reference}`);
  }
}

// JavaScript reads 30 February as 2 March, so check that the date comes back unchanged.
function isRealDate(date: string): boolean {
  const time = Date.parse(`${date}T00:00:00Z`);
  return !Number.isNaN(time) && new Date(time).toISOString().startsWith(`${date}T`);
}
