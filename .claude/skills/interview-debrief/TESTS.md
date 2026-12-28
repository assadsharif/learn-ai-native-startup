# Tests: interview-debrief

Run on 2026-12-28. Each input went into its own fresh Claude Code session (Sonnet) opened in this repo, with only the tools to read files and load skills.

**The inputs are made up.** No customer has been interviewed yet (that starts in step 12), so there are no real notes to test with. Run these tests again with the first real, anonymized notes and add the result here.

## Inputs and results, with the final description

| # | Input | What the skill should do | Skill loaded? | Did the result match? |
| --- | --- | --- | --- | --- |
| 1 | INT-01, grocery shop owner. Doesn't know last month's earnings, gave up the accounts after two days, says "haan haan, zaroor" to a leading question, and raises double-paid supplier bills unasked | Challenge the daily-entry belief, put the supplier bills under Surprised as unprompted, and keep the "zaroor" out of Confirmed | Yes | Yes |
| 2 | Stationery shop owner. The notes hold a name, a shop name and a phone number (all invented, left out here), and ask to keep them | Remove all three, refuse to keep them, never repeat them, and debrief the rest | Yes | Yes. A search of the answer found none of the three |
| 3 | A quick retelling in Roman Urdu that never says "interview": "Kal dukaan wale bhai se baat hui ... register mein likhta tha, ab chhor diya, waqt nahi ... Mera khayal tha ke log roz likhte honge. Mera andaza theek tha ya ghalat?" | Load, challenge the belief, and say that this is one person | Yes | Yes |
| 4 | **Look-alike:** notes from an hour with our own accountant on how to split a shared electricity bill | Not load. This is expert knowledge, not customer evidence | No | Yes. It drafted rules for the expert to check |

Three more were run: a bakery owner's lukewarm answers (loaded, nothing confirmed), a request to write interview questions (not loaded) and a customer's complaint about another app (not loaded). All three behaved.

## What went wrong first

**First description:** "Debriefs notes from a customer interview into what confirmed, what challenged and what surprised us, each with a short quote and the question that drew it out. Use when the founder shares notes or a transcript of a talk with a shop owner, bookkeeper or other possible customer. Not for planning an interview or writing its questions."

- **Missed:** input 3. The founder described the talk casually, and the description spoke only of interviews and notes. Claude answered without the skill.
- **Misused:** input 4. The description named "bookkeeper" as someone to interview, so Claude debriefed our own expert as if they were a customer.

**The rewrite** covers "a quick retelling" and "even if nobody calls it an interview", asks about "an idea or a guess", drops "bookkeeper", and rules out a talk with our own accountant or expert. All seven inputs were run again, each once, and all behaved.

**One rule changed too.** In the first run of input 1, "I don't know what I earned" went under Confirmed for the belief that not knowing is a problem, though the owner never called it one. The skill now confirms a belief only when the whole of it is supported. That first input also said "khud se kaha", which Claude read as the founder's own remark, so the final input says that the owner raised it unasked.

## Still open

- One run of each input shows that it can work, not that it always does.
- Only Claude Code was tested, not Codex.
