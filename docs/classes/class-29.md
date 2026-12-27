# Class 29: Build go-to-market, and the financial model

**Steps:** [Step 48](../../step-48-build-go-to-market/README.md), [Step 49](../../step-49-the-financial-model/README.md) · **3 hours** · [week by week](README.md) · [the semester timetable](../semester-edition.md)

**The job.** One working channel got you through the Launch stage; scaling needs a go-to-market function. Ledger Desk now sells to three segments (independent retailers, small service businesses, and accounting firms that resell it), each with its own message, its own proof and its own path to a signed order form. You choose the segments and their order yourself, then let your AI do much of the recurring work on a schedule. In the second half you build the plan for your money: at what number of shops you cover the accountants, the hosting and the founders' pay, how many months are left, and whether an investor's money would buy growth you can't get otherwise or only a bigger bill. What you learn to check: the model is code with tests, and every input traces to your own records.

> This page is your workspace for the class: start here, work down it, and tick the boxes at the end. Every prompt you need today is below, copied from the steps; the step READMEs stay the reference for the reading, the full checklists and anything this page doesn't cover.

**Before class: read in the book** (at home, so class time goes on building). Read the starred lesson at least; the rest are each step's *Learn first* lessons.

⭐ **If you read only one:** [37.6 A fleet and its price](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-economics-of-digital-ftes/a-fleet-and-its-price/), because class 29 builds the financial model, and a fleet and its price is where it starts.

- Step 48: Build Go-to-Market: [Two ways customers use your product](https://agentfactory.panaversity.org/from-skills-to-income/two-ways-customers-use-your-product/)
- Step 49: The Financial Model: [37.6 A fleet and its price](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-economics-of-digital-ftes/a-fleet-and-its-price/); [37.7 Build or rent, once more](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-economics-of-digital-ftes/build-or-rent-once-more/); [37.9 The First Reference Worker](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-economics-of-digital-ftes/the-first-reference-worker/); [The numbers and the risks](https://agentfactory.panaversity.org/from-skills-to-income/the-numbers-and-the-risks/); [From Skills to Income](https://agentfactory.panaversity.org/from-skills-to-income/overview/)

**New words:** **segment**, a group of buyers with the same need and the same path to buying, with its own proof; **message**, what you say to one segment, in their words, backed by their proof; **pipeline**, every open deal and its stage, kept running on a schedule; **break-even**, the volume at which revenue covers all your costs, the founders' pay included; **runway**, how many months of money are left at today's growth; **dilution**, how much of the company you give up when you raise money.

**By the end of this class, you can:**

- define your segments, a message and a brand voice for each audience, and a sales playbook and pipeline that run on a schedule
- build a twelve-month financial model, tests first: a fleet and its price, break-even, build or rent, and runway
- decide between bootstrapping and raising with a cap table and dilution over three rounds, and assemble the First Reference Worker with its limits stated

**Your main decisions:** step 48, the segments, and the order you open them (before the build); step 49, bootstrap or raise, and build or rent (after the evidence). Each is yours: with every AI app closed, write two real options and your choice in `venture/docs/decision-log.md`, commit a decision marked *before the build* before your AI builds on it, and only then let your co-founder argue the other side ([How every class works](../student-guide.md#how-every-class-works)).

**Have open:** Claude Code (or Codex) on your fork, a new session for each step, GitHub Desktop, `venture/docs/decision-log.md`, a terminal for keys and secrets, the Cloudflare and Neon dashboards, your evidence folders (no names, ever) and Stripe's dashboard in test mode.

**What you'll make** (much of it is finished at home): `venture/docs/gtm/` with `segments.md`, `messages.md`, `brand-voice.md` (and a skill in `venture/skills/`), `sales-playbook.md` and `pipeline-report.md` on a schedule, tagged `step-48-done`; `venture/product/reports/financial-model.ts` with its tests, `venture/docs/finance/fleet-and-price.md`, `plan.md`, `raising.md` and `reference-worker.md`, tagged `step-49-done`.

**Start now for later:** Invite Demo Day's audience once the date is agreed: your expert, a customer, another founder, ready for class 30 (step 51). Real people need weeks of notice; see [Real people take time](../student-guide.md#real-people-take-time-start-early).

## The plan for the 3 hours

| Start | Do | Where |
| --- | --- | --- |
| 0:00 | Recall of the reading, then a 10-minute concept talk | — |
| 0:15 | Start a new session for this step | Step 48, instruction 1 |
| 0:30 | Segments and messages | Step 48, instruction 2 |
| 1:10 | Voice and playbook | Step 48, instruction 3 |
| 1:50 | Start a new session for this step | Step 49, instruction 1 |
| 2:05 | Fleet, price, build or rent | Step 49, instruction 2 |
| 2:40 | 🔍 Peer check: a classmate checks your work as a skeptic | Below |
| 2:50 | Check each step with the work-checker skill, then commit and push | Done today when |

The times are a plan, not a rule: if a block runs over, finish its checks and move the next block home. A main decision is never moved after your AI: if it runs late, write and commit it at home before you ask your AI anything about it.

## Today, step by step

### Step 48: Build Go-to-Market

Today: instructions 1 to 3, in this order. The [step itself](../../step-48-build-go-to-market/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** Ledger Desk now sells to three segments (independent retailers, small service businesses, and accounting firms that resell it), each with its own message, its own proof and its own path to a signed order form.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it challenges each message as a sceptical buyer. As your **developer**, it builds the pipeline on a schedule. As your **domain expert**, it writes messages in the words your buyers use, for your expert to check. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 48, and write your "Done when" sentence at the top of `step-48-build-go-to-market/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-48-build-go-to-market/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Segments and messages.**

```text
From my customer and pipeline data (aggregated, no names) and venture/docs/unit-economics.md, help me define two or three segments in venture/docs/gtm/segments.md, each with size, buyer, proof and contribution. Then draft messages.md: for buyers, users, partners and investors in each segment, the problem in their words (quote anonymized interview lines), the result, the proof and the next step. Flag any claim we can't prove.
```

**3. Voice and playbook.**

```text
From my best existing writing (the security page, the case results, my emails, anonymized), draft brand-voice.md with rules and right and wrong examples, and turn it into a skill in venture/skills/brand-voice/. Then draft sales-playbook.md from my pilots and step 41 funnel: each stage, its exit criteria, materials and the objections we hear with our answers.
```

### Step 49: The Financial Model

Today: instructions 1 and 2, in this order. The [step itself](../../step-49-the-financial-model/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** at what number of shops does Ledger Desk cover its accountants, its hosting and its founders' pay? How many months of money are left at today's growth? Would an investor's money buy growth you can't get otherwise, or only a bigger bill?

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it challenges each assumption as an investor would. As your **developer**, it builds the model tests first. As your **domain expert**, it checks that your assumptions match how the field works. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 49, and write your "Done when" sentence at the top of `step-49-the-financial-model/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-49-the-financial-model/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Fleet, price, build or rent.**

```text
Read book lessons 37.6 and 37.7, venture/docs/unit-economics.md and the contribution statements. Help me write venture/docs/finance/fleet-and-price.md: my fleet, its price worked out as 37.6 does, and build or rent as 37.7 does, with my numbers, every assumption labelled measured or assumed.
```

### 🔍 Peer check (10 minutes)

Swap seats with a classmate and check their work as a skeptic: change one input in your buddy's financial model (review minutes or churn) and see if the tests still pass and break-even moves sensibly; then trace one input back to its usage row, bill or funnel record. Tell each other what you found before you commit; it isn't graded.

## Done today when

Tick each box before you leave. A box you can't tick is the first thing you do at home.

- [ ] Step 48: today's work (instructions 1 to 3) is done, or you know exactly what is left
- [ ] Your main decision for step 48 (the segments, and the order you open them) is in the decision log, written with every AI app closed and committed before your AI built on it
- [ ] Step 49: today's work (instructions 1 and 2) is done, or you know exactly what is left
- [ ] No real person's name, contact details or customer data in any file you changed
- [ ] The work-checker skill has checked each step you worked on (`Use the work-checker skill to check my step NN before I commit.`)
- [ ] Today's work committed and pushed in GitHub Desktop

**Commit before you leave.** Ask the work-checker skill, in your step's session, to check each step you worked on; anything it lists that you finish at home is fine. Then read the whole diff in GitHub Desktop, make one commit for today's work, naming the steps in its summary, and push. You tag a step `step-NN-done` when it is finished, usually at home.

## Home work after class 29

Plan about 16 to 18 hours. Short of time? See [what to cut first](../semester-edition.md#your-home-work-budget). Each prompt below is exact: copy it as it is.

**1. Finish the work.** Step 48: instructions 4 to 6, then tag `step-48-done` and push; Step 49: instructions 3 to 7, then tag `step-49-done` and push. In short: Step 48: the pipeline on a schedule, the talk-through and the commit, tagged; step 49: the model tests first, the plan and the reference worker, raising and dilution, your decision on bootstrap or raise and build or rent, the talk-through and the commit, tagged.

**2. Practice questions,** on their own pages: [step 48](https://panaversity.github.io/learn-ai-native-startup/practice/step-48.html) and [step 49](https://panaversity.github.io/learn-ai-native-startup/practice/step-49.html). Answer each one on your own first, then read the answer and the reasons. At the end, the page gives you the step's `Practice:` and `Missed:` lines for its `NOTES.md` (your score and the domain of each miss), which step 52 gathers. Or practise with the practice-questions skill, in a new session of Claude Code or Codex (or the Claude chat tab with the skill uploaded). It gives you the same lines, and Claude or Codex also answers your questions:

```text
Practice questions for class 29.
```

Want more? The book's own lesson quizzes for the same steps:

```text
Use the practice-questions skill for the book's questions for step 48.
Use the practice-questions skill for the book's questions for step 49.
```

**3. Your notes and reflection.** Fill in each step's `NOTES.md` ([the layout](../notes-template.md)): the "Done when" sentence first, your route and your hours, your Dr. Gilsdorf grades, what the step asks for in it, and your reflection last: what you learned, what was hard and how you got past it, and what you will learn next on your own. Each decision goes in the decision log, not in `NOTES.md`.

**4. Check each step before you commit it,** in that step's session. Fix what it lists, then commit, tag the finished step `step-NN-done` and push in GitHub Desktop:

```text
Use the work-checker skill to check my step 48 before I commit.
Use the work-checker skill to check my step 49 before I commit.
```

**5. Read for the next class:** the lessons under **Before class** on [class 30](class-30.md)'s page.

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex). **Free route:** the same.

---

← [Class 28](class-28.md) · [All classes](README.md) · [Class 30](class-30.md) →
