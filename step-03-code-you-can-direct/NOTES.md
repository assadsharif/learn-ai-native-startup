Done when: Step tab complete hoga jab `match-bank-line` function ke tamam tests pass hon, Claude ke code ka review ho aur kam az kam aik real mistake identify karke document ki ho.

Route: On my own
Hours: total 2

# Step 03 notes: Code You Can Direct

## What I did

Maine pehle specification aur test cases ko review kiya, phir agent ke generated code ko spec ke against check kiya. Review mein currency, direction aur reference validation ki kami pakri. Maine financial records ke liye automatic assumptions ke bajaye human confirmation aur clear error handling ko prefer kiya.

## Who wrote what

- `SPEC.md`: the main decision, rules 1 to 6 and cases 1 to 6 are mine. Claude filled the gaps at my request, each marked **[Claude]**, with cases 7 to 14.
- `match.test.ts`: written by Claude at my request, not by me, before any matching code. The step asks me to write it by hand, so this is a difference from the step.
- The tests first ran against an empty function: 21 of 21 failed.
- After my review I changed the spec, so Claude changed the tests of cases 7, 11 and 12 and added cases 15 to 17. 12 of the 31 tests failed on the first `match.ts`, and all 31 pass on the final one. No test was changed only to make code pass.

## Dr. Gilsdorf rounds

`match-bank-line`, graded by Claude:

- Round 1: correctness 7/10, safety 9.5/10, clarity 9.5/10. Evidence: 21 of 21 tests passed, but a bad direction, a missing currency or a `null` reference gave a wrong result or a crash, and a payment without a reference was `matched` on amount and date alone.
- Round 2: correctness 9.5/10, safety 9.5/10, clarity 9.5/10. Evidence: 31 of 31 tests pass and the typecheck is clean. Claude broke `match.ts` on purpose in 8 ways, and the tests failed each time. No keys and only made-up data. Still open: no real bank statement has been tried, and no bookkeeper has checked the rules.

## What I would do differently

Agli baar implementation accept karne se pehle har input field ki validation aur ambiguous matching ke liye explicit tests likhunga.

## Practice

Practice: 9 of 10
Missed: 1 (Domain 1, 1.2, re-read What you will learn)

## Reflection

- What I learned: Maine seekha ke tests pass hona is baat ki guarantee nahi ke code specification ke har rule ko follow karta hai.
- What was hard, and how I got past it: Sab se mushkil kaam hidden edge cases aur financial mistakes ke consequences samajhna tha. Maine code ko line by line spec ke saath compare karke aur incorrect inputs ke examples dekh kar isay solve kiya.
- What I will learn next on my own: Aage main TypeScript validation, boundary testing, error handling aur test design khud practice karunga.
