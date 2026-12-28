# Class 17: The PMF verdict

**Steps:** [Step 27](../../step-27-the-pmf-verdict/README.md) · **3 hours** · [week by week](README.md) · [the semester timetable](../semester-edition.md)

**The job.** This is the MVP stage's exit test. After at least three iteration cycles, you put your pilot's numbers against the targets you set before any user arrived. If both pilot shops closed two months on time, one is paying and one referred a neighbour, you have signals; if one stopped answering after the first month, that is a signal too, and the honest verdict may be "adjust and run more cycles". Your co-founder makes the strongest case against your traction, a second AI reviews it, and you decide. Every one of the four verdicts can pass, argued from evidence. The class ends with the AI-free challenge and Defence 4. What you learn to check: every number is reported with its sample size, against a target that didn't move.

> This page is your workspace for the class: start here, work down it, and tick the boxes at the end. Every prompt you need today is below, copied from the steps; the step READMEs stay the reference for the reading, the full checklists and anything this page doesn't cover.

**Before class: read in the book** (at home, so class time goes on building). Read the starred lesson at least; the rest are each step's *Learn first* lessons.

⭐ **If you read only one:** [36.8 Measuring improvement](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-self-improvement-platform/measuring-improvement/), because class 17 reads your pilot's numbers, and this lesson shows how to measure improvement without fooling yourself.

- Step 27: The PMF Verdict: [36.8 Measuring improvement](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-self-improvement-platform/measuring-improvement/); [The numbers and the risks](https://agentfactory.panaversity.org/from-skills-to-income/the-numbers-and-the-risks/)

**New words:** **product-market fit signals**, a named group of users who return, pay or refer, measured against targets set in advance; **sample size**, how many people a number comes from; a survey of four is reported as four, not as a percentage; **Sean Ellis test**, asking users how they would feel if they could no longer use the product; "very disappointed" answers are the signal; **effort test**, are you still pushing every customer, or has the product started pulling?; **moving the goalposts**, changing a target after seeing the result, so a miss looks like a pass.

**By the end of this class, you can:**

- put the pilot's retention, revenue and referral against the targets from step 25, and run the Sean Ellis and effort tests with their sample sizes
- hear the strongest case against your traction, work through the diagnostic questions, and decide: launch, adjust and run more cycles, pivot, or go back
- defend the MVP gate in five minutes: the evidence for and against, your decision, the strongest argument against it, and what you changed

**Your main decisions:** step 27, launch, adjust and run more cycles, pivot, or go back (after the evidence). Each is yours: with every AI app closed, write two real options and your choice in `venture/docs/decision-log.md`, commit a decision marked *before the build* before your AI builds on it, and only then let your co-founder argue the other side ([How every class works](../student-guide.md#how-every-class-works)).

**Have open:** Claude Code (or Codex) on your fork, a new session for each step, GitHub Desktop, `venture/docs/decision-log.md`, a terminal for keys and secrets, the Cloudflare and Neon dashboards and your evidence folders (no names, ever).

**What you'll make** (much of it is finished at home): `venture/docs/pmf-verdict.md` (the numbers against the step 25 targets, the Sean Ellis and effort tests with sample sizes, the case against, the diagnostic questions, the second opinion and your decision), your verdict in the decision log, the AI-free challenge line and the Defence 4 link in `NOTES.md`, tagged `step-27-done`.

## The plan for the 3 hours

| Start | Do | Where |
| --- | --- | --- |
| 0:00 | Recall of the reading, then a 10-minute concept talk | — |
| 0:15 | Start a new session for this step | Step 27, instruction 1 |
| 0:30 | Gather the numbers | Step 27, instruction 2 |
| 1:05 | Hear the case against | Step 27, instruction 3 |
| 1:40 | Decide and improve | Step 27, instruction 4 |
| 2:15 | 🧠 AI-free challenge, every AI app closed | Below |
| 2:35 | 🎙️ Defence rehearsal in pairs | Below |
| 2:50 | Check each step with the work-checker skill, then commit and push | Done today when |

The times are a plan, not a rule: if a block runs over, finish its checks and move the next block home. A main decision is never moved after your AI: if it runs late, write and commit it at home before you ask your AI anything about it.

## Today, step by step

### Step 27: The PMF Verdict

Today: instructions 1 to 4, in this order. The [step itself](../../step-27-the-pmf-verdict/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** if both pilot shops closed two months on time, one is paying and one referred a neighbour, you have signals. If one stopped answering after the first month, that is a signal too, and the honest verdict may be "adjust and run more cycles".

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it argues the verdict both ways. As your **developer**, it has no code to write in this step. As your **domain expert**, it checks whether the results would matter to a professional in the field. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 27, and write your "Done when" sentence at the top of `step-27-the-pmf-verdict/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-27-the-pmf-verdict/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Gather the numbers.** Send the Sean Ellis survey to every pilot user who has completed two jobs, then run the weekly report for the whole pilot.

```text
Read venture/docs/metrics.md (with its date), the pilot's weekly reports, the survey answers (anonymized) and venture/evidence/pilots/. Create venture/docs/pmf-verdict.md with sections 1 to 4 from this step's README. Compare each number with its target exactly as written in metrics.md; don't reinterpret a target. Report the survey with its sample size, and call out any false positive described in metrics.md.
```

**3. Hear the case against.**

```text
Make the strongest case that my product does not have product-market fit, from my evidence only, as a sceptical investor would. Then, if any number missed its target, help me answer the three diagnostic questions from this step's README in section 6, with evidence. Add your case to section 5 and help me write an honest answer.
```

**4. Decide and improve.** Write the decision yourself in section 7, with what would reverse it. Then:

```text
Grade pmf-verdict.md out of 10 in three areas: the numbers are real and against targets set in advance, the case against is weighed fairly, and the decision follows from the evidence. Give evidence for each grade and improve it for at most three rounds. Don't change my decision; tell me plainly if you think it doesn't follow.
```

### 🧠 AI-free challenge (20 minutes)

With every AI app closed, take a classmate's anonymized pilot numbers (or a sheet from the instructor) and find the false positive in them, then write which of the four verdicts the numbers support and the one number that would change it. Write one line in `NOTES.md` under **AI-free challenge**: what you found, and what you couldn't.

### 🎙️ Defence rehearsal

In pairs, take turns with the defence's four parts in your own words ([SUBMITTING, section 10](../../SUBMITTING.md#10-defend-your-project)): it works; one job through the code or one piece of evidence end to end; one isolation, approval or cost decision; one decision you made yourself, and one thing your AI proposed that you changed. Your partner asks one question a grader would. You record the real defence at home, in one take.

## Done today when

Tick each box before you leave. A box you can't tick is the first thing you do at home.

- [ ] Step 27: today's work (instructions 1 to 4) is done, or you know exactly what is left
- [ ] Your AI-free challenge line is in `NOTES.md`
- [ ] You rehearsed your defence, and your partner asked you a grader's question
- [ ] No real person's name, contact details or customer data in any file you changed
- [ ] The work-checker skill has checked each step you worked on (`Use the work-checker skill to check my step NN before I commit.`)
- [ ] Today's work committed and pushed in GitHub Desktop

**Commit before you leave.** Ask the work-checker skill, in your step's session, to check each step you worked on; anything it lists that you finish at home is fine. Then read the whole diff in GitHub Desktop, make one commit for today's work, naming the steps in its summary, and push. You tag a step `step-NN-done` when it is finished, usually at home.

## Home work after class 17

Plan about 2 to 4 hours, plus the defence. Short of time? See [what to cut first](../semester-edition.md#your-home-work-budget). Each prompt below is exact: copy it as it is.

**1. Finish the work.** Step 27: instructions 5 to 8, then tag `step-27-done` and push. In short: The second opinion from the other company's AI, Defence 4 recorded, the talk-through and the commit, tagged `step-27-done`.

**2. Practice questions,** on their own page: [step 27](https://panaversity.github.io/learn-ai-native-startup/practice/step-27.html). Answer each one on your own first, then read the answer and the reasons. At the end, the page gives you the step's `Practice:` and `Missed:` lines for its `NOTES.md` (your score and the domain of each miss), which step 52 gathers. Or practise with the practice-questions skill, in a new session of Claude Code or Codex (or the Claude chat tab with the skill uploaded). It gives you the same lines, and Claude or Codex also answers your questions:

```text
Practice questions for class 17.
```

Want more? The book's own lesson quizzes for the same steps:

```text
Use the practice-questions skill for the book's questions for step 27.
```

**3. Your notes and reflection.** Fill in each step's `NOTES.md` ([the layout](../notes-template.md)): the "Done when" sentence first, your route and your hours, your Dr. Gilsdorf grades, what the step asks for in it, and your reflection last: what you learned, what was hard and how you got past it, and what you will learn next on your own. Each decision goes in the decision log, not in `NOTES.md`.

**4. Check each step before you commit it,** in that step's session. Fix what it lists, then commit, tag the finished step `step-NN-done` and push in GitHub Desktop:

```text
Use the work-checker skill to check my step 27 before I commit.
```

**5. Read for the next class:** the lessons under **Before class** on [class 18](class-18.md)'s page.

**6. Submit milestone 4,** last, once everything above is committed, tagged and pushed: update the form with your fork's URL, `27` as the last step you completed and your product's production URL, and your latest defence video's link ([SUBMITTING, section 8](../../SUBMITTING.md#8-submit-your-work)).

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex), plus the other company's AI for the second opinion (a free plan is enough). **Free route:** the same.

---

← [Class 16](class-16.md) · [All classes](README.md) · [Class 18](class-18.md) →
