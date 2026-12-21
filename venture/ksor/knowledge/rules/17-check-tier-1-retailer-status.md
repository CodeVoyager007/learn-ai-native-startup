---
type: Policy
title: "Rule 17: Check whether the shop is a Tier-1 retailer"
description: "Test the shop against the Tier-1 retailer categories in section 2(43A), including the electricity-bill and turnover thresholds; a Tier-1 retailer pays sales tax on its sales under section 3(9A)."
status: stable
generated: { by: "opencode/deepseek-v4.1-flash-free", at: 2026-12-20T18:59:13Z }
order: 17
sources:
  - id: S1
    resource: https://download1.fbr.gov.pk/Docs/20267171373418951SalesTaxAct1990updatedupto30.06.2026.pdf
    title: "Sales Tax Act, 1990, amended to 30 June 2026"
ksor:
  audience: [public]
  owner: human:founder
  approval: { by: "human:founder", at: 2026-12-21T00:20:00+05:00 }
---

## The rule

A retailer is a Tier-1 retailer if it falls in any one or more of the categories in section 2(43A) of the Sales Tax Act, 1990, as amended to 30 June 2026 [^S1]:

- a retailer operating as a unit of a national or international chain of stores;
- a retailer operating in an air-conditioned shopping mall, plaza or centre, excluding kiosks;
- a retailer whose cumulative electricity bill during the immediately preceding twelve consecutive months exceeds Rs 1,200,000;
- a wholesaler-cum-retailer having turnover of more than Rs 200 million, engaged in bulk import and supply of consumer goods on a wholesale basis to retailers as well as on a retail basis to the general public;
- a retailer having turnover exceeding Rs 200 million, either by declaration or from the worked-back value of turnover from tax deduction under section 236G or 236H of the Income Tax Ordinance, 2001, during the immediately preceding twelve consecutive months; or
- any other person or class of persons prescribed by the Board; the Finance Act 2026 added a proviso allowing the Board to exclude a person or class by notification [^S1].

A Tier-1 retailer pays sales tax at the rate applicable to the goods sold under section 3(9A) [^S1]. It does not use the electricity-bill route in section 3(9), which applies to retailers other than Tier-1 [^S1]. Check the current Act before deciding, because the categories were amended by the Finance Act 2026.

## Example

A single medical store is not part of a chain, is not in an air-conditioned mall, had electricity bills totalling Rs 900,000 over the previous twelve months, and has turnover of Rs 40 million. On those facts it does not meet the listed Tier-1 thresholds.

Another medical store has electricity bills totalling Rs 1,260,000 over the previous twelve months. It meets the Rs 1,200,000 threshold in section 2(43A)(c) and is Tier-1, even if its turnover is only Rs 10 million.

## Source

Sales Tax Act, 1990, section 2(43A) (definition of Tier-1 retailer), section 3(9) (electricity-bill retailers other than Tier-1) and section 3(9A) (Tier-1 retailers pay tax at the applicable rate) [^S1].

draft: verify against [S1 Sales Tax Act 1990 sections 2(43A), 3(9) and 3(9A)]

AI expert, verified against Sales Tax Act 1990, sections 2(43A), 3(9) and 3(9A), checked by founder.
