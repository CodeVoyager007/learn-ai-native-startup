Done when: A shop owner can start the monthly expiry run from Claude or ChatGPT, leave, and come back to its status, and nothing starts or gets proposed until they say yes.

Route: Fast track
Hours: about 3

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
- The academy's work checker found nothing missing in this step. Its two complaints about the live connector were Cloudflare blocking its script: a normal client gets the correct 401. Its third, a missing lockfile in `venture/ksor/system/site/`, dates from step 8
- Tool-selection eval: 30 of 30 with `gemini-3.5-flash-lite`, four of them new
- Five safety checks were broken on purpose in a throwaway copy: the role check during the run, the seal's person and shop, the seal's values, the status's shop, and events before the Queue. The tests noticed all five
- Eight older calls to `propose_return` in the step 21 and 22 tests now say yes first. What those tests check did not change

### On the live Worker

Deployed on 27 December 2026 as `130b72c8-25e1-489a-a9f9-64706ab48896`. The version before it is `0830f585-4db2-4464-bcc6-cde6e815135a`.

- **39 of 39 live checks passed** on the live Worker, database and Queue, with five made-up people in two made-up shops. A script played the AI app, once with forms, Tasks and Events and once without. Claude and ChatGPT were tried by hand afterwards; see "Which fallbacks each app needed".
- **The whole path:** asked, said no, said yes, one run started, one draft waiting, event delivered once, draft approved on the signed page, run finished. Stock did not change.
- **Refused:** a viewer and a reviewer starting a run; a viewer asking for the status or the events; another shop using the code, the sealed form or the job ID; a yes for 2 used for 5.
- **Someone without the role:** a run started in the name of a viewer stopped, made no drafts and said why. That person was already a viewer when it started. The change in the middle of a run is covered by the tests, not live.
- **Clean-up:** all the made-up rows and both runs were deleted, and a search of every table found none left. The two runs used Rs 20 of December's Rs 500 safety limit.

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

Tried in the demo shop on 27 December 2026.

| | Claude (`claude.png`) | ChatGPT (`chatgpt.png`) |
| --- | --- | --- |
| The job | Started the run and said to come back later | Showed the run's status: two drafts waiting |
| Asking first | I saw no question, for the run or for the return. It saved the return draft | Asked the question in the chat, no form. I said no, and nothing was saved |
| Fallback used | The status by asking again. How the yes reached the server is not proven; see "Still open" | The status by asking, and the two calls with a code |

So `claude.png` shows the run started but no question, and `chatgpt.png` shows the question. The test draft Claude saved was deleted. Its history entries stay.

## Still open

- Tasks and polled events are built and tested, but on 26 December 2026 neither Claude nor ChatGPT was listed as supporting them. Until they do, people use `get_job_status`.
- ChatGPT takes events by webhook only, which is not built.
- **Claude started a run and saved a return draft without the person seeing a question** (27 December 2026, in the demo shop). The server did not skip the question: nothing in its code saves a draft without a valid yes, so one came back from Claude's side. An old tool list can't explain it either, because a call without a yes gets the question and saves nothing. Most likely Claude got the question and the code, then sent the code back by itself. The other possibility is a form that was accepted without being shown. I did not check how many calls Claude's tool step showed, and the live app keeps no logs, so which one is not proven.
- So in an app without forms, asking first is a request to the AI, not a lock. The server can't prove a person said yes. What still holds: approving happens only on the signed page, and stock did not change.
- The live app does not record whether a yes came from a form or from a code, and its logs are not kept, so a case like this can't be traced afterwards. On step 24's review list, as a fix after the deadline.
- **Before the P-03 pilot starts on 4 January 2027:** a notice that returns are waiting, when the owner opens the app or sends a bill. Not built yet. Today nothing tells them, not even for the run that starts by itself on the 1st.
- **After the deadline:** send `run.finished` only when there is news: nothing needed returning, the run stopped, or drafts closed undecided after 7 days. For now it is sent for every run.
- **After the deadline:** make both questions shorter, with the thing to check first: batch, quantity and stock.
- The WhatsApp token has expired. Until it is renewed, a bill can't arrive by WhatsApp, so only the app can show that notice.
- A run that stopped, or failed, can't be started again in the same month.
- Between two steps of the run there is a moment after the check when someone could still be removed. The check is made as late as possible, not at the exact same instant as the write.
- `propose_return` now refuses an impossible return before asking, so those refusals no longer reach the case file from Claude or ChatGPT.
- The Neon versions of the two new database reads were checked live, not in the skipped tests.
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

### Round 2, after the deploy

Round 2: 8.5/10 (the lowest of the three areas), 27 December 2026.

| Area | Grade | Evidence | What was missing |
| --- | --- | --- | --- |
| Correctness | 8.5 | 39 of 39 live checks, through the real Workflow, Queue and database | Not seen in Claude or ChatGPT |
| Safety, tenant isolation and privacy | 9.5 | Another shop, a viewer and a reviewer were refused on the live Worker | In an app without forms, the server can't prove a person said yes |
| Clarity | 8.5 | These notes say what was and was not tested live | The "Done when" sentence and the co-founder talk |

### Round 3, after both apps and the co-founder talk

Round 3: 8/10 (the lowest of the three areas), 27 December 2026.

| Area | Grade | Evidence | What was missing |
| --- | --- | --- | --- |
| Correctness | 8.5 | The run, its status and the question were tried in the real apps. ChatGPT asked and a no saved nothing | Claude started a run and saved a draft with no question seen |
| Safety, tenant isolation and privacy | 8 | Approving stayed on the signed page, and stock did not change | Without forms, the question is not a lock, and a yes can't be traced. On step 24's list |
| Clarity | 9 | Answers, score, reflection and decision log rows are in, and what isn't proven is said | Four small changes are decided but not built |

## Co-founder talk

**1. How should the owner find out that returns are waiting?** Today they have to ask in the chat, and nothing tells them about the run on the 1st. Options: A. they ask, as today; B. a WhatsApp message when drafts are ready; C. a notice when they open the app or send a bill.

My answer: "C for now, because the WhatsApp token is dead today and a notice when the owner opens the app or sends a bill works for P-03 on Jan 4. B (WhatsApp message) comes after I renew the token."

**2. Is `run.finished` noise?** The AI's challenge: when the owner approves the last draft the run finishes, and they already know that. Options: A. keep it for every run; B. send it only when there is news; C. drop it.

My answer: "B, because the owner already knows when they approve the last draft. A message only helps when nothing needed returning, the run stopped, or drafts closed undecided after 7 days. Build it after the deadline; for now keep run.finished and note this in Still open."

**3. Is the question before a run too easy to click through?** The AI's challenge: yes, because the owner has just typed the same request. Options: A. keep both questions; B. make both shorter, with the thing to check first; C. for returns, type the quantity again.

My answer: "B, because the owner should see what they're checking first (batch, quantity, stock). C looks strong but today Claude answered the question itself, so retyping wouldn't stop an AI. Build after the deadline."

## Practice questions

Practice: 5 of 10 (1 B, 2 A, 3 A, 4 C, 5 A C, 6 A, 7 A, 8 C, 9 A, 10 A)

Missed: 2 (Domain 4, 4.10, re-read Key concepts), 5 (Domain 4, 4.10, re-read Key concepts), 6 (Domain 4, 4.10, re-read Key concepts), 8 (Domain 4, 4.10, re-read Key concepts), 9 (Domain 4, 4.10, re-read Key concepts)

Second try, after seeing the answers, so it doesn't replace the score above: 8 of 10 (1 B, 2 A, 3 A, 4 C, 5 B C, 6 D, 7 A, 8 D, 9 C, 10 D). Missed: 2 and 10.

## What I'd do differently

Check which features Claude and ChatGPT support before designing the step.

## Reflection

- What I learned: Just asking before doing something does not keep it safe. In Claude, the AI said "yes" for me, so the real check must happen on the signed page.
- What was hard: Neither Claude nor ChatGPT can fully do tasks yet. I had to build backup plans and test them in both apps.
- What I'll learn next: Figuring out how to message an owner who closed the chat. I will start with WhatsApp once my token is updated.
