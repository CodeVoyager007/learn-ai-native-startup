# Class 31: Get ready for PCSF-F

**Steps:** [Step 52](../../step-52-know-the-exam/README.md), [Step 53](../../step-53-revise-weak-domains/README.md), [Step 54](../../step-54-timed-practice/README.md) · **2 meetings of 3 hours** · [week by week](README.md) · [the semester timetable](../semester-edition.md)

**The job.** Fifty-one steps taught you to make a founder's decisions with evidence, on your own company, with your AI co-founder beside you. PCSF-F asks for the same judgment in a different form: a short scenario about someone else's startup at a moment of decision, and under two minutes to choose the best option, with no AI to help. It has 125 questions in 210 minutes across nine domains; the most are on building Universal AI Applications, and 20 are on ambient workers, taught in the academy's Part II. In class you learn the exam's facts, map the 44 objectives to your forks, build a scorer for your practice answers, and decide where your revision starts. Then the work spreads over at least two weeks at home, because sittings are days apart: drills, a skeptical examiner, Mock A, revision, Mock B, and a booking decision against a gate set in advance. What you learn to check: a score is evidence, like an interview note, and no mock question is ever pasted into an AI.

> This page is your workspace for the class: start here, work down it, and tick the boxes at the end. Every prompt you need today is below, copied from the steps; the step READMEs stay the reference for the reading, the full checklists and anything this page doesn't cover.

**Before class: read in the book** (at home, so class time goes on building). Read the starred lesson at least; the rest are each step's *Learn first* lessons.

⭐ **If you read only one:** the [PCSF-F exam guide](../pcsf-f-exam-guide.md), because class 31 maps its 44 objectives to your own evidence.

- Step 52: Know the Exam: no new book lessons; read the step and the [PCSF-F exam guide](../pcsf-f-exam-guide.md)
- Step 53: Revise Your Weak Domains: no new book lessons; read the step and the [PCSF-F exam guide](../pcsf-f-exam-guide.md)
- Step 54: Timed Practice and Booking: no new book lessons; read the step and the [PCSF-F exam guide](../pcsf-f-exam-guide.md)

**New words:** **domain**, one of the PCSF-F guide's nine areas, such as Idea Validation or Building Universal AI Applications; **objective**, one of the guide's 44 skills, each mapped to the evidence in your fork; **distractor**, a wrong option written to sound right; in this exam it usually skips the evidence, trusts the AI or moves too fast; **diagnostic**, a short timed sitting that shows where you start in every domain; **fault drill**, finding a fault your co-founder planted on a throwaway `drill/` branch of your own product, from its logs alone, without AI; **readiness gate**, Mock A at 75 percent or better, then Mock B at 80 percent or better with no domain below 70, set before you sit Mock B.

**By the end of this class, you can:**

- explain what PCSF-F tests, map its 44 objectives to your forks, build and test a scorer, and measure a starting score in every domain
- revise your weakest objectives one at a time with case drills, fault drills on your own product, a skeptical examiner and one gap built for real
- sit Mock A and Mock B, check yourself against the readiness gate, and decide from the evidence whether and when to book

**Your main decisions:** step 52, where your revision starts (after the evidence); step 53, the revision plan (before the build); step 54, book, or revise more (after the evidence). Each is yours: with every AI app closed, write two real options and your choice in `venture/docs/decision-log.md`, commit a decision marked *before the build* before your AI builds on it, and only then let your co-founder argue the other side ([How every class works](../student-guide.md#how-every-class-works)).

**Have open:** Claude Code (or Codex) on your fork, GitHub Desktop, and the [PCSF-F exam guide](../pcsf-f-exam-guide.md). Close every AI app for the work marked without AI.

**What you'll make** (much of it is finished at home): `step-52-know-the-exam/exam/` with `exam-facts.md`, `blueprint.md`, `scorer/` with its tests, `my-answers.md`, `readiness.md`, `patterns.md`, `diagnostic-1.md` and `baseline.md`, tagged; `step-53-revise-weak-domains/exam/` with `plan.md`, `drills/`, `examiner.md`, `gap.md`, `diagnostic-2.md` and `progress.md`, tagged; `step-54-timed-practice/work/` with `exam-day.md`, `sittings.md`, `missed-a.md`, `missed-b.md` and `booking.md`, tagged.

## The plan for the 2 meetings

Plan two meetings, at least, over two weeks or more. The first covers step 52 up to the diagnostic and ends with your decision on where revision starts. The second, a few days later, makes step 53's revision plan and step 54's exam-day plan, with both decisions written and committed in the room. The diagnostic, the mocks and the booking decision happen at home.

**Meeting 1**

| Start | Do | Where |
| --- | --- | --- |
| 0:00 | Recall of the reading, then a 10-minute concept talk | — |
| 0:15 | Start a new session for this step | Step 52, instruction 1 |
| 0:25 | Know the exam | Step 52, instruction 2 |
| 0:50 | Map the blueprint to your evidence | Step 52, instruction 3 |
| 1:15 | A scorer you can trust | Step 52, instruction 4 |
| 1:40 | Your practice-question scores | Step 52, instruction 5 |
| 2:05 | Learn how the questions think | Step 52, instruction 6 |
| 2:40 | 🔍 Peer check: a classmate checks your work as a skeptic | Below |
| 2:50 | Check each step with the work-checker skill, then commit and push | Done today when |

**Meeting 2 (a few days later)**

| Start | Do | Where |
| --- | --- | --- |
| 0:00 | Status round: what your evidence says since the last meeting | — |
| 0:15 | Start a new session for this step | Step 53, instruction 1 |
| 0:35 | Your design call: the revision plan | Step 53, instruction 2 |
| 1:25 | Start a new session for this step | Step 54, instruction 1 |
| 1:45 | Plan exam day | Step 54, instruction 2 |
| 2:40 | 🔍 Peer check: a classmate checks your work as a skeptic | Below |
| 2:50 | Check each step with the work-checker skill, then commit and push | Done today when |

The times are a plan, not a rule: if a block runs over, finish its checks and move the next block home. A main decision is never moved after your AI: if it runs late, write and commit it at home before you ask your AI anything about it.

## Today, step by step

### Meeting 1

#### Step 52: Know the Exam

Today: instructions 1 to 6, in this order. The [step itself](../../step-52-know-the-exam/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** you know why Ledger Desk takes the company from the sign-in and never from a document, because you built it that way. Could you spot the same mistake in three lines about a stranger's payroll startup, in ninety seconds? This step measures that, domain by domain, before you spend an hour revising.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it questions your baseline and asks what would change your choice of where to start. As your **developer**, it builds the scorer and its tests with you. As your **domain expert**, it finds the evidence in your fork behind each objective, and says plainly where it found none. Its domain knowledge is a draft, not evidence: the exam guide and your own work are the sources.

**1. Start a new session for this step.** Sync your fork in GitHub Desktop, open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 52, and write your "Done when" sentence at the top of `step-52-know-the-exam/NOTES.md`.

```text
You are my co-founder and developer for this step. Read AGENTS.md, step-52-know-the-exam/README.md and docs/pcsf-f-exam-guide.md. Tell me in a few lines what this step asks of me and of you, and which commands you will need my permission to run. You will never answer a practice or exam question for me, and you will never see a mock exam question. Don't change any files yet.
```

**2. Know the exam.** Read the guide from start to finish. Then, **without AI**, write `exam/exam-facts.md`: the exam's name and owner, the number of questions, the time and the time per question, the question types and roughly how many of each, the pass mark and how a choose-two question is scored, what the result shows, what you may and may not have on exam day, the conduct rule, how retakes work and what is still only proposed, and where booking, fee and delivery are published. Then check it.

```text
Read step-52-know-the-exam/exam/exam-facts.md and docs/pcsf-f-exam-guide.md. List every figure or rule in my file that is wrong or missing, quoting the guide's words. Don't edit my file: I'll fix it myself. Never commit or push.
```

Fix each item yourself, checking it against the guide, not against the summary.

**3. Map the blueprint to your evidence.** Let your AI find the evidence; you check it and rate yourself.

```text
Build a table in step-52-know-the-exam/exam/blueprint.md with one row for each of the 44 PCSF-F objectives in docs/pcsf-f-exam-guide.md, in the guide's order, with the domain and its question count. For each objective, use docs/pcsf-f-skills-map.md to list the steps that practised it, and find one file in my fork that proves I did it (a decision log entry, a test, an evidence file, a report or code), with its path. Don't invent evidence: if you can't find a file, write "none found", and if I haven't reached the step, write "not yet practised". Leave a "My rating" column empty for me. Never commit or push.
```

Open every file the table names. Then fill in **My rating** yourself for each objective: *confident* (I have done it and could explain every choice), *shaky* (I have done it but couldn't defend every choice to a sceptic), or *not practised*.

**4. A scorer you can trust.** Each step's practice answers use the same form: `**N. K.**` (or `**N. B, D.**` for choose-two), then `*Domain d, <domain> (x.y <objective>).*`. You decide how you will record your own answers (one line per question, such as `7.3: A` or `7.2: B, D`, is a good default) and write it at the top of `exam/my-answers.md` before you ask for the code.

```text
In step-52-know-the-exam/exam/scorer/, build a small TypeScript tool (strict mode, Zod 4 for every input it parses, Vitest for the tests, its own package.json with pinned versions and test and score scripts). It reads the "### Answers" section of every step-NN-*/README.md from step-01 to step-51 and extracts, for each question, the step, the number, the key (one letter, or two for choose-two) and the objective. It reads my answers from step-52-know-the-exam/exam/my-answers.md in the format written at the top of that file. It writes step-52-know-the-exam/exam/readiness.md: my score per step, per domain and per objective, with "missing" for any step I haven't answered. A choose-two answer is right only if both letters match, in any order. Second command: draw a 35-question diagnostic from steps 1 to 51 in the guide's domain proportions (2, 4, 2, 17, 3, 2, 4, 1 for domains 1 to 8), with a seed, writing the questions and their options (copied from the READMEs, renumbered 1 to 35, with no answers or explanations; a question under a "#### Case" heading gets its whole case copied above it) to exam/diagnostic-<seed>-questions.md, and a third command that scores my answers to it by domain. Write the failing tests first: a choose-one key, a choose-two key in either order, a missing step, a malformed answer line that is reported rather than guessed, a question from a case that comes with its case, and domain counts that add up to 35. Show me the plan and the tests before the code. Never commit or push.
```

Read the tests before you accept the code, and check one step's extracted keys against its README by hand. A scorer that is quietly wrong will mislead every later decision.

**5. Your practice-question scores.** Copy into `exam/my-answers.md` the answers you gave in each step (they are in your notes), and for any step you never answered, answer its questions now, on your own, with every AI app closed, before you look at its answers. Then run the scorer and check three rows of `readiness.md` against the `NOTES.md` files they came from.

**6. Learn how the questions think.** Answer the guide's seven sample questions (section 7) on your own first, then read their explanations. Write `exam/patterns.md` yourself, **without AI**: for each sample question, the pattern behind the right answer in one sentence and why each wrong option was tempting. Then add the patterns you have met in the practice questions, such as *a signal is an action that costs the buyer something*, *the company comes from the sign-in, never from input*, *enforce it in code, not in the prompt*, *reconcile an unknown outcome, never guess*, *set the target before the result*, and *price per accepted result*, each with a moment from your own fork where you did it (the step and the file).

### Meeting 2 (a few days later)

#### Step 53: Revise Your Weak Domains

Today: instructions 1 and 2, in this order. The [step itself](../../step-53-revise-weak-domains/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** your weakest domain might be one you built well but never had to explain, such as why Ledger Desk reconciles an unknown bank outcome instead of retrying. Finding that fault on a `drill/` branch of your own product, from its logs alone, is the fastest way to make the rule yours.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it plays the skeptical examiner and challenges your plan. As your **developer**, it plants faults on throwaway branches and cleans them up. As your **domain expert**, it writes realistic cases about startups in other fields, each with one flaw tied to an objective. Its cases are drafts: if a case's sealed answer contradicts the exam guide or the step it names, the guide and the step win, and you note it.

**1. Start a new session for this step.** Sync your fork in GitHub Desktop, open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 53, and write your "Done when" sentence at the top of `step-53-revise-weak-domains/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-53-revise-weak-domains/README.md, docs/pcsf-f-exam-guide.md and my step-52-know-the-exam/exam/ folder. Tell me in a few lines what this step asks of me and of you, and which commands you will need my permission to run (creating and deleting drill branches, running tests). Don't suggest which objectives to revise: that is my call. Don't change any files yet.
```

**2. Your design call: the revision plan.** The rails: you revise by objective; every objective in your plan gets at least a case drill and an examiner session, and a fault drill if it is about how the product is built; no mock question is ever used. Yours: which objectives go in the plan (start from the domains your step 52 design call chose, and add any objective with two or more misses anywhere), their order, and what "done" means for each. Write `exam/plan.md` yourself, record the plan as a decision in `venture/docs/decision-log.md`, and commit it in GitHub Desktop (`step-53: design call`) before you ask for anything.

#### Step 54: Timed Practice and Booking

Today: instructions 1 and 2, in this order. The [step itself](../../step-54-timed-practice/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** you never launched Ledger Desk on a feeling; you set targets before the pilot and read the verdict honestly. Book the exam the same way: the gate is set before you see your Mock B score, and a good day can't move it.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it challenges your booking decision against the gate. As your **developer**, it tallies your sittings from your own logs. As your **domain expert**, it points to the sections behind your missed objectives, from your miss logs alone. It never sees a mock question, so everything it says comes from your numbers and notes.

**1. Start a new session for this step.** Sync your fork in GitHub Desktop, open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 54, and write your "Done when" sentence at the top of `step-54-timed-practice/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-54-timed-practice/README.md (but never open the mock-a or mock-b folders), docs/pcsf-f-exam-guide.md, and my step-52 and step-53 exam folders. Tell me in a few lines what this step asks of me and of you. You will never read, quote or discuss a mock question. Don't change any files yet.
```

**2. Plan exam day.** Write `work/exam-day.md` yourself, **without AI**: the identification you will bring, what must be closed and put away, where you will sit and what could interrupt you, your pacing checkpoints (question 35 by about 60 minutes, 70 by 120, all answered by 165 with fifteen minutes to review flags), how you will handle a question you can't answer (eliminate, choose, flag, move on), and what you will do in the last ten minutes. Then check it against section 10 of the guide and fix anything that differs. Use this plan for both sittings, so exam day is a rehearsal you have already run twice.

### 🔍 Peer check (10 minutes)

Swap seats with a classmate and check their work as a skeptic: check your buddy's blueprint: every objective has a file as evidence, or says none found; every score matches its source; and no question from a mock or the practice sets is copied anywhere. Tell each other what you found before you commit; it isn't graded.

## Done today when

Tick each box before you leave. A box you can't tick is the first thing you do at home.

- [ ] Step 52: today's work (instructions 1 to 6) is done, or you know exactly what is left
- [ ] Step 53: today's work (instructions 1 and 2) is done, or you know exactly what is left
- [ ] Your main decision for step 53 (the revision plan) is in the decision log, written with every AI app closed and committed before your AI built on it
- [ ] Step 54: today's work (instructions 1 and 2) is done, or you know exactly what is left
- [ ] No real person's name, contact details or customer data in any file you changed
- [ ] The work-checker skill has checked each step you worked on (`Use the work-checker skill to check my step NN before I commit.`)
- [ ] Today's work committed and pushed in GitHub Desktop

**Commit before you leave.** Ask the work-checker skill, in your step's session, to check each step you worked on; anything it lists that you finish at home is fine. Then read the whole diff in GitHub Desktop, make one commit for today's work, naming the steps in its summary, and push. You tag a step `step-NN-done` when it is finished, usually at home.

## Home work after class 31

Plan about 20 to 28 hours, over at least two weeks. Short of time? See [what to cut first](../semester-edition.md#your-home-work-budget). Each prompt below is exact: copy it as it is.

**1. Finish the work.** Step 52: instructions 7 to 10, then tag `step-52-done` and push; Step 53: instructions 3 to 10, then tag `step-53-done` and push; Step 54: instructions 3 to 8, then tag `step-54-done` and push. In short: Step 52's timed diagnostic and your decision on where you start; step 53's case drills, fault drills, examiner, one gap built, the pace drill and what moved, over at least a week; step 54's Mock A, revision, Mock B at least three days later, then your decision on booking against the gate, and the booking itself.

**2. Mock A and Mock B** (step 54), each in one sitting of 180 minutes, Mock B at least three days after Mock A and only once `work/booking.md` holds your gate, committed. Start each in a new session with the practice-questions skill: it shows one question at a time, records your answer and gives no verdict and no help until you finish, then marks the sitting and goes through what you missed. Or close every AI app and sit it on its own page ([Mock A](https://panaversity.github.io/learn-ai-native-startup/practice/mock-a.html), [Mock B](https://panaversity.github.io/learn-ai-native-startup/practice/mock-b.html)), which keeps the time and shows no answer before the end, or on paper. Never paste a mock question into a chat yourself, and never run step 52's diagnostics or the exam guide's sample questions in an AI chat.

```text
Mock A
```

```text
Mock B
```

**3. Your notes and reflection.** Fill in each step's `NOTES.md` ([the layout](../notes-template.md)): the "Done when" sentence first, your route and your hours, your Dr. Gilsdorf grades, what the step asks for in it, and your reflection last: what you learned, what was hard and how you got past it, and what you will learn next on your own. Each decision goes in the decision log, not in `NOTES.md`.

**4. Check each step before you commit it,** in that step's session. Fix what it lists, then commit, tag the finished step `step-NN-done` and push in GitHub Desktop:

```text
Use the work-checker skill to check my step 52 before I commit.
Use the work-checker skill to check my step 53 before I commit.
Use the work-checker skill to check my step 54 before I commit.
```

**5. Submit milestone 8,** last, once everything above is committed, tagged and pushed: update the form with your fork's URL, `54` as the last step you completed and your product's production URL ([SUBMITTING, section 8](../../SUBMITTING.md#8-submit-your-work)).

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex) for the scorer and the drills. Steps 52 to 54 deploy nothing and use no paid service; the PCSF-F exam fee is published by Panaversity with each sitting. **Free route:** the same.

---

← [Class 30](class-30.md) · [All classes](README.md)
