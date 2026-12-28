Done when: Step 5 tab mukammal hoga jab tests sabit karein ke aik dukaan doosri ka record nahi dekh sakti, deployed `/rows` ka screenshot ho, aur `CLEANUP.md` ki har cheez delete ho chuki ho.

Route: On my own
Hours: total 0.25 (15 minutes)

# Step 05 notes: The Cloud in an Afternoon

## What I did

I decided what the wall must prove, signed in to the accounts, approved the billing notification and the deploy, ran the deploy, and deleted the Worker and the Neon project. Claude did the rest and wrote this summary.

## Limits and billing notification, set before the first deploy

- Accounts: my second Cloudflare account and my second Neon account (organization "Newzo", Free plan).
- Neon Free plan limits, [read on 2026-12-28](https://neon.com/docs/introduction/plans): 100 projects, 10 branches a project, 100 compute hours (CU) a project each month, 1 GB of storage a project, 5 GB of network transfer a project each month. Compute stops after 5 idle minutes. The plan costs nothing and has no spending notification.
- Cloudflare billing notification: set on 2026-12-28 at 15:18 UTC, before the first deploy. It is a `billing_budget_alert` named "Any spend: 1 dollar": an email when the account's usage charges reach $1. It only sends an email and stops nothing.
- The step asks for `billing_usage_alert`. That one watches a single product, so I approved the budget alert, which watches the whole account.

## Who wrote what

- Claude wrote the "Done when" sentence after the work had started, because I was short of time. My commit is my acceptance.
- What the wall must prove, and which query must fail, is my decision, written before any code.
- Claude wrote the Worker, the migration, the scripts and the tests, and ran them. All rows are made up.
- The company comes from a test header here, which anyone can type. That is allowed only in this toolkit; from step 20 it comes from the signed-in user.

## The wall, proved

Run on 2026-12-28 against the real Neon database, with `npm run test:wall`:

| | Table's owner (`toolkit_owner`) | Worker's role (`toolkit_worker`) |
| --- | --- | --- |
| `FORCE` removed | 5 of 6 fail | 6 of 6 pass |
| `FORCE` on | 6 of 6 pass | 6 of 6 pass |

The five that failed: A sees only A's rows; A filtering for B gets nothing; A with the ID of B's record gets nothing; no company set gets nothing; A can't write a row for B. The sixth checks that the role can't bypass row-level security.

`FORCE` only changes what the table's owner sees, so the Worker's role was held to the policy either way. The Worker uses that role, not the owner's.

On the first failing run, the write test really saved one made-up row for shop B, because the wall was down. Claude deleted that row and changed the test so that it can never save one.

Local server: shop A counted 1, 2, 3 while shop B counted 1, 2.

## Deployed

I deployed `ledger-desk-toolkit` to my second Cloudflare account on 2026-12-28 at 15:27 UTC, after the billing notification. I ran that command myself, because it uploads the database connection string as a Worker secret.

All three routes answered. Shop A counted 1, 2, 3 and shop B 1, 2. On `/rows`, shop A saw its own two rows, nothing when it asked for shop B, nothing with the ID of shop B's record, and nobody saw anything without a company.

![The deployed /rows route](cloud.png)

A script called the deployed Worker and put its answers on a page, and the picture is of that page, because a browser can't send the test header from its address bar. The account's name is left out of the address.

## Deleted

I deleted the Worker and the Neon project myself on 2026-12-28, one at a time, and Claude checked that each was gone. [CLEANUP.md](../venture/toolkit/cloud-afternoon/CLEANUP.md) has the record.

## What it would cost, and what would break first

Claude's estimate, not a measurement. It assumes 100 requests a customer each day, one Durable Object call for each request, and 10 MB of records a customer. Prices read on 2026-12-28: [Workers](https://developers.cloudflare.com/workers/platform/pricing/), [Durable Objects](https://developers.cloudflare.com/durable-objects/platform/pricing/), [Neon](https://neon.com/pricing).

| | 10 customers | 1,000 customers |
| --- | --- | --- |
| Requests a month | 30,000 | 3 million |
| Workers | $0, on Free | $5, the Paid plan's minimum |
| Durable Objects | $0, on Free | about $0.30 for requests |
| Neon | $0, if the database is awake about 8 hours a day | $19 to $76 for compute awake all day (0.25 to 1 CU), and $3.50 for 10 GB |
| Total a month | $0 | about $28 to $85 |

AI model calls are not in the table, and may well cost more than everything in it.

- **Breaks first at 1,000 customers:** the Workers Free limit of 100,000 requests a day, which this use reaches exactly.
- **Breaks first with few customers:** Neon Free's 100 compute hours a month. A database awake all day at the smallest size uses about 180.

The other half of the co-founder talk, where I explain the row-level security policy back, was skipped for lack of time.

## Dr. Gilsdorf rounds

Graded by Claude:

- Round 1: correctness 8/10, safety 8/10, clarity 8.5/10. Evidence: all 12 wall tests passed, but the lint and type check failed, and with `FORCE` removed the write test really saved a row for shop B.
- Round 2: correctness 9/10, safety 9/10, clarity 9/10. Evidence: the check is clean, 4 of 4 Worker tests and 12 of 12 wall tests pass, the write test can't save a row any more, and the deployed Worker gave the same answers. Below 9.5, and the gap stays open: the company comes from a header that anyone can type, and nothing tests two requests at the same moment.

## What I would do differently

Agli baar is topic pe ziada mehant karunga.

## Practice

Practice: 8 of 10
Missed: 1 (Domain 4, 4.4, re-read Key concepts), 9 (Domain 4, 4.7, re-read Key concepts)

## Reflection

- What I learned: Maine seekha ke Cloudflare Worker, Durable Objects aur Neon mil kar kaise kaam karte hain. Sab se important baat yeh samjhi ke Row-Level Security (RLS) se har company ka data doosri companies se alag aur protected rehta hai.
- What was hard, and how I got past it: Multi-tenancy aur company isolation ko samajhna mushkil tha, khaas taur par yeh prove karna ke ek company doosri company ka data nahi dekh sakti. Maine test data aur security tests se is concept ko samjha.
- What I will learn next on my own: Main khud seekhunga ke authenticated user ki company identity ko securely database tak kaise pohanchaya jata hai aur RLS ko real product mein kaise enforce kiya jata hai.
