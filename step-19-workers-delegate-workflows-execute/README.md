# Step 19: Workers Delegate, Workflows Execute

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts your next unfinished step by itself (or type `Teach me step 19` for this one) and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

Your customer's work is more than a conversation. It is a business process with fixed steps that must run in order, survive restarts and happen exactly once: for Ledger Desk, the monthly close. In this step you build that process as a Cloudflare Workflow, started by the worker with a stable process ID. You add a signed endpoint for web events and a schedule, an outbox and a consumer that accepts each event once, a review that waits inside the Workflow, and a coordinator object per worker that holds its budget, its locks and a stop switch.

> 🚀 **For your venture:** on the first working day of the month, a schedule starts each shop's close. The Workflow reconciles every account, posts what matches, waits for the owner's answers and the accountant's sign-off, and delivers the reports. If anything restarts halfway, the close continues, and nothing happens twice.

> 🎓 **In a class?** This step is part of **class 12 of 31**, with step 20. Open the [class 12 workspace](../docs/classes/class-12.md) for the day's plan and prompts. In class: instructions 1 to 3. At home: instructions 4 to 7, the practice questions and `NOTES.md`. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

> 🔁 **Chose another foundation in step 16?** Do this step's work on your chosen foundation, and keep every test below: they check behaviour, not the library. See [the reference stack and your stack](../step-16-choose-the-foundation/#why-this-technology-for-a-startup-a-harness-and-a-durable-home-for-it).

**Time:** about 11 hours.

## Learn first

- [Chapter 34. Workers Delegate, Workflows Execute](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/workers-delegate-workflows-execute/overview/), all of it: [34.1 Two kinds of durability](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/workers-delegate-workflows-execute/two-kinds-of-durability/), [34.2 Choosing the right mechanism](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/workers-delegate-workflows-execute/choosing-the-right-mechanism/), [34.3 How work arrives](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/workers-delegate-workflows-execute/how-work-arrives/), [34.4 Build the reconciliation Workflow](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/workers-delegate-workflows-execute/build-the-reconciliation-workflow/), [34.5 The handoff that can go wrong](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/workers-delegate-workflows-execute/the-handoff-that-can-go-wrong/), [34.6 Approval at two levels](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/workers-delegate-workflows-execute/approval-at-two-levels/) and [34.7 Many conversations, one worker](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/workers-delegate-workflows-execute/many-conversations-one-worker/).
- [Lab 34](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/workers-delegate-workflows-execute/lab/). The book builds a month-end reconciliation, close to Ledger Desk's close.
- [27.2 Workflow patterns](https://agentfactory.panaversity.org/building-ai-workers/agent-architecture/workflow-patterns/) and [27.3 An orchestrator and its subagents](https://agentfactory.panaversity.org/building-ai-workers/agent-architecture/an-orchestrator-and-its-subagents/). When fixed steps beat an agent's judgment.

**Official docs:**

- [Cloudflare Workflows](https://developers.cloudflare.com/workflows/). Steps, retries, sleeps and waiting for events.
- [Cron Triggers](https://developers.cloudflare.com/workers/configuration/cron-triggers/). Schedules.
- [SSoR, the State System of Record](https://github.com/panaversity/ssor). The design of the governed case file, the third of the book's records beside KSoR and DSoR. It is at the idea stage, with no specification or code yet, so you build a small version of its core rules yourself.
- [Cloudflare Queues](https://developers.cloudflare.com/queues/). Delivery at least once, and why consumers must accept each message once.

## Why this step matters

A model's judgment is valuable for the unclear parts of the work. For the fixed parts (reconcile, post, wait, deliver), you want steps that run the same way every time, and a record of which ran. The worker decides; the Workflow executes. Getting the handoff between them right is what keeps a restart from closing a month twice.

## Why this technology for a startup: Workflows, schedules and an outbox

- **What it is.** A Workflow is a durable, step-by-step process: each step's result is saved, failed steps retry, and the process can sleep or wait for an event for days. A Cron Trigger starts work on a schedule. An outbox records "this must happen" in the same transaction as the change that caused it.
- **Why a founder uses it.** Most of a services company's work is a process with deadlines, and customers judge you by whether it finishes, once, on time.
- **What it solves.** Processes that stop halfway, run twice, or depend on someone remembering.
- **Alternatives.** Doing it all in the worker's conversation (fragile and costly), or a queue and your own state machine (more code to get right).

## What you will learn

- Choose between a Durable Object, a Workflow, a Queue and a schedule for each job
- Build a business process as a Workflow with a stable ID, so starting it twice starts it once
- Accept web events with a signature check, and each event only once
- Wait for a review inside a Workflow
- Hold budget, locks and a stop switch per worker in a coordinator object

## What you will build

In `venture/product/`:

- Your main business process as a Workflow (for Ledger Desk, `MonthlyClose`: reconcile each account, post matches, collect exceptions, wait for the owner's answers, wait for the accountant's sign-off, deliver the reports), started by the worker with the ID `company:<companyId>:close:<yyyy-mm>`.
- The **case file** (the book's SSoR), following the core rules of the [SSoR design](https://github.com/panaversity/ssor): a `matters` table (one row per matter, for Ledger Desk one shop's month) and an append-only `case_records` table under forced row-level security. Each record is something that happened (an email received, a DSoR action's evidence, by its ID), a claim about the matter ("waiting on the owner since Tuesday"), or a decision with what the worker read and the KSoR document versions it relied on, written **before** the worker acts. Records are never edited: a correction is a new record that supersedes the old one. Each carries two times (when it was true, and when you recorded it) and an **origin** your server assigns, never the writer: *observed* (from the system that is the authority), *confirmed* (by a person with the authority), *reported* (from anyone else, such as an email) or *inferred* (by a model). The Workflow runs the timers and retries; the case file only records them. A new worker, with no chat history, can pick the matter up from the case file alone; the review screen shows it, and step 33's audit replays it.
- A signed web-event endpoint (for Ledger Desk, a bank-feed or payments webhook, simulated) and a Cron Trigger that starts each company's process on schedule.
- An outbox table in Neon written in the same transaction as the change, and a consumer that accepts each event once.
- A review that waits inside the Workflow with `waitForEvent`, and approvals at two levels (the worker's and the process's), as in 34.6.
- A coordinator Durable Object per worker, holding its budget, a lock per company and period, and a stop switch that halts new work.

## Key concepts

- **Workflow**: A durable process of steps, each saved, retried and resumable.
- **Stable process ID**: An ID built from the company and period, so a second start finds the first.
- **Outbox**: A table that records an event in the same transaction as the change, so neither happens without the other.
- **Accept once**: A consumer that recognizes an event it has already handled.
- **Coordinator**: One Durable Object per worker for budget, locks and a stop switch.
- **Case file (SSoR)**: The governed, append-only record of one matter: where it stands, how it got there, and the evidence for each step.
- **Origin**: How far to trust a claim in the case file: observed, confirmed, reported or inferred, assigned by your server, never by the writer.

## Outline

1. Two kinds of durability
2. The right mechanism for each job
3. The process as a Workflow
4. Web events and schedules
5. The handoff that can go wrong
6. A review inside the Workflow
7. A coordinator per worker

## Prerequisites

- [Step 18](../step-18-build-the-durable-worker/)

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** Write the failure tests for the handoff before any Workflow code.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks which job must never be left to a model. As your **developer**, it builds the workflow tests first and runs one process for real. As your **domain expert**, it maps the steps of the real process and the hand-offs between people. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 19, and write your "Done when" sentence at the top of `step-19-workers-delegate-workflows-execute/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-19-workers-delegate-workflows-execute/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Choose the mechanism for each job.** Decide first, yourself: for each piece of work in your slice, write in `venture/docs/decision-log.md` whether it belongs in the worker's Durable Object, a Workflow, a Queue or a schedule, and why. Then let your co-founder challenge it.

```text
Read book lessons 34.1 and 34.2, my spec and my choices in venture/docs/decision-log.md. Don't make the choices for me: for each piece of work, say whether you would put it somewhere else and why, and ask me about the one you disagree with most, one question at a time. I decide. Then add my final choices to venture/product/CLAUDE.md as an architecture decision. Don't write code yet.
```

**3. Tests for the handoff, first.**

```text
Read book lesson 34.5. Write failing tests for: a restart between "Workflow started" and "start recorded" never starts the process twice; the same web event delivered twice is accepted once; an event with a bad signature is refused; the stop switch stops new work but lets a running step finish; a review that never comes ends the process with a clear state. Use recorded answers and made-up data. Show me them failing.
```

**4. Build the process.**

```text
Read book lesson 34.4 and Lab 34, and the Workflows docs. Build my main business process [MonthlyClose] as a Workflow, started by the worker with the ID company:<companyId>:close:<yyyy-mm>, with each step's result saved and a waitForEvent for the reviews. Add the signed web-event endpoint, the Cron Trigger, the outbox written in the same transaction as the change, and a consumer that accepts each event once. Then the case file, following the SSoR design: a matters table and an append-only case_records table (episodes, claims and decisions, each with two times and an origin my server assigns: observed, confirmed, reported or inferred), corrections as new records that supersede old ones, each decision recorded before the action with the KSoR versions it relied on, and DSoR evidence referenced by its ID, never retyped. Add a test that a new worker with no chat history resumes the matter correctly from the case file. Then the coordinator object per worker with a budget, a lock per company and period, and a stop switch. Run the tests after each part.
```

**5. Run one process for real.** On the dev branch, run one full process for a made-up company, approve as the reviewer, and save the Workflow's step history as `workflow.png` in your step folder.

**6. Talk it through with your co-founder.** Defend your mechanisms, then find where a customer could lose money. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
Pick the mechanism choice in my architecture decision you think is weakest, and argue for the alternative as well as you can, with our own numbers (cost, delay, and what happens on a crash). I decide whether to keep or change it. Then walk me through one business process from webhook to finished record, and ask me where a customer could lose money if it went wrong. For each place I name, show me the test that covers it, or say that none does. Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md, with who decided.
```

**7. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let Claude improve the work in rounds. Then, in GitHub Desktop, read the whole diff (no secrets, no personal details, no customer data), commit it as `step-19: <what you did>`, tag it `step-19-done` in **History**, and click **Push origin**.

## Testing targets

- The handoff tests pass, including the restart test
- One full process run on the dev branch, with its step history

## Practice questions

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-19.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Twelve questions written like the exam's, each at another startup's moment of decision. The first six are on two shared cases: read the case, and look for the fact or the constraint that decides each question. The other six stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 19` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: Containers at the port

> Sejuk Gate, a startup in Klang, Malaysia, handles chilled food that arrives in containers. Its customers are importers. One importer gets up to thirty containers a month, and often several on one ship. The same container comes back to the port a few times a year. The port gives each landing an arrival number, and never uses a number twice.
>
> When a container lands, the worker starts a release process. It reads the temperatures from the container's sensor service and compares them with the importer's rules. Then the importer's quality manager signs, and the warehouse gets the release. The sensor service is the authority on temperatures. The quality manager decides about the release, and about nothing else.
>
> **Constraints**
>
> 1. By law, only the quality manager may sign. They are sometimes away for two days.
> 2. After 20 hours, a container has to leave its place at the port. Until then, the process can book cold storage, where the food stays good for two weeks.

**1.** The schedule and a clerk may both start the release of the same landing. What should the process ID be built from? *Choose one.*

- **A.** The importer and the calendar month
- **B.** The importer and the container's number
- **C.** The importer and the arrival number
- **D.** The importer and the ship's voyage number

**2.** It is 18 hours after a landing, and the release still has no signature. What should the process do? *Choose one.*

- **A.** Book cold storage, and go on waiting for the manager
- **B.** Pass the request on to the importer's director
- **C.** Remind the manager, and leave the container in place
- **D.** End as expired, and start again when the manager is back

**3.** The quality manager is signed in and writes to the worker: "The food was below 4 degrees all the way." Which origin should the server give this record in the case file? *Choose one.*

- **A.** Confirmed, as the manager's own word
- **B.** Reported, as from any other person
- **C.** Observed, as a reading of the temperature
- **D.** Inferred, as the worker read it in a text

#### Case 2: Buses for three schools

> Darb Bus, a startup in Zarqa, Jordan, serves companies that run school buses. Each has an AI worker, with 60 dinars a month to spend.
>
> In the chat, the worker deals with drivers' claims, such as a parking fee. When a claim is in order, the worker wants to pay it, and the bus company's owner says yes or no through a signed link. That is one payment, and nothing follows it. The answer often takes two days, and the saved conversation can sleep that long.
>
> At the end of a term, one Workflow for each school counts the trips and writes a report. The school's board signs it, and then the invoice goes out. A report reserves 8 dinars of the budget and uses 6. The rest goes back when it is written, about a day later.
>
> **Constraints**
>
> 1. A board meets once a month, and it signs the exact report that it was sent.
> 2. The stop switch halts all that the worker sends or pays. The owner presses it only when a report has counted trips wrongly.
> 3. A report with less than its full 8 dinars stops in the middle. All reports must go to the boards by the last day of the month.

**4.** Where should a driver's claim wait for the owner's yes or no? *Choose one.*

- **A.** In the worker's conversation, as a tool call that waits
- **B.** In its own Workflow, with a step that waits for an event
- **C.** In a queue, which tries the payment until it is allowed
- **D.** In the school's Workflow, beside the board's signature

**5.** It is the morning of 30 May. The coordinator of one bus company shows this, and now the report for school C asks to start:

```text
spent this month       36
reserved, school A      8   (started this morning)
reserved, school B      8   (started this morning)
```

What should the coordinator do with the request for school C? *Choose one.*

- **A.** Hold it until one of the other reports is written
- **B.** Keep it for the next month, with its new budget
- **C.** Start it now, with half of its share for safety
- **D.** Start it now, with its full share of the budget

**6.** On Monday, the owner pressed the stop switch because of the report for school B. On Tuesday, school B's board signs that report, and the signature reaches the waiting Workflow. What should the Workflow do? *Choose one.*

- **A.** End the run, and ask the board to sign a corrected report
- **B.** Send the invoice, as the run began before the stop
- **C.** Keep the signature, and send the invoice once the stop ends
- **D.** Send the invoice, and tell the owner that it went out

#### Single questions

**7.** A bakery chain's orders are in Neon. When somebody changes an order, a line must be added to a history table in the same database. An order without its line, or a line without its change, is not allowed. How should the founder build it? *Choose one.*

- **A.** An outbox, and a consumer that writes the history
- **B.** One transaction that writes the change and the line
- **C.** A Workflow, with a step for each of the two writes
- **D.** The change first, and then the line in a second call

**8.** Scales at a recycling yard send an event for each load. A consumer adds the kilos to a total in Neon. Some events arrive twice, and some arrive an hour late, after newer ones. Which TWO rules keep the total right? *Choose two.*

- **A.** Skip an event that is older than the last one
- **B.** Save the event's ID after the total, in a second call
- **C.** Add a late event like any other, if its ID is new
- **D.** Save the event's ID and the new total in one transaction

**9.** On 5 May, a worker recorded in a case file that a roof has been leaking since 3 May. The tenant had said so. On 9 May, a surveyor finds that the leak began on 20 April. Each record has two times: when it was true, and when it was recorded. What should the worker write? *Choose one.*

- **A.** A new record: true from 20 April, recorded on 9 May
- **B.** A new record: true from 9 May, recorded on 9 May
- **C.** A new record: true from 20 April, recorded on 5 May
- **D.** The old record, with 3 May changed to 20 April

**10.** Exhibit: a Workflow that pays a landlord's repair bills.

| Step | Status | Attempts |
| --- | --- | --- |
| read_bills | done | 1 |
| match_repairs | done | 3 |
| pay_bills | running | 2 (attempt 1: no answer from the bank) |
| send_report | not started | 0 |

What should the founder check first? *Choose one.*

- **A.** If the match is right, as it needed three attempts
- **B.** If the bills must be read again before they are paid
- **C.** If both attempts to pay send the bank the same key
- **D.** If the time limit for the bank's answer is too short

**11.** A worker handles claims for a tool rental firm. A claim over $500 needs the owner's yes. The owner's link shows the recorded decision, with the rule that it used. The governed door gives an evidence ID when an action has ended. In which order do the steps run: (1) the owner says yes; (2) the worker records its decision; (3) the door pays the claim; (4) the case file gets the evidence ID? *Choose one.*

- **A.** 1, 2, 3, 4
- **B.** 2, 3, 1, 4
- **C.** 2, 1, 4, 3
- **D.** 2, 1, 3, 4

**12.** A ticket shop saves the one-time codes that customers use to sign in. Once a night, a Cron Trigger should delete all codes that are no longer valid. That is one short query for the whole table, and it does no harm if it runs twice. If a night is missed, the next one deletes more. How should the founder build it? *Choose one.*

- **A.** The handler starts one Workflow for each company
- **B.** The handler runs the query itself, and ends
- **C.** The handler puts a message for each code on a queue
- **D.** The handler asks a coordinator object for a lock first

### Answers

<details>
<summary>Open the answers only after you have answered all twelve</summary>

**1. C.** Each landing is one process, and its arrival number is never used again. So a second start finds the first, and no other landing is mistaken for it. (A) fits a process that each company runs once a month. Here an importer has up to thirty landings a month, and all but the first would be taken for repeats. (B) works until the same container lands again. Then the new landing finds the old process. (D) mixes up containers of one importer that come on the same ship. *Domain 4, Building Universal AI Applications (4.5 Business Processes on Workflows, Queues and Cron Triggers).* Re-read: [Key concepts](#key-concepts)

**2. A.** Only the manager may sign (constraint 1), so the signature can't come from anyone else. Cold storage protects the food (constraint 2), and a Workflow can wait for days. (B) is a good way out when a second person has the right to decide. The law gives it to the manager alone. (C) does nothing about the place at the port, which is lost two hours later. (D) throws away the finished steps, and the container still has no place to go. *Domain 4, Building Universal AI Applications (4.5 Business Processes on Workflows, Queues and Cron Triggers).* Re-read: [Why this technology for a startup: Workflows, schedules and an outbox](#why-this-technology-for-a-startup-workflows-schedules-and-an-outbox)

**3. B.** A person confirms only what they have the authority to say. For temperatures that is the sensor service, so here the manager is one more person who reports. (A) is right for the manager's decision about the release. The manager has no authority over temperatures. (C) is for data that comes from the authority itself, here the sensor service. (D) is for something that a model concluded. The manager wrote this sentence, and nobody had to conclude it. *Domain 4, Building Universal AI Applications (4.6 The Three Governed Records).* Re-read: [What you will build](#what-you-will-build)

**4. A.** The owner approves one action that the worker wants to take, and no other step follows. That approval belongs to the worker, and a waiting tool call can last for days. (B) is right for an approval that is one stage of a longer process. Here it adds a process around a single payment. (C) asks the same question again and again, and uses up its retries long before the owner answers. (D) ties the claim to a report that has nothing to do with it, and that is written only at the end of a term. *Domain 4, Building Universal AI Applications (4.5 Business Processes on Workflows, Queues and Cron Triggers).* Re-read: [What you will build](#what-you-will-build)

**5. D.** 36 spent and 16 reserved make 52, so 8 of the 60 dinars are free. That is just what a report needs, and one that starts now is ready on 31 May. (A) is right when less than 8 dinars are free. Here it would lose a day, and the report would be ready on 1 June (constraint 3). (B) is right when no money can be found this month. It would miss the last day (constraint 3). (C) keeps some money back, but the report then stops in the middle (constraint 3). *Domain 4, Building Universal AI Applications (4.5 Business Processes on Workflows, Queues and Cron Triggers).* Re-read: [Key concepts](#key-concepts)

**6. A.** The owner stopped the worker because this report is wrong (constraint 2). The board signed the exact report that it was sent (constraint 1), so its signature doesn't cover a corrected one. (B) treats the start of the run as a right to act later. The switch halts every new step, and only a step that is already running may finish. (C) saves a month, and is right when the stop has nothing to do with the report. Here it would send an invoice for trips that were counted wrongly. (D) acts first and reports later, while the worker is stopped. *Domain 4, Building Universal AI Applications (4.5 Business Processes on Workflows, Queues and Cron Triggers).* Re-read: [What you will build](#what-you-will-build)

**7. B.** Both rows are in one database, so one transaction writes both or neither. (A) is the answer when an event has to leave the database, for a queue or another service. Here nothing leaves it. (C) finishes both in the end, but between the steps there is a change without its line. (D) leaves the same gap, and after a crash the line never comes. *Domain 4, Building Universal AI Applications (4.5 Business Processes on Workflows, Queues and Cron Triggers).* Re-read: [Key concepts](#key-concepts)

**8. C, D.** A late load is still a load, and the ID shows if it was counted. With the ID and the total in one transaction, no crash can separate them. (A) is right for a value that only the newest event decides, such as a temperature. Here it loses kilos. (B) is nearly right. But after a crash between the two calls, the event comes again and is added twice. *Domain 4, Building Universal AI Applications (4.5 Business Processes on Workflows, Queues and Cron Triggers).* Re-read: [Key concepts](#key-concepts)

**9. A.** The leak began on 20 April, and the company has known it since 9 May. The new record replaces the old one, which stays readable. (B) mixes up the day of the finding with the start of the leak. (C) makes it look as if the company had known the truth four days earlier. (D) hides what the company believed until 9 May, and records are never edited. *Domain 4, Building Universal AI Applications (4.6 The Three Governed Records).* Re-read: [What you will build](#what-you-will-build)

**10. C.** No answer doesn't mean no payment. The bank may have paid in attempt 1, and only the same key stops a second payment. (A) isn't urgent. A retry is normal, and the step ended well. (B) isn't needed, because the result of a finished step is saved. (D) may be true, and it can wait. A longer limit doesn't help with the payment that is already on its way. *Domain 4, Building Universal AI Applications (4.5 Business Processes on Workflows, Queues and Cron Triggers).* Re-read: [What you will learn](#what-you-will-learn)

**11. D.** The owner can only say yes to a decision that is already recorded, and the evidence exists only after the payment. (A) asks for a yes before the owner can see what was decided, and by which rule. (B) is the order for a claim under $500 that somebody looks at later. This one needs the yes first. (C) writes down an ID that the door hasn't given yet. *Domain 4, Building Universal AI Applications (4.6 The Three Governed Records).* Re-read: [What you will build](#what-you-will-build)

**12. B.** The whole job is one second of work that can be repeated safely, so there is nothing to save, retry or lock. (A) is right for long work that each company needs done by itself, such as a nightly import. (C) spreads many separate pieces of work. One query does this at once. (D) protects work that must not run twice. This may. *Domain 4, Building Universal AI Applications (4.5 Business Processes on Workflows, Queues and Cron Triggers).* Re-read: [What you will learn](#what-you-will-learn)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-19-workers-delegate-workflows-execute/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] Your main business process runs as a Workflow with a stable ID built from the company and period
- [ ] Each matter has an append-only case file (SSoR): every record has an origin assigned by the server and two times, corrections supersede rather than edit, and every decision was recorded before its action
- [ ] A test proves a new worker with no chat history resumes a matter correctly from its case file, and that text from an email is stored as reported data, never followed as an instruction
- [ ] A test proves that a restart between "started" and "written down" never starts the process twice
- [ ] Web events are signature-checked and accepted once, with tests
- [ ] The coordinator holds a budget, locks and a stop switch, with a test for the stop switch
- [ ] Tenant isolation: the process ID, the lock and every event carry the company, and a test proves an event for one company can't start or change another company's process
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** this step's main decision is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the step's main decision is yours, made before your AI argued the other side
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-19-done` and pushed

## References

- [Chapter 34](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/workers-delegate-workflows-execute/overview/)
- [Lab 34](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/workers-delegate-workflows-execute/lab/)
- [Cloudflare Workflows](https://developers.cloudflare.com/workflows/)

---

← [Step 18: Build the Durable Worker](../step-18-build-the-durable-worker/) · [Roadmap](../README.md#roadmap) · [Step 20: The Customer Door](../step-20-the-customer-door/) →
