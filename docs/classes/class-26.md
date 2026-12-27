# Class 26: The worker that learns

**Steps:** [Step 43](../../step-43-the-worker-that-learns/README.md), [Step 44](../../step-44-releases-and-typed-tools/README.md) · **3 hours** · [week by week](README.md) · [the semester timetable](../semester-edition.md)

**The job.** The Scale stage begins with a worker that gets better every month without you rewriting it. After six months, Ledger Desk has seen hundreds of closes: dreaming notices that one supplier's invoices always arrive split in two, and each such pattern becomes a candidate lesson, tested on held-out closes before any worker uses it. A lesson from one shop never reaches another. Before Claude builds anything, you write what a lesson must pass. In Part B, a lesson that passed the gate still isn't trusted by every job: it ships as a release, tried first on one assignment in ten, with one command to roll back. And when the worker asks a model to read the same bank statement format a thousand times a month, you turn that job into plain code that costs nothing per call. What you learn to check: refusing a bad lesson is the gate working.

> This page is your workspace for the class: start here, work down it, and tick the boxes at the end. Every prompt you need today is below, copied from the steps; the step READMEs stay the reference for the reading, the full checklists and anything this page doesn't cover.

**Before class: read in the book** (at home, so class time goes on building). Read the starred lesson at least; the rest are each step's *Learn first* lessons.

⭐ **If you read only one:** [36.4 Evaluation the author cannot game](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-self-improvement-platform/evaluation-the-author-cannot-game/), because class 26 builds a learning loop, and this lesson shows how to evaluate a lesson so its author can't game the score.

- Step 43: The Worker That Learns: [Chapter 36. The Self-Improvement Platform](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-self-improvement-platform/overview/); [36.1 Recall, and what changes on the open stack](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-self-improvement-platform/recall-and-what-changes/); [36.2 Memory that survives a change of model](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-self-improvement-platform/memory-that-survives-a-change-of-model/); [36.3 Dreaming as a Workflow](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-self-improvement-platform/dreaming-as-a-workflow/); [36.4 Evaluation the author cannot game](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-self-improvement-platform/evaluation-the-author-cannot-game/); [Chapter 31. Self-improving AI Workers](https://agentfactory.panaversity.org/building-ai-workers/self-improving-ai-workers/overview/); [19.13 Search by meaning](https://agentfactory.panaversity.org/building-ai-workers/business-data-and-retrieval/retrieval-from-zero/); [24.5 Calibrating the judge](https://agentfactory.panaversity.org/building-ai-workers/evaluating-ai-workers/calibrating-the-judge/)
- Step 44: Releases and Typed Tools: [36.5 Evolution: from candidate to release](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-self-improvement-platform/from-candidate-to-release/); [36.6 From reasoning to code](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-self-improvement-platform/from-reasoning-to-code/); [36.7 Learning on a budget, and who learns from whom](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-self-improvement-platform/learning-on-a-budget/); [36.8 Measuring improvement](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-self-improvement-platform/measuring-improvement/); [36.9 When Claude Code gets it wrong, and the limits](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-self-improvement-platform/when-claude-code-gets-it-wrong/); [37.5 Is learning worth it?](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-economics-of-digital-ftes/is-learning-worth-it/); [29.5 Release planning](https://agentfactory.panaversity.org/building-ai-workers/model-selection-and-cost/release-planning/)

**New words:** **experience record**, what happened in one finished assignment, kept as evidence the worker can learn from; **provenance**, where a memory came from: which assignment, which company and which approval; **dreaming**, a Workflow on the cheapest model that qualifies, which reads past evidence and writes only candidate lessons; **evaluation gate**, held-out cases a candidate lesson must pass, code checks first, then a judge that isn't the lesson's author; **canary**, a new release tried on about one assignment in ten, with a rollback if it does worse; **typed tool**, a repeated activity turned into plain code that calls no model at all.

**By the end of this class, you can:**

- record every finished assignment, keep memory in Neon with pgvector and provenance, and let dreaming propose candidate lessons that stay inside one company
- test each candidate on held-out cases with code checks first and an independent judge, and propose new procedures to the KSoR as drafts
- release with a manifest, a canary and a rollback, turn one repeated job into a typed tool, and keep learning within a budget, with the verified autonomy rate and cost before and after

**Your main decisions:** step 43, what a lesson must pass before any worker uses it (before the build); step 44, which repeated job becomes a typed tool, and the learning budget (before the build). Each is yours: with every AI app closed, write two real options and your choice in `venture/docs/decision-log.md`, commit a decision marked *before the build* before your AI builds on it, and only then let your co-founder argue the other side ([How every class works](../student-guide.md#how-every-class-works)).

**Have open:** Claude Code (or Codex) on your fork, a new session for each step, GitHub Desktop, `venture/docs/decision-log.md`, a terminal for keys and secrets, the Cloudflare and Neon dashboards, your evidence folders (no names, ever) and Stripe's dashboard in test mode.

**What you'll make** (much of it is finished at home): `venture/product/` with experience records, memory with provenance and permission checks, dreaming as a Workflow, the evaluation gate, and new procedures proposed to `venture/ksor/` as drafts, tagged `step-43-done`; candidate states, immutable releases with a manifest, the canary and rollback, one typed tool, the learning budget with stop rules, and `docs/learning-report.md` with the verified autonomy rate and cost per assignment before and after, tagged `step-44-done`.

## The plan for the 3 hours

| Start | Do | Where |
| --- | --- | --- |
| 0:00 | Recall of the reading, then a 10-minute concept talk | — |
| 0:15 | Start a new session for this step | Step 43, instruction 1 |
| 0:30 | Write the rules first | Step 43, instruction 2 |
| 1:10 | Tests first | Step 43, instruction 3 |
| 1:50 | Start a new session for this step | Step 44, instruction 1 |
| 2:05 | Tests first | Step 44, instruction 2 |
| 2:40 | 🔍 Peer check: a classmate checks your work as a skeptic | Below |
| 2:50 | Check each step with the work-checker skill, then commit and push | Done today when |

The times are a plan, not a rule: if a block runs over, finish its checks and move the next block home. A main decision is never moved after your AI: if it runs late, write and commit it at home before you ask your AI anything about it.

## Today, step by step

### Step 43: The Worker That Learns

Today: instructions 1 to 3, in this order. The [step itself](../../step-43-the-worker-that-learns/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** after six months, Ledger Desk has seen hundreds of closes. Dreaming notices that one supplier's invoices always arrive split in two, and that owners in one segment always answer "personal" for fuel. Each becomes a candidate lesson, tested on held-out closes before any customer's worker uses it, and a lesson from one shop never reaches another.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks what the worker should never learn on its own. As your **developer**, it builds experience, memory and the gate, tests first. As your **domain expert**, it decides which lessons are safe to learn, for your expert to approve. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 43, and write your "Done when" sentence at the top of `step-43-the-worker-that-learns/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-43-the-worker-that-learns/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Write the rules first.** In `venture/product/docs/learning-rules.md`, write yourself: what counts as evidence for a lesson, the minimum number of independent assignments, which sources may never become a lesson alone (customer documents, supplier text), the scopes a lesson can have, and the gate's pass bar. Date it and commit it before step 4.

**3. Tests first.**

```text
Read Chapter 36, sections 36.1 to 36.4, Lab 36 and my learning-rules.md. Write failing tests: every finished assignment writes one experience row; a memory search for company A never returns company B's lesson, even with an identical query; a dream writes only to candidates and leaves memory byte-for-byte unchanged; a candidate from customer document text alone is rejected; the gate uses held-out cases only and a judge model different from the proposer. Show me them failing.
```

### Step 44: Releases and Typed Tools

Today: instructions 1 and 2, in this order. The [step itself](../../step-44-releases-and-typed-tools/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** dreaming notices that Ledger Desk asks a model to read the same bank's statement format a thousand times a month. You turn it into a plain parser, a typed tool that costs nothing per call. The canary shows closes are as accurate and cheaper. If anything goes wrong, one command rolls back.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks which reasoning step should become code. As your **developer**, it builds the releases, the canary and the typed tools. As your **domain expert**, it says which decisions in the field are fixed rules and which need judgment. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 44, and write your "Done when" sentence at the top of `step-44-releases-and-typed-tools/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-44-releases-and-typed-tools/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Tests first.**

```text
Read book lessons 36.5 to 36.9. Write failing tests: a release is immutable once created; a canary sends about one assignment in ten for its company to the new release and never to another company's; a canary that does worse than the current release on my measures rolls back automatically; a manual rollback restores the previous release in one command; a release that fails my step 31 canary suite is never promoted; dreaming stops when the company's learning budget is spent. Show me them failing.
```

### 🔍 Peer check (10 minutes)

Swap seats with a classmate and check their work as a skeptic: give your buddy's gate a candidate lesson that only helps one company, or one that fails on a held-out case; it must be refused. Then roll back their latest release with one command. Tell each other what you found before you commit; it isn't graded.

## Done today when

Tick each box before you leave. A box you can't tick is the first thing you do at home.

- [ ] Step 43: today's work (instructions 1 to 3) is done, or you know exactly what is left
- [ ] Your main decision for step 43 (what a lesson must pass before any worker uses it) is in the decision log, written with every AI app closed and committed before your AI built on it
- [ ] Step 44: today's work (instructions 1 and 2) is done, or you know exactly what is left
- [ ] Your main decision for step 44 (which repeated job becomes a typed tool, and the learning budget) is in the decision log, written with every AI app closed and committed before your AI built on it
- [ ] No real person's name, contact details or customer data in any file you changed
- [ ] The work-checker skill has checked each step you worked on (`Use the work-checker skill to check my step NN before I commit.`)
- [ ] Today's work committed and pushed in GitHub Desktop

**Commit before you leave.** Ask the work-checker skill, in your step's session, to check each step you worked on; anything it lists that you finish at home is fine. Then read the whole diff in GitHub Desktop, make one commit for today's work, naming the steps in its summary, and push. You tag a step `step-NN-done` when it is finished, usually at home.

## Home work after class 26

Plan about 19 to 21 hours. This is a heavy class: finish each build first, because the next step builds on it; if you run short, see what to cut first. Short of time? See [what to cut first](../semester-edition.md#your-home-work-budget). Each prompt below is exact: copy it as it is.

**1. Finish the work.** Step 43: instructions 4 to 7, then tag `step-43-done` and push; Step 44: instructions 3 to 7, then tag `step-44-done` and push. In short: Step 43: build experience, memory and dreaming, build the gate and run it, the talk-through and the commit, tagged; step 44: releases and the canary, from reasoning to code, the budget and the report, the talk-through and the commit, tagged.

**2. Practice questions,** on their own pages: [step 43](https://panaversity.github.io/learn-ai-native-startup/practice/step-43.html) and [step 44](https://panaversity.github.io/learn-ai-native-startup/practice/step-44.html). Answer each one on your own first, then read the answer and the reasons. At the end, the page gives you the step's `Practice:` and `Missed:` lines for its `NOTES.md` (your score and the domain of each miss), which step 52 gathers. Or practise with the practice-questions skill, in a new session of Claude Code or Codex (or the Claude chat tab with the skill uploaded). It gives you the same lines, and Claude or Codex also answers your questions:

```text
Practice questions for class 26.
```

Want more? The book's own lesson quizzes for the same steps:

```text
Use the practice-questions skill for the book's questions for step 43.
Use the practice-questions skill for the book's questions for step 44.
```

**3. Your notes and reflection.** Fill in each step's `NOTES.md` ([the layout](../notes-template.md)): the "Done when" sentence first, your route and your hours, your Dr. Gilsdorf grades, what the step asks for in it, and your reflection last: what you learned, what was hard and how you got past it, and what you will learn next on your own. Each decision goes in the decision log, not in `NOTES.md`.

**4. Check each step before you commit it,** in that step's session. Fix what it lists, then commit, tag the finished step `step-NN-done` and push in GitHub Desktop:

```text
Use the work-checker skill to check my step 43 before I commit.
Use the work-checker skill to check my step 44 before I commit.
```

**5. Read for the next class:** the lessons under **Before class** on [class 27](class-27.md)'s page.

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex), plus model credit for dreaming and the gate (run dreams weekly, never daily, on the cheapest model that qualifies). **Free route:** run dreaming and the gate on free models, and say so in the learning report.

---

← [Class 25](class-25.md) · [All classes](README.md) · [Class 27](class-27.md) →
