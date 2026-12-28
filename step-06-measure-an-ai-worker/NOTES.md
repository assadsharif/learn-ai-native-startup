Done when: Step 6 tab mukammal hoga jab mere golden set mein 20 cases hon, jin mein 5 held-out hon; har expected answer maine relevant authoritative sources se verify kiya ho, aur NOTES.md mein clearly documented ho ke kisi human accounting expert ne abhi review nahi kiya. Dono models par Promptfoo evaluation complete ho; code aur judge checks ke results, failures aur per-job cost report mein hon; cheaper model ka comparison complete ho; defence recording aur second AI review ho; decision log aur NOTES.md complete hon; aur `step-06-done` tag push ho chuka ho. Customer se paise lene se pehle qualified human accountant ya bookkeeper se golden answers aur accounting rules verify karwana zaroori hoga.

Defence video: https://drive.google.com/file/d/1dVk-GJh2QyqmIMBJKbk4RX0cgRf2NY3K/view?usp=sharing
Route: On my own
Hours: total 2

# Step 06 notes: Measure an AI Worker

## What I did

I set the right answer for all 20 bank lines before any model ran on them, and approved the install and up to $0.50 of paid runs. Claude did the rest and wrote this summary. The work is in `venture/toolkit/tiny-worker/`: `npm test` needs no key, `npm run eval` and `npm run eval:heldout` call the models, and `npm run report` writes `eval-report.md`.

## Who wrote what

- All 20 expected answers are mine.
- Claude made up the 20 bank lines, and chose the five held-out ones before I answered.
- **Kisi human accounting expert ne abhi in jawabon ka review nahi kiya.** I had no human expert, so I took the course's AI expert route: Claude found a source for each rule, in [sources.md](../venture/toolkit/tiny-worker/golden/sources.md), and I opened the sources on 2026-12-28. I agree with all 20 answers, and changed none after seeing the results.
- Case-09, `4100`: my shop's own list puts advances there. In accounting, an advance isn't income until the cake is delivered.
- Case-17, `5000`: a flour supplier's refund lowers the cost of ingredients. Changing it to `ASK` would have made the score 20 of 20, but an answer shouldn't change because of a result. Claude recommended keeping both, and I agreed.
- I changed my "Done when" on 2026-12-28, after the results. The first version said "20 expert-checked cases" and that the evaluation must pass on both models.
- Claude wrote the eval, the prices file, the judge's rubric and the report.

## Results

Run on 2026-12-28. The full report is [eval-report.md](../venture/toolkit/tiny-worker/eval-report.md).

| | Haiku 5.5 (cheaper) | Sonnet 5.6 |
| --- | --- | --- |
| 15 cases used for improving | 15 right | 15 right |
| 5 held-out cases | 4 right | 4 right |
| Reasons the judge called sound | 20 of 20 | 20 of 20 |
| Cost of one bank line | $0.00024 | $0.0043 |
| Cost of all 20 | $0.0048 | $0.0853 |

- **The one miss is the same on both models.** On case-17, a refund from a supplier, both said `ASK` and my answer is `5000`. The worker's list for money coming in has no `5000`, so it could not have given my answer. That is a gap in the tool, not in the model. It stays open: the case is held out, so it needs a new case in its place once the tool is fixed.
- **The judge can say no.** It called 40 of 40 reasons sound, so Claude gave it two more, bad on purpose and outside the golden set. It marked one wrong and one weak.
- **What these numbers don't prove.** Most of the lines are easy, all are made up, and 20 is a small number. Nothing here shows how the worker does on a real shop's bank statement.
- **Spent:** about $0.36 of the approved $0.50, and about $0.26 of it was the judge.

## What failed, and what changed

The first paid test failed on Sonnet 5.6 with an error 400: it can't turn thinking off, and the worker from step 2 did that. Both models now think at the lowest effort, so the comparison is fair.

## Which model I would choose

Main Haiku 5.5 chunta hoon kyunke is ne Sonnet 5.6 ke barabar 19/20 category score diya, lekin 1,000 bank lines ka estimated cost sirf $0.24 hai, jabke Sonnet ka $4.27 hai. Dono models ne case-17 par same failure ki, is liye cheaper model ne koi extra failure introduce nahi ki.

## The quality bar before we charge

Paise lene se pehle kam az kam 19/20 correct categories, held-out cases par alag evaluation, aur koi critical misclassification nahi honi chahiye. Real customer statements par testing aur expert review bhi zaroori hai.

Aik baar bhi qabool nahi: Loan, owner transfer ya supplier refund ko bina verification ke ghalat income ya expense classify karna. Unclear transaction par AI ko ASK karna chahiye.

I set this bar after I had seen the scores. Claude checked it against the results, and the worker isn't ready to charge for:

| The bar | Haiku 5.5 | Met? |
| --- | --- | --- |
| At least 19 of 20 | 19 of 20 | Yes, exactly |
| A separate score on held-out cases | 4 of 5, reported apart | Yes |
| No loan, owner transfer or refund put in the wrong category | 0 of the 3 such cases; the refund got `ASK` | Yes, on made-up lines |
| Tested on real customer statements | Not done | No |
| Reviewed by an expert | Not done | No |

`ASK` on the refund counts twice, in different ways: it is wrong in the category score, because my answer is `5000`, and it is safe, because nothing was put in a wrong category.

## Limits of this evaluation

Tamam 20 bank lines made up hain. Is evaluation se real customer statements par reliability prove nahi hoti. Case-17 ka expected answer bhi expert se verify karwana zaroori hai.

## Dr. Gilsdorf rounds

Graded by Claude, so this is an AI's self-assessment of its own work:

- Round 1: correctness 7/10, safety 9/10, clarity 8/10. Evidence: Sonnet failed on every call, the judge didn't know the worker's category list and marked the wording down for it, and one judge call cost over a cent, which would have passed the $0.50 limit.
- Round 2: correctness 9/10, safety 9.5/10, clarity 9/10. Evidence: 24 of 24 tests and the type check pass, both models ran on all 20 cases, the held-out score is separate, and the judge marked two bad reasons down. Below 9.5, and the gap stays open: the cases are easy and made up, no bookkeeper has checked the answers, and each case ran only once.

Second AI, first review: ChatGPT read the text I pasted. It didn't see the code, the config or the decision log, and it did see these notes with Claude's grades. So I asked for a second review, below.

- Accepted: keep the safety result apart from the category score, label these grades as a self-assessment, and say in the defence that $0.0000893 is one call, not the whole job.
- Checked in the code afterwards by Claude, because ChatGPT couldn't: the category is an exact match in code, the prices have their date and source, a missing key stops the run with a clear message, and 24 of 24 tests and the type check pass.
- Not done now: changing the tool for case-17. The case is held out, and a human expert should confirm `5000` first.
- Open: a bookkeeper hasn't checked the 20 answers.

Second AI, second review: ChatGPT, in a new chat, without these notes or Claude's grades. It says it didn't have the golden cases, the Promptfoo config, the provider or the prices, so it couldn't check those.

- Accepted: case-17 is used up as a held-out case, because its answer has now been discussed. The 4 of 5 stands for this run only. Before the next measurement, a new unseen case takes its place, and case-17 joins the cases used for improving.
- Accepted: the report now says that the judge grades the reason apart from the category, so 5 of 5 sound reasons and one wrong category can both be true.
- Open: no human expert has checked the answers. The course allows the AI expert route for building and testing, and a qualified person must check them before a customer relies on them.
- Not a gap in the work: the files it was missing are in `venture/toolkit/tiny-worker/`.

## What I would do differently

Main anonymized real bank statements aur supplier refunds jaisi difficult transactions ke examples add karunga. Golden answers ko qualified expert se verify karwaunga aur real-world testing ke baad model selection dobara evaluate karunga.

## Practice

Practice: 8 of 10 (1 B, 2 B, 3 C, 4 B, 5 B, 6 B, 7 B D, 8 D, 9 C, 10 D)
Missed: 4 (Domain 1, 1.3, re-read Key concepts), 8 (Domain 1, 1.3, re-read Key concepts)

## Reflection

- What I learned: Maine seekha ke golden set aur held-out cases se AI worker ki quality measure hoti hai. Dono models ka score same hone par cost comparison model selection mein madad karta hai. Evaluation judge ka kharcha bhi total testing cost mein include karna chahiye.
- What was hard, and how I got past it: Dono models ke results compare karna aur supplier refund wali ghalti samajhna mushkil tha. Maine quality ke saath cost ko bhi decision ka hissa banaya.
- What I will learn next on my own: Main real customer data ko safely anonymize karke test karna, evaluation improve karna aur AI worker ki reliability monitor karna seekhunga.
