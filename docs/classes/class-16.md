# Class 16: Measure before launch, then first users

**Steps:** [Step 25](../../step-25-measure-before-launch/README.md), [Step 26](../../step-26-first-users/README.md) · **2 meetings of 3 hours** · [week by week](README.md) · [the semester timetable](../semester-edition.md)

**The job.** Before your first user arrives, you decide what success would look like, so you can't fool yourself afterwards. For Ledger Desk, "activated" might mean a shop's first month closed and signed, and a false positive is twenty sign-ups that never connect a bank feed. You write the targets, add usage rows with one correlation ID per job, and ready the Sean Ellis survey. Then real customers use your product. You deploy to production on your own accounts and run a pilot with at least two shops, so the walls between tenants are tested for real, each with a named sponsor and a contract of success. You rehearse that contract conversation in class, then hold it for real. The pilot runs for weeks, at home: you read each week's feedback before your AI does, and log each iteration cycle. What you learn to check: the targets are committed before the first user's numbers exist.

> This page is your workspace for the class: start here, work down it, and tick the boxes at the end. Every prompt you need today is below, copied from the steps; the step READMEs stay the reference for the reading, the full checklists and anything this page doesn't cover.

**Before class: read in the book** (at home, so class time goes on building). Read the starred lesson at least; the rest are each step's *Learn first* lessons.

⭐ **If you read only one:** [24.6 Metrics you can defend](https://agentfactory.panaversity.org/building-ai-workers/evaluating-ai-workers/metrics-you-can-defend/), because class 16 writes the numbers that would show real fit, and this lesson is about metrics you can defend afterwards.

- Step 25: Measure Before Launch: [35.6 Context on a budget, and seeing the cost](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/context-and-cost/); [36.8 Measuring improvement](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-self-improvement-platform/measuring-improvement/); [24.6 Metrics you can defend](https://agentfactory.panaversity.org/building-ai-workers/evaluating-ai-workers/metrics-you-can-defend/); [29.6 Reading a usage report](https://agentfactory.panaversity.org/building-ai-workers/model-selection-and-cost/reading-a-usage-report/)
- Step 26: First Users: [33.7 Deploy and read the bill](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/building-a-durable-ai-worker/deploy-and-read-the-bill/); [Starting an AI-native services firm](https://agentfactory.panaversity.org/from-skills-to-income/starting-an-ai-native-services-firm/)

**New words:** **activation**, the moment a customer first gets the result they came for, such as a shop's first month closed and signed; **retention**, customers still using the product at Day 7, Day 30 and Day 60; **false positive**, a number that looks like fit and isn't: sign-ups without activation, praise without use, revenue from a friend; **correlation ID**, one ID per job, carried through every log, trace and usage row, so one job can be followed end to end; **verified autonomy rate**, how often the worker's work was accepted without a person correcting it; **contract of success**, a one-page agreement with the pilot's sponsor: what result, by when, measured how, and at what price after the pilot.

**By the end of this class, you can:**

- write the targets that would show real product-market fit, and what each false positive would look like, before any user arrives
- add usage rows with a correlation ID, a first verified autonomy rate, a weekly report and the Sean Ellis survey
- deploy to production and run a pilot with at least two customer companies, each with a named sponsor and a contract of success, through at least three iteration cycles

**Your main decisions:** step 25, the targets that would show real fit, and what a false positive looks like (before the build); step 26, each pilot's contract of success (before the build). Each is yours: with every AI app closed, write two real options and your choice in `venture/docs/decision-log.md`, commit a decision marked *before the build* before your AI builds on it, and only then let your co-founder argue the other side ([How every class works](../student-guide.md#how-every-class-works)).

**Have open:** Claude Code (or Codex) on your fork, a new session for each step, GitHub Desktop, `venture/docs/decision-log.md`, a terminal for keys and secrets, the Cloudflare and Neon dashboards and your evidence folders (no names, ever).

**What you'll make** (much of it is finished at home): `venture/docs/metrics.md` (targets and false positives), usage rows and correlation IDs in `venture/product/`, the weekly report query and baseline, and `venture/docs/sean-ellis-survey.md`, tagged `step-25-done`; `venture/product/docs/deploy.md`, `venture/docs/onboarding.md`, `venture/evidence/pilots/` with each contract of success (no personal details) and `week-NN.md` for at least three iteration cycles, tagged `step-26-done`.

## The plan for the 2 meetings

Plan two meetings, at least. The first covers step 25 and step 26 up to the contract of success, rehearsed in the room and then agreed with each sponsor. The second, after your first two or three iteration cycles (two to four weeks later), reads the weekly reports together, checks both pilot companies against your step 25 targets, and plans the remaining cycles. The pilot itself runs at home, three to eight weeks in all.

**Meeting 1**

| Start | Do | Where |
| --- | --- | --- |
| 0:00 | Recall of the reading, then a 10-minute concept talk | — |
| 0:15 | Start a new session for this step | Step 25, instruction 1 |
| 0:25 | Write the targets | Step 25, instruction 2 |
| 0:55 | Usage rows and correlation IDs | Step 25, instruction 3 |
| 1:25 | 🎭 Client role-play, just before the decision it informs | Below |
| 1:35 | Start a new session for this step | Step 26, instruction 1 |
| 1:45 | Deploy to production | Step 26, instruction 2 |
| 2:15 | Agree the contracts of success | Step 26, instruction 3 |
| 2:40 | 🔍 Peer check: a classmate checks your work as a skeptic | Below |
| 2:50 | Check each step with the work-checker skill, then commit and push | Done today when |

**Meeting 2 (after two or three iteration cycles, two to four weeks later)**

| Start | Do | Where |
| --- | --- | --- |
| 0:00 | Status round: what your evidence says since the last meeting | — |
| 0:15 | Each week | Step 26, instruction 5 |
| 2:40 | 🔍 Peer check: a classmate checks your work as a skeptic | Below |
| 2:50 | Check each step with the work-checker skill, then commit and push | Done today when |

The times are a plan, not a rule: if a block runs over, finish its checks and move the next block home. A main decision is never moved after your AI: if it runs late, write and commit it at home before you ask your AI anything about it.

## Today, step by step

### Meeting 1

#### Step 25: Measure Before Launch

Today: instructions 1 to 3, in this order. The [step itself](../../step-25-measure-before-launch/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** for Ledger Desk, "activated" might mean a shop's first month closed and signed; "retained" means it is still closing with you at Day 30 and Day 60; and a false positive is twenty sign-ups that never connect a bank feed.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks which number would make you change course. As your **developer**, it builds the usage rows, the report and the survey. As your **domain expert**, it says which outcome a professional in the field would measure. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 25, and write your "Done when" sentence at the top of `step-25-measure-before-launch/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-25-measure-before-launch/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Write the targets.**

```text
Read the playbook's MVP-stage advice on measurement as I describe it, book lesson 24.6, and venture/docs/idea-gate.md. Help me draft venture/docs/metrics.md: a definition and target for activation, Day 7 and Day 30 retention, revenue and referral for my product, each with what a false positive would look like. Challenge any target that is too easy to hit. Date it today.
```

Commit `metrics.md` on its own now.

**3. Usage rows and correlation IDs.**

```text
Read book lesson 35.6. Add a usage table to venture/product/ (company, job, correlation ID, kind of work, model, tokens in and out, cost, review minutes, accepted or corrected) under forced row-level security, written by the worker and the Workflow for every job. Generate one correlation ID per job and carry it through the worker, the Workflow, the MCP server and every log line. Write tests: every job writes exactly one usage row per model call, and a company can only read its own rows.
```

#### Step 26: First Users

Today: instructions 1 to 3, in this order. The [step itself](../../step-26-first-users/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** two shops let Ledger Desk keep and close their books for a month, each with the owner as sponsor and a one-page contract of success: "October closed and signed by the fifth working day, with fewer than ten questions to the owner, then a monthly fee per shop."

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks what each pilot must prove. As your **developer**, it deploys to production with your approval and fixes what users find. As your **domain expert**, it answers users' domain questions in your onboarding material, with your expert checking it. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 26, and write your "Done when" sentence at the top of `step-26-first-users/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-26-first-users/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Deploy to production.**

```text
Read book lesson 33.7. Prepare a production deploy of venture/product/: a staging Worker [venture]-staging on the dev branch and a production Worker [venture]-prod on the production Neon branch, secrets set with cf workers secrets update (list the commands; I run them), migrations run on production, and a deploy checklist in venture/product/docs/deploy.md that runs all tests and the cross-tenant suite first. Ask me before each deploy.
```

**3. Agree the contracts of success.** With each sponsor, agree the one-page contract of success. Then:

```text
Draft a one-page contract of success template in venture/docs/contract-of-success.md: the result in the customer's words, the date, how it is measured (using my metrics.md), who signs it off, and the price after the pilot. I will fill it in with each sponsor. Leave fields for roles, not names.
```

Save a redacted copy of each signed contract in `venture/evidence/pilots/`.

### Meeting 2 (after two or three iteration cycles, two to four weeks later)

#### Step 26: First Users

Today: instruction 5, in this order. The [step itself](../../step-26-first-users/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** two shops let Ledger Desk keep and close their books for a month, each with the owner as sponsor and a one-page contract of success: "October closed and signed by the fifth working day, with fewer than ten questions to the owner, then a monthly fee per shop."

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks what each pilot must prove. As your **developer**, it deploys to production with your approval and fixes what users find. As your **domain expert**, it answers users' domain questions in your onboarding material, with your expert checking it. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**5. Each week.** Write your own synthesis of the week's feedback and usage in `venture/evidence/pilots/week-NN.md` first. Then:

```text
Here is my synthesis for this week: [paste]. Read this week's feedback items and weekly report (anonymized output only). Tell me what I missed, what I overweighted, and which single change would most help the contract of success. Add the cycle to venture/evidence/pilots/iteration-log.md: what we heard, what I changed, and what happened, once I tell you.
```

### 🎭 Client role-play (10 minutes)

Your buddy plays the owner of a pilot shop who wants it to succeed, with a card from the instructor; you agree a contract of success with them (what result, by when, measured how, at what price after the pilot) by asking, not proposing, before you decide each pilot's contract. Then swap roles with a different card. Write three lines in `NOTES.md` under **Client role-play**: what the client said, what you learned, what you changed.

### 🔍 Peer check (10 minutes)

Swap seats with a classmate and check their work as a skeptic: read your buddy's targets and find their committed date in History: before any user? Then read one contract of success: does it say what result, by when, measured how, and at what price after the pilot? Tell each other what you found before you commit; it isn't graded.

## Done today when

Tick each box before you leave. A box you can't tick is the first thing you do at home.

- [ ] Step 25: today's work (instructions 1 to 3) is done, or you know exactly what is left
- [ ] Your main decision for step 25 (the targets that would show real fit, and what a false positive looks like) is in the decision log, written with every AI app closed and committed before your AI built on it
- [ ] Step 26: today's work (instructions 1, 2, 3 and 5) is done, or you know exactly what is left
- [ ] Your main decision for step 26 (each pilot's contract of success) is in the decision log, written with every AI app closed and committed before your AI built on it
- [ ] Three role-play lines are in `NOTES.md`
- [ ] No real person's name, contact details or customer data in any file you changed
- [ ] The work-checker skill has checked each step you worked on (`Use the work-checker skill to check my step NN before I commit.`)
- [ ] Today's work committed and pushed in GitHub Desktop

**Commit before you leave.** Ask the work-checker skill, in your step's session, to check each step you worked on; anything it lists that you finish at home is fine. Then read the whole diff in GitHub Desktop, make one commit for today's work, naming the steps in its summary, and push. You tag a step `step-NN-done` when it is finished, usually at home.

## Home work after class 16

Plan about 15 to 17 hours, over a pilot of three to eight weeks. Short of time? See [what to cut first](../semester-edition.md#your-home-work-budget). Each prompt below is exact: copy it as it is.

**1. Finish the work.** Step 25: instructions 4 to 7, then tag `step-25-done` and push; Step 26: instructions 4, 6 and 7, then tag `step-26-done` and push. In short: Step 25's weekly report, baseline and survey, the talk-through and the commit, tagged; step 26: onboard the pilot customers, read each week's feedback yourself first, at least three iteration cycles, the talk-through and the commit, tagged `step-26-done` when the cycles are logged.

**2. Practice questions,** on their own pages: [step 25](https://panaversity.github.io/learn-ai-native-startup/practice/step-25.html) and [step 26](https://panaversity.github.io/learn-ai-native-startup/practice/step-26.html). Answer each one on your own first, then read the answer and the reasons. At the end, the page gives you the step's `Practice:` and `Missed:` lines for its `NOTES.md` (your score and the domain of each miss), which step 52 gathers. Or practise with the practice-questions skill, in a new session of Claude Code or Codex (or the Claude chat tab with the skill uploaded). It gives you the same lines, and Claude or Codex also answers your questions:

```text
Practice questions for class 16.
```

Want more? The book's own lesson quizzes for the same steps:

```text
Use the practice-questions skill for the book's questions for step 25.
Use the practice-questions skill for the book's questions for step 26.
```

**3. Your notes and reflection.** Fill in each step's `NOTES.md` ([the layout](../notes-template.md)): the "Done when" sentence first, your route and your hours, your Dr. Gilsdorf grades, what the step asks for in it, and your reflection last: what you learned, what was hard and how you got past it, and what you will learn next on your own. Each decision goes in the decision log, not in `NOTES.md`.

**4. Check each step before you commit it,** in that step's session. Fix what it lists, then commit, tag the finished step `step-NN-done` and push in GitHub Desktop:

```text
Use the work-checker skill to check my step 25 before I commit.
Use the work-checker skill to check my step 26 before I commit.
```

**5. Read for the next class:** the lessons under **Before class** on [class 17](class-17.md)'s page.

**As an FDE:** The pilot *is* the engagement. The contract of success you agree here (what result, by when, measured how, signed off by whom) is the contract an FDE agrees with a client's sponsor. Your adoption plan is the onboarding for the client's own staff.

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex), plus model credit for real pilot traffic under your spending limit, and probably a domain; a paid Cloudflare Workers plan may be needed from here or at launch ([docs/costs.md](../costs.md)). **Free route:** keep model calls on a free AI API through AI Gateway while the pilot is small, and write the provider's limit and what you'll pay when you outgrow it in `NOTES.md`.

---

← [Class 15](class-15.md) · [All classes](README.md) · [Class 17](class-17.md) →
