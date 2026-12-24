Done when: my slice A worker runs on Pi Durable with one Durable Object per conversation, approvals wait on signed expiring links, the crash/race/rejection/expiry tests pass, and both the fake and native-neon DSoR adapters pass one contract and cross-tenant test suite.

# Step 18 notes: Build the Durable Worker

Draft from the 24 December 2026 session; founder to edit.

## What I did

- **Foundation:** Pi Durable in a Cloudflare Durable Object (the step 16 choice). One object per conversation, named `company:<companyId>:conversation:<conversationId>`. The slice A worker is `SliceWorker` in `venture/product/src/slice/slice-worker.ts`, using the Pi Durable harness with its SQLite Durable Object storage.
- **Slice A:** the owner sends a distributor bill photo, the worker reads medicine, batch, expiry and quantity, the owner confirms or fixes the read lines on a signed approval link, the ledger updates, and the shop gets the list of batches expiring in the next 30 days. Returns go through a proposal on an approval link too. The generic tools from `venture/product/src/tools/` are `read_bill_photo`, `save_bill_draft`, `confirm_bill`, `record_return` and `list_expiring_stock`.
- **Approvals:** signed HMAC-SHA256, expiring tokens in `venture/product/src/approvals/link.ts` (only the token hash is stored). The approval task waits with nothing running, then continues on approve, stops cleanly on reject, and records expiry. Tests cover approve, reject, expiry, single use, tampered tokens and a resent link revoking the old one.
- **Governed door (DSoR):** `venture/product/src/dsor/door.ts` checks identity and authority from the verified token (re-checked in the database), applies the admitted rules, records the decision before answering (refusals included), writes the intent record before any side effect, uses the saved idempotency key, records evidence and returns `OUTCOME_UNKNOWN` rather than inventing success or failure when a write's outcome is unknown. The audit log is an append-only hash chain and tampering is detected.
- **Adapters and contract:** I built the fake adapter and the contract test suite first: `venture/product/src/dsor/fake-adapter.ts` and one shared suite in `venture/product/test/contract/` (`dsor-contract.ts` with 23 tests named after DSoR requirement IDs, plus `cross-tenant.ts` with 6 tenant tests). Then I implemented `venture/product/src/dsor/native-neon-adapter.ts` against the same DsorPort and the same suite. The Neon adapter uses `@neondatabase/serverless` 1.2.2, `set_config('app.company_id', ..., true)` per transaction and forced row-level security. The migration is `venture/product/migrations/0001_native_neon_ledger.sql`, applied with `venture/product/scripts/apply-migration.mjs`. Tools only call the port, never Neon directly.
- **Rule 1 admitted:** the worker loads only rules `ksor build` admitted, from the generated `venture/product/src/ksor/admitted-rules.generated.ts` built from `venture/ksor/build.lock.json` (ksor 0.0.82, build id `sha256:31882c1c558566a092e7665afe100397a3361616a9122f0be3a27cb0189e30a3`). Rule 1 (`rules/01-expired-medicines-removed-from-saleable-stock.md`) is stable, admitted for public use and approved by `human:founder`; `test/ksor-rules.test.ts` checks that drafts, unadmitted documents and documents without human approval are left out, hash mismatches are refused, and the door refuses to list or confirm when Rule 1 is not admitted. DSOR-EXE-03b checks a DENY decision cites Rule 1 with its admitted version and hash.
- **Unreadable and duplicate cases:** `test/slice-failure-cases.test.ts` covers an unreadable or cut-off photo writing nothing and asking, a doubtful quantity asking the owner, the same bill twice refused as already recorded with a correction link for a different read, an unreadable invoice number/date asking, wrong medicine names corrected with the original read kept in the case file, and an unlinked number refused before any model turn.
- **Hard tests:** run on recorded/scripted model answers with no API key. `test/slice-worker-hard.test.ts` proves nothing runs while the approval link waits, a rejection writes nothing, an expired link is settled, a resent link revokes the old waiting task, a crash right after the ledger write leaves one posting/one bill/one notification, and two messages arriving at once in one conversation are both handled. `test/contract/dsor-contract.ts` also covers the crash-before-write and crash-after-write cases (DSOR-UNK-01a/01b/02) and replay (DSOR-EXE-04b).

## Decisions made in the native-neon run

- **Vitest timeouts for Neon latency:** Neon HTTP queries took about 100–400 ms each, so the 5 s default timed out many tests. Raised `testTimeout`/`hookTimeout` to 30 s; two slow tests still hit the 30 s limit, so the configured timeouts are now 120 s for both.
- **`DATABASE_URL` miniflare binding:** tests run in workerd and cannot read Node's `process.env`, so `venture/product/vitest.config.ts` exposes `DATABASE_URL` as a miniflare binding when it is set. Without it, the native-neon contract suite skips instead of failing.
- **Hook proxy in the Neon harness:** the native-neon adapter has no test hooks, so `test/contract/native-neon-harness.ts` wraps it in a `Proxy` that simulates the fake adapter's `throwBeforeWrite`, `throwAfterWrite` and `blockAfterWrite` behaviours for `executePostConfirmedBill`, `executeCorrectConfirmedBill` and `executeApplyReturn`.
- **`ord` columns in the migration:** added `ord bigserial` to the tenant tables in `0001_native_neon_ledger.sql` and order snapshot/list reads by `ord`, so rows come back in insertion order.
- **Neon suite registration:** added `test/contract/native-neon-adapter.contract.test.ts`, which registers the same `defineDoorContract` and `defineCrossTenantSuite` against the native-neon harness and skips when no `DATABASE_URL` is available.

## Test results

- **Fake adapter contract suite** (`test/contract/fake-adapter.contract.test.ts`): 29 tests (23 DSoR door + 6 cross-tenant), all passing.
- **Native-neon contract suite** (`test/contract/native-neon-adapter.contract.test.ts`): 29 tests (23 DSoR door + 6 cross-tenant). The first full Neon run with 30 s timeouts gave 27 passed and 2 timed out; those 2 passed when retried with the 120 s timeout, and all 29 passed inside the full `npm test` run.
- **Full `npm test`** (in `venture/product`, with `DATABASE_URL` loaded from `.dev.vars`): 12 test files passed, 139 tests passed, duration 305.88 s, exit 0.
- **`npm run typecheck`** (in `venture/product`): exit 0, clean.

## The five mistakes of 33.8 (my own check)

Founder checked each one by hand on this code; answers below.

1. A Pi API that does not exist — for each Pi call, does the line exist in the installed `@earendil-works/pi-durable`?
   Answer: no, i checked all 15 pi durable things my code imports and every one is exported in pi-durable 1.8.0, and typecheck passes too
2. A side effect in a tool marked safe — does each safe tool that changes something outside save its key with `api.memo()` before the outside call and send it with the call?
   Answer: no, the 3 safe tools (list expiring stock, read bill photo, pi worker list) only read, they change nothing outside. the 3 that write (confirm bill, record return, save bill draft) are marked unsafe and go through the door with idempotency keys, so no api.memo needed
3. Code that keeps the object awake — is anything waiting by `setTimeout`, `setInterval`, `while (` or `await new Promise` instead of returning `{ kind: "sleep", ... }`?
   Answer: yes one place: #waitUntilResting in slice-worker.ts loops with setTimeout every 5ms for up to 2 seconds after an alarm or rpc. its short and bounded but it keeps the object awake, next fix is to drop it and let the task return sleep. the long approval wait itself sleeps properly with no cost
4. Trusting a signal — where does the value of `by` come from, and what stops a second click (one-time claim on the token)?
   Answer: by is never taken from the click. the signal only carries the decision. the door verifies the signed token, loads the link from the ledger, checks the member's authority, and consumeApprovalLink marks the link used once, so a second click is refused
5. Shared state between conversations — what lives at module scope, and why is each thing safe to share?
   Answer: module scope only has constants, tool definitions, schemas and text. all per-company state (harness, host, adapter, outbox) is built per durable object in the constructor, so nothing changing is shared between conversation

## Cost report

Written in `step-18-build-the-durable-worker/cost-report.md`: fifty jobs priced from the repo rates and compared with step 13. Free-tier costs are $0 within the limits; actual fifty-job dev-branch usage and bill-photo token counts are marked unknown because that run was not recorded.

## Gilsdorf grades

OpenCode round (AI-graded, 24 December 2026; not graded by Dr. Gilsdorf): **8/10**.

- **Real evidence — 1.5/2.** Real test runs are recorded: fake-adapter contract suite 29/29; native-neon contract suite 29/29 after two slow tests were retried at 120 s; full `npm test` 12 files and 139 tests passed in 305.88 s, exit 0; `npm run typecheck` exit 0. Lost 0.5: the fifty-job dev-branch cost run was not recorded, no real bill photos were used, and the cost report marks unconfirmed usage as unknown.
- **Builds what the step asks — 1.5/2.** Slice A worker on Pi Durable, one Durable Object per conversation, shared tools, governed DSoR door with fake and native-neon adapters, contract and cross-tenant suites, signed expiring approval links, admitted Rule 1, hard tests and failure cases are present. Lost 0.5: the five-mistakes review and cost report remain founder/measurement gaps.
- **Tested and measured — 1.5/2.** 139 tests and typecheck pass, including crash-before/after-write, replay, race, rejection and expiry tests and the cross-tenant suite on both adapters. Lost 0.5: cost per job is not measured on fifty dev-branch jobs.
- **Honest reasoning — 1/1.** Limits are labelled honestly in `foundation-memo.md` and `cost-report.md`; the Step 18 decision-log row records Pi Durable and slice A with Ayesha (founder) as who decided.
- **Safety, isolation, privacy and spend — 1.5/2.** Forced row-level security, tenant context from the verified token, cross-tenant tests, signed single-use approvals, idempotency and replay safety, no secrets printed. Lost 0.5: the repo records the $10/month budget but not a provider spending-limit setting.
- **NOTES.md — 1/1.** Starts with the Done when sentence and records what was done, the choices, the grades with evidence, what I'd do differently and the three reflection lines.

## What I'd do differently

- What I'd do differently: i would build the fake adapter and the contract test first and then the door so the door had one clear targe from start

## Decision log

Step 18 row added to `venture/docs/decision-log.md` on 24 December 2026: Pi Durable and slice A, decided by Ayesha (founder).

## Practice

Practice: 9 of 11 (1 D, 2 A, 3 B, 4 A D, 5 B, 6 C, 7 A, 8 A, 9 C, 10 B, 11 C)
Missed: 2 (Domain 4, 4.4, re-read Key concepts), 8 (Domain 4, 4.4, re-read Key concepts)

## Reflection

- What I learned: i learns that writing the failure tests first makes the build clear, 23 tests failed on purpose and then went green one after another
- What was hard, and how I got past it: the hardest part is the crash right after the ledger write , the fake adapter with carsh hooks made it testable without any cloud
- What I will learn next on my own: i will learn how FRL security works in postgress since neon adapter needs it and i have implemented in MCP but wanna learn it better
