# The First Reference Worker (step 49)

Date: 24 December 2026, at commit `cb5d85a` (step 18, slice A on the fake adapter). Draft for the founder to edit.

Book lesson 37.9 calls the First Reference Worker the point where the platform's parts work together on one worker with one set of numbers. Nothing new is built for it: it is assembled from what earlier steps made. Mine is the **expiry worker** for one small medical store, on made-up data.

## 1. What it is assembled from

| Capability | From | What it proves today |
| --- | --- | --- |
| Pi Durable worker in a Cloudflare Durable Object, one per shop conversation | Step 16 (`src/pi-worker.ts`, `foundation-memo.md`) | Survives a real Durable Object eviction and resumes without repeating a model turn (kill test passes) |
| One tool, `list_expiring_stock`, exact PKR money | Steps 16 and 18 (`src/tools/list-expiring-stock.ts`, `src/money.ts`) | Gives the golden 30-day list and total from the fixture |
| Slice A loop: bill photo, draft lines, owner confirms or fixes, ledger write, 30-day list | Step 18 (`src/slice/`, `src/tools/`) | The whole loop runs with a recorded model; the ten failure cases in `spec.md` have tests |
| Signed, single-use, expiring approval link | Step 18 (`src/approvals/link.ts`) | The worker can't confirm its own draft; a used or expired link is refused |
| DSoR door with a fake adapter and contract tests, idempotency keys and crash hooks | Steps 17 and 18 (`src/dsor/`, `test/contract/`) | A bill posts once even when the run crashes right after the ledger write; one shop can't read another's data |
| KSoR Rule 1 (expired stock is not for sale) | Step 18 (`src/ksor/`, from the KSoR rules) | A batch already expired goes to "expired, not for sale", never into saleable stock |
| Model choice from scored evals | Step 16 (`evals/`) | Gemini 3.5 Flash Lite passed the same 6 code checks as the strong model at about 5.3 times lower cost |
| Cost and price | Steps 13, 16 and 49 (`first-price.md`, `foundation-memo.md`, `fleet-and-price.md`) | A cost of Rs 1,008.82 per shop-month and a 50% price floor of Rs 2,017.64, both **estimated, not measured** |

90 tests pass on the fake adapter (step 18 commit). One command for all of it is `npm test` in `venture/product/`, run in WSL Ubuntu.

## 2. What it can do

- Take a made-up bill, turn it into draft lines, wait for the owner's confirmation on a signed link, write only confirmed lines, and answer which batches expire in the next 30 days and what they are worth.
- Refuse photos that are not bills, unlinked shops and questions outside its job.
- Recover from a crash without posting a bill twice.

## 3. Its limits, stated plainly

- **One role:** expiry tracking for one kind of shop. Reminders, stockout warnings and the monthly profit close are out (`scope.md`).
- **Made-up data only:** no real bill photo has been read. Reading messy handwritten bills is untested (4 of 5 prototype owners asked about it).
- **Scripted or recorded model in the worker tests:** the real Gemini model was scored separately in Promptfoo, not inside the running worker.
- **Fake adapter only:** the Neon adapter is still being built in step 18; no real database holds a shop's ledger yet.
- **Not deployed and no WhatsApp channel:** the WhatsApp door is step 20. It needs the WhatsApp Business Cloud API and a separate SIM.
- **Cost is estimated, not measured:** review minutes (54), tokens and runtime are step 13 guesses. Step 36 measures them against real bills.
- **No learning loop:** it does not improve itself; any change is mine, made by hand (the learning loop is step 43).
- **A draft rule:** reading MM/YY expiry as the last day of the month is my working rule, not checked by a qualified expert.
- **Experimental harness:** Pi Durable 1.8.0 with `agents` 0.35.1, pinned; retest before any upgrade.
- **No deletion proof yet:** removing one shop's data from every store is step 30.
- **No security review yet:** that is step 24, before any real user.

## 4. Would I sell it next week?

Not yet. The first honest test is P-03's free 4-week pilot from about 4 January 2027, with real bills, a real model in the worker and every review timed.
