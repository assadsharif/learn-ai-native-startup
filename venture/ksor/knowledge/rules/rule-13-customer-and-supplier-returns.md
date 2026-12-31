---
type: Policy
title: "Rule 13: Customer refunds and supplier returns"
description: A customer refund is a separate line under "came in" in the month the money is paid back; a supplier return with money received reduces the stock purchase, and with no money and only a next-bill reduction it is a memo only.
status: stable
sources:
  - id: ito-2001
    resource: https://download1.fbr.gov.pk/Docs/2026724177725705IncomeTaxOrdinanace2001.pdf
    title: "Income Tax Ordinance, 2001 (FBR consolidated text, amended up to 30 June 2026), s.33"
ksor:
  audience: [internal]
  owner: human:founder
  approval: { by: "human:founder", at: 2026-12-31T10:04:08Z }
generated: { by: "opencode/2.2.0", at: 2026-12-31T10:04:08Z }
---

**Rule.** A customer's return: the money paid back is shown as a separate line under "came in" (refunds / sales returns), not hidden as a minus; it is counted in the month the money is paid back. If no money is paid back and only the customer's udhaar is reduced, or goods are exchanged, there is no movement — a memo only. A supplier's return: if money is received back, it is not "came in"; the stock purchase is reduced by that amount. If no money is received and it is only taken off the next bill, there is no movement this month — a memo only.

**Where the rule comes from.** Timing: the Income Tax Ordinance, 2001, s.33 — income when received and expenditure when paid.[^ito-2001] That refunds are a separate line under "came in" and that a supplier return reduces the stock purchase line are our judgment: there is no primary source for them.

**Where it applies.** The timing is a Pakistan tax rule; the line order is ours.

[^ito-2001]: Income Tax Ordinance, 2001, FBR consolidated text amended up to 30 June 2026, https://download1.fbr.gov.pk/Docs/2026724177725705IncomeTaxOrdinanace2001.pdf — s.33.

## Example

In March the shop pays back Rs 3,000 to a customer for returned goods: Rs 3,000 is a separate line under came in, "refunds / sales returns", not a minus. The shop also receives Rs 7,000 back from a supplier for returned stock: it is not came in, and the stock purchase is reduced by Rs 7,000. A customer whose udhaar is reduced by Rs 1,000 with no cash paid back is a memo only.

**On the statement (March):** separate line under came in: refunds / sales returns Rs 3,000, not a minus; stock purchase reduced by Rs 7,000; memo: udhaar reduced Rs 1,000.
