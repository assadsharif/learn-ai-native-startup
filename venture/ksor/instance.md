---
format: 2
name: ledger-desk-monthly-close-rules
title: Ledger Desk Monthly Close Rules
description: Ledger Desk's rules, decisions and reasons for closing a clothing and fabric shop's month on a cash basis — a draft before the pilot, with the expert's seat vacant.
toolchain:
  requires: ">=0.0.86"
  scaffolded: "0.0.86"
# `database.dsn_env` names the environment variable holding your Postgres DSN —
# never the DSN itself, which belongs in .env. It is filled in because naming a
# variable costs nothing and needs no database: `npm run dev` and `npm run build` do
# not read it, and the value only has to exist when you climb to the served
# rung. To climb: copy .env.example to .env and set KSOR_DB_URL, then
# `npm run provision` once (schema + grant), then `npm run refresh` to PUBLISH the
# record, then `npm run serve`. Serving does not publish — that is deliberate, and
# skipping refresh serves nothing.
# Nothing else here is required:
# `embedding:` already defaults to Gemini at 1536 dimensions, and leaving
# `retrieval:` out starts you with the abstention gate off and honest about it
# (turn it on afterwards with `ksor calibrate`, once the record is serving).
database:
  dsn_env: KSOR_DB_URL
# Where agents reach this record's MCP surface, and the semver it publishes as.
# Both go into /.well-known/mcp/server.json, the document an agent reads to
# DISCOVER this record instead of being told the URL. Leave mcp_url out until
# the server is actually published: an invented URL is worse than none.
# mcp_url: https://records.example.com/mcp
# version: 0.1.0
# The website's own public address, once it has one. Without it the site still
# works, but /sitemap.xml is published empty, so search engines are not told
# which pages there are.
# site:
#   url: https://records.example.com
---

This record is authoritative for how Ledger Desk closes the month for a
clothing and fabric shop: the cash-basis statement's rules, decisions and the
reasons for them. Nothing else.

Today Ledger Desk is building this monthly close service. It is before the
pilot: no customer relies on these rules yet, and the expert's seat is vacant.
The statement is cash basis; it is not profit, a tax return or an audit.

This record is not authoritative for Pakistan tax law, accounting standards,
any shop's actual data, or Ledger Desk's marketing or claims. Tax law is cited
in a rule only as the reason for that rule; this record does not interpret the
law.

The rule documents are for the internal audience: the Ledger Desk founder and
expert. Customers are not included. The founder (`human:founder`) signs off on
documents now, because the expert's seat is vacant; when an expert joins,
sign-off for `knowledge/rules/` moves to the expert and the change is written
in governance. The founder takes documents down.

The rule documents are drafts, not approved. Five starter documents in this
record were not signed off by the founder: they are approved by
`ksor-starter/0.0.86` and are to be replaced.

When a question falls outside this scope, say plainly that it is not covered by
this record. Do not answer it from general knowledge.
