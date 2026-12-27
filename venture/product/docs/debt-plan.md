# Debt plan

Step 28, 27 December 2026. A draft until the founder approves the triage. The findings are in `debt-audit.md`. Customer work goes on: the pilot starts on 4 January 2027.

## Fix now

| Finding | Reason | The test that failed first |
| --- | --- | --- |
| D1 | A bill that nobody can approve | `test/contract/dsor-contract.ts`, "DSOR-REC: approve" and "reject" |
| D2 | Stock the owner thinks is listed | `test/approval-repair.test.ts`, six tests |
| D3 | One stuck call holds a shop's chat | `test/outside-timeouts.test.ts` |
| D4 | It uses up the free plan with no work done | `test/approval-repair.test.ts`, "the alarm" |
| D5 | One wrong command empties the live database | `test/live-guard.test.ts`. The guard is new, so there was nothing to fail first. We gave the tests the live address, and they refused to start |
| D6 | Everything else depends on it | The checks themselves, `.github/workflows/product-checks.yml` |
| D7 | It is part of D6 | `test/tool-selection.test.ts`, "was recorded on the tools as they are now" |
| D21 | A wrong rule in the file every session reads | No test: a text fix. The command is corrected. The commit rule waits for the founder's yes |

## Fix in parallel

| Finding | Reason |
| --- | --- |
| D9, D10 | Before the next change to the database, not before |
| D12, D13 | Before a second shop. The pilot is one shop the founder knows |
| D15 | A rule is enough: change a step of the run only when no run is open. Waiting for the founder's yes, then it goes in `CLAUDE.md` |
| D8, D14 | Cheap, and slow to hurt |
| D19, D20 | Step 30 builds deletion for every store |

## Acceptable debt

| Finding | Why we keep it | Makes it urgent | Look again |
| --- | --- | --- | --- |
| D11 | Each can be done again safely, and none changes stock wrongly | A person reports a lost draft or link | 1 February 2027 |
| D16 | Splitting a file adds risk just before a pilot and helps no shop | A second engineer joins, or one change breaks an unrelated part | 1 March 2027 |
| D17 | They are the tested way out if Pi Durable fails us | The app no longer fits the free plan's size limit | 1 March 2027 |
| D18 | Three people rarely save in the same second | The log shows a save that failed after 12 tries | 1 March 2027 |

## Three sprints

1. **Sprint 1, 27 December:** D1 to D7, and the wrong command in D21. Done in code, not deployed.
2. **Sprint 2, before 4 January:** D12, D13, D14, and the rest of the security list. Customer work: staging, and the pilot's first message.
3. **Sprint 3, 4 to 31 January, beside the pilot:** D8, D9, D10, D19 and D20 (with step 30).

## What sprint 1 changed

- **D1:** the link, the decision, its records and the request are now saved in one database transaction. A lost connection leaves the whole answer, or a link that still works.
- **D2:** the chat notes each decision before it is saved. If the waiting task is gone, or the stock list did not answer, it finishes the bill itself: at once, on a second press of Approve, or within about a minute. It tries for 30 minutes, then writes `decision_not_finished` to the log. A bill is never recorded twice.
- **D3:** 45 seconds for Google, 20 for Meta. A message that ran out of time is marked "unknown" and never sent again.
- **D4:** a chat wakes each minute only while something is unfinished. While a link waits, it wakes once, when the link ends.
- **D5:** the tests refuse the live address, and the code that empties tables moved out of the live app.
- **D6, D7:** the checks run on every push and pull request, with no key. If a tool's text changes, they fail until the tool-choice eval is run again.

No table was changed, so no migration was needed. The new transaction was tested on Neon's `test` branch.
