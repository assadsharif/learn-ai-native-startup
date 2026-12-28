# Decision log

One row per decision. A change of mind is a new dated row, never a rewrite.

**Who decided** is one of: *Me*, *Rail* (a rule of the academy), *Default I kept* (an academy default), or *My AI's suggestion I accepted*.

| Date | Decision | Options considered | Who decided | Why | Evidence | What would change it |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-26 | Step 1: build Ledger Desk (working name) in the academy, and keep Stockroom Inventory as my long-term idea | Ledger Desk first, then a Domain Switch Fork; or Stockroom Inventory from the start | My AI's suggestion I accepted | Stockroom Inventory has not been tested with real customers yet, so I learn the whole path on Ledger Desk first | None from customers yet | Customer interviews that validate Stockroom Inventory |
| 2026-12-26 | Step 1: how my co-founder works with me, as written in `venture/CLAUDE.md` | The academy's wording only; or the academy's wording plus my own five rules and approval before any deletion, install or removal | Me | My biggest fear is building for months what nobody needs, and working alone I sometimes don't know what to do first | My own experience | The rules slow the work down without catching mistakes |
| 2026-12-26 | Step 1: Ledger Desk's first job is that a small shop's owner records sales and expenses daily and sees at the end of the month what the shop earned | A. monthly earnings from daily sales and expenses; B. a customer credit (udhaar) book; C. stock and purchasing | Me | One customer and one problem keep the interviews clear. B is a separate problem, and C belongs to Stockroom Inventory | One shop owner only, and what I saw there was the time spent writing up items and credit | Interviews show that owners care more about another problem |
| 2026-12-26 | Step 1: go on with Ledger Desk after 10 owner interviews only if the go or stop conditions below are met | Build anyway; change the customer or the problem; stop | Me | Customer evidence matters more than my attachment to the idea | None yet: the numbers are my own thresholds | A reason found before the interviews start, never a weak result after them |
| 2026-12-26 | Step 2: the worker stops at 5 turns or $0.05, whichever comes first | Option 1: 3 turns, $0.02, because it limits costs but may stop before recovery; Option 2: 5 turns, $0.05, because it allows a normal run and room for retries | Default I kept | A normal run takes 2 turns, and the limits provide room for a failed tool call while keeping spending bounded | None yet: no real run | I will reconsider after inspecting real traces, actual cost per task, and whether the worker needs more turns or spending than expected |
| 2026-12-26 | Step 2: use Claude Haiku 5.5 for the tiny worker, and keep the caps at 5 turns and $0.05 after my co-founder challenged them | Keep $0.05; or lower it, because five turns on Haiku 5.5 should cost far less | My AI's suggestion I accepted (the model); Me (keeping the caps) | The turn cap is the primary protection for Haiku 5.5, and the dollar cap is a secondary safety limit. The final call may slightly exceed the budget, because its cost is known only after the call | None yet: no real run | Real traces and the actual cost per task |
| 2026-12-26 | Step 2: Ledger Desk never executes a financial transaction, transfers a payment or makes an irreversible change to a record without the shop owner's approval | The worker acts on its own; or the shop owner approves important actions first | Me | Important actions need the shop owner's permission first | None yet: my own judgment | Evidence from real customer workflows showing that a specific action can safely be automated without owner approval, with clear permissions, validation and an audit trail. |
| 2026-12-28 | Step 2: if a tool fails, the worker does not guess a category; it holds the answer back and shows a clear error | Hold the answer back and show an error; or give the answer with a warning | Me | A wrong category can corrupt financial records, and accuracy matters more | None yet: my own judgment; the first real run had no tool failure | Agar reliable evidence mile ke tool failure ke bawajood category guess karna safe aur accurate hai, tab warning-based response consider karunga. Filhal worker ko jawab rok kar error dikhana chahiye. |
| 2026-12-28 | Step 3: what counts as a match: same amount, date within 3 days, and the same reference when both have one | Option 1: Amount aur date match hon to transaction match kar dein, chahe reference different ho. Option 2: Amount same ho, date 3 din ke andar ho aur agar reference available ho to woh bhi same hona chahiye. I chose Option 2 | Me | Sirf amount aur date ki bunyaad par ghalat transaction match ho sakti hai. Reference bhi match hona chahiye taake accuracy behtar ho. | None yet: no real bank statements | Agar real bookkeeping evidence se pata chale ke bank references inconsistent hain ya reliable reference available nahi hota, to main rule dobara evaluate karunga. |
| 2026-12-28 | Step 3: the gaps in my spec, filled by Claude and marked **[Claude]** in `SPEC.md` (whole-number amounts, a direction for refunds, errors for bad input, cases 7 to 14) | Fill them myself; or let Claude fill them | My AI's suggestion I accepted | I asked Claude to fill what I couldn't, before I had seen the lines. My commit of `SPEC.md` is my acceptance | None yet | A marked line that I or a bookkeeper find wrong |
| 2026-12-28 | Step 3: Claude writes `match.test.ts`, although the step asks me to write it | Write the tests by hand, as the step asks; or let Claude write them from the spec | Me | I gave Claude full permission to write them. The expected results of cases 1 to 6 are mine | None | |

## Step 1: co-founder interview summary (2026-12-26)

**What we agree on**

1. **Customer:** the owner of a small shop who keeps the books by hand in a register and has little to do with software.
2. **First job:** the owner records sales and expenses every day, and at the end of the month sees what the shop earned. Customer credit (udhaar) and stock are out for now.
3. **What we have seen:** one owner of one dairy and grocery shop, and nobody else. That owner spends about 2 to 3 hours a day writing up items and credit, and gave up an app because it was hard to understand. This is a single observation, not evidence validated with 10 customers.
4. **Advantage:** none yet. It has to come from working closely with customers.
5. **Go or stop:** after 10 interviews, go on only if at least:
   - 4 owners say, before being asked, that not knowing their monthly earnings is a problem for them;
   - 3 owners have already spent time or money on solving the problem of understanding their monthly sales, expenses or earnings;
   - 2 owners make a written commitment at an agreed price, or pay in advance.

   If not, review the evidence, revise the customer or the problem where it points to another, and run one more focused round. If that fails too, stop Ledger Desk.

**Three biggest unknowns**

1. Do owners care enough about monthly earnings, when the trouble we saw was writing up items and credit?
2. Will they trust an AI assistant with their business data, and keep recording every day?
3. Will they pay, and how much? The price for customers is unknown.
