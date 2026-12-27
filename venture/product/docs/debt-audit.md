# Debt audit

Step 28, 27 December 2026. The code read is commit `6ff053d`, and the line numbers are from that commit.

**What ten times means here.** Today there is no customer, and one pilot shop is planned. Ten times is 10 shops with 3 people each, so 30 chats. Nothing here comes from real use. The load figures are counted from the code.

## Would hurt a customer first

| # | Finding | Where | Evidence | At ten times the load |
| --- | --- | --- | --- | --- |
| D1 | **A half-saved approval.** The link is used up, then up to five records are saved in separate calls (security finding 13) | `src/dsor/door.ts:1523` | A test that loses one write at a time: from write 2 on, the link was used and the bill still waited, with no way to approve it | More approvals, more dropped connections. Each one leaves a bill nobody can approve |
| D2 | **An approved bill that never reaches the stock list** (security finding 14) | `src/slice/slice-worker.ts:758`, `:788` | When the waiting task was gone, or the stock write failed once, the bill stayed "approved" and nothing tried again | The owner believes the stock is listed and gets no expiry warning for it |
| D3 | **A stuck call holds a shop's chat.** Calls to Google and Meta have no time limit | `src/slice/gemini.ts:73`, `src/whatsapp/graph.ts:36`, `:47`, `:53` | With a service that never answers, all three calls were still waiting when the test stopped them | One slow day at Google stops every shop that sent a photo |
| D4 | **Every chat wakes up each minute, for ever**, even with nothing to do | `src/slice/slice-worker.ts:66`, `:427` | After the alarm rang with only a link waiting, the next alarm was a minute away | 1,440 wake-ups a day for each chat. 30 chats make 43,200, and about 70 chats use up Cloudflare's 100,000 free requests a day |
| D5 | **The database tests could empty the live database.** The written command gives them the live address, and the live app holds the code that empties tables | `CLAUDE.md:91`, `src/dsor/native-neon-adapter.ts:595` | `CLAUDE.md` says two opposite things: use `.dev.vars`, and never use it | One wrong command deletes every shop's records |

## Would slow us down, or break quietly

| # | Finding | Where | Evidence | At ten times the load |
| --- | --- | --- | --- | --- |
| D6 | **Nothing stops a broken change.** Tests run only when someone remembers | No `.github/workflows/` | The folder did not exist | More changes, and any of them can break the wall between shops |
| D7 | **The tool-choice check needs a key**, and nobody is told when a tool's text changes after it ran | `scripts/score-tool-selection.mjs:15` | The saved result named no version of the tools | A changed word can send people to the wrong tool |
| D8 | **Finding one request reads all of a shop's requests**, old ones too | `src/dsor/native-neon-adapter.ts:1510`; used in `src/customer/api.ts:117`, `src/tools/list-pending-approvals.ts:41`, `src/slice/slice-worker.ts:348`, `:878` | The query has no filter on status and no limit | It grows with a shop's age, not with the number of shops. After a year every question reads a year of bills |
| D9 | **Database changes have no record.** The script runs every file again when none is named, and never notes which ones ran | `scripts/apply-migration.mjs:14` | No table of applied files. The book, 19.6, asks for one | Three databases (live, test, staging), and no way to see which is behind |
| D10 | **Some changes lock a table in use** | `migrations/0002_expiry_return_run.sql:73`, `migrations/0003_customer_door.sql:14` to `:18` | `ADD CONSTRAINT` without `NOT VALID`, and an `UPDATE` of a whole table | Harmless on empty tables. With real rows, shops wait while it runs |
| D11 | **Other saves in several parts:** a new draft, a new link, an expiry, and the notes after a posting | `src/dsor/door.ts:811`, `:1730`, `:1807`, `:2354` | The same pattern as D1, read but not tested | Each can be done again safely: send the photo again, ask for a new link, or let the repair finish it. The cost is confusion, not wrong stock |
| D12 | **No daily limit for a person**, and no check of the budget before a chat's model call (security finding 19; book 34.8) | `src/whatsapp/inbox-object.ts`, `src/tenant/roles.ts` | Only the monthly run has a cap | One person can use up the day's free model calls for all shops |
| D13 | **Nobody is told when something fails.** Failures are only written to the log | `src/slice/slice-worker.ts:393` | If Meta's token ends, each message is marked "refused" and nothing else happens | Ten shops can go silent before the founder notices |
| D14 | **The chat's own model calls set no time limit** | `src/slice/gemini.ts:16` | We pass no limit and have not tested what the library does by itself | As D3, for text questions |
| D15 | **A deploy can meet a monthly run that is asleep.** The run waits up to 7 days for the owner | `src/expiry-run/workflow.ts` | The book, 34.8: a changed step name or result may not match the saved run. We have no rule for it | Every shop has a run open in the first week of each month |

## Heavy, but not dangerous today

| # | Finding | Where | Evidence | At ten times the load |
| --- | --- | --- | --- | --- |
| D16 | **Two very long files** | `src/dsor/door.ts` (2,823 lines), `src/dsor/native-neon-adapter.ts` (1,792) | One class holds bills, returns and approvals | No slower for a shop. Slower for a second engineer |
| D17 | **Step 16's two trial workers are in the live app** | `src/pi-worker.ts`, `src/sdk-worker.ts` (834 lines) | No route calls them, only tests do. They bring in the whole `@openai/agents` package | Same size at any load, but less room in a free Worker |
| D18 | **Records of one shop are saved one after another**, because each joins one numbered chain | `src/dsor/native-neon-adapter.ts:141` | Two at once pick the same number, and the later one tries again, up to 12 times | Fine for 3 people in a shop. It is per shop, so more shops do not add to it |
| D19 | **Bill photos stay in the chat** (security finding 21) | `src/slice/slice-worker.ts:287` | Saved, never deleted. Up to 5 MB each | 5 GB of free storage holds about 1,000 of the largest photos |
| D20 | **A shop's data is deleted by hand** (security finding 10) | Step 30 | No script covers every store | By hand for ten shops is slow, and one store will be forgotten |
| D21 | **`CLAUDE.md` has drifted** | `CLAUDE.md:91`, `:106` | See D5. It also says the AI never commits, and the founder now asks it to | A new engineer follows the wrong rule |

## The book's lists of common mistakes

Searched for each one in 33.8, 34.8 and 35.8.

| Mistake | Result |
| --- | --- |
| A Pi call that doesn't exist | None. The type check passes |
| A side effect in a tool marked safe | None. The three tools that save something are marked `unsafe` |
| Code that keeps the object awake | **Found: D4** |
| Trusting a signal | None. The answer comes from a signed link, checked against the person signed in, and used once |
| Shared state between chats | None. Two module variables hold test replacements, and the rest never change |
| A process ID made at random | None. It is the company and the month |
| Approval trusted without a check after the wait | None. The role is read again |
| A model call without a budget check | **Found: D12** |
| Code changed during a long run | **Found: D15** |
| A tool that takes the shop from the model | None. No tool has such an input |
| A limit that lives only in the prompt | None found |
| A store forgotten in deletion | **Known: D20** |

## Not checked

No load test was run. The book's items on data regions do not apply yet: there is one model and one region.
