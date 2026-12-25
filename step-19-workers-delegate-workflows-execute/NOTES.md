Done when: the monthly expiry return run works as a Cloudflare Workflow with a stable ID per company and month, never starts twice, waits for the owner's review, keeps an append-only case file, and one full run for a made-up company has finished on the dev branch with its step history saved.

Route: Fast track
Hours: in class 0 · at home 9 · with real people 0 · total 9

# Step 19 notes: Workers Delegate, Workflows Execute

Every company, shop, medicine and distributor here is made up.

## What I did

On the 1st of each month, the run checks each shop's stock, prepares a draft return for each distributor (batches expired or expiring within 30 days), waits up to 7 days for the owner's review, and closes. It is internal only: it sends nothing to a distributor and does not change stock.

The code is in `venture/product/src/expiry-run/`.

| Part | What it does | File |
| --- | --- | --- |
| Workflow | One run per company and month, with each step's result saved | `workflow.ts`, `prepare.ts` |
| Stable ID | Our records keep `company:<id>:expiry-return:<yyyy-mm>`. Cloudflare IDs allow only letters, digits, `-` and `_`, so it gets an underscore version | `starter.ts`, `workflow-id.ts` |
| Schedule | Cron `0 0 1 * *` UTC, which is 5am on the 1st in Karachi | `schedule.ts` |
| Outbox and Queue | An event is saved in the same transaction as its change, sent to a Queue, and accepted once by event ID | `outbox.ts`, `neon-run-store.ts` |
| Case file (SSoR) | One matter per shop per month, append-only. The server assigns the origin, and a correction adds a new record | `case-file.ts`, `migrations/0002_expiry_return_run.sql` |
| Owner review | Fresh 24-hour links in each chat. Authority and stock are checked again on approval, and a changed draft is rebuilt | `owner-review.ts`, `http.ts` |
| Distributor webhook | Signature checked and accepted once. **Simulated**: no real distributor sends it | `webhook.ts`, `http.ts` |
| Coordinator | A Durable Object holding the budget, a lock per company and month, and the stop switch | `coordinator.ts`, `coordinator-object.ts` |
| Stop command | Founder only, started with `cf`, with no web address | `admin-workflow.ts` |

I also changed step 18 code: it used to mark an old case record as superseded by editing it. Now nothing edits a case record, and the database refuses an update.

**How to run it**, from `venture/product`: `npm test` and `npm run typecheck`. `scripts/demo-run.mjs` adds the made-up shop (`seed`), prints review links (`links`) and prints the case file (`case`).

## Test results

| Check | Result |
| --- | --- |
| `npm test` at the time of the real run (no database) | 159 passed, 42 skipped (the Neon tests) |
| `npm test` after the restart fix | 161 passed, 42 skipped |
| `npm test` after the check before expiry | 162 passed, 42 skipped |
| Neon tests on the dev branch | all 42 have passed, across two runs |
| Migration `0002_expiry_return_run.sql` on the dev branch | applied; all 22 tables have forced row-level security |
| `npm run typecheck` and `cf build` | clean |

**The two Neon runs:** the first gave 41 of 42. The failure was a wrong expectation in a test: the real store refused a cross-company change with an error, and the test expected `false`. After the test was corrected, that file passed 13 of 13. The other 29 had passed in the first run. After the check before expiry, the 13 store tests ran on Neon again and passed. That emptied the dev branch, so the made-up shop was added again for the 1 January Cron run; the real run's records are kept in `case-file.json`.

### Checklist items and the tests that prove them

| Checklist item | Test |
| --- | --- |
| A restart between "started" and "written down" never starts the run twice | `step19-handoff.test.ts`, test 1 |
| Web events are signature-checked and accepted once | `step19-handoff.test.ts`, tests 2 and 3; `step19-run.test.ts`, "records a signed distributor confirmation once..." |
| The stop switch stops new work but lets a running step finish | `step19-handoff.test.ts`, test 4; `step19-coordinator.test.ts`; `step19-admin.test.ts` |
| A review that never comes ends as `expired_unreviewed` | `step19-handoff.test.ts`, test 5; `step19-run.test.ts` |
| The server assigns the origin, and corrections supersede | `contract/run-store-contract.ts` |
| The decision is recorded before the drafts | `step19-review.test.ts` |
| A new worker with no chat history resumes from the case file | `contract/run-store-contract.ts` |
| Outside text is stored as reported data and never acted on | `step19-outbox.test.ts` |
| Tenant isolation: one company's event cannot change another's run | `step19-outbox.test.ts`, `step19-run.test.ts`, `contract/run-store-contract.ts` |

## The real run

Run on 25 December 2026, on the deployed Worker and the Neon dev branch, for the made-up `demo-company`.

- Step history: [workflow.png](workflow.png)
- Final case file, 9 records: [case-file.json](case-file.json)

| Time (UTC) | What happened |
| --- | --- |
| 04:14 | The run was started by hand and prepared two drafts |
| 04:21 | I approved DEMO-S02 and rejected DEMO-OLD on the review page. **The run finished for the first time** |
| 04:29 | The run was restarted from the dashboard's Restart button. This erased the first step history, and the run waited for a review that had already happened |
| 04:39 | It was woken by hand with the `owner-review` event (sent by Claude Code at my request) and **finished as `reviewed`: 2 drafts, 1 approved** |

So `workflow.png` shows the second pass (04:29 to 04:39), while `case-file.json` keeps the original times. The restart added nothing to the case file and changed neither decision.

The stop switch was also tried on the live Worker: stop, resume and status all completed.

**What this run did not test:** the live Cron (the run was started by hand), the live distributor webhook, and starting a run while the stop switch is on. Local tests cover all three.

## Two bugs the real run found

**1. `--params` or `--body`.** The first stop command failed. `cf workflows instances create --params '{...}'` sends the JSON as text, but the Workflow needs an object. It refused the text before doing anything, so nothing was stopped. The fix was to use `--body '{"params":{...}}'`, and `scripts/demo-run.mjs` now prints that form.

**2. A restarted run waited forever.** After a restart, the run waited for a review even though both drafts were already decided, so no decision was left to wake it. It would have ended after 7 days as `expired_unreviewed`, which was wrong. Now the run checks the saved drafts first: if all are decided it finishes with the right result, and if one is still open it waits. The new test failed before the fix and passes now. **The fix was deployed on 25 December 2026, version `b9cbc4a6`.**

## Still open

- [ ] Rare timing gap (found in Gilsdorf round 1): if a draft is rebuilt at the exact moment the run closes, the run could end as `reviewed` with that draft still open. No test covers it yet.

## Co-founder talk (instruction 6)

**Part 1: my weakest mechanism choice, the Queue.** Claude argued for dropping it: if Neon is down for about 2.5 minutes, the wake-up goes to a dead-letter queue that nothing reads, and the run would end as `expired_unreviewed` although the owner had answered. The cost is Rs 0 with or without the Queue.

- **My decision:** keep the Queue for now, and check the saved drafts before a run is marked expired.
- **Why:** rewriting working code isn't worth it with one pilot shop, but an owner who answered should never be marked unreviewed.
- **Result:** built with a failing test first (`step19-run.test.ts`, "never marks an owner who answered as unreviewed..."). Deployed on 25 December 2026, version `8d63d88a`.
- **Risk I accept:** after a lost wake-up, the run still waits out its 7 days, and nothing alerts me.

**Part 2: where a customer could lose money.** We walked the distributor confirmation from webhook to case record.

- **My worry:** the distributor says Rs 270 but pays less, and the owner trusts the reported number and never checks the real credit note.
- **Test that covers it:** none. The tests only prove that the amount is stored as `reported` and that outside text can't trigger an action.
- **My decision:** set a rule now and build it later. The amount is never shown as plain "confirmed"; it says "distributor says Rs X, not checked" and asks for the amount on the real credit note. Whoever first shows it writes that test first.
- **Why:** no owner sees the amount yet, and building for a message no real distributor sends breaks my scope rule, but the rule protects owners the day we show it.

## Dr. Gilsdorf rounds

Round 1: 8.5/10, graded by Claude Code on 25 December 2026.

| Area | Grade | Evidence | What was missing |
| --- | --- | --- | --- |
| Correctness | 8.5 | 162 tests pass and typecheck is clean; one real run finished ([workflow.png](workflow.png)) | The rare timing gap under "Still open"; Cron and the webhook have not run live |
| Safety, tenant isolation and privacy | 8.5 | Cross-company tests pass, row-level security is forced, and the step folder scan found no secrets or personal details | Nobody is alerted when an event reaches the dead-letter queue; no test covers an underpaid credit |
| Clarity | 9 | Each checklist item names its test, and the limits are written down | The practice score was still blank when this was graded (since added) |

The step passes at 7. The course aims for 9.5 in each area, so the gaps are listed here.

## What I'd do differently
Test a restart on purpose before calling the run done.

## Decision log

Six step 19 rows in `venture/docs/decision-log.md`, all decided by me (founder).

- **24 December 2026:** the mechanism for each job; approval records only and does not change stock; the Rs 500 a month and Rs 10 a run safety cap; the founder-only stop switch.
- **25 December 2026:** keep the Queue and check the drafts before expiry; the rule for showing a reported credit amount.

## Practice

Practice: 11 of 12 (1 A, 2 D, 3 C, 4 B C, 5 D, 6 B, 7 A, 8 C, 9 D, 10 A, 11 C, 12 D)
Missed: 11 (Domain 4, 4.5, re-read What you will build)

## Reflection

- What I learned: The real deploy taught me more in one hour than the local tests did all night.
  Keeping approval as a record only, with no stock change, made it safe to test on a live system.
- What was hard, and how I got past it: Tools don't always behave like their docs, so I checked one small command and the real error before running the whole plan.
- What I will learn next on my own: How to set up alerts so a lost event or a stuck run tells me right away.
