# Long work in the chat (step 23)

## The founder's design, 26 December 2026

In the founder's own words, written before anything was built:

- The long job is the monthly expiry run: it checks every batch, works out money at risk and drafts returns. It can take minutes, so the owner starts it and comes back.
- The owner most needs to know when returns are waiting for them, and when the run finished.
- Can't be undone: starting a run (it sends drafts and uses AI budget) and proposing a return to a distributor. Before each, ask: "Start this month's expiry run for [shop]? It uses part of your Rs 500 budget." and "Send a return request for [medicine] to [distributor] for [shop]?"

Also decided the same day: approving stays on the signed page, and the two events are `returns.waiting_for_you` and `run.finished`.

## How it was built

Written by Claude Code from the design above.

| Part | An app with the feature | Any other app |
| --- | --- | --- |
| Follow the run | An MCP Task: `start_expiry_run` returns a handle, `tasks/get` gives the status and then the result | `start_expiry_run` returns the same handle as a `jobId`, and `get_job_status` gives the same status |
| Hear about it | `events/poll` for `returns.waiting_for_you` and `run.finished` | The run's status on the bill screen and in its text version, or `get_job_status` |
| Say yes first | A form from the server, answered by the person | Two calls: the first returns the question and a code, the second must carry the code |

- **The job** is step 19's Workflow. One run per shop per month: starting again gives back the same handle.
- **Who may:** only the owner starts a run. The owner and a reviewer see its status and events, as with the return drafts. A viewer is refused. Another shop gets the same answer as for a job that does not exist.
- **Events** are served only after the Queue has delivered them. Each holds the job ID and one short sentence, never a medicine, price, distributor or shop name.
- **The yes** is sealed with a key made from the existing approval key. It works for one person, shop, tool and set of values, for 10 minutes. The role is checked again when the yes comes back.
- **During the run**, the Workflow checks in the database that the person who started it still may, before it records its decision and again before it saves drafts. If not, it stops, makes no drafts and says why. The monthly schedule was started by nobody, so it checks the shop's owner instead.
- **Asked first:** `start_expiry_run` and `propose_return`. Approving stays on the signed page, so no tool approves.

### Words added to the founder's questions

The founder's questions are used as written, with the quantity and batch added to the second. On 27 December 2026 the founder changed "your Rs 500 budget" in the first to "the Rs 500 monthly safety limit". Each is followed by what the product really does today:

| Question | Added after it | Why |
| --- | --- | --- |
| Start this month's expiry run…? | "It prepares return drafts for you to decide on. Nothing goes to a distributor." | The run sends nothing outside the shop |
| Send a return request…? | "This saves a draft that must be approved on its signed page. Nothing goes to the distributor yet, and stock does not change." | `propose_return` saves a draft only |

- **The budget:** a run counts Rs 10 against the Rs 500 a month safety cap. It uses no AI model today, so no AI money is spent. The cap covers all shops together, not each shop.
- **Money at risk:** the run drafts returns with quantities and prices. The total at risk comes from `get_stock_value_at_risk`, not from the run.
- **The distributor's name** is on the bill, so only someone who may see bills reads it in the question. A viewer sees "its distributor". So does everyone when no recorded bill names one.

## What each app supports

Checked on 26 December 2026 in the official pages and the [client matrix](https://modelcontextprotocol.io/extensions/client-matrix), which the community keeps.

| | Claude (web and Desktop) | ChatGPT |
| --- | --- | --- |
| Tasks | Not listed | Not listed |
| Events | Not listed | Webhook only. Ours are poll only |
| Asking with a form | Yes on Pro, Max and Ultra; still rolling out to Team and Enterprise | Not confirmed |
| So we expect | A form, then `get_job_status` | The two calls, then `get_job_status` |

What each app really did is in the step's `NOTES.md`.

## Limits to say out loud

- **The two calls depend on the AI app being honest.** The server cannot see whether a person said yes, only that the same app came back with the code. On 27 December 2026 Claude started a run and saved a return draft without the person seeing the question; see the step's `NOTES.md`. That is why nothing asked this way approves anything or changes stock.
- **No webhook events**, so ChatGPT cannot be told when a run finishes. The person has to ask.
- **A task cannot be cancelled** from the chat.
- **A stopped run is not started again in the same month**, because the month has one run. The next one starts on the 1st.
