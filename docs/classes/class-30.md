# Class 30: The company story, and Demo Day

**Steps:** [Step 50](../../step-50-the-company-story/README.md), [Step 51](../../step-51-capstone-demo-day/README.md) · **2 meetings of 3 hours** · [week by week](README.md) · [the semester timetable](../semester-edition.md)

**The job.** Everything you have built is evidence, and now you turn it into the story of your company. "A three-shop retailer used to close its books six weeks late; with Ledger Desk it closes by the fifth working day, signed by a qualified accountant, for less than its part-time bookkeeper cost." That sentence, with the client's permission and the numbers behind it, is worth more than any pitch deck. You write the case study, a memo from your own evidence only, a data room and a portfolio. Then Demo Day: you open Claude and ask Ledger Desk where a real customer's close stands (with their permission, or a sandbox copy), the accountant approves, the reports arrive, and you show how you got here, what it earns, and why customers would stay. What you learn to check: lead with what the evidence says, including what went wrong.

> This page is your workspace for the class: start here, work down it, and tick the boxes at the end. Every prompt you need today is below, copied from the steps; the step READMEs stay the reference for the reading, the full checklists and anything this page doesn't cover.

**Before class: read in the book** (at home, so class time goes on building). Read the starred lesson at least; the rest are each step's *Learn first* lessons.

⭐ **If you read only one:** [Sell the work, not the software](https://agentfactory.panaversity.org/from-skills-to-income/sell-the-work-not-the-software/), because class 30's capstone asks you to reread it and say which work you sell, to whom and at what price per result.

- Step 50: The Company Story: [Sell the work, not the software](https://agentfactory.panaversity.org/from-skills-to-income/sell-the-work-not-the-software/); [Starting an AI-native services firm](https://agentfactory.panaversity.org/from-skills-to-income/starting-an-ai-native-services-firm/); [From Skills to Income](https://agentfactory.panaversity.org/from-skills-to-income/overview/)
- Step 51: Capstone, Demo Day: [Sell the work, not the software](https://agentfactory.panaversity.org/from-skills-to-income/sell-the-work-not-the-software/)

**New words:** **case study**, your first client's story with their written permission: the problem, what changed and the numbers behind it; **data room**, the documents an investor or partner checks, each one built from your own evidence; **evidence trail**, the line from your first problem statement to now, each decision linked to what it rested on; **Scale gate**, the company keeps working without the founder in the loop, and users would stay if a rival copied the product; **Demo Day**, a live presentation of the company and its Universal AI Application to an audience.

**By the end of this class, you can:**

- write a case study with your client's permission, an investor or partner memo from your own evidence only, a data room and a portfolio a stranger can check
- show the whole company working as a Universal AI Application: the same product as a standalone AI Worker and inside Claude and ChatGPT, on a core you own
- defend the capstone in ten minutes: the live demo, the evidence trail, the numbers, the moat, the week away and the next ninety days

**Your main decisions:** step 50, which claims your evidence supports (after the evidence); step 51, the next ninety days (after the evidence). Each is yours: with every AI app closed, write two real options and your choice in `venture/docs/decision-log.md`, commit a decision marked *before the build* before your AI builds on it, and only then let your co-founder argue the other side ([How every class works](../student-guide.md#how-every-class-works)).

**Have open:** Claude Code (or Codex) on your fork, a new session for each step, GitHub Desktop, `venture/docs/decision-log.md`, a terminal for keys and secrets, the Cloudflare and Neon dashboards, your evidence folders (no names, ever) and Stripe's dashboard in test mode.

**What you'll make** (much of it is finished at home): `venture/docs/story/` with `case-study.md` (with written permission), `memo.md` (every claim linked to `venture/evidence/`), `data-room.md`, `portfolio.md` and `next.md`, tagged `step-50-done`; `venture/docs/scale-gate.md`, `evidence-trail.md`, `three-questions.md`, `universal-ai-application.md`, `next-90-days.md` and `traction.md`, the required-reading paragraph and the AI-free challenge line in `NOTES.md`, and the Defence 7 recording, tagged `step-51-done`.

## The plan for the 2 meetings

Plan two meetings, at least. The first works on the story: the case study, the memo and the claims your evidence supports. The second, after a week or more of work at home, is Demo Day itself: the live demos, the AI-free challenge and the defences.

**Meeting 1**

| Start | Do | Where |
| --- | --- | --- |
| 0:00 | Recall of the reading, then a 10-minute concept talk | — |
| 0:15 | Start a new session for this step | Step 50, instruction 1 |
| 0:40 | The case study | Step 50, instruction 2 |
| 1:40 | The memo, from evidence only | Step 50, instruction 3 |
| 2:40 | 🔍 Peer check: a classmate checks your work as a skeptic | Below |
| 2:50 | Check each step with the work-checker skill, then commit and push | Done today when |

**Meeting 2: Demo Day (after a week or more of work at home)**

| Start | Do | Where |
| --- | --- | --- |
| 0:00 | Status round: what your evidence says since the last meeting | — |
| 0:15 | Start a new session for this step | Step 51, instruction 1 |
| 0:30 | The gate and the trail | Step 51, instruction 2 |
| 1:05 | The next ninety days | Step 51, instruction 3 |
| 1:40 | Rehearse | Step 51, instruction 4 |
| 2:15 | 🧠 AI-free challenge, every AI app closed | Below |
| 2:35 | 🎙️ Defence rehearsal in pairs | Below |
| 2:50 | Check each step with the work-checker skill, then commit and push | Done today when |

The times are a plan, not a rule: if a block runs over, finish its checks and move the next block home. A main decision is never moved after your AI: if it runs late, write and commit it at home before you ask your AI anything about it.

## Today, step by step

### Meeting 1

#### Step 50: The Company Story

Today: instructions 1 to 3, in this order. The [step itself](../../step-50-the-company-story/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** "A three-shop retailer used to close its books six weeks late; with Ledger Desk it closes by the fifth working day, signed by a qualified accountant, for less than its part-time bookkeeper cost." That sentence, with the client's permission and the numbers behind it, is worth more than any pitch deck.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks which claim you can't prove. As your **developer**, it assembles the data room from your evidence. As your **domain expert**, it checks that the case study reads true to a professional in the field. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 50, and write your "Done when" sentence at the top of `step-50-the-company-story/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-50-the-company-story/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. The case study.**

```text
From venture/evidence/pilots/, my contribution statements and the client's contract of success, draft venture/docs/story/case-study.md: the client's problem, what we did, and the result in numbers, each number linked to its evidence. Use roles, not names, until the client approves. Flag any claim the evidence doesn't fully support.
```

Send it to the client for written approval, and save a redacted copy of their approval.

**3. The memo, from evidence only.**

```text
Draft venture/docs/story/memo.md, two pages, for [an investor / a partner]: problem, evidence, product, numbers (contribution, price, CAC, LTV, payback, runway), moat, team and the ask. Every claim must link to a file in venture/docs/ or venture/evidence/. Then grade it out of 10 in three areas (every claim evidenced, clear to a stranger, persuasive without overstating) and improve it for at most three rounds. Remove anything you can't link to evidence.
```

Give the memo and the evidence it links to a second AI, as the [method](../../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) describes, and ask it specifically to find claims the evidence doesn't support. Let Claude weigh its review.

### Meeting 2: Demo Day (after a week or more of work at home)

#### Step 51: Capstone, Demo Day

Today: instructions 1 to 4, in this order. The [step itself](../../step-51-capstone-demo-day/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** you open Claude, and as a real customer (with their permission) or a sandbox copy of one, ask Ledger Desk where October's close stands. A screen shows it, the accountant approves, the reports arrive. Then you show how you got here, what it earns, and why customers would stay if someone copied it tomorrow.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it plays the toughest judge on Demo Day. As your **developer**, it checks the trail: tags, tests and the live product. As your **domain expert**, it plays a professional in the audience who asks the hardest domain question. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 51, and write your "Done when" sentence at the top of `step-51-capstone-demo-day/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-51-capstone-demo-day/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. The gate and the trail.**

```text
Read everything in venture/docs/ and venture/evidence/. Create venture/docs/scale-gate.md with the three parts of the Scale gate from this step's README, each with linked evidence for and against, and propose whether each passes. Then draft venture/docs/evidence-trail.md: one page from my first problem statement through each gate to now, what I believed, what the evidence said and what I changed, each linked. Make the strongest case that the company is not yet ready to run without me.
```

**3. The next ninety days.**

```text
From scale-gate.md, my moat, my learning report and my financial plan, help me draft venture/docs/next-90-days.md: the three things that matter most in the next ninety days, why, and how I will know each worked. Challenge anything that looks like expanding before I'm ready.
```

**4. Rehearse.**

```text
I have ten minutes for Demo Day. Help me plan it: the live demo (what to show, what could go wrong, and a fallback to the sandbox), then the evidence trail, the numbers, the moat, the week away and the next ninety days. Then ask me the ten hardest questions an investor and an enterprise buyer would ask, one at a time, and tell me where my answers aren't backed by evidence.
```

Give `scale-gate.md` and `evidence-trail.md` to a second AI, as the [method](../../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) describes, and let Claude weigh its review.

### 🧠 AI-free challenge (20 minutes)

With every AI app closed, read a one-page investor memo from the instructor (another startup's) and mark every claim its evidence doesn't support, then name the one number you would ask for first. Write one line in `NOTES.md` under **AI-free challenge**: what you found, and what you couldn't.

### 🎙️ Defence rehearsal

In pairs, take turns with the defence's four parts in your own words ([SUBMITTING, section 10](../../SUBMITTING.md#10-defend-your-project)): it works; one job through the code or one piece of evidence end to end; one isolation, approval or cost decision; one decision you made yourself, and one thing your AI proposed that you changed. Your partner asks one question a grader would. You record the real defence at home, in one take.

## Done today when

Tick each box before you leave. A box you can't tick is the first thing you do at home.

- [ ] Step 50: today's work (instructions 1 to 3) is done, or you know exactly what is left
- [ ] Step 51: today's work (instructions 1 to 4) is done, or you know exactly what is left
- [ ] Your AI-free challenge line is in `NOTES.md`
- [ ] You rehearsed your defence, and your partner asked you a grader's question
- [ ] No real person's name, contact details or customer data in any file you changed
- [ ] The work-checker skill has checked each step you worked on (`Use the work-checker skill to check my step NN before I commit.`)
- [ ] Today's work committed and pushed in GitHub Desktop

**Commit before you leave.** Ask the work-checker skill, in your step's session, to check each step you worked on; anything it lists that you finish at home is fine. Then read the whole diff in GitHub Desktop, make one commit for today's work, naming the steps in its summary, and push. You tag a step `step-NN-done` when it is finished, usually at home.

## Home work after class 30

Plan about 14 to 16 hours, plus Demo Day. Short of time? See [what to cut first](../semester-edition.md#your-home-work-budget). Each prompt below is exact: copy it as it is.

**1. Finish the work.** Step 50: instructions 4 to 6, then tag `step-50-done` and push; Step 51: instructions 5 to 7, then tag `step-51-done` and push. In short: Step 50: the data room, the portfolio and next steps, the second AI's check of every claim, the talk-through and the commit, tagged; step 51: the next ninety days (your decision), the required-reading paragraph, Defence 7 recorded (up to ten minutes), the talk-through and the commit, tagged `step-51-done`.

**2. Practice questions,** on their own pages: [step 50](https://panaversity.github.io/learn-ai-native-startup/practice/step-50.html) and [step 51](https://panaversity.github.io/learn-ai-native-startup/practice/step-51.html). Answer each one on your own first, then read the answer and the reasons. At the end, the page gives you the step's `Practice:` and `Missed:` lines for its `NOTES.md` (your score and the domain of each miss), which step 52 gathers. Or practise with the practice-questions skill, in a new session of Claude Code or Codex (or the Claude chat tab with the skill uploaded). It gives you the same lines, and Claude or Codex also answers your questions:

```text
Practice questions for class 30.
```

Want more? The book's own lesson quizzes for the same steps:

```text
Use the practice-questions skill for the book's questions for step 50.
Use the practice-questions skill for the book's questions for step 51.
```

**3. Your notes and reflection.** Fill in each step's `NOTES.md` ([the layout](../notes-template.md)): the "Done when" sentence first, your route and your hours, your Dr. Gilsdorf grades, what the step asks for in it, and your reflection last: what you learned, what was hard and how you got past it, and what you will learn next on your own. Each decision goes in the decision log, not in `NOTES.md`.

**4. Check each step before you commit it,** in that step's session. Fix what it lists, then commit, tag the finished step `step-NN-done` and push in GitHub Desktop:

```text
Use the work-checker skill to check my step 50 before I commit.
Use the work-checker skill to check my step 51 before I commit.
```

**5. Read for the next class:** the lessons under **Before class** on [class 31](class-31.md)'s page.

**6. Submit milestone 7,** last, once everything above is committed, tagged and pushed: update the form with your fork's URL, `51` as the last step you completed and your product's production URL, and your latest defence video's link ([SUBMITTING, section 8](../../SUBMITTING.md#8-submit-your-work)).

**As an FDE:** If you came as an FDE, add one optional paragraph to `NOTES.md`: which client problem you would take this to first, using the Domain Switch Fork's types of problem, and what the client's contract of success would say.

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex), plus the other company's AI to check every claim in the memo. **Free route:** the same; the demo can run on whatever your product runs on.

---

← [Class 29](class-29.md) · [All classes](README.md) · [Class 31](class-31.md) →
