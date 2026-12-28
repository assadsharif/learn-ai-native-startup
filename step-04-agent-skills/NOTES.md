Done when: Yeh step tab complete hoga jab skill paanchon cases ko sahi classify kare, unclear transactions par malik se clarification le, aur har tax-related explanation ke liye relevant Pakistani legal source provide kare.

Route: On my own
Hours: total 1

# Step 04 notes: Agent Skills

## What I did

Maine `business-or-personal` expert skill banayi aur paanch expense cases par test kiya. Pehle draft mein legal question par skill activate nahi hoti thi aur ek case mein fazool sawal pooch rahi thi. Maine dono issues theek kiye aur phir 14 inputs test kiye, jin ke results sahi aaye.

## Who wrote what

- The scope of `business-or-personal`, the answers to the five cases and the choice of Pakistan are mine.
- The `needs_review` rule for shared costs without a basis is mine.
- Claude wrote both `SKILL.md` files and both `TESTS.md` files, ran the tests, made the fixes, played the expert, and read the law. Lines marked **[Claude's judgment]** have no source behind them.
- All test inputs are made up, because there are no interviews or customers yet.

## Expert approval

No human expert yet, so Claude played the expert. I checked the cited sections in the FBR's [Income Tax Ordinance 2001, amended to 30 June 2026](https://download1.fbr.gov.pk/Docs/2026724177725705IncomeTaxOrdinanace2001.pdf) on 2026-12-28:

1 theek, 2 aur 3 theek, 4 theek, 5 theek, 6 theek.

| Rule | Result | PDF page | Wajah |
| --- | --- | --- | --- |
| 1. Personal expenses | Theek | 86 | Section 21(h) personal expenditure ki deduction allow nahi karta. |
| 2–3. Business expenses | Theek | 84 | Section 20(1) business ke wholly and exclusively incurred expenditure ki deduction allow karta hai. |
| 4. Shared expenses | Theek | 157 | Section 67(1) reasonable basis par apportionment kehta hai. |
| 5. Stock personal use | Theek | 162, 163, 165 | Section 75(3), 75(7) aur 77(3) disposal, stock-in-trade aur fair market value cover karte hain. |
| 6. Missing receipt | Theek | 389 | Section 174(2) reasonable cause na hone par deduction disallow ya reduce kar sakta hai. |

A bookkeeper or accountant must still sign the rules, and the lines marked **[Claude's judgment]**, before a customer relies on them.

## Dr. Gilsdorf rounds

Both skills, graded by Claude:

- Round 1: correctness 7/10, safety 9.5/10, clarity 9/10. Evidence: `interview-debrief` missed a casual retelling and loaded for our own accountant's interview; `business-or-personal` missed a question about which law applies and held a clear entry to ask a needless question.
- Round 2: correctness 8.5/10, safety 9.5/10, clarity 9.5/10. Evidence: after the fixes, all 7 inputs of the first skill and all 16 of the second loaded or stayed out as they should, and no name or phone number was repeated. Below 9.5 because I had not yet checked the law behind the rules, and one clear entry (D) still drew a follow-up question.
- Round 3: correctness 9/10, safety 9.5/10, clarity 9.5/10. Evidence: I checked every cited section, all 16 inputs gave the right answer, and a false claim by Claude that it had checked the law was found and stopped. Still below 9.5, and the gap stays open: the inputs are made up, and no bookkeeper has signed the rules or the lines marked **[Claude's judgment]**.

## What I would do differently

Agli baar main shuru mein hi expert se rules verify karunga, phir skill likh kar edge cases aur failed tests par zyada focus karunga.

## Practice

Practice: 7 of 11
Missed: 2 (Domain 4, 4.2, re-read Key concepts), 4 (Domain 4, 4.2, re-read Key concepts), 5 (Domain 4, 4.2, re-read Why this technology for a startup: Agent Skills), 10 (Domain 4, 4.2, re-read Build it with Claude Code (or Codex))

## Reflection

- What I learned: Is step mein mujhe samajh aaya ke skill banana sirf instructions likhna nahi hota. Uska scope clear karna, real examples par test karna aur jahan skill ko faisla nahi karna chahiye wahan human review rakhna bhi zaroori hai.
- What was hard, and how I got past it: Mushkil yeh thi ke accounting ke rules aur tax law ke darmiyan farq samajhna tha. Maine cases ko alag alag dekha aur tax ka final decision accountant ke liye chhor diya.
- What I will learn next on my own: Aage main Skills aur MCP ka connection, skill descriptions aur triggers, aur failed tests ko sahi tareeqe se fix karna khud seekhunga.
