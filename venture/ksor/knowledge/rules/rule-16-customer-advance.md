---
type: Policy
title: "Rule 16: A customer advance is came in when received"
description: An advance received from a customer before the goods are delivered is counted in "came in" in the month the money is received, on a separate line "Customer advance"; later delivery is a memo only.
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

**Rule.** An advance received from a customer before the goods are delivered is counted in "came in" in the month the money is received, on a separate line "Customer advance". When the goods go out next month, no money comes in again and nothing is counted a second time — a memo notes that the advance was settled by the goods.

**Where the rule comes from.** Timing: the Income Tax Ordinance, 2001, s.33 — income is derived when it is received.[^ito-2001] The separate "Customer advance" line is our judgment: there is no primary source for it.

**Where it applies.** The timing is a Pakistan tax rule; the separate line is ours.

[^ito-2001]: Income Tax Ordinance, 2001, FBR consolidated text amended up to 30 June 2026, https://download1.fbr.gov.pk/Docs/2026724177725705IncomeTaxOrdinanace2001.pdf — s.33.

## Example

In January a customer pays a Rs 10,000 advance before goods are delivered: it is counted in January came in on the separate line "Customer advance". In February the goods go out: no money comes in again and nothing is counted a second time; a memo notes that the advance was settled by the goods.

**On the statement:** January came in includes Customer advance Rs 10,000; February memo: advance settled by the goods.
