---
type: Policy
title: "Rule 1: Personal spending of the owner is not a shop expense (drawings)"
description: Personal spending of the owner paid from the shop till is drawings, shown as a separate line in the movement after "went out", so the closing balance matches the drawer.
status: stable
sources:
  - id: ito-2001
    resource: https://download1.fbr.gov.pk/Docs/2026724177725705IncomeTaxOrdinanace2001.pdf
    title: "Income Tax Ordinance, 2001 (FBR consolidated text, amended up to 30 June 2026), s.21(h)"
ksor:
  audience: [internal]
  owner: human:founder
  approval: { by: "human:founder", at: 2026-12-31T10:04:08Z }
generated: { by: "opencode/2.2.0", at: 2026-12-31T10:04:08Z }
---

**Rule.** Personal spending of the owner paid from the shop till is not a shop expense. It is drawings: a separate line in the movement, after "went out", so the closing balance still matches the drawer:

Opening (cash + bank + mobile money) + came in − went out − drawings = closing.

**Where the rule comes from.**

**Law.** The Income Tax Ordinance, 2001, s.21(h) provides that, except as otherwise provided in this Ordinance, no deduction shall be allowed in computing income under the head "Income from Business" for "any personal expenditures incurred by the person".[^ito-2001] The section limits a tax deduction, subject to the exceptions in the Ordinance; it does not say how drawings are shown in a statement.

**Our judgment.** The separate drawings line in our statement is our judgment, not law: there is no primary source for it.

**Where it applies.** Section 21(h) is a Pakistan tax rule. The drawings line is our own way of presenting the movement so that closing cash matches the drawer, for every month.

[^ito-2001]: Income Tax Ordinance, 2001, FBR consolidated text amended up to 30 June 2026, https://download1.fbr.gov.pk/Docs/2026724177725705IncomeTaxOrdinanace2001.pdf — s.21(h).

## Example

The owner pays a Rs 4,000 family grocery bill from the shop till. Opening Rs 50,000 + came in Rs 100,000 - went out Rs 60,000 - drawings Rs 4,000 = closing Rs 86,000.

**On the statement:** drawings Rs 4,000 shown as a separate line after went out; closing Rs 86,000.
