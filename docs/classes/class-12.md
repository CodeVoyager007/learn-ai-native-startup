# Class 12: Workflows execute, and the customer door

**Steps:** [Step 19](../../step-19-workers-delegate-workflows-execute/README.md), [Step 20](../../step-20-the-customer-door/README.md) · **3 hours** · [week by week](README.md) · [the semester timetable](../semester-edition.md)

**The job.** Your customer's work is more than a conversation: it is a business process with fixed steps that must run in order, survive restarts and happen once. For Ledger Desk, a schedule starts each shop's close on the first working day; the Workflow reconciles, posts what matches, waits for the owner and the accountant, and delivers the reports, and if anything restarts halfway, nothing happens twice. In Part B you open the customer door: many companies on one platform, each with its own people and roles, and the company always taken from the signed-in person, never from the model or anything typed. Then the owner can run the books from WhatsApp. What you learn to check: act as another company and try to reach this one's work, and a restart halfway must not repeat a step.

> This page is your workspace for the class: start here, work down it, and tick the boxes at the end. Every prompt you need today is below, copied from the steps; the step READMEs stay the reference for the reading, the full checklists and anything this page doesn't cover.

**Before class: read in the book** (at home, so class time goes on building). Read the starred lesson at least; the rest are each step's *Learn first* lessons.

⭐ **If you read only one:** [34.2 Choosing the right mechanism](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/workers-delegate-workflows-execute/choosing-the-right-mechanism/), because class 12 picks a mechanism for each job, and this lesson is the map: Workflow, Durable Object, Queue or schedule.

- Step 19: Workers Delegate, Workflows Execute: [Chapter 34. Workers Delegate, Workflows Execute](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/workers-delegate-workflows-execute/overview/); [34.1 Two kinds of durability](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/workers-delegate-workflows-execute/two-kinds-of-durability/); [34.2 Choosing the right mechanism](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/workers-delegate-workflows-execute/choosing-the-right-mechanism/); [34.3 How work arrives](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/workers-delegate-workflows-execute/how-work-arrives/); [34.4 Build the reconciliation Workflow](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/workers-delegate-workflows-execute/build-the-reconciliation-workflow/); [34.5 The handoff that can go wrong](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/workers-delegate-workflows-execute/the-handoff-that-can-go-wrong/); [34.6 Approval at two levels](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/workers-delegate-workflows-execute/approval-at-two-levels/); [34.7 Many conversations, one worker](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/workers-delegate-workflows-execute/many-conversations-one-worker/); [27.2 Workflow patterns](https://agentfactory.panaversity.org/building-ai-workers/agent-architecture/workflow-patterns/); [27.3 An orchestrator and its subagents](https://agentfactory.panaversity.org/building-ai-workers/agent-architecture/an-orchestrator-and-its-subagents/)
- Step 20: The Customer Door: [The Part IV overview](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/overview/); [35.5 The role contract in code](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/the-role-contract-in-code/); [18.1 Who is calling?](https://agentfactory.panaversity.org/building-ai-workers/securing-connectors/who-is-calling/); [18.7 What may each person do?](https://agentfactory.panaversity.org/building-ai-workers/securing-connectors/permission-per-tool/); [18.9 How does one connector serve many companies?](https://agentfactory.panaversity.org/building-ai-workers/securing-connectors/what-a-tenant-is/); [18.10 Which company is this request for?](https://agentfactory.panaversity.org/building-ai-workers/securing-connectors/where-the-tenant-comes-from/); [18.14 How does a company come in, change and leave?](https://agentfactory.panaversity.org/building-ai-workers/securing-connectors/a-companys-life/)

**New words:** **Workflow**, a Cloudflare business process with ordered steps that survive restarts, such as the monthly close; **stable process ID**, an ID made from the business facts (the company and the month), so the same process can't start twice; **outbox**, events saved with the change that caused them, then sent by a consumer that accepts each event once; **case file (SSoR)**, an append-only record of everything that happened in one matter, such as one shop's October close; **organization plugin**, Better Auth's support for customer companies, their people, roles and invitations; **tenant module**, the one place that resolves the company and the person from the sign-in, the door's first check on every request.

**By the end of this class, you can:**

- build your business process as a Cloudflare Workflow with a stable process ID, an outbox, signed web events, a schedule and a case file per matter
- add sign-in for customer companies and their people with Better Auth's organization plugin, roles and invitations, with the company always from the sign-in
- open a WhatsApp channel where a linked number acts as its member, and prove with cross-tenant tests that one company can't reach another's work

**Your main decisions:** step 19, which mechanism runs each job: Workflow, Durable Object, Queue or schedule (before the build); step 20, the roles, and what each may do (before the build). Each is yours: with every AI app closed, write two real options and your choice in `venture/docs/decision-log.md`, commit a decision marked *before the build* before your AI builds on it, and only then let your co-founder argue the other side ([How every class works](../student-guide.md#how-every-class-works)).

**Have open:** Claude Code (or Codex) on your fork, a new session for each step, GitHub Desktop, `venture/docs/decision-log.md`, a terminal for keys and secrets, the Cloudflare and Neon dashboards and your evidence folders (no names, ever).

**What you'll make** (much of it is finished at home): `venture/product/` with the monthly-close Workflow (stable process ID, outbox and accept-once consumer, signed webhook, schedule, review inside the Workflow, coordinator with a stop switch, case file per matter) and one process run for real, tagged `step-19-done`; Better Auth with organizations, roles and invitations, every tool and process guarded by the tenant module, approval links, `/api/v1/...`, `/channels/whatsapp` linked by one-time code, and the first cross-tenant tests, tagged `step-20-done`.

**Start now for later:** Approach two or three companies for the pilot, and agree dates and who signs off, ready for class 16 (step 26). Real people need weeks of notice; see [Real people take time](../student-guide.md#real-people-take-time-start-early).

## The plan for the 3 hours

| Start | Do | Where |
| --- | --- | --- |
| 0:00 | Recall of the reading, then a 10-minute concept talk | — |
| 0:15 | Start a new session for this step | Step 19, instruction 1 |
| 0:25 | Choose the mechanism for each job | Step 19, instruction 2 |
| 0:55 | Tests for the handoff, first | Step 19, instruction 3 |
| 1:25 | Start a new session for this step | Step 20, instruction 1 |
| 1:35 | Tests first | Step 20, instruction 2 |
| 2:05 | Add Better Auth | Step 20, instruction 3 |
| 2:40 | 🔍 Peer check: a classmate checks your work as a skeptic | Below |
| 2:50 | Check each step with the work-checker skill, then commit and push | Done today when |

The times are a plan, not a rule: if a block runs over, finish its checks and move the next block home. A main decision is never moved after your AI: if it runs late, write and commit it at home before you ask your AI anything about it.

## Today, step by step

### Step 19: Workers Delegate, Workflows Execute

Today: instructions 1 to 3, in this order. The [step itself](../../step-19-workers-delegate-workflows-execute/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** on the first working day of the month, a schedule starts each shop's close. The Workflow reconciles every account, posts what matches, waits for the owner's answers and the accountant's sign-off, and delivers the reports. If anything restarts halfway, the close continues, and nothing happens twice.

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

### Step 20: The Customer Door

Today: instructions 1 to 3, in this order. The [step itself](../../step-20-the-customer-door/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** each shop is a company on Ledger Desk. Its owner invites their manager as a viewer and their accountant as a reviewer. Nobody at one shop can see another shop's books, however they ask, and neither can the worker acting for them. And the owner can run the books from WhatsApp: a photo of a receipt with "paid Metro Flour 4,250", sent like any message, and the worker records it.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks who should see what, and why. As your **developer**, it adds Better Auth and guards every tool, tests first. As your **domain expert**, it explains who in a client firm may see or approve what. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 20, and write your "Done when" sentence at the top of `step-20-the-customer-door/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-20-the-customer-door/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Tests first.**

```text
Read book lessons 18.9, 18.10 and 35.5. Write failing cross-tenant tests in venture/product/test/tenant/ with two made-up companies: a member of company A can't list, read or approve anything of company B through any route; a request that names company B in its body, a header or a document is refused or ignored; a viewer can't approve; a removed member is refused on the next request; and the worker, asked by a user of A to fetch B's records, can't. Show me them failing.
```

**3. Add Better Auth.**

```text
Read the Better Auth installation and organization plugin docs. Add Better Auth to venture/product/ with its tables in my Neon dev branch, email sign-in, and the organization plugin with roles owner, reviewer and viewer and invitations. Keep secrets in .dev.vars only. Explain each table it creates. Then write the tenant module: one function that resolves user, company and role from the session once per request, re-checks membership in the database, and sets the company on the transaction with set_config. No route, tool or prompt may take a company ID as input.
```

### 🔍 Peer check (10 minutes)

Swap seats with a classmate and check their work as a skeptic: start your buddy's close twice with the same company and month and check one process runs; then sign in as a person from one company and try every tool and endpoint for the other company's work. Tell each other what you found before you commit; it isn't graded.

## Done today when

Tick each box before you leave. A box you can't tick is the first thing you do at home.

- [ ] Step 19: today's work (instructions 1 to 3) is done, or you know exactly what is left
- [ ] Your main decision for step 19 (which mechanism runs each job: Workflow, Durable Object, Queue or schedule) is in the decision log, written with every AI app closed and committed before your AI built on it
- [ ] Step 20: today's work (instructions 1 to 3) is done, or you know exactly what is left
- [ ] Your main decision for step 20 (the roles, and what each may do) is in the decision log, written with every AI app closed and committed before your AI built on it
- [ ] No real person's name, contact details or customer data in any file you changed
- [ ] The work-checker skill has checked each step you worked on (`Use the work-checker skill to check my step NN before I commit.`)
- [ ] Today's work committed and pushed in GitHub Desktop

**Commit before you leave.** Ask the work-checker skill, in your step's session, to check each step you worked on; anything it lists that you finish at home is fine. Then read the whole diff in GitHub Desktop, make one commit for today's work, naming the steps in its summary, and push. You tag a step `step-NN-done` when it is finished, usually at home.

## Home work after class 12

Plan about 20 to 22 hours. This is a heavy class: finish each build first, because the next step builds on it; if you run short, see what to cut first. Short of time? See [what to cut first](../semester-edition.md#your-home-work-budget). Each prompt below is exact: copy it as it is.

**1. Finish the work.** Step 19: instructions 4 to 7, then tag `step-19-done` and push; Step 20: instructions 4 to 8, then tag `step-20-done` and push. In short: Step 19: build the process, run one for real, the talk-through and the commit, tagged; step 20: guard every tool and process, the WhatsApp channel, try to break it yourself, the talk-through and the commit, tagged.

**2. Practice questions,** on their own pages: [step 19](https://panaversity.github.io/learn-ai-native-startup/practice/step-19.html) and [step 20](https://panaversity.github.io/learn-ai-native-startup/practice/step-20.html). Answer each one on your own first, then read the answer and the reasons. At the end, the page gives you the step's `Practice:` and `Missed:` lines for its `NOTES.md` (your score and the domain of each miss), which step 52 gathers. Or practise with the practice-questions skill, in a new session of Claude Code or Codex (or the Claude chat tab with the skill uploaded). It gives you the same lines, and Claude or Codex also answers your questions:

```text
Practice questions for class 12.
```

Want more? The book's own lesson quizzes for the same steps:

```text
Use the practice-questions skill for the book's questions for step 19.
Use the practice-questions skill for the book's questions for step 20.
```

**3. Your notes and reflection.** Fill in each step's `NOTES.md` ([the layout](../notes-template.md)): the "Done when" sentence first, your route and your hours, your Dr. Gilsdorf grades, what the step asks for in it, and your reflection last: what you learned, what was hard and how you got past it, and what you will learn next on your own. Each decision goes in the decision log, not in `NOTES.md`.

**4. Check each step before you commit it,** in that step's session. Fix what it lists, then commit, tag the finished step `step-NN-done` and push in GitHub Desktop:

```text
Use the work-checker skill to check my step 19 before I commit.
Use the work-checker skill to check my step 20 before I commit.
```

**5. Read for the next class:** the lessons under **Before class** on [class 13](class-13.md)'s page.

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex). Workflows, Queues and Cron Triggers on Cloudflare's free plan; WhatsApp's free Cloud API test number. **Free route:** the same, with a free model through AI Gateway.

---

← [Class 11](class-11.md) · [All classes](README.md) · [Class 13](class-13.md) →
