---
format: 2
name: ledger-desk
title: Ledger Desk
description: Draft bookkeeping and tax rules for small independent medical stores (pharmacies) in Karachi, each with an example and a primary source, owned and approved only by the founder until a practising accountant joins.
toolchain:
  requires: ">=0.0.61"
  scaffolded: "0.0.61"
database:
  dsn_env: KSOR_DB_URL
---

This record holds draft bookkeeping and tax rules for Ledger Desk, a bookkeeping and monthly-close product for small independent medical stores (pharmacies) in Karachi. It covers the twenty rules in `knowledge/rules/`, their worked examples and their cited primary sources.

Every rule here is a draft. No practising accountant has signed or approved any rule, and only `human:founder` may approve a rule in `knowledge/rules/` until a qualified practising accountant joins. AI-verified rules are for learning, drafting, building and testing only; they are not a qualified accountant's sign-off and must not be presented to a customer as final while they remain drafts.

Each rule names its source and marks any part that rests on founder judgment rather than a source. Where a rule states Pakistani tax law, read it against the official FBR text named in its source; where it states drug-sale record-keeping, read it against the official Sindh rules published by DRAP. Laws, rates and thresholds change, so check the current text before relying on it. Rules for another country will differ.

This record stores no customer data, real people's personal details or client records.
