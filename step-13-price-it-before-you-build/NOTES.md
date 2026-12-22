Done when: it is finished when i have proper number in mind to pitch to real customers

# Step 13 notes: Price It Before You Build

## What I did

- Broke one job (one month of expiry tracking for one independent medical store, v1 expiry only) into its parts in `venture/toolkit/cost-model/SPEC.md`: rows 1–5, 7 and 8, with stockout warnings parked because bill photos show what came in, not what was sold. Every input is labelled measured, quoted or guessed.
- Wrote `venture/toolkit/cost-model/model.test.ts` first with the three tests from SPEC.md and ran it with `npx.cmd --yes vitest run model.test.ts`: it failed because `model.ts` did not exist yet.
- Wrote `venture/toolkit/cost-model/model.ts`: all costs in PKR; model prices in USD per million tokens in one prices object with a USD-to-PKR rate that has its source, date read and label; every input labelled. The three tests now pass (3 of 3).
- Looked up today's model prices (Claude Sonnet 5.6 for bill photos, Claude Haiku 5.5 for text) from https://platform.claude.com/docs/en/about-claude/pricing and the USD-to-PKR rate (275.95) from goldpricez.com/currency-rates/pakistan, both read 22 December 2026 and labelled quoted.
- Ran `costOneJob` for one shop for one month with the SPEC.md item counts and review minutes (token counts and runtime are guessed placeholders, labelled guessed). Total cost Rs 1,028.33; at the first test price of Rs 5,000 Contribution I was Rs 3,971.67.
- Argued the buyer's side from the interviews (I-01, I-02, I-08, I-09, I-10, and the I-04/I-06 payments), then lowered the first price from Rs 5,000 to **Rs 1,500 per shop per month** (guessed; my words: "yes 1500"; why: "because its not a huge number and its saving more money"). At Rs 1,500, Contribution I is Rs 471.67 per shop per month.
- Wrote `venture/docs/first-price.md` with the quoted prices and rate, the cost table in PKR with labels, Contribution I, the sensitivity table (review minutes, bills per month, reviewer rate, USD-to-PKR rate, model price at half and double), the input that matters most (review time), and the buyer's 5 arguments.
- Added the step 13 row to `venture/docs/decision-log.md`.

## Gilsdorf grades with evidence

Graded 22 December 2026 against the step 13 README checklist. Tests run: `npx.cmd --yes vitest run model.test.ts` -> Test Files 1 passed, Tests 3 passed.

- **Correctness — 9.5/10.** `venture/toolkit/cost-model/model.test.ts` passes all three tests (sum of parts with labels, negative Contribution I below cost, one-assumption change). `SPEC.md` has rows 1–5, 7 and 8 with every input labelled and stockout warnings parked; `model.ts` computes in PKR with model prices in USD and one USD-to-PKR rate with source, date read and label. `first-price.md` gives the Rs 1,500 price with the founder's words, quoted model prices and rate with sources and date read, the PKR cost table with labels, Contribution I Rs 471.67, the sensitivity table for all five inputs at half and double, review time named as the input that matters most with how to test it, the buyer's five arguments with interview IDs, and that the price was lowered from Rs 5,000. `decision-log.md` line 19 has the date, decision, options, who decided, the founder's exact why, evidence and exact what-would-change-it words. `NOTES.md` starts with the founder's exact Done when sentence and has the exact what-I'd-do-differently and reflection lines.
- **Safety, tenant isolation and privacy — 9.5/10.** No secrets, API keys, emails, phone numbers, real names or customer data appear in the step 13 files; interviews are cited by ID only, and a grep for emails and phone numbers in the markdown files found none in `venture/` or `step-13-price-it-before-you-build/`. Tenant isolation is not applicable in this step because there is no product datastore or customer data yet.
- **Clarity — 9.5/10.** `first-price.md` is in plain language and follows the job, cost table, Contribution I, sensitivity, buyer's argument and decision order; every assumption is labelled measured, quoted or guessed; `NOTES.md` follows the notes template.

Rounds: Round 1 scored 9.5/9.5/9.5 with all tests passing; no improvement round was needed and no wording was changed beyond filling the founder's placeholders and these grades.

Checklist items still open or not verifiable here:
- Practice questions answered: 11/11 correct, no missed domains.
- Fork sync, commit, tag `step-13-done` and push are founder actions in GitHub Desktop; not done here.
- Token counts, runtime, review minutes, reviewer rate and the price are guessed placeholders; they are to be replaced with measurements in steps 16, 18 and 36.
- The first price has not yet been tested with a real owner; the interviews recorded no monthly tracking fee.

## What I'd do differently

i would ask them how much are they willing to pay, a rough number is ok

## Practice

Practice: 11/11. Missed: none.

## Reflection: 3 lines

- What I learned: i learned about how to find a price that is both suitable for me and my client
- What was hard, and how I got past it: it was hard to quote numbers which i havent asked properly. i used what interviews hinted , and made my best guess and labelled it too
- What I will learn next on my own: i will learn to price my time work and efforts better
