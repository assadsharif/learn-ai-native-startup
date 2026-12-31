---
type: Policy
title: "Rule 4: Stock bought is counted when paid, and shown as a part of that spend"
description: Stock bought goes in "went out" in the month it is paid for; the separate stock line is a breakdown of part of that same spend, not an extra expense, and we do not count stock or value closing stock.
status: stable
sources:
  - id: ito-2001
    resource: https://download1.fbr.gov.pk/Docs/2026724177725705IncomeTaxOrdinanace2001.pdf
    title: "Income Tax Ordinance, 2001 (FBR consolidated text, amended up to 30 June 2026), s.33"
  - id: claude-md
    resource: venture/CLAUDE.md
    title: "Ledger Desk venture/CLAUDE.md — our own promise, not law"
ksor:
  audience: [internal]
  owner: human:founder
  approval: { by: "human:founder", at: 2026-12-31T10:04:08Z }
generated: { by: "opencode/2.2.0", at: 2026-12-31T10:04:08Z }
---

**Rule.** Stock bought is counted in "went out" in the month the money is paid. The separate "stock bought" line is a breakdown of part of that same "went out", not an extra expense, so it is not taken out of "what is left" a second time. We do not count stock or value closing stock.

**Where the rule comes from.**

**Law.** The timing comes from the Income Tax Ordinance, 2001, s.33: on a cash basis, expenditure is incurred when it is paid.[^ito-2001]

**Our promise.** The separate stock line, and that it breaks out part of that same spend rather than an extra item, is our own promise in venture/CLAUDE.md, line 6 (an opening bullet, before the "Beachhead" heading): "Stock bought is included in what was spent (counted when paid, cash basis). The separate stock line breaks out part of that same expense, not an extra item."[^claude-md] This is our promise, not law. venture/CLAUDE.md does not promise a stock count or valuation.

**Our judgment and scope.** Not counting stock or valuing closing stock is our own scope and judgment, not law and not a promise in venture/CLAUDE.md. Line 3 only puts stock counting out of phase 1; it says nothing about valuation. There is no primary source for this presentation.

**Where it applies.** The timing is a Pakistan tax rule, and a tax computation has its own rules for stock, which are outside this statement; the stock line is how we present every monthly statement.

[^ito-2001]: Income Tax Ordinance, 2001, FBR consolidated text amended up to 30 June 2026, https://download1.fbr.gov.pk/Docs/2026724177725705IncomeTaxOrdinanace2001.pdf — s.33.

[^claude-md]: Ledger Desk `venture/CLAUDE.md`, line 6 (an opening bullet, before the "Beachhead" heading) - our own promise, not law. The file has no section named "The promise".

## Example

The shop pays Rs 30,000 for stock in January, so Rs 30,000 is in January went out. The separate stock line shows Rs 30,000 as a breakdown of that same went out, not an extra expense; closing stock is not counted or valued.

**On the statement:** went out includes Rs 30,000; stock bought Rs 30,000 (same amount, not added again).
