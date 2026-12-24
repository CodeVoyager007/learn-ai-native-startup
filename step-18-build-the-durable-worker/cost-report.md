# Step 18 cost report: fifty jobs

Date: 24 December 2026

**Status of the fifty-job run: not recorded (unknown).** This session ran the product test suite against the Neon dev branch (29 native-neon contract tests inside the 12-file, 139-test run), not fifty made-up customer jobs. No worker was deployed and no live Gemini bill-reading run was recorded, so the actual measured cost of fifty dev-branch jobs is **unknown**. This report prices fifty jobs from the only real rates and confirmed plan costs in this repo and marks every unconfirmed item as unknown.

## Cost per job by kind of work

One job is one month of expiry tracking for one small medical store (step 13 job mix in `venture/toolkit/cost-model/SPEC.md` and `venture/docs/first-price.md`). Token counts and item counts below are the **guessed** step 13 placeholders, not measured bill-photo usage. The paid price uses the economy model chosen in step 16, `google/gemini-3.5-flash-lite`: USD 0.30 per million input tokens and USD 2.50 per million output tokens (catalog-estimated in `venture/docs/foundation-memo.md`, read 24 December 2026), converted at the step 13 quoted rate of 275.95 PKR per USD.

| Kind of work | Items/job (guessed) | Tokens in / out per job (guessed) | Cost/job if billed (PKR, estimated) | Cost for 50 jobs if billed (PKR, estimated) | Label |
| --- | ---: | ---: | ---: | ---: | --- |
| Read bill photo | 4 bills | 20,000 / 6,000 | Rs 5.79 | Rs 289.75 | guessed tokens × catalog rate |
| Match unmatched medicine names | 12 names | 6,000 / 1,200 | Rs 1.32 | Rs 66.23 | guessed tokens × catalog rate |
| Owner replies | 15 messages | 4,500 / 1,500 | Rs 1.41 | Rs 70.37 | guessed tokens × catalog rate |
| Monthly report wording | 1 report | 1,000 / 300 | Rs 0.29 | Rs 14.49 | guessed tokens × catalog rate |
| **Model subtotal** | | **31,500 / 9,000** | **Rs 8.82** | **Rs 440.83** | catalog-estimated, not a provider invoice |

**Actual model cost on the Gemini free tier: $0 while within the free tier (plan cost).** The token and request usage of fifty bill-photo jobs against that free tier is **unknown** because the run was not recorded; hit rate limits or token counts could change the bill. No Gemini invoice is recorded in the repo.

## Runtime and platform (fifty jobs)

| Service | Confirmed plan cost | What the repo confirms | Fifty-job actual usage |
| --- | --- | --- | --- |
| Cloudflare Workers + Durable Objects (SQLite) | $0 on Workers Free within limits | Workers Free includes 100,000 requests/day, 13,000 GB-s/day, 5 million rows read/day, 100,000 rows written/day and 5 GB stored; the Pi harness uses SQLite storage (`venture/product/docs/foundation-test-spec.md`; `venture/docs/foundation-memo.md`, read 24 December 2026) | **Unknown**: no deployed fifty-job run; whether all limits hold is unconfirmed |
| Neon serverless Postgres (dev branch) | $0 on Neon Free within limits | Neon Free plan is $0 and gives 0.5 GB per project (`docs/quratulain-zero-cost-ai-workflow.md`); the dev branch was used for the contract suite | **Unknown**: no Neon invoice or usage figure is recorded; whether fifty jobs stay inside 0.5 GB and free compute limits is unconfirmed |
| Cloudflare R2 (bill evidence) | Free tier while building | `docs/costs.md` lists R2 on its free tier while building, storage grows with receipts | **Unknown**: the fifty-job photo volume and stored bytes were not recorded |

Step 13's guessed runtime placeholder was **Rs 100 per job** (Rs 5,000 for 50 jobs). On the free plans above the confirmed plan charge is **$0** while inside the limits; that replaces the placeholder only if the unknown usage test confirms the limits hold.

## Review time (not a cloud bill)

Step 13 guessed 54 review minutes per job at Rs 1,000/hour = **Rs 900 per job** (Rs 45,000 for 50 jobs). No real bill photos were reviewed in this session, so review time and its cost remain **guessed / unknown**. This line is not a provider charge.

## Comparison with step 13

| Line | Step 13 (`venture/docs/first-price.md`) | This report (50 jobs) | Difference and why |
| --- | ---: | ---: | --- |
| Model per job | Rs 28.33 (Claude Sonnet 5.6 + Haiku 5.5, quoted prices × guessed tokens) | Rs 8.82 if billed on Gemini 3.5 Flash Lite; $0 on the Gemini free tier within limits | **−Rs 19.51 per job** (estimated): step 16 chose the Gemini economy model after it passed the same 6 of 6 eval checks for about 5.3× less than the strong model; on the free tier the invoice is $0 while limits hold. Token counts are still guesses, not measured bill photos. |
| Model for 50 jobs | — | Rs 440.83 if billed; $0 on free tier within limits | 50 × Rs 8.82 = Rs 440.83 estimated; free-tier usage unknown. |
| Runtime per job | Rs 100.00 (guessed placeholder) | Confirmed plan cost $0 on Workers Free and Neon Free within limits; actual fifty-job usage unknown | **−Rs 100.00 per job only if the free limits hold**: the placeholder is replaced by confirmed free plans, but capacity for fifty jobs is unconfirmed. |
| Runtime for 50 jobs | Rs 5,000.00 (placeholder) | $0 on free plans within limits; actual usage unknown | Same reason: not a measured saving until the fifty-job run confirms the limits. |
| Review per job | Rs 900.00 (guessed: 54 min × Rs 1,000/h) | Rs 900.00 guessed / unknown | No change: no real bill-photo review was timed yet. |
| **Total per job** | **Rs 1,028.33** | **Rs 908.82 estimated if billed** (Rs 8.82 model + Rs 900.00 review, no Rs 100 placeholder); **Rs 900.00 if Gemini free tier holds**, review still guessed; **unknown actual** | Difference is mostly the Gemini model price and removing the guessed runtime placeholder; the Rs 900 review guess dominates both totals. |
| **Total for 50 jobs** | **Rs 51,416.50** (50 × Rs 1,028.33) | **Rs 45,441.50 estimated if billed** (50 × Rs 908.82); **Rs 45,000.00 if free tiers hold**, with review still guessed; **unknown actual cloud cost** | Model bill drops from Rs 1,416.50 to Rs 440.83 estimated (or $0 on free tier); runtime placeholder Rs 5,000 drops to $0 only if free limits hold; review is unchanged at Rs 45,000 guessed. |

At the step 13 price of Rs 1,500 per shop per month, Contribution I is Rs 591.18 if billed at Gemini rates (Rs 1,500 − Rs 908.82), or Rs 600.00 on the free tiers with review at the guessed Rs 900 (Rs 1,500 − Rs 900), against Rs 471.67 in step 13.

## What is still unknown or needs measuring

- The fifty made-up jobs on the dev branch were not run in this session; actual per-job latency, requests, Durable Object duration, rows written, Neon compute/storage and Gemini tokens are all **unknown**.
- Real bill-photo line counts, unreadable-photo retries and owner-reply counts were not measured; the step 13 guessed item counts and token counts remain guesses.
- Free-tier capacity for fifty jobs on Cloudflare Workers Free, Neon Free and the Gemini free tier is **unknown** and must be checked by running the fifty jobs before these $0 figures are treated as measured.
- Review time per job is **unknown** until real bill photos are reviewed and timed.
- `venture/toolkit/cost-model/model.ts` was not changed because no number could honestly be relabelled **measured** yet.
