Done when: (my own sentence, to write)

Route: Fast track
Hours: (to fill in)

# Step 23 notes: Long Work in the Chat

Every company, person, number and bill in the tests is made up.

## What was built (in `venture/product/`)

| Part | File |
| --- | --- |
| My design, how it was built, and what each app supports | `docs/long-work.md` |
| Start the run, and ask how it is going | `src/tools/expiry-run-job.ts` |
| The status, used by both and by the bill screen | `src/expiry-run/job-status.ts` |
| Tasks and events | `src/mcp/long-work.ts` |
| Asking first, with a form or two calls | `src/mcp/confirm.ts` |
| The check during the run | `src/expiry-run/prepare.ts`, `src/expiry-run/workflow.ts` |
| Tests | `test/long-work/` |

No new package, service, secret or database table.

## Test results, 27 December 2026

- Tests first: 23 of the 24 new tests failed on the old code. The other checks that the monthly schedule still works, which was already true
- After the build: 273 server tests and 13 browser tests pass. 50 are skipped: the Neon tests, which empty the database the live app uses
- Typecheck and local build: clean
- Tool-selection eval: 30 of 30 with `gemini-3.5-flash-lite`, four of them new
- Five safety checks were broken on purpose in a throwaway copy: the role check during the run, the seal's person and shop, the seal's values, the status's shop, and events before the Queue. The tests noticed all five
- Eight older calls to `propose_return` in the step 21 and 22 tests now say yes first. What those tests check did not change

### Checklist items and the tests that prove them

| Checklist item | Test |
| --- | --- |
| A Task backed by the Workflow, with a status tool | `jobs.test.ts`, "returns a task handle at once, reports the same status both ways, and gives the result at the end"; "gives an app without Tasks an ordinary answer with the same handle, and never starts a second run" |
| Events through a Queue, no contents, same company only | `events.test.ts`, "delivers each event once, after the Queue, with IDs and a short summary only, and to no other shop" |
| Confirmation, sealed state, replay and expiry | `confirm.test.ts`, "refuses a sealed state from another person, another shop, other arguments, another tool, a changed one, or after expiry" |
| Two-call fallback | "returns a code first, and acts only when the same request comes back with it"; "refuses the code from another person or shop, for other arguments, made up, or after expiry" |
| Removed or demoted during the run | `authority.test.ts`, "stops with a clear reason when they were removed…" (two cases) and "…demoted…" |
| Tenant isolation | `jobs.test.ts`, "hides a job from another shop and from a viewer, exactly as if it did not exist" |

## Which fallbacks each app needed

(To fill in after trying both apps.)

## Still open

- Tasks and polled events are built and tested, but on 26 December 2026 neither Claude nor ChatGPT was listed as supporting them. Until they do, people use `get_job_status`.
- ChatGPT takes events by webhook only, which is not built.
- In an app without forms, the server can't prove a person said yes. It only knows the app came back with the code.
- A run that stopped, or failed, can't be started again in the same month.
- Between two steps of the run there is a moment after the check when someone could still be removed. The check is made as late as possible, not at the exact same instant as the write.
- `propose_return` now refuses an impossible return before asking, so those refusals no longer reach the case file from Claude or ChatGPT.
- The Neon versions of the two new database reads are checked live, not in the skipped tests.
- From step 22, before the P-03 pilot starts on 4 January 2027: "Approve anyway?" and the "Checked" ticks.
- There is still no staging Worker, so a deploy reaches the live app at once.

## Dr. Gilsdorf rounds

Graded by Claude Code, which also wrote the code, so this is not an independent review.

### Round 1, before the deploy

Round 1: 8/10 (the lowest of the three areas), 27 December 2026.

| Area | Grade | Evidence | What was missing |
| --- | --- | --- | --- |
| Correctness | 8 | 273 server tests, 13 browser tests, 30 of 30 on tool selection | Never run on the live database, or in Claude or ChatGPT |
| Safety, tenant isolation and privacy | 9 | Five safety checks broken on purpose, all noticed | No live check that another shop is refused |
| Clarity | 8.5 | Every checklist item names its test; what the apps don't support is written down | The "Done when" sentence and the co-founder talk |

## Co-founder talk

(To do.)

## Practice questions

(To do.)

## What I'd do differently

(Mine to write.)

## Reflection

(Mine to write.)
