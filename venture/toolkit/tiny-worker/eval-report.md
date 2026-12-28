# Eval report

Made by `npm run report` from Promptfoo's results on 2026-12-28. All bank lines are made up. The category is checked by code against the founder's answer; the reason is graded by a judge model and doesn't change the score, so a reason can be sound for a category that is wrong. One job is one bank line. Costs are the worker's model calls, without the judge's.

## Score on the 15 cases used for improving

| Model | Category right | Reason sound | Weak | Wrong | Cost per bank line | Cost of these lines |
| --- | --- | --- | --- | --- | --- | --- |
| haiku-5-5 | 15 of 15 | 15 | 0 | 0 | $0.000241 | $0.003615 |
| sonnet-5-6 | 15 of 15 | 15 | 0 | 0 | $0.004249 | $0.063736 |

## Score on the 5 held-out cases

| Model | Category right | Reason sound | Weak | Wrong | Cost per bank line | Cost of these lines |
| --- | --- | --- | --- | --- | --- | --- |
| haiku-5-5 | 4 of 5 | 5 | 0 | 0 | $0.000245 | $0.001226 |
| sonnet-5-6 | 4 of 5 | 5 | 0 | 0 | $0.004322 | $0.021608 |

Held-out failures, without the bank line or the reason, so that nobody tunes the worker to them: case-17 on haiku-5-5 (answered ASK, right answer 5000); case-17 on sonnet-5-6 (answered ASK, right answer 5000).

## Each failure on the cases used for improving

None.

## What the cheaper model costs in quality

`haiku-5-5` costs $0.004841 for all its lines and `sonnet-5-6` $0.085344. A thousand bank lines would cost $0.24 and $4.27. Failures that only the cheaper model made: none.

## Reasons that weren't sound

None.

## Tokens and cost of each case

| Case | Model | Input tokens | Output tokens | Cost |
| --- | --- | --- | --- | --- |
| case-01 | haiku-5-5 | 1505 | 183 | $0.000242 |
| case-02 | haiku-5-5 | 1507 | 155 | $0.000228 |
| case-03 | haiku-5-5 | 1464 | 128 | $0.000210 |
| case-05 | haiku-5-5 | 1386 | 132 | $0.000205 |
| case-06 | haiku-5-5 | 1511 | 169 | $0.000236 |
| case-07 | haiku-5-5 | 1491 | 180 | $0.000239 |
| case-08 | haiku-5-5 | 1487 | 160 | $0.000229 |
| case-10 | haiku-5-5 | 1497 | 160 | $0.000230 |
| case-11 | haiku-5-5 | 1388 | 148 | $0.000213 |
| case-13 | haiku-5-5 | 1474 | 149 | $0.000222 |
| case-14 | haiku-5-5 | 1486 | 249 | $0.000273 |
| case-15 | haiku-5-5 | 1472 | 155 | $0.000225 |
| case-16 | haiku-5-5 | 1497 | 272 | $0.000286 |
| case-18 | haiku-5-5 | 1521 | 323 | $0.000314 |
| case-19 | haiku-5-5 | 1511 | 227 | $0.000265 |
| case-01 | sonnet-5-6 | 1476 | 140 | $0.004352 |
| case-02 | sonnet-5-6 | 1478 | 106 | $0.004016 |
| case-03 | sonnet-5-6 | 1462 | 115 | $0.004074 |
| case-05 | sonnet-5-6 | 1384 | 113 | $0.003898 |
| case-06 | sonnet-5-6 | 1482 | 117 | $0.004134 |
| case-07 | sonnet-5-6 | 1472 | 115 | $0.004094 |
| case-08 | sonnet-5-6 | 1462 | 117 | $0.004094 |
| case-10 | sonnet-5-6 | 1472 | 111 | $0.004054 |
| case-11 | sonnet-5-6 | 1386 | 188 | $0.004652 |
| case-13 | sonnet-5-6 | 1472 | 133 | $0.004274 |
| case-14 | sonnet-5-6 | 1394 | 122 | $0.004008 |
| case-15 | sonnet-5-6 | 1470 | 110 | $0.004040 |
| case-16 | sonnet-5-6 | 1468 | 171 | $0.004646 |
| case-18 | sonnet-5-6 | 1488 | 160 | $0.004576 |
| case-19 | sonnet-5-6 | 1482 | 186 | $0.004824 |
| case-04 | haiku-5-5 | 1476 | 132 | $0.000214 |
| case-09 | haiku-5-5 | 1408 | 177 | $0.000229 |
| case-12 | haiku-5-5 | 1464 | 137 | $0.000215 |
| case-17 | haiku-5-5 | 1413 | 385 | $0.000334 |
| case-20 | haiku-5-5 | 1403 | 188 | $0.000234 |
| case-04 | sonnet-5-6 | 1474 | 152 | $0.004468 |
| case-09 | sonnet-5-6 | 1384 | 109 | $0.003858 |
| case-12 | sonnet-5-6 | 1462 | 140 | $0.004324 |
| case-17 | sonnet-5-6 | 1382 | 184 | $0.004604 |
| case-20 | sonnet-5-6 | 1372 | 161 | $0.004354 |

The judge cost $0.230340 for these runs, on top of the worker.
