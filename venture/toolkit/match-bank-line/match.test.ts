import { expect, test } from "vitest";
import { matchBankLine, type BankLine, type RecordedTransaction } from "./match.ts";

// One test per case in SPEC.md, with the same numbers. Amounts are in the smallest unit: 500_000 is Rs. 5,000.
// The founder set the results of cases 1 to 6. Claude wrote these tests, at the founder's request.
const bank = (fields: Partial<BankLine> = {}): BankLine => ({
  amount: 500_000,
  currency: "PKR",
  date: "2026-12-10",
  direction: "money_out",
  ...fields,
});
const recorded = (id: string, fields: Partial<BankLine> = {}): RecordedTransaction => ({ id, ...bank(fields) });

test("case 1: same amount and reference, one day apart, is a match", () => {
  const transaction = recorded("A", { date: "2026-12-11", reference: "REF-101" });

  expect(matchBankLine(bank({ reference: "REF-101" }), [transaction])).toEqual({ status: "matched", transaction });
});

test("case 2: a different amount is no match, even with the same reference", () => {
  const line = bank({ amount: 800_000, reference: "REF-102" });

  expect(matchBankLine(line, [recorded("A", { amount: 700_000, reference: "REF-102" })])).toEqual({ status: "no_match" });
});

test("case 3: two possible matches are both returned, and none is chosen", () => {
  const transactions = [recorded("A", { date: "2026-12-09" }), recorded("B", { date: "2026-12-11" })];

  expect(matchBankLine(bank({ reference: "REF-103" }), transactions)).toEqual({ status: "ambiguous", transactions });
});

test("case 4: the parts of a split payment are not added up", () => {
  const parts = [recorded("A", { amount: 600_000 }), recorded("B", { amount: 400_000 })];

  expect(matchBankLine(bank({ amount: 1_000_000, reference: "REF-104" }), parts)).toEqual({ status: "no_match" });
});

test("case 5: a refund is not matched to its original payment", () => {
  const refund = bank({ amount: 200_000, direction: "money_in", reference: "REF-105" });
  const payment = recorded("A", { amount: 200_000, date: "2026-12-08", reference: "REF-105" });

  expect(matchBankLine(refund, [payment])).toEqual({ status: "no_match" });
});

test("case 6: the same number in another currency is reported, not matched", () => {
  const line = bank({ amount: 10_000, currency: "USD", reference: "REF-106" });
  const transaction = recorded("A", { amount: 10_000, reference: "REF-106" });

  expect(matchBankLine(line, [transaction])).toEqual({ status: "currency_mismatch", transactions: [transaction] });
});

test.each(["2026-12-27", "2027-01-02"])("case 7: exactly 3 days apart (%s) is still a match", (date) => {
  const transaction = recorded("A", { date });

  expect(matchBankLine(bank({ date: "2026-12-30" }), [transaction])).toEqual({ status: "matched", transaction });
});

test.each(["2026-12-26", "2027-01-03"])("case 8: 4 days apart (%s) is no match", (date) => {
  expect(matchBankLine(bank({ date: "2026-12-30" }), [recorded("A", { date })])).toEqual({ status: "no_match" });
});

test("case 9: two different references are no match", () => {
  const result = matchBankLine(bank({ reference: "REF-109" }), [recorded("A", { reference: "REF-999" })]);

  expect(result).toEqual({ status: "no_match" });
});

test("case 10: a transaction with the same reference doesn't win over one without a reference", () => {
  const transactions = [recorded("A", { reference: "REF-110" }), recorded("B")];

  expect(matchBankLine(bank({ reference: "REF-110" }), transactions)).toEqual({ status: "ambiguous", transactions });
});

test.each([" ref-111 ", "", "  "])("case 11: the recorded reference '%s' doesn't stop a match", (reference) => {
  const transaction = recorded("A", { reference });

  expect(matchBankLine(bank({ reference: "REF-111" }), [transaction])).toEqual({ status: "matched", transaction });
});

test("case 12: a match in the bank line's own currency comes before a currency mismatch", () => {
  const dollars = recorded("B", { currency: "USD" });

  expect(matchBankLine(bank({ currency: "USD" }), [recorded("A"), dollars])).toEqual({
    status: "matched",
    transaction: dollars,
  });
});

test("case 13: with nothing recorded there is no match", () => {
  expect(matchBankLine(bank(), [])).toEqual({ status: "no_match" });
});

test.each([
  ["amount", { amount: 0 }],
  ["amount", { amount: -500_000 }],
  ["amount", { amount: 50.5 }],
  ["date", { date: "2026-02-30" }],
])("case 14: a bad %s is an error, never no_match (%o)", (field, bad) => {
  expect(() => matchBankLine(bank(bad), [])).toThrow(field);
  // In a recorded transaction, the error also says which one.
  expect(() => matchBankLine(bank(), [recorded("TX-9", bad)])).toThrow(new RegExp(`TX-9.*${field}|${field}.*TX-9`));
});
