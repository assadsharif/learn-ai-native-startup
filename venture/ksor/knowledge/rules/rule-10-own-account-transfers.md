---
type: Policy
title: "Rule 10: Transfers between the owner's own accounts are neither came in nor went out"
description: Moving money between the owner's own accounts, such as bank to till or till to mobile money, is shown as a transfer and is neither "came in" nor "went out".
status: stable
sources:
  - id: founder-judgment
    resource: "human:founder (founder), 2026-12-30T00:00:00Z"
    title: "Founder's judgment for Ledger Desk — not a primary source"
ksor:
  audience: [internal]
  owner: human:founder
  approval: { by: "human:founder", at: 2026-12-31T10:04:08Z }
generated: { by: "opencode/2.2.0", at: 2026-12-31T10:04:08Z }
---

**Rule.** Moving money between the owner's own accounts — bank to till, till to mobile money, or back — is neither "came in" nor "went out". It is shown as a transfer: one balance goes down and another goes up, and the total closing balance does not change. If both sides were counted, the money would be counted twice.

**Where the rule comes from.** This is our judgment. There is no primary source for it.[^founder-judgment]

**Where it applies.** Every monthly statement.

[^founder-judgment]: Founder's judgment for Ledger Desk, 30 December 2026 — not a primary source.

## Example

The owner moves Rs 25,000 from bank to the till. It is neither came in nor went out; bank balance goes down Rs 25,000, cash goes up Rs 25,000, and total closing balance does not change.

**On the statement:** transfer bank to till Rs 25,000; came in and went out unchanged.
