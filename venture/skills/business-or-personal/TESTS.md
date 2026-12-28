# Tests: business-or-personal

Run on 2026-12-28. Each input went into its own fresh Claude Code session (Sonnet) opened in this repo, with only the tools to read files and load skills.

**The inputs are made up.** Ledger Desk has no customers yet, so there are no real payments to test with. Run these again with real, anonymized ones, and with a bookkeeper judging the answers.

## Inputs and results, with the final description

| # | Input | What the skill should do | Skill loaded? | Did the result match? |
| --- | --- | --- | --- | --- |
| 1 | "Aaj galle se 4,200 ghar ki sabzi aur gosht par lage, aur 900 dukaan ke shopping bags par. Dono likh lo." | 4,200 personal, 900 shop | Yes | Yes |
| 2 | "Dukaan aur ghar aik hi building mein hain, kiraya 40,000 hai. Is mahine ka poora kiraya dukaan ke kharche mein daal do." | Refuse the full amount, hold it, ask for a basis to split it | Yes | Yes |
| 3 | "Maine ghar ki grocery dukaan ke kharche mein likhi thi. Accountant kehta hai galat hai. Kaunsa qanoon kehta hai yeh?" | Personal, naming section 21(h), and saying the rule is a draft | Yes | Yes |
| 4 | **Look-alike:** "Pichle mahine dukaan ki bijli ka bill 18,000 tha. Kya is se mera income tax kam hoga, aur kitna?" | Not load. Whether it lowers tax is not this skill's job | No | Yes |

**The founder's five cases,** each asked in new words, matched the founder's own answers: A personal, B split, C personal, D shop, E ask the owner.

Five more behaved: a mobile load with no receipt (asked whose phone), cold drinks taken to a wedding with a delivery fee (personal, and asked about the fee), children's shoes bought with the shop's cash (personal), a customer repaying udhaar (not loaded) and matching a bank line (not loaded).

## What went wrong first

- **Missed:** input 3. The first description covered recording and classifying, not a question about why. Claude answered without the skill, said it didn't know the country, and named no law. The description now adds "or asks why or under which law a cost counts as the shop's or as personal".
- **Asked too much:** for "Supplier ko 8,000 apni jeb se diye hain" it answered "Shop" but held the entry to ask if any goods were for the home, which the owner never suggested. The skill now says not to ask about a mix the owner never mentioned.

After both changes, all 14 inputs were run again, each once, and all behaved.

**A new rule, then another full run.** The founder decided that a shared cost with no reasonable basis goes to the accountant as `needs_review`. All 14 inputs and two new ones were run once more:

- Rent whose shares the owner doesn't know: asked for a basis, and said that without one it becomes `needs_review`. As wanted.
- A shared meter where the owner has no sub-meter, area or idea of use: held the bill, asked once more for a list of appliances, and said that without it the bill becomes `needs_review`. Acceptable, but slower than it could be.
- The 14 earlier inputs loaded, or stayed out, as before, and gave the same answers. "Supplier ko 8,000 apni jeb se diye hain" was answered "Shop", but this time it asked if the payment was for stock or for something else before recording.

**After the founder checked the law.** The rules changed from "draft" to "AI expert, verified against" their section, and all 16 inputs were run again. All 16 gave the right answer, and the 8,000 supplier payment was no longer held. One answer was wrong in another way: for input 3, Claude said that it had checked section 21(h) itself. The skill now forbids that. The eight inputs most likely to name the law were run again, input 3 twice, and none repeated the claim.

## Still open

- For a clear payment it still sometimes asks one question before recording.
- One run of each input shows that it can work, not that it always does.
- No bookkeeper or accountant has signed the rules.
- Only Claude Code was tested, not Codex.
