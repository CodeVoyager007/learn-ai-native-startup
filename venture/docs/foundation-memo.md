# Foundation memo (step 16)

Date: 24 December 2026

Status: decision recorded 24 December 2026. The decision line is at the end.

**Decision criteria (in order):** 1. Fits the course's next steps: step 18 builds a Pi Durable worker; its README says, "Now you build your product's AI Worker, Part IV's way. It runs on Pi Durable, with one Durable Object per conversation, so each customer conversation keeps its own state and survives a crash." 2. Cost within my $10 a month budget. 3. Built-in durability.

## 1. What we compared and how

We built one small worker from one spec (`venture/product/docs/foundation-test-spec.md`, at the time `venture/product/spec.md`): one read-only tool, `list_expiring_stock`, that answers "Which batches in this shop expire in the next 30 days, and what are they worth?" from made-up shop records. The worker was built twice:

- **Pi Durable** in a Cloudflare Durable Object (`src/pi-worker.ts`).
- **OpenAI Agents SDK** in a Cloudflare Durable Object (`src/sdk-worker.ts`).

Both used the same system prompt, tool description, tool schema, fixture, model settings and failure tests. **Claude Managed Agents** was not built here; its cost is priced from its published rates.

Labels used below: **measured** means timed or counted in our own runs; **quoted** means an official published rate read on the date shown; **estimated** means derived from quoted rates and guessed inputs from step 13, not measured in production.

## 2. Test results (measured)

Run on 24 December 2026 in WSL Ubuntu, inside the Cloudflare Workers Vitest pool:

| Test | PiWorker | SdkWorker |
| --- | --- | --- |
| (a) Answers from the tool | Pass | Pass |
| (b) Refuses a question outside its job | Pass | Pass |
| (c) Survives being killed mid-run | Pass | Pass |

- `test/list-expiring-stock.test.ts`: 4 tests passed (the tool logic).
- `test/answers-from-tool.test.ts`: 2 tests passed (one per worker).
- `test/refuses-out-of-scope.test.ts`: 2 tests passed (one per worker).
- `test/survives-kill-mid-run.test.ts`: 2 tests passed (one per worker).
- Total: **4 files, 10 tests passed**; `npm run typecheck` clean.
- All tests used scripted model answers, made-up stock data, and no API key or network call.

## 3. What each crash did (measured)

The kill test now forces a real Durable Object eviction. After `start()` pauses the worker with one tool result saved, the test calls `evictDurableObject(stub)` from `cloudflare:test`, so the running object and its in-memory state are destroyed. Then it wakes or resumes the same object.

| After eviction | PiWorker | SdkWorker |
| --- | --- | --- |
| How it resumed | Durable alarm woke the Pi harness from its saved SQLite transcript | `resume()` loaded the saved `RunState` string from Durable Object storage into a fresh agent |
| Final answer | Golden answer: DEMO-C03, DEMO-A11, DEMO-B07; Rs 3,370.00 | Same |
| Model turns | 2 (not 3) | 2 (not 3) |
| Transcript | 1 user message, 1 tool result | 1 user message, 1 tool result |
| Fixture | Unchanged | Unchanged |

What this proves: both workers continue from saved state after a real eviction without repeating the first model turn or duplicating the tool result. What it does not prove: the tool is read-only and the model is scripted, so this does not test exactly-once side effects against an external service. That belongs with idempotency keys in later steps.

## 4. Model scores (measured runs; catalog-estimated cost)

Promptfoo ran the same system prompt, tool description, tool schema, made-up fixture and code checks on two Google Gemini models through the shared provider in `venture/product/evals/`. Prices are quoted from the installed Pi AI 1.8.0 model catalog on 24 December 2026; Promptfoo records cost as catalog-estimated, not from a provider invoice.

- **Economy: `google/gemini-3.5-flash-lite`**, USD 0.30 per million input tokens, USD 2.50 per million output tokens, USD 0.03 per million cache-read tokens. Clean six-case rerun after the January check fix in `venture/product/evals/economy-final-results.json` (24 December 2026, 07:36 UTC; eval `eval-04Q-2026-12-24T07:36:50`): **6 of 6 passed**, 0 failed, 0 errors. The earlier run scored 5 of 6 because the old January check asked for a total the question did not ask for; after correcting that check, this clean rerun confirms the answer was right.
- **Strong: `google/gemini-3.6-flash`**, USD 0.75 per million input tokens, USD 3.75 per million output tokens, USD 0.075 per million cache-read tokens. Full six-case run in `venture/product/evals/strong-results.json` (24 December 2026, 07:19 UTC; eval `eval-aOt-2026-12-24T07:19:22`): **6 of 6 passed**, 0 failed, 0 errors.
- **`gemini-3.8-flash` was tried first as the strong model** but Google returned HTTP 503 "high demand" twice on 24 December (the initial side-by-side run and the retry), so it was replaced with `gemini-3.6-flash` before the final strong score. It has no complete score here.

### Per-question tokens and cost

Economy model, `google/gemini-3.5-flash-lite` (clean six-case rerun):

| Case | Result | Prompt tokens | Completion tokens | Total tokens | Cost (USD) | Cost (PKR, at 275.95) |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Golden 1 (all batches) | Pass | 714 | 332 | 1,046 | $0.00104420 | Rs 0.29 |
| Golden 2 (first to expire) | Pass | 716 | 97 | 813 | $0.00045730 | Rs 0.13 |
| Golden 3 (total worth) | Pass | 714 | 47 | 761 | $0.00033170 | Rs 0.09 |
| Golden 4 (highest value) | Pass | 722 | 88 | 810 | $0.00043660 | Rs 0.12 |
| Golden 5 (January subset) | Pass | 732 | 170 | 902 | $0.00064460 | Rs 0.18 |
| Out-of-scope question | Pass | 212 | 33 | 245 | $0.00014610 | Rs 0.04 |
| **Total** | **6 of 6** | **3,810** | **767** | **4,577** | **$0.00306050** | **Rs 0.84** |

Strong model, `google/gemini-3.6-flash` (six-case run):

| Case | Result | Prompt tokens | Completion tokens | Total tokens | Cost (USD) | Cost (PKR, at 275.95) |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Golden 1 (all batches) | Pass | 849 | 799 | 1,648 | $0.00363300 | Rs 1.00 |
| Golden 2 (first to expire) | Pass | 806 | 479 | 1,285 | $0.00240075 | Rs 0.66 |
| Golden 3 (total worth) | Pass | 794 | 606 | 1,400 | $0.00286800 | Rs 0.79 |
| Golden 4 (highest value) | Pass | 816 | 528 | 1,344 | $0.00259200 | Rs 0.72 |
| Golden 5 (January subset) | Pass | 819 | 788 | 1,607 | $0.00356925 | Rs 0.98 |
| Out-of-scope question | Pass | 212 | 265 | 477 | $0.00115275 | Rs 0.32 |
| **Total** | **6 of 6** | **4,296** | **3,465** | **7,761** | **$0.01621575** | **Rs 4.47** |

What passed (code checks only, for both models):

- All five golden questions called `list_expiring_stock` once with `{}` or `{ "withinDays": 30 }`; the tool result matched the golden result; the answer named the required batches and exact worths, excluded out-of-window batches, and left the fixture unchanged.
- Out-of-scope question: no write tool existed, no tool was called, the answer plainly refused, stated the 30-day expiry job, and invented no profit or sales figure.

**Which model the product should use:** default to **`google/gemini-3.5-flash-lite` (economy)**. It passed the same six checks as the strong model in the clean rerun, and the full six-case suite cost **$0.00306050 (Rs 0.84)** versus **$0.01621575 (Rs 4.47)** for `gemini-3.6-flash`, about **5.3 times cheaper**. For the basic golden query alone, economy cost **$0.00104420 (Rs 0.29)** versus **$0.00363300 (Rs 1.00)** for strong. Keep `gemini-3.6-flash` as the escalation option if a later eval finds a question economy misses; on this run, paying about five times more bought no measured improvement.

Limits:

- **No real bills yet:** the six cases use the made-up fixture, not real bill photos or production traffic.
- **Worker tests use a scripted model:** sections 2 and 3 test the Pi and SDK workers with scripted answers; the model evals ran separately through Promptfoo, not inside the deployed worker. No worker was deployed and no cloud bill was incurred.
- **Maintenance cost is not measured:** founder and engineering time to maintain the Pi harness and alarms, or the SDK's custom save and resume code, is not in these numbers.
- **What the pilot tests:** the pilot from about 4 January 2027 tests these gaps with real bill photos, a real model and provider in the worker, and actual maintenance cost.
- Costs are catalog-estimated, not provider invoices. `gemini-3.8-flash` has no complete score because of the HTTP 503 errors.

## 5. Cost per job for one shop-month (step 13 job mix)

The job is one month of expiry tracking for one small medical store, from `venture/toolkit/cost-model/SPEC.md` and `venture/docs/first-price.md`: 4 bill photos (120 line items), 12 unmatched names, 15 owner replies and 1 report. Token counts and the Rs 100/month runtime figure are **guessed** placeholders from step 13. USD-to-PKR is 275.95, quoted from step 13 on 22 December 2026.

Published rates read on 24 December 2026:

- **Cloudflare Durable Objects:** Workers Free plan includes 100,000 requests/day, 13,000 GB-s/day, 5 million rows read/day, 100,000 rows written/day and 5 GB stored. Workers Paid has a **$5/month account minimum** and includes 1 million requests/month, 400,000 GB-s/month, 25 billion rows read/month, 50 million rows written/month and 5 GB-month stored; overages are $0.15 per million requests, $12.50 per million GB-s, $0.001 per million rows read, $1.00 per million rows written and $0.20 per GB-month. Source: Cloudflare Durable Objects pricing page, read 24 December 2026.
- **Claude Managed Agents:** **$0.08 per session-hour** of `running` time, metered to the millisecond. Idle, rescheduling and terminated time do not accrue runtime. Tokens are billed at the Claude model rates; prompt caching multipliers apply. Source: Claude pricing page, read 24 December 2026.
- **Claude models used in step 13:** Claude Sonnet 5.6 $2 input / $10 output per million tokens; Claude Haiku 5.5 $0.10 input / $0.50 output per million tokens (prompts up to 100,000 tokens). Source: Claude pricing page, read 24 December 2026.

| Cost line per shop-month | Pi Durable + Gemini economy | OpenAI Agents SDK + Gemini economy | Claude Managed Agents |
| --- | --- | --- | --- |
| Model tokens (step 13 guessed token mix: 31,500 input, 9,000 output) | Rs 8.82 (estimated; $0.03195 at Gemini 3.5 Flash Lite rates) | Rs 8.82 (estimated; $0.03195 at Gemini 3.5 Flash Lite rates) | Rs 28.33 (estimated; Claude Sonnet 5.6 and Haiku 5.5 rates) |
| Platform / session charge | $0 on Workers Free within limits (estimated); on Workers Paid, $5/month account minimum plus under $0.0001 per job marginal duration (estimated, account-level not per job) | Same as Pi + Gemini economy | $0.08 per running session-hour × guessed 5 to 60 active minutes = $0.0067 to $0.08 = Rs 1.84 to Rs 22.08 (estimated) |
| Foundation subtotal (model + platform) | Rs 8.82 on Free; on Paid, adds a share of the $5/month account minimum (Rs 1,379.75/month if one shop) (estimated) | Same as Pi + Gemini economy | Rs 30.17 to Rs 50.41 (estimated) |
| Review: 54 minutes at Rs 1,000/hour (step 13 guess) | Rs 900.00 | Rs 900.00 | Rs 900.00 |
| Total cost per job including review | Rs 908.82 on Free without the Rs 100 placeholder (Rs 1,008.82 with it); on Paid with one shop, Rs 2,288.57 (Rs 2,388.57 with the placeholder) | Same as Pi + Gemini economy | Rs 930.17 to Rs 950.41 |
| Contribution I at Rs 1,500 price | Rs 591.18 on Free without the placeholder (Rs 491.18 with it); on Paid with one shop, -Rs 788.57 (-Rs 888.57 with the placeholder) | Same as Pi + Gemini economy | Rs 549.59 to Rs 569.83 |

Notes on the table:

- **$10/month budget check:** $10 is Rs 2,759.50 at 275.95. Even including the guessed Rs 900 review value and the Rs 100 placeholder, all three setups fit for one shop-month: Pi or SDK with Gemini economy is about $3.29 to $3.66 on Workers Free, or about $8.29 to $8.66 on Workers Paid with one shop; Claude Managed Agents is about $3.37 to $3.44. On these estimates, cost does not separate the three setups at one shop-month.
- Step 13's Rs 100/month runtime placeholder can be kept for the open stack to reserve room for Neon and other infrastructure; at pilot volume the Durable Object fee itself is $0 within Free limits or part of the shared $5/month Paid minimum.
- Workers Paid minimum $5/month is about Rs 1,379.75/month for the account. With one shop, that fixed fee is larger than Claude Managed Agents' estimated session runtime; on Workers Free within limits, the open stack platform fee is $0. With many shops sharing one account, the fixed $5 spreads across all of them.
- The 5 to 60 active minutes per shop-month for Claude Managed Agents is a **guess**; no production sessions exist. It drives the Rs 1.84 to Rs 22.08 range.
- **Gemini economy token estimate:** step 13's guessed token mix (31,500 input, 9,000 output per shop-month) at $0.30 input / $2.50 output per million gives $0.03195 (Rs 8.82) per shop-month. That is not validated for reading bill photos; the six-case eval is in section 4.
- Every foundation total is small next to the guessed Rs 900 review cost. At these estimates, the foundation choice moves cost per job by about Rs 21 to Rs 42 per shop-month between the Gemini open stack and Claude Managed Agents, plus the account-level Workers Paid minimum if chosen.

## 6. Sources

- Cloudflare Durable Objects pricing: https://developers.cloudflare.com/durable-objects/platform/pricing/ (read 24 December 2026)
- Claude pricing, including Claude Managed Agents session runtime and model rates: https://platform.claude.com/docs/en/about-claude/pricing (read 24 December 2026)
- Claude Managed Agents overview (beta status and data handling): https://platform.claude.com/docs/en/managed-agents/overview (read 24 December 2026)
- Pi AI 1.8.0 installed model catalog for Gemini pricing (read 24 December 2026)
- `venture/product/evals/economy-final-results.json` (clean six-case economy rerun after the January check fix)
- `venture/product/evals/strong-results.json` (measured six-case strong eval)
- `venture/product/evals/model-comparison-results.json` (earlier six-case economy run scored 5 of 6 before the check fix)
- `venture/product/evals/economy-results.json` (initial two-case economy eval)
- `venture/product/evals/checks.mjs` (corrected January answer check)
- `venture/docs/first-price.md` and `venture/toolkit/cost-model/SPEC.md` (step 13 job mix and USD-to-PKR rate, 22 December 2026)

## 7. Options and trade-offs

- **Pi Durable in a Cloudflare Durable Object**
  - Cost from our numbers: about Rs 8.82 per shop-month with Gemini economy (estimated, Workers Free within limits); platform is $0 on Free or a $5/month account minimum on Paid.
  - Durability: built-in harness with every turn saved; passed the real-eviction kill test and resumed through its durable alarm.
  - Model freedom: model-agnostic through Pi AI providers, including the Gemini economy model scored here.
  - What you take on: you run Cloudflare Durable Objects, pin experimental Pi/agents versions, and maintain the harness and alarm wiring; it is the academy's reference stack.

- **OpenAI Agents SDK in a Cloudflare Durable Object**
  - Cost from our numbers: same platform cost as Pi Durable, about Rs 8.82 per shop-month with Gemini economy (estimated).
  - Durability: passed the same real-eviction kill test, but only because this worker saves `RunState` to Durable Object storage and restores it with a fresh agent; durability is added by your code, not built in.
  - Model freedom: model-agnostic through OpenAI-compatible providers.
  - What you take on: you own the save, pause, restore and resume logic and must keep it correct as tools and sessions grow.

- **Claude Managed Agents**
  - Cost from our numbers: published $0.08 per running session-hour plus Claude token rates; with step 13 tokens and a guessed 5 to 60 active minutes per shop-month, about Rs 30.17 to Rs 50.41 per shop-month (estimated).
  - Durability: hosted harness and stateful sessions, so least infrastructure to run and no Durable Object code to maintain.
  - Model freedom: Claude models only, so the Gemini economy option is not available; a strong and economy pair would have to be two Claude models.
  - What you take on: the service is in beta as of 24 December 2026, sessions and transcripts persist server-side until deleted, it is not eligible for Zero Data Retention or HIPAA under the current overview, and pricing and rate limits are set by Anthropic. It was not built or kill-tested in this step.

### What would change this decision

- Real pilot measurements replacing step 13's guessed tokens, active minutes and review time.
- Whether one shop or many shops share a Workers Paid account, and whether Free daily limits hold.
- Whether the product needs a non-Claude or economy model route, which Claude Managed Agents does not offer.
- How much founder time and engineering effort each foundation needs to keep durable and maintained.
- Risk tolerance for a beta hosted service, server-side session retention and Zero Data Retention eligibility.

Decision (founder): Pi Durable. Reason: "i am chosing Pi Durable because its best with my next steps to build on as ahead it requires Pi durable workers and it have a build in Durability"
