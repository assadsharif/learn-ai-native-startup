# SPEC: match a bank line

`matchBankLine(bankLine, recorded)` compares one bank line with the transactions already recorded, and returns the one it belongs to, or says why it can't.

**Who wrote what.** Lines marked **[Asad]** are the founder's own decisions, in their words. Lines marked **[Claude]** fill a gap that Asad asked Claude to fill on 2026-12-28. **[Asad, after the review]** marks a decision Asad made the same day, after reviewing the first `match.ts`. All data is made up.

## What it takes

- **[Asad]** Bank statement line: amount, date, reference aur currency.
- **[Asad]** Existing recorded transactions ki list.
- **[Claude]** Each recorded transaction also has an `id`, so the result can say which one it is.
- **[Claude]** `amount` is a positive whole number in the currency's smallest unit (Rs. 5,000 is `500000` paisa), so there are no rounding errors.
- **[Claude]** `direction` is `money_in` or `money_out`. Without it a refund looks the same as the original payment (case 5).
- **[Claude]** `date` is `YYYY-MM-DD`, with no time.
- **[Claude]** The list holds only transactions that aren't matched to another bank line yet. The caller makes sure of this.

## What it returns

- **[Asad]** Unique match milne par matched transaction: `matched`. **[Asad, after the review]** Only when both have the same reference.
- **[Asad, after the review]** Reference ke baghair unique candidate: `needs_confirmation`, with the transaction. Malik tasdeeq kare to match finalize ho.
- **[Asad]** Match na milne par `no_match`.
- **[Asad]** Multiple possible matches par `ambiguous`. **[Claude]** The result lists them, so a person can choose.
- **[Asad]** Currency mismatch report karna hai: `currency_mismatch`. **[Claude]** The result lists the transactions that differ only in currency.
- **[Asad]** Split payment ya refund jaisi situations mein appropriate result, bina zabardasti match kiye.

## Rules

1. **[Asad]** Amount exactly same hona chahiye.
2. **[Asad]** Transaction date bank line ki date se maximum 3 din aagay ya peechay ho sakti hai. **[Claude]** Calendar days, and exactly 3 still counts.
3. **[Asad]** Reference dono jagah available ho aur different ho to match reject hoga. **[Claude]** Capital letters and spaces at the ends don't make a reference different, and an empty or `null` one counts as missing.
4. **[Asad]** Reference missing ho to amount aur date se possible match identify ho sakta hai, lekin unique match na ho to `ambiguous` return hoga. **[Asad, after the review]** A unique one is `needs_confirmation`, never `matched`, because amount aur date milna yeh sabit nahi karta ke payment wahi transaction hai.
5. **[Asad]** Multiple possible matches hon to automatic selection nahi hogi. **[Claude]** This holds even when one has the same reference and another has none.
6. **[Asad]** Different currency ko match nahi karna; currency mismatch report karna hai. **[Claude]** Only when nothing in the bank line's own currency fits, and the transaction passes every other rule. **[Asad, after the review]** `pkr` and `PKR` are the same currency.
7. **[Claude]** The direction must be the same.
8. **[Claude]** Bad input (an amount that isn't a positive whole number, a date that doesn't exist, **[Asad, after the review]** a currency that isn't three letters, a direction other than the two, a reference that isn't text) throws an error that names the field, and the transaction's `id` if it is a recorded one. It is never reported as `no_match`. **[Asad, after the review]** One bad recorded transaction stops the whole function: it is never skipped silently.

## Cases

Cases 1 to 6 and their results are **[Asad]**. Cases 7 to 14 are **[Claude]**. Cases 15 to 17 test what Asad decided after the review, and that decision also changed cases 7, 11 and 12.

| # | Bank line | Recorded transactions | Expected result |
| --- | --- | --- | --- |
| 1. Direct match | Rs. 5,000, 10 December, REF-101 | Rs. 5,000, 11 December, REF-101 | `matched` |
| 2. No match | Rs. 8,000, 10 December, REF-102 | Rs. 7,000, 10 December, REF-102 | `no_match` |
| 3. Two possible matches | Rs. 5,000, 10 December, REF-103 | A: Rs. 5,000, 9 December; B: Rs. 5,000, 11 December; no references | `ambiguous` |
| 4. Split payment | Rs. 10,000, 10 December, REF-104 | A: Rs. 6,000; B: Rs. 4,000 | `no_match`: parts are never added up |
| 5. Refund | Rs. 2,000 refund (money in), 10 December, REF-105 | Rs. 2,000 original payment (money out), 8 December, REF-105 | `no_match` |
| 6. Different currency | USD 100, 10 December, REF-106 | PKR 100, 10 December, REF-106 | `currency_mismatch` |
| 7. Edge of the date window | Rs. 5,000, 30 December, REF-107 | Same, 3 days before or after (2 January) | `matched` |
| 8. Outside the date window | Rs. 5,000, 30 December | Same, 4 days before or after | `no_match` |
| 9. Different references | Rs. 5,000, REF-109 | Rs. 5,000, same day, REF-999 | `no_match` |
| 10. Same reference, and one without | Rs. 5,000, REF-110 | A: REF-110; B: no reference | `ambiguous` |
| 11. Reference written differently | REF-111 | ` ref-111 ` | `matched` |
| 12. Own currency first | USD 100, REF-112 | A: PKR 100; B: USD 100; both REF-112 | `matched`, B |
| 13. Nothing recorded | Rs. 5,000 | An empty list | `no_match` |
| 14. Bad input | Amount 0, negative, 50.5; date 30 February | Any; or the bad value is in a recorded one | An error naming the field |
| 15. Only one candidate, no shared reference | Rs. 5,000, 10 December, with or without a reference | Rs. 5,000, 8 December, reference missing, empty or `null` | `needs_confirmation` |
| 16. Currency in small letters | pkr, REF-116 | PKR, REF-116 | `matched` |
| 17. More bad input | Currency missing, empty or "Rs."; direction "DR" or missing; reference 101 (a number) | Any; or the bad value is in a recorded one | An error naming the field |

## Not covered

- Adding up split payments, and pairing a refund with its original payment.
- Exchange rates: USD 100 recorded in the books at its rupee value is a `no_match`, because the amounts differ.
