# Class 18: Pay down the debt, and the worker platform

**Steps:** [Step 28](../../step-28-pay-down-the-debt/README.md), [Step 29](../../step-29-the-worker-platform/README.md) · **2 meetings of 3 hours** · [week by week](README.md) · [the semester timetable](../semester-edition.md)

**The job.** The Launch stage begins by paying for the speed of the MVP. The close that worked for two shops may scan every transaction, hide an error behind a retry, and have no test for a shop with two bank accounts; at fifty shops each becomes an incident. Your AI audits the product, you triage and sequence the fixes, and you do the first sprint with tests. Then you build the platform above the worker: a control plane for many workers and many companies, a model router that sends a coffee purchase to an economy model but keeps a bank account number on a model your data terms allow, role contracts in code, a public API, and an open-weight model on trial. Before any of it, you write the routing policy yourself. What you learn to check: a model is chosen by cost per successful job, and a route that could send data where it may not go is a failing test.

> This page is your workspace for the class: start here, work down it, and tick the boxes at the end. Every prompt you need today is below, copied from the steps; the step READMEs stay the reference for the reading, the full checklists and anything this page doesn't cover.

**Before class: read in the book** (at home, so class time goes on building). Read the starred lesson at least; the rest are each step's *Learn first* lessons.

⭐ **If you read only one:** [15.7 Checks that block](https://agentfactory.panaversity.org/building-ai-workers/code-review/checks-that-block/), because class 18 pays down the MVP's debt, and checks that block are how you stop it coming back.

- Step 28: Pay Down the Debt: [33.8](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/building-a-durable-ai-worker/when-claude-code-gets-it-wrong/); [34.8 Mistakes, limits and how today's tools realize it](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/workers-delegate-workflows-execute/limits-and-todays-tools/); [35.8](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/when-claude-code-gets-it-wrong/); [15.7 Checks that block](https://agentfactory.panaversity.org/building-ai-workers/code-review/checks-that-block/); [24.3 Regression tests in CI](https://agentfactory.panaversity.org/building-ai-workers/evaluating-ai-workers/checks-and-regression-tests-in-ci/); [19.6 Changing tables that are in use](https://agentfactory.panaversity.org/building-ai-workers/business-data-and-retrieval/changing-the-tables-safely/); [27.6 Diagnosing a misbehaving agent](https://agentfactory.panaversity.org/building-ai-workers/agent-architecture/diagnosing-a-misbehaving-agent/)
- Step 29: The Worker Platform: [Chapter 35. The Worker Platform](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/overview/); [35.1 Three jobs above the worker](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/three-jobs-above-the-worker/); [35.2 How today's tools realize it](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/how-today-s-tools-realize-it/); [35.3 The control plane](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/the-control-plane/); [35.4 Model routing](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/model-routing/); [35.5 The role contract in code](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/the-role-contract-in-code/); [35.6 Context on a budget, and seeing the cost](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/context-and-cost/); [29.4 The binding constraint](https://agentfactory.panaversity.org/building-ai-workers/model-selection-and-cost/the-binding-constraint/); [29.7 Caching](https://agentfactory.panaversity.org/building-ai-workers/model-selection-and-cost/caching-by-how-often-content-changes/); [26.6 Memory per person and company](https://agentfactory.panaversity.org/building-ai-workers/context-engineering/memory-outside-the-window/)

**New words:** **technical debt**, the cost you pay later for shortcuts taken now, such as a query that scans every transaction; **check that blocks**, a CI check that stops a change from merging, such as a failing test or an architecture rule broken; **control plane**, the registry of workers, their versioned definitions, their assignments and the usage charged to each; **model router**, code behind AI Gateway that picks the model for each activity and data class, with fallbacks that never send data where it may not go; **role contract**, what each worker may do, checked in code on every tool call and Workflow start; **cost per successful job**, what a job costs once failed and retried jobs are counted, the number that decides a model.

**By the end of this class, you can:**

- audit the whole product with your AI, triage the findings into fix now, fix in parallel and acceptable debt, and do the first sprint with tests
- build the control plane, the model router behind AI Gateway and role contracts in code, from Part IV's Chapter 35
- open a public API with company keys and signed webhooks, and put an open-weight model on trial by cost per successful job

**Your main decisions:** step 28, what to fix now, in parallel, and which debt to accept (after the evidence); step 29, the routing policy: which model may do each activity and data class (before the build). Each is yours: with every AI app closed, write two real options and your choice in `venture/docs/decision-log.md`, commit a decision marked *before the build* before your AI builds on it, and only then let your co-founder argue the other side ([How every class works](../student-guide.md#how-every-class-works)).

**Have open:** Claude Code (or Codex) on your fork, a new session for each step, GitHub Desktop, `venture/docs/decision-log.md`, a terminal for keys and secrets, the Cloudflare and Neon dashboards and your evidence folders (no names, ever).

**What you'll make** (much of it is finished at home): `venture/product/docs/debt-audit.md` and `debt-plan.md`, the first sprint with tests, checks that block in CI, and the decisions moved into `venture/product/CLAUDE.md`, tagged `step-28-done`; the control plane, the model router with your routing policy, role contracts in code, `/api/v1/` with company API keys, `openapi.json` and signed webhooks such as `close.ready`, and `venture/docs/model-trial.md`, tagged `step-29-done`.

**Start now for later:** Find a referral partner or association for your channel, and make first contact, ready for class 24 (step 41). Real people need weeks of notice; see [Real people take time](../student-guide.md#real-people-take-time-start-early).

## The plan for the 2 meetings

Plan two meetings. The first covers step 28 and ends with the debt plan and its first sprint started. The second, after the sprint, starts the platform with the routing policy written in the room.

**Meeting 1**

| Start | Do | Where |
| --- | --- | --- |
| 0:00 | Recall of the reading, then a 10-minute concept talk | — |
| 0:15 | Start a new session for this step | Step 28, instruction 1 |
| 0:40 | The audit | Step 28, instruction 2 |
| 1:40 | Triage and sequence | Step 28, instruction 3 |
| 2:40 | 🔍 Peer check: a classmate checks your work as a skeptic | Below |
| 2:50 | Check each step with the work-checker skill, then commit and push | Done today when |

**Meeting 2 (after the first sprint)**

| Start | Do | Where |
| --- | --- | --- |
| 0:00 | Status round: what your evidence says since the last meeting | — |
| 0:15 | Start a new session for this step | Step 29, instruction 1 |
| 0:40 | Write the policy | Step 29, instruction 2 |
| 1:40 | Tests first | Step 29, instruction 3 |
| 2:40 | 🔍 Peer check: a classmate checks your work as a skeptic | Below |
| 2:50 | Check each step with the work-checker skill, then commit and push | Done today when |

The times are a plan, not a rule: if a block runs over, finish its checks and move the next block home. A main decision is never moved after your AI: if it runs late, write and commit it at home before you ask your AI anything about it.

## Today, step by step

### Meeting 1

#### Step 28: Pay Down the Debt

Today: instructions 1 to 3, in this order. The [step itself](../../step-28-pay-down-the-debt/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** the close Workflow that worked for two shops may have a query that scans every transaction, a retry that hides an error, and no test for a shop with two bank accounts. At fifty shops, each of those becomes an incident.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks which debt would hurt a customer first. As your **developer**, it audits the code, fixes it in sprints and adds blocking checks. This step doesn't need its **domain expert** role.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 28, and write your "Done when" sentence at the top of `step-28-pay-down-the-debt/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-28-pay-down-the-debt/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. The audit.**

```text
Audit venture/product/ as a senior engineer who must run it at ten times today's customers. Look for brittle parts, expensive shortcuts (queries, model calls, retries), thin test coverage, unsafe migrations, missing limits, and code that drifts from venture/product/CLAUDE.md, and check the mistakes listed in book lessons 33.8, 34.8 and 35.8. For each finding give the file and line, the evidence, and what happens at ten times the load. Write venture/product/docs/debt-audit.md. Don't fix anything.
```

**3. Triage and sequence.** Read every finding. Mark any you think is wrong, and why. Then:

```text
Triage the findings in debt-audit.md that I haven't rejected into fix now, fix in parallel and acceptable debt, with the reason for each, and sequence them across three sprints so that customer work continues. Write venture/product/docs/debt-plan.md. For acceptable debt, give a date to revisit.
```

### Meeting 2 (after the first sprint)

#### Step 29: The Worker Platform

Today: instructions 1 to 3, in this order. The [step itself](../../step-29-the-worker-platform/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** Ledger Desk now runs a categorizing worker, a close worker and an owner-questions worker, for many shops. Categorizing a coffee purchase can go to an economy model; anything with a bank account number stays on a model your data terms allow; and only the close worker may post entries. A bookkeeping firm's own software pulls each shop's closed month through Ledger Desk's API with its company key, and is told by a signed webhook when a month is ready. An open-weight model on Workers AI turns out to categorize as well as the frontier model for a fraction of the cost, so routine categorizing moves to it.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks which rule a worker must never break. As your **developer**, it builds the platform tests first. As your **domain expert**, it turns the expert's review contract into rules the platform can enforce. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 29, and write your "Done when" sentence at the top of `step-29-the-worker-platform/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-29-the-worker-platform/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Write the policy.** In `venture/product/docs/platform-policy.md`, write yourself: each worker's job, tools and allowed data classes; your data classes; and which models each class may go to, from each provider's data terms, including whether an open-weight model may see it and on which host. Add which API scopes each role may hold, and which events a customer may subscribe to.

**3. Tests first.**

```text
Read Chapter 35 and Lab 35, and my platform-policy.md. Write failing tests: a suspended worker takes no assignments; an assignment for company A never runs on a worker instance or memory of company B; a request carrying customer-financial data never goes to a model not allowed for it, even on fallback; a worker calling a tool outside its role contract is refused in code; every assignment has one correlation ID and charges its usage to one worker and one company; an API key for company A gets nothing from company B, a revoked key is refused at once, and a key without a role's scope can't call that tool; a webhook is signed, and a retried delivery is not acted on twice. Show me them failing.
```

### 🔍 Peer check (10 minutes)

Swap seats with a classmate and check their work as a skeptic: read your buddy's routing policy and try to make a request with a bank account number reach a model it doesn't allow; then call their public API with a key from one company for the other's data. Tell each other what you found before you commit; it isn't graded.

## Done today when

Tick each box before you leave. A box you can't tick is the first thing you do at home.

- [ ] Step 28: today's work (instructions 1 to 3) is done, or you know exactly what is left
- [ ] Step 29: today's work (instructions 1 to 3) is done, or you know exactly what is left
- [ ] Your main decision for step 29 (the routing policy: which model may do each activity and data class) is in the decision log, written with every AI app closed and committed before your AI built on it
- [ ] No real person's name, contact details or customer data in any file you changed
- [ ] The work-checker skill has checked each step you worked on (`Use the work-checker skill to check my step NN before I commit.`)
- [ ] Today's work committed and pushed in GitHub Desktop

**Commit before you leave.** Ask the work-checker skill, in your step's session, to check each step you worked on; anything it lists that you finish at home is fine. Then read the whole diff in GitHub Desktop, make one commit for today's work, naming the steps in its summary, and push. You tag a step `step-NN-done` when it is finished, usually at home.

## Home work after class 18

Plan about 20 to 22 hours. This is a heavy class: finish each build first, because the next step builds on it; if you run short, see what to cut first. Short of time? See [what to cut first](../semester-edition.md#your-home-work-budget). Each prompt below is exact: copy it as it is.

**1. Finish the work.** Step 28: instructions 4 to 7, then tag `step-28-done` and push; Step 29: instructions 4 to 9, then tag `step-29-done` and push. In short: Step 28's first sprint, checks that block and decisions written down, the talk-through and the commit, tagged; step 29: build the platform, route and report, open the public API, put an open-weight model on trial, the talk-through and the commit, tagged.

**2. Practice questions,** on their own pages: [step 28](https://panaversity.github.io/learn-ai-native-startup/practice/step-28.html) and [step 29](https://panaversity.github.io/learn-ai-native-startup/practice/step-29.html). Answer each one on your own first, then read the answer and the reasons. At the end, the page gives you the step's `Practice:` and `Missed:` lines for its `NOTES.md` (your score and the domain of each miss), which step 52 gathers. Or practise with the practice-questions skill, in a new session of Claude Code or Codex (or the Claude chat tab with the skill uploaded). It gives you the same lines, and Claude or Codex also answers your questions:

```text
Practice questions for class 18.
```

Want more? The book's own lesson quizzes for the same steps:

```text
Use the practice-questions skill for the book's questions for step 28.
Use the practice-questions skill for the book's questions for step 29.
```

**3. Your notes and reflection.** Fill in each step's `NOTES.md` ([the layout](../notes-template.md)): the "Done when" sentence first, your route and your hours, your Dr. Gilsdorf grades, what the step asks for in it, and your reflection last: what you learned, what was hard and how you got past it, and what you will learn next on your own. Each decision goes in the decision log, not in `NOTES.md`.

**4. Check each step before you commit it,** in that step's session. Fix what it lists, then commit, tag the finished step `step-NN-done` and push in GitHub Desktop:

```text
Use the work-checker skill to check my step 28 before I commit.
Use the work-checker skill to check my step 29 before I commit.
```

**5. Read for the next class:** the lessons under **Before class** on [class 19](class-19.md)'s page.

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex), plus model credit for the router's trial runs and the open-weight model (a few dollars). **Free route:** run the trial on free models through AI Gateway, including an open-weight one, and price paid ones from their price pages.

---

← [Class 17](class-17.md) · [All classes](README.md) · [Class 19](class-19.md) →
