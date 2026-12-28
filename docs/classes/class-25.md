# Class 25: The founder operating system, and the Launch gate

**Steps:** [Step 42](../../step-42-the-founder-operating-system/README.md) · **3 hours** · [week by week](README.md) · [the semester timetable](../semester-edition.md)

**The job.** The last part of the Launch exit test is the hardest for founders: operations that run without you. Every Monday at eight, without you lifting a finger, the founders get a one-page brief: shops closed on time, open exceptions, cost per close, new customers from the channel, and the one number that moved most. Bugs arrive already sorted, and no feature reaches your AI without a spec. You audit your own time, decide what to automate, delegate and keep, and build the cadence, the spec template, the triage tree and the brief. Then you defend the Launch gate with evidence. This is where the one-person unicorn starts to become real. The class ends with the AI-free challenge and Defence 6. What you learn to check: the brief runs when you don't.

> This page is your workspace for the class: start here, work down it, and tick the boxes at the end. Every prompt you need today is below, copied from the steps; the step READMEs stay the reference for the reading, the full checklists and anything this page doesn't cover.

**Before class: read in the book** (at home, so class time goes on building). Read the starred lesson at least; the rest are each step's *Learn first* lessons.

⭐ **If you read only one:** [33.2 Write the spec](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/building-a-durable-ai-worker/write-the-spec/), because class 25 writes a spec template every feature needs before your AI touches it, and this lesson shows what a good spec holds.

- Step 42: The Founder Operating System: [34.3 How work arrives: web events and schedules](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/workers-delegate-workflows-execute/how-work-arrives/); [33.2 Write the spec](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/building-a-durable-ai-worker/write-the-spec/)

**New words:** **founder bottleneck**, work that waits for the founder, so the company moves at the speed of their inbox; **automate, delegate, founder-only**, the three piles every task you handle goes into; **minimum spec**, the template every feature needs before your AI touches it; **triage**, a decision tree that sorts each bug by who it hurts and how badly, without the founder; **metrics brief**, a one-page weekly report from real data that runs on a schedule without you.

**By the end of this class, you can:**

- audit everything you personally handle and sort it into automate, delegate and founder-only
- set a sprint cadence, a minimum spec template, a bug-triage tree and a weekly metrics brief that runs on a schedule without you
- defend the Launch gate, all three parts, with evidence: repeatable growth with known unit economics, production load, and operations that run without you

**Your main decisions:** step 42, what you automate, what you delegate, and what only a founder does (after the evidence). Each is yours: with every AI app closed, write two real options and your choice in `venture/docs/decision-log.md`, commit a decision marked *before the build* before your AI builds on it, and only then let your co-founder argue the other side ([How every class works](../student-guide.md#how-every-class-works)).

**Have open:** Claude Code (or Codex) on your fork, a new session for each step, GitHub Desktop, `venture/docs/decision-log.md`, a terminal for keys and secrets, the Cloudflare and Neon dashboards, your evidence folders (no names, ever) and Stripe's dashboard in test mode.

**What you'll make** (much of it is finished at home): `venture/docs/operations/` with `founder-audit.md`, `cadence.md`, `spec-template.md` and `bug-triage.md`, the scheduled metrics brief in `venture/product/`, and `venture/docs/launch-gate.md` with linked evidence and your decision; the AI-free challenge line and the Defence 6 link in `NOTES.md`, tagged `step-42-done`.

**Start now for later:** Plan the week away with your pilot customers: dates, and who answers while you are away, ready for class 28 (step 46). Real people need weeks of notice; see [Real people take time](../student-guide.md#real-people-take-time-start-early).

## The plan for the 3 hours

| Start | Do | Where |
| --- | --- | --- |
| 0:00 | Recall of the reading, then a 10-minute concept talk | — |
| 0:15 | Start a new session for this step | Step 42, instruction 1 |
| 0:35 | Audit your time | Step 42, instruction 2 |
| 1:25 | Cadence, spec template and triage | Step 42, instruction 3 |
| 2:15 | 🧠 AI-free challenge, every AI app closed | Below |
| 2:35 | 🎙️ Defence rehearsal in pairs | Below |
| 2:50 | Check each step with the work-checker skill, then commit and push | Done today when |

The times are a plan, not a rule: if a block runs over, finish its checks and move the next block home. A main decision is never moved after your AI: if it runs late, write and commit it at home before you ask your AI anything about it.

## Today, step by step

### Step 42: The Founder Operating System

Today: instructions 1 to 3, in this order. The [step itself](../../step-42-the-founder-operating-system/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** every Monday at 8, without you lifting a finger, the founders get a one-page brief: shops closed on time, open exceptions, cost per close, new customers from the channel, and the one number that moved most. Bugs arrive already sorted, and no feature reaches Claude Code (or Codex) without a spec.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks what only you can do. As your **developer**, it builds the brief and the triage that run without you. This step doesn't need its **domain expert** role.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 42, and write your "Done when" sentence at the top of `step-42-the-founder-operating-system/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-42-the-founder-operating-system/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Audit your time.** For two weeks, keep a rough log of everything you handled for the company, outside the repo if it names anyone. Then:

```text
Here is my log of everything I handled for the company over two weeks, anonymized: [paste]. Sort each item into automate, delegate or founder-only, with a reason, and for each automate item say how (a worker, a Workflow, a schedule, a rule). Write venture/docs/operations/founder-audit.md. Challenge anything I've marked founder-only that a written rule could handle.
```

**3. Cadence, spec template and triage.**

```text
Draft venture/docs/operations/cadence.md, spec-template.md (from book lesson 33.2 and my scope's evidence rule, including tenant impact and cost impact) and bug-triage.md (a decision tree from a report to severity, owner and response time, with a cross-tenant leak always at the top). Keep each to a page.
```

### 🧠 AI-free challenge (20 minutes)

With every AI app closed, take last week's metrics brief (yours, or one from the instructor) and write the one decision it should lead to this week, the number that drives it, and one bug from a short list sorted with your triage tree. Write one line in `NOTES.md` under **AI-free challenge**: what you found, and what you couldn't.

### 🎙️ Defence rehearsal

In pairs, take turns with the defence's four parts in your own words ([SUBMITTING, section 10](../../SUBMITTING.md#10-defend-your-project)): it works; one job through the code or one piece of evidence end to end; one isolation, approval or cost decision; one decision you made yourself, and one thing your AI proposed that you changed. Your partner asks one question a grader would. You record the real defence at home, in one take.

## Done today when

Tick each box before you leave. A box you can't tick is the first thing you do at home.

- [ ] Step 42: today's work (instructions 1 to 3) is done, or you know exactly what is left
- [ ] Your AI-free challenge line is in `NOTES.md`
- [ ] You rehearsed your defence, and your partner asked you a grader's question
- [ ] No real person's name, contact details or customer data in any file you changed
- [ ] The work-checker skill has checked each step you worked on (`Use the work-checker skill to check my step NN before I commit.`)
- [ ] Today's work committed and pushed in GitHub Desktop

**Commit before you leave.** Ask the work-checker skill, in your step's session, to check each step you worked on; anything it lists that you finish at home is fine. Then read the whole diff in GitHub Desktop, make one commit for today's work, naming the steps in its summary, and push. You tag a step `step-NN-done` when it is finished, usually at home.

## Home work after class 25

Plan about 4 to 6 hours, plus the defence. Short of time? See [what to cut first](../semester-edition.md#your-home-work-budget). Each prompt below is exact: copy it as it is.

**1. Finish the work.** Step 42: instructions 4 to 7, then tag `step-42-done` and push. In short: The brief that runs without you (watch it run once on its schedule), your decision on what to automate, delegate and keep, defend the gate in `launch-gate.md`, Defence 6 recorded, the talk-through and the commit, tagged `step-42-done`.

**2. Practice questions,** on their own page: [step 42](https://panaversity.github.io/learn-ai-native-startup/practice/step-42.html). Answer each one on your own first, then read the answer and the reasons. At the end, the page gives you the step's `Practice:` and `Missed:` lines for its `NOTES.md` (your score and the domain of each miss), which step 52 gathers. Or practise with the practice-questions skill, in a new session of Claude Code or Codex (or the Claude chat tab with the skill uploaded). It gives you the same lines, and Claude or Codex also answers your questions:

```text
Practice questions for class 25.
```

Want more? The book's own lesson quizzes for the same steps:

```text
Use the practice-questions skill for the book's questions for step 42.
```

**3. Your notes and reflection.** Fill in each step's `NOTES.md` ([the layout](../notes-template.md)): the "Done when" sentence first, your route and your hours, your Dr. Gilsdorf grades, what the step asks for in it, and your reflection last: what you learned, what was hard and how you got past it, and what you will learn next on your own. Each decision goes in the decision log, not in `NOTES.md`.

**4. Check each step before you commit it,** in that step's session. Fix what it lists, then commit, tag the finished step `step-NN-done` and push in GitHub Desktop:

```text
Use the work-checker skill to check my step 42 before I commit.
```

**5. Read for the next class:** the lessons under **Before class** on [class 26](class-26.md)'s page.

**6. Submit milestone 6,** last, once everything above is committed, tagged and pushed: update the form with your fork's URL, `42` as the last step you completed and your product's production URL, and your latest defence video's link ([SUBMITTING, section 8](../../SUBMITTING.md#8-submit-your-work)).

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex). **Free route:** the same; the brief can run on Cron Triggers with a free model.

---

← [Class 24](class-24.md) · [All classes](README.md) · [Class 26](class-26.md) →
