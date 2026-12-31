---
type: Policy
title: "Rule 14: An entry that appears in two places is counted once"
description: A payment or receipt that appears both in the register and in a bank or mobile money statement is matched by amount, date and reference and counted once; look-alike transactions go to the owner.
status: stable
sources:
  - id: founder-judgment
    resource: "human:founder (founder), 2026-12-30T00:00:00Z"
    title: "Founder's judgment for Ledger Desk — not a primary source"
ksor:
  audience: [internal]
  owner: human:founder
  approval: { by: "human:founder", at: 2026-12-31T07:58:35Z }
generated: { by: "opencode/2.2.0", at: 2026-12-31T07:58:35Z }
---

**Rule.** A payment or receipt that appears in two places — for example in the register and also in the bank or mobile money statement — is counted once. The two lines are matched by amount, date and reference, and the entry is recorded with the sources that prove it. If two separate transactions look alike (same amount), the owner is asked; we do not choose by ourselves.

**Where the rule comes from.** This is our judgment. There is no primary source for it.[^founder-judgment]

**Where it applies.** Every monthly statement.

[^founder-judgment]: Founder's judgment for Ledger Desk, 30 December 2026 — not a primary source.
