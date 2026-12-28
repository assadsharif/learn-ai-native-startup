# Defence 1: my outline

Five minutes at most, with my screen and my voice. Claude wrote this outline; I say it in my own words and don't read it out. Never open `.env` on the screen.

1. **It works (under 1 minute).** In `venture/toolkit/tiny-worker`, run `npm start`. Show the category and the reason. It costs about $0.0002.
2. **One job through the code (1 minute).** `src/run.ts` sends the bank line, `src/worker.ts` holds the instructions, `src/loop.ts` calls the model, the model asks for `lookupCategories` in `src/tool.ts`, and the second call gives the answer.
3. **The cost of one call, aloud (1 minute).** Open `trace.json`, first call. With the numbers from 2026-12-28: 628 input tokens x $0.10 / 1,000,000 = $0.0000628, and 53 output tokens x $0.50 / 1,000,000 = $0.0000265. Together $0.0000893. This is one call, not the whole job: the job is two calls, about $0.0002. The numbers change a little with each run.
4. **One failure and what changed (45 seconds).** Sonnet refused every call because the worker turned thinking off. Both models now think at the lowest effort. Then show case-17 in `eval-report.md`: the refund that both models got wrong, and why.
5. **One decision of mine (45 seconds).** Step 3 in the decision log: a payment with no shared reference is never `matched`; the owner confirms it first. Say the option I rejected, why, and what would change my mind.
6. **One AI proposal I refused (30 seconds).** Step 2: Claude said to lower the $0.05 cap. I kept it. Say why.
