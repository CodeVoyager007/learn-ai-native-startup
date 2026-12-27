# Class 21: Production ready

**Steps:** [Step 35](../../step-35-production-ready/README.md) · **3 hours** · [week by week](README.md) · [the semester timetable](../semester-edition.md)

**The job.** The Launch stage's exit test includes a product that can handle production workloads. On the first working day of the month every shop's close starts at once; if Ledger Desk can't handle ten times today's shops on that morning, or can't tell you within minutes that closes are stuck, it isn't ready for growth. You decide the service levels you promise before you measure, load-test at ten times the pilot with the cost estimated and capped first, alert on what customers would feel, restore a backup and check it, and run an incident drill from a runbook. The class ends the hardening milestone with the AI-free challenge and Defence 5. What you learn to check: a backup you haven't restored isn't a backup.

> This page is your workspace for the class: start here, work down it, and tick the boxes at the end. Every prompt you need today is below, copied from the steps; the step READMEs stay the reference for the reading, the full checklists and anything this page doesn't cover.

**Before class: read in the book** (at home, so class time goes on building). Read the starred lesson at least; the rest are each step's *Learn first* lessons.

⭐ **If you read only one:** [30.6 One change, three environments](https://agentfactory.panaversity.org/building-ai-workers/shipping-claude-applications/one-change-three-environments/), because class 21 holds production load, and this lesson shows how one change moves safely through three environments.

- Step 35: Production Ready: [Chapter 30. Shipping Claude applications](https://agentfactory.panaversity.org/building-ai-workers/shipping-claude-applications/overview/); [30.4 Errors by class](https://agentfactory.panaversity.org/building-ai-workers/shipping-claude-applications/errors-by-class/); [30.6 One change, three environments](https://agentfactory.panaversity.org/building-ai-workers/shipping-claude-applications/one-change-three-environments/); [30.7 Claude in CI and the release pipeline](https://agentfactory.panaversity.org/building-ai-workers/shipping-claude-applications/claude-in-ci/); [33.9 Limits, and how today's tools realize it](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/building-a-durable-ai-worker/limits-and-todays-tools/)

**New words:** **load test**, running the product at a multiple of real volume, here ten times the pilot, to find what breaks first; **service level**, a promise about a job customers care about, such as closes finished by the fifth working day, with its measure; **symptom alert**, an alert on what a customer would feel (closes stuck), not on a cause (CPU high); **restore drill**, restoring a backup to a Neon branch and checking it, so you know the backup works; **runbook**, the written steps for an incident, so whoever is on call can act without the founder.

**By the end of this class, you can:**

- load-test at ten times your pilot's volume, capped and estimated first, and tie traces and logs together with the correlation ID
- set service levels for the jobs customers care about, alert on symptoms, restore a backup and check it, and run an incident drill from your runbook
- defend the hardening milestone in five minutes: it works, one job through its trace, one isolation or approval decision, one decision you made

**Your main decisions:** step 35, the service levels you promise, and what pages you (before the build). Each is yours: with every AI app closed, write two real options and your choice in `venture/docs/decision-log.md`, commit a decision marked *before the build* before your AI builds on it, and only then let your co-founder argue the other side ([How every class works](../student-guide.md#how-every-class-works)).

**Have open:** Claude Code (or Codex) on your fork, a new session for each step, GitHub Desktop, `venture/docs/decision-log.md`, a terminal for keys and secrets, the Cloudflare and Neon dashboards and your evidence folders (no names, ever).

**What you'll make** (much of it is finished at home): `venture/product/test/load/` and `docs/load-report.md`, `venture/product/docs/service-levels.md`, alerts on symptoms, `docs/restore-drill.md`, `venture/product/docs/runbook.md`, `docs/incident-drill.md` and a status page; your service levels as your decision in the decision log; the AI-free challenge line and the Defence 5 link in `NOTES.md`, tagged `step-35-done`.

## The plan for the 3 hours

| Start | Do | Where |
| --- | --- | --- |
| 0:00 | Recall of the reading, then a 10-minute concept talk | — |
| 0:15 | Start a new session for this step | Step 35, instruction 1 |
| 0:35 | Load test | Step 35, instruction 2 |
| 1:25 | Traces, service levels and alerts | Step 35, instruction 3 |
| 2:15 | 🧠 AI-free challenge, every AI app closed | Below |
| 2:35 | 🎙️ Defence rehearsal in pairs | Below |
| 2:50 | Check each step with the work-checker skill, then commit and push | Done today when |

The times are a plan, not a rule: if a block runs over, finish its checks and move the next block home. A main decision is never moved after your AI: if it runs late, write and commit it at home before you ask your AI anything about it.

## Today, step by step

### Step 35: Production Ready

Today: instructions 1 to 3, in this order. The [step itself](../../step-35-production-ready/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** on the first working day of the month, every shop's close starts at once. If Ledger Desk can't handle ten times today's shops on that morning, or can't tell you within minutes that closes are stuck, it isn't ready for growth.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks what would wake you at night. As your **developer**, it load tests, adds traces and alerts, and runs the restore drill. As your **domain expert**, it says which hours and deadlines matter most to customers in your field. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 35, and write your "Done when" sentence at the top of `step-35-production-ready/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-35-production-ready/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Load test.**

```text
Read the Workers limits and book lesson 33.9. Write a load test in venture/product/test/load/ that runs ten times my pilot's monthly volume on staging, with made-up companies, including the busiest moment (for Ledger Desk, every close starting at once). Tell me its expected model cost first and set a budget cap; ask me before running it. After it runs, write docs/load-report.md: what held, what broke first, with traces, and a fix for each break.
```

**3. Traces, service levels and alerts.**

```text
Read the OpenTelemetry JavaScript docs and Workers observability. Tie traces and logs together with the correlation ID, as OpenTelemetry traces, across the Worker, Durable Objects, Workflows, the MCP server and AI Gateway, with no customer content in any log line. Help me write venture/product/docs/service-levels.md: two or three service levels for jobs my customers care about, measured from usage rows, and alerts on symptoms only. Show me one job followed end to end from its correlation ID.
```

### 🧠 AI-free challenge (20 minutes)

With every AI app closed, read a short incident log and trace extract from the instructor (closes stuck on the first working day) and write, from your runbook, the first three things you check and the symptom alert that should have fired. Write one line in `NOTES.md` under **AI-free challenge**: what you found, and what you couldn't.

### 🎙️ Defence rehearsal

In pairs, take turns with the defence's four parts in your own words ([SUBMITTING, section 10](../../SUBMITTING.md#10-defend-your-project)): it works; one job through the code or one piece of evidence end to end; one isolation, approval or cost decision; one decision you made yourself, and one thing your AI proposed that you changed. Your partner asks one question a grader would. You record the real defence at home, in one take.

## Done today when

Tick each box before you leave. A box you can't tick is the first thing you do at home.

- [ ] Step 35: today's work (instructions 1 to 3) is done, or you know exactly what is left
- [ ] Your main decision for step 35 (the service levels you promise, and what pages you) is in the decision log, written with every AI app closed and committed before your AI built on it
- [ ] Your AI-free challenge line is in `NOTES.md`
- [ ] You rehearsed your defence, and your partner asked you a grader's question
- [ ] No real person's name, contact details or customer data in any file you changed
- [ ] The work-checker skill has checked each step you worked on (`Use the work-checker skill to check my step NN before I commit.`)
- [ ] Today's work committed and pushed in GitHub Desktop

**Commit before you leave.** Ask the work-checker skill, in your step's session, to check each step you worked on; anything it lists that you finish at home is fine. Then read the whole diff in GitHub Desktop, make one commit for today's work, naming the steps in its summary, and push. You tag a step `step-NN-done` when it is finished, usually at home.

## Home work after class 21

Plan about 6 to 8 hours, plus the defence. Short of time? See [what to cut first](../semester-edition.md#your-home-work-budget). Each prompt below is exact: copy it as it is.

**1. Finish the work.** Step 35: instructions 4 to 7, then tag `step-35-done` and push. In short: Restore and drill, the runbook and the incident drill, Defence 5 recorded, the talk-through and the commit, tagged `step-35-done`.

**2. Practice questions,** on their own page: [step 35](https://panaversity.github.io/learn-ai-native-startup/practice/step-35.html). Answer each one on your own first, then read the answer and the reasons. At the end, the page gives you the step's `Practice:` and `Missed:` lines for its `NOTES.md` (your score and the domain of each miss), which step 52 gathers. Or practise with the practice-questions skill, in a new session of Claude Code or Codex (or the Claude chat tab with the skill uploaded). It gives you the same lines, and Claude or Codex also answers your questions:

```text
Practice questions for class 21.
```

Want more? The book's own lesson quizzes for the same steps:

```text
Use the practice-questions skill for the book's questions for step 35.
```

**3. Your notes and reflection.** Fill in each step's `NOTES.md` ([the layout](../notes-template.md)): the "Done when" sentence first, your route and your hours, your Dr. Gilsdorf grades, what the step asks for in it, and your reflection last: what you learned, what was hard and how you got past it, and what you will learn next on your own. Each decision goes in the decision log, not in `NOTES.md`.

**4. Check each step before you commit it,** in that step's session. Fix what it lists, then commit, tag the finished step `step-NN-done` and push in GitHub Desktop:

```text
Use the work-checker skill to check my step 35 before I commit.
```

**5. Read for the next class:** the lessons under **Before class** on [class 22](class-22.md)'s page.

**6. Submit milestone 5,** last, once everything above is committed, tagged and pushed: update the form with your fork's URL, `35` as the last step you completed and your product's production URL, and your latest defence video's link ([SUBMITTING, section 8](../../SUBMITTING.md#8-submit-your-work)).

**As an FDE:** Your runbook and service levels are what a client's operations team takes over at handover. Check that someone who has never met you could follow them.

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex), plus model credit for the load test, estimated and capped first. **Free route:** load-test with recorded model answers for the model step, and say which part of the load you couldn't test for free.

---

← [Class 20](class-20.md) · [All classes](README.md) · [Class 22](class-22.md) →
