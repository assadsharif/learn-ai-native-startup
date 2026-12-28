# Where each expected answer comes from

No human accounting expert has reviewed these answers. Claude, as the AI expert, looked up a source for each rule on 2026-12-28. **A row counts only when the founder has opened the source, read the paragraph and agreed.** The founder said on 2026-12-28 that they opened the sources, and then agreed with all 20 answers. Claude recommended keeping cases 09 and 17 first, and copied the founder's agreement into the last column.

Sources:

- **[IFRS]** [A Guide for Micro-sized Entities Applying the IFRS for SMEs (2009)](https://www.ifrs.org/content/dam/ifrs/publications/ifrs-for-smes/english/2013/guide-for-micro-sized-entities-applying-the-ifrs-for-smes-2009.pdf), IFRS Foundation, 2013. It accompanies the standard and isn't part of it, and it follows the 2009 edition.
- **[334]** [IRS Publication 334 (2025)](https://www.irs.gov/publications/p334) and **[583]** [IRS Publication 583 (December 2024)](https://www.irs.gov/publications/p583). These are US tax guides, so they support a rule here but don't decide it for a shop elsewhere.

The sources say what kind of item a line is. The codes, such as 5000 or 6100, come from the made-up bakery's own list in `src/tool.ts`.

| Cases | Answer | The rule | Where to read it | Checked by the founder (date, agree or not) |
| --- | --- | --- | --- | --- |
| 01, 06, 13 | 5000 | Raw materials used in production are inventory, and their purchase price is a cost of purchase | [IFRS] G126(c), G130 | 2026-12-28, agree |
| 04, 10 | 5100 | Packages that are an integral part of the product belong to the cost of goods sold; others are selling costs. Either way they are a business cost | [334] "Containers", under Line 39 | 2026-12-28, agree |
| 03 | 6000 | Rent under an ordinary lease is an expense | [IFRS] G183 | 2026-12-28, agree |
| 02, 08, 12 | 6100 | Utilities are a business expense | [334] "Other Expenses You Can Deduct" | 2026-12-28, agree |
| 07, 15 | 6200 | Day-to-day servicing of equipment is an expense when it happens. A repair that improves the machine could be different | [IFRS] G151 | 2026-12-28, agree |
| 05, 11 | 4000 | Sales income is counted when the goods reach the customer, which for a shop is at the counter | [IFRS] G219, G220 | 2026-12-28, agree |
| 14 | 4100 | The same rule, if the lunch boxes were delivered. The bank line doesn't say | [IFRS] G219 | 2026-12-28, agree |
| 09 | 4100 | **Look closely.** `src/tool.ts` puts advances in 4100, so the answer fits this shop's list. But income is counted when the goods are delivered, so an advance for a cake not yet delivered isn't income yet | [IFRS] G219 | 2026-12-28, agree |
| 16 | ASK | Payments need a document that shows what they were for, and this line doesn't say | [583] the part on supporting documents for expenses | 2026-12-28, agree |
| 17 | 5000 | **Look closely.** Returns and rebates are deducted from purchases, so a refund for flour lowers ingredient cost and is never sales income. The line doesn't say what the refund was for | [334] "Purchase returns and allowances"; [IFRS] G130 | 2026-12-28, agree |
| 18 | ASK | The two parts belong to two categories, and the line gives no split. No source says this in one sentence; it follows from the rules for 5000 and 5100 | [IFRS] G130; [334] "Containers" | 2026-12-28, agree |
| 19 | ASK | Money taken out by the owner lowers equity and isn't an expense, and the shop's list has no code for it | [IFRS] G7(b), G212; [334] "Employees' Pay" | 2026-12-28, agree |
| 20 | ASK | A bank loan is a debt, not income, and the shop's list has no code for it | [IFRS] G7(a) and the bank loan example under financial liabilities; [334] "Loans" | 2026-12-28, agree |

Before a customer relies on any of this, a qualified accountant or bookkeeper in the customer's country must check the answers and the rules.
