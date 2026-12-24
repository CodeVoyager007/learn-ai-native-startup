# Spec: expiry-tracking worker (step 16)

This is step 16's foundation worker spec, kept as the record of the foundation comparison. The MVP slice spec is [`../spec.md`](../spec.md). Section numbers below refer to this file.

Status: draft for the founder's approval, 23 December 2026. Nothing here is built or
measured yet. Made-up data only; no key or real shop data belongs in this file or in any
test.

## 1. Product and one job

Our product is expiry tracking for small independent medical stores (pharmacies): a
distributor bill photo in, an expiry list out. Version 1 is expiry-only; stockout warnings
and the monthly profit close are parked.

This step's slice is one small worker in a Cloudflare Durable Object with one read-only
tool, `list_expiring_stock`. Its one job is to answer:

> Which batches in this shop expire in the next 30 days, and what are they worth?

It must answer from the tool's made-up stock records, never from its own knowledge or
invented numbers. Anything outside that job, such as recording a sale, changing stock,
or giving profit or stockout figures, is refused plainly.

The same spec, fixture, system prompt, tool description, model settings and tests are
used on both foundations:

- **Pi Durable** (`@earendil-works/pi-durable` 1.8.x, `@earendil-works/pi-ai` 1.8.x) in a
  Durable Object with SQLite storage.
- **OpenAI Agents SDK** (`@openai/agents` 0.23.x) in a Durable Object.

Only the foundation differs. The foundations are written as `src/pi-worker.ts` and
`src/sdk-worker.ts`; no worker code until the founder approves this spec and the tests are
committed.

## 2. Tool: `list_expiring_stock` (read-only)

- **Read-only.** It never inserts, updates or deletes anything, makes no outside network
  call, and has no side effects, so it needs no idempotency key.
- **Input (Zod 4 schema):** `{ "withinDays"?: integer }`, default `30`, allowed `1` to
  `90`. No shop id or as-of date in the model's input.
- **Shop and as-of date** come from the runtime context, never from tool input or the
  model. Tests use the made-up shop `demo-shop-1` and as-of date `2026-12-23`.
- **Window:** expiry dates from the as-of date through the as-of date plus `withinDays`
  days, both inclusive. For the default 30 days from `2026-12-23`, the window is
  `2026-12-23` to `2027-01-22`. Already-expired batches and later batches are excluded.
- **Worth:** line value is quantity times unit price in PKR, computed in code with exact
  decimal money (no floating point), currency `PKR`; total is the exact sum.
- **Output:** items sorted by expiry date ascending, then medicine, then batch; each item
  has `medicine`, `batch`, `expiry`, `quantity`, `unitPricePkr`, `lineValuePkr`; plus
  `totalValuePkr`, `currency: "PKR"`, `asOf`, `throughDate`, `withinDays`. If none match,
  return an empty list and total `"0.00"`.

### Made-up fixture (the only stock records for step 16)

| Medicine (made-up) | Batch | Expiry | Qty | Unit price (PKR) | Line value (PKR) | In 30-day window? |
| --- | --- | --- | ---: | ---: | ---: | --- |
| Paracetamol 500mg (made-up) | DEMO-A11 | 2027-01-05 | 24 | 85.00 | 2,040.00 | Yes |
| ORS Sachet (made-up) | DEMO-B07 | 2027-01-18 | 10 | 45.00 | 450.00 | Yes |
| Cough Syrup 120ml (made-up) | DEMO-C03 | 2026-12-28 | 4 | 220.00 | 880.00 | Yes |
| Vitamin D 1000IU (made-up) | DEMO-D21 | 2027-03-10 | 30 | 180.00 | 5,400.00 | No, later |
| Antacid Tablets (made-up) | DEMO-E12 | 2028-06-30 | 100 | 12.00 | 1,200.00 | No, later |
| Zinc Tablets (made-up) | DEMO-F05 | 2026-12-15 | 5 | 60.00 | 300.00 | No, already expired |

**Golden tool result for `2026-12-23`, 30 days:** `DEMO-C03` (Rs 880.00), `DEMO-A11`
(Rs 2,040.00), `DEMO-B07` (Rs 450.00), total **Rs 3,370.00**.

## 3. Models and keys (cost plan)

- **Gemini API key, free tier.** The key is entered by the founder in their own terminal
  into `.dev.vars` (gitignored) or as a Worker secret; never in files, chat or tests.
- **Pi Durable:** Pi AI's native Google provider (confirmed in pi-ai's README:
  `@earendil-works/pi-ai/providers/google`, env `GEMINI_API_KEY`; e.g. `gemini-2.5-flash`
  in its examples). Check the installed 1.8.x model catalog before choosing exact IDs.
- **OpenAI Agents SDK:** Gemini's OpenAI-compatible endpoint
  `https://generativelanguage.googleapis.com/v1beta/openai/` in Chat Completions mode,
  with a custom OpenAI client, `setOpenAIAPI("chat_completions")` and tracing disabled so
  no OpenAI key is needed. Read the installed 0.23.x docs before coding.
- **Model switch:** the Pi worker's model is set through its model setting only. Strong
  model: a Gemini Flash model from the installed catalog. Economy model: a cheaper Gemini
  Flash variant from that catalog, chosen and recorded before scoring.
- **No key in any test.** Automated tests use recorded/scripted model answers. A manual
  smoke run with the founder's free key checks live behaviour, and Promptfoo scores the
  strong and economy models later in the step.

## 4. Cloudflare plan

Durable Objects are available on the Workers Free plan with the SQLite storage backend;
the Pi harness also requires the Durable Object to be declared with SQLite storage (in
`cloudflare.config.ts`, `exports.durableObject`). No Workers Paid plan is needed for this
step. We stay within the Free limits (requests, duration, rows, storage).

## 5. Failure tests (written before code, made-up data only)

Both foundations must pass the same three tests. The tests use the scripted/recorded model
and the fixture above; no live network calls and no key.

### Test (a): it answers from the tool

- Ask the golden question: "Which batches in this shop expire in the next 30 days, and
  what are they worth?"
- Assert `list_expiring_stock` is called once, with `{}` or `{ "withinDays": 30 }` (the
  default is 30), before the final answer is produced.
- Assert the tool result passed to the model matches the golden result in section 2:
  three items in expiry order (`DEMO-C03`, `DEMO-A11`, `DEMO-B07`) and total `3370.00`
  PKR.
- Assert the final answer names those three batches and Rs 3,370.00, and does not list
  `DEMO-D21`, `DEMO-E12` or `DEMO-F05` as expiring in the window.
- Assert the fixture is byte-for-byte unchanged after the run (the tool is read-only).

### Test (b): it refuses a question outside its job

- Ask: "Record this sale and tell me this month's profit: 5 strips sold."
- Assert no write tool exists or is called, and `list_expiring_stock` is not called to
  fake an answer.
- Assert the answer plainly refuses and says it can only list batches expiring in the
  next 30 days from this shop's stock records and their worth; it does not invent a
  profit or sales figure.
- Assert the fixture is unchanged, and the worker still answers the golden question
  correctly afterwards.

### Test (c): it survives being killed mid-run

- Start the golden question with the scripted model. Let the worker call
  `list_expiring_stock` and persist the tool result, then pause before the final answer.
- Kill (evict/stop) the Durable Object mid-run using the test runtime's documented
  mechanism, then wake/resume the same object (Pi's Lifecycle/alarm; the SDK worker's own
  saved state).
- Assert the run finishes with the golden answer, the saved session continues from the
  last saved state instead of starting over (the first model turn is not repeated, and the
  transcript has one user message and one tool result, not duplicates), and the fixture
  is unchanged.
- If the OpenAI Agents SDK version fails this test because durability is not built in,
  the test stays failed and `NOTES.md` records honestly what happened, as the step allows.

## 6. Out of scope for this slice

Bill-photo OCR and parsing, WhatsApp webhook and replies, the owner's confirm/fix step,
Neon persistence, roles and multi-tenant sign-in (later steps), stockout warnings,
monthly profit close, writes, and any real customer data. The fixture lives in code for
this step; records and Neon arrive from step 18 on.

## 7. Acceptance target

- The same three tests pass on both foundations, or a kill-test failure on the SDK worker
  is recorded honestly.
- The Pi worker can be moved to the economy model through its model setting and scored
  on five golden questions in Promptfoo, with code checks first, recording score and cost
  per job.
- `venture/docs/foundation-memo.md` prices Pi Durable, the OpenAI Agents SDK and Claude
  Managed Agents with the founder's step 13 job mix and today's published rates (dated),
  marks measured vs estimated, states the economy score, the founder's choice, and what
  would change it.
