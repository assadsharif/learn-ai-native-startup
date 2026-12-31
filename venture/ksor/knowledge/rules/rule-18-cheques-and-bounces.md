---
type: Policy
title: "Rule 18: Cheques count when the bank clears them; bank charges on a bounced cheque are went out"
description: A cheque counts when the bank actually debits or credits it; an uncleared cheque is a memo, a bounced cheque is no payment entry, and bank charges on a bounce are "went out" with any customer udhaar put back in the memo.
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

**Rule.** A payment by cheque is counted in "went out" only when the bank actually debits the cheque. A cheque not cleared by the end of the month is not in "went out"; it goes in the memo "cheques issued, not yet cleared". If a cheque bounces, the payment never happened: no payment entry. Bank charges on a bounced cheque are real money paid and go in "went out", even though the payment itself did not happen. If a customer's cheque bounces, the bank charges go in "went out" and the udhaar goes back on the memo list of amounts owed. A customer's cheque is counted in "came in" when it is credited by the bank.

**Where the rule comes from.** Timing: the Income Tax Ordinance, 2001, s.33 — income when received and expenditure when paid.[^ito-2001] That a cheque counts on clearance rather than on issue, and the lines for bank charges and the returned udhaar, are our judgment: there is no primary source for them.

**Where it applies.** The timing is a Pakistan tax rule; the cheque and charge lines are ours.

[^ito-2001]: Income Tax Ordinance, 2001, FBR consolidated text amended up to 30 June 2026, https://download1.fbr.gov.pk/Docs/2026724177725705IncomeTaxOrdinanace2001.pdf — s.33.

## Example

A Rs 40,000 supplier cheque issued on 28 January is not in January went out because the bank debits it on 3 February; at January end it is in the memo "cheques issued, not yet cleared". A customer's Rs 25,000 cheque bounces: there is no payment entry, the Rs 1,000 bank charge is in went out, and the Rs 25,000 goes back on the memo list of amounts owed. A customer's cheque is counted in came in when the bank credits it.

**On the statement:** January memo: cheque Rs 40,000 not yet cleared; bounced customer cheque: bank charges Rs 1,000 in went out, udhaar Rs 25,000 in memo.
