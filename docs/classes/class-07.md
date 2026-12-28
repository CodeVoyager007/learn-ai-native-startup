# Class 7: Plan discovery, then talk to real people

**Steps:** [Step 11](../../step-11-plan-customer-discovery/README.md), [Step 12](../../step-12-talk-to-real-people/README.md) · **2 meetings of 3 hours** · [week by week](README.md) · [the semester timetable](../semester-edition.md)

**The job.** This is the class that separates founders from people with ideas. "Would you use an AI bookkeeper?" gets a polite yes and tells you nothing; "tell me about the last time you closed a month" gets a story, and the story is the evidence. In the room you plan discovery: whom to talk to first, a guide you write by hand before the AI audits it for questions that lead, outreach, consent and an anonymized tracker. Then you rehearse an interview with a classmate playing a shop owner. The interviews themselves happen outside the room, over the following weeks, on the calendars of real people. Some will tell you the problem is real and painful; some will tell you they solved it years ago. Both are worth hearing. What you learn to check: the evidence against is written with the same care as the evidence for, and an invented interview fails the step outright.

> This page is your workspace for the class: start here, work down it, and tick the boxes at the end. Every prompt you need today is below, copied from the steps; the step READMEs stay the reference for the reading, the full checklists and anything this page doesn't cover.

**Before class: read in the book** (at home, so class time goes on building). Read the starred lesson at least; the rest are each step's *Learn first* lessons.

⭐ **If you read only one:** [Agree the checks](https://agentfactory.panaversity.org/managing-ai-workers/the-review-contract/agree-the-checks/), because class 7 audits your own interview guide with the same discipline you use on AI work, and this page is that discipline.

- Step 11: Plan Customer Discovery: [Agree the checks](https://agentfactory.panaversity.org/managing-ai-workers/the-review-contract/agree-the-checks/)
- Step 12: Talk to Real People: no new book lessons; read the step and its Learn first list

**New words:** **target profile**, who exactly you interview: role, segment and company size, so the answers can be compared; **leading question**, a question that suggests its answer, such as "wouldn't it be great if..."; it gets a polite yes and no evidence; **probe**, a follow-up that asks for the story: "walk me through the last time", "what did you do then?"; **consent**, the person's agreement to be interviewed and to have anonymized notes kept, asked for at the start, every time; **debrief**, your notes on one interview, the same day: what confirmed your hypothesis, what challenged it, what surprised you; **synthesis**, after every five interviews, the evidence for and the evidence against, side by side, checked for balance.

**By the end of this class, you can:**

- write a target profile, an interview guide audited for leading questions, outreach, a consent script and an anonymized tracker
- hold real interviews about the last time, with no pitch, and debrief each one the same day with your skill
- synthesize the evidence for and against after every five, and update the problem after ten

**Your main decisions:** step 11, whom you talk to first, and why them (before the build); step 12, what ten interviews say: the problem as it really is (after the evidence). Each is yours: with every AI app closed, write two real options and your choice in `venture/docs/decision-log.md`, commit a decision marked *before the build* before your AI builds on it, and only then let your co-founder argue the other side ([How every class works](../student-guide.md#how-every-class-works)).

**Have open:** Claude Code (or Codex) on your fork, a new session for each step, GitHub Desktop, `venture/docs/decision-log.md` and your evidence folders (no names, ever).

**What you'll make** (much of it is finished at home): `venture/docs/discovery/` with `target-profile.md`, `interview-guide.md` (your first draft and the audited version), `outreach.md` and `consent.md`, and `venture/evidence/discovery-tracker.csv` with no names, tagged `step-11-done`; `venture/evidence/interviews/INT-01.md` to `INT-10.md` (anonymized, with debriefs), `synthesis-1.md` and `synthesis-2.md`, and the problem updated after ten, tagged `step-12-done`.

**Start now for later:** Ask the interviewees who cared most whether they would try a prototype later, ready for class 8 (step 14's five sessions). Real people need weeks of notice; see [Real people take time](../student-guide.md#real-people-take-time-start-early).

## The plan for the 2 meetings

Plan two meetings, at least. The first plans discovery and rehearses an interview. The second, after your first five interviews (one to three weeks later), runs the first synthesis together, with every student's evidence against read aloud. Interviews continue at home until ten.

**Meeting 1**

| Start | Do | Where |
| --- | --- | --- |
| 0:00 | Recall of the reading, then a 10-minute concept talk | — |
| 0:15 | 🎭 Client role-play, just before the decision it informs | Below |
| 0:25 | Start a new session for this step | Step 11, instruction 1 |
| 0:40 | Write the target profile | Step 11, instruction 2 |
| 1:20 | Audit your guide | Step 11, instruction 3 |
| 2:00 | Outreach, consent and the tracker | Step 11, instruction 4 |
| 2:40 | 🔍 Peer check: a classmate checks your work as a skeptic | Below |
| 2:50 | Check each step with the work-checker skill, then commit and push | Done today when |

**Meeting 2 (after your first five interviews, one to three weeks later)**

| Start | Do | Where |
| --- | --- | --- |
| 0:00 | Status round: what your evidence says since the last meeting | — |
| 0:15 | Synthesize every five | Step 12, instruction 4 |
| 2:40 | 🔍 Peer check: a classmate checks your work as a skeptic | Below |
| 2:50 | Check each step with the work-checker skill, then commit and push | Done today when |

The times are a plan, not a rule: if a block runs over, finish its checks and move the next block home. A main decision is never moved after your AI: if it runs late, write and commit it at home before you ask your AI anything about it.

## Today, step by step

### Meeting 1

#### Step 11: Plan Customer Discovery

Today: instructions 1 to 4, in this order. The [step itself](../../step-11-plan-customer-discovery/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** "Would you use an AI bookkeeper?" gets a polite yes and tells you nothing. "Tell me about the last time you closed a month. What took longest?" gets a story, and the story is the evidence.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it audits your interview guide for leading questions. As your **developer**, it builds the tracker. As your **domain expert**, it plays an interviewee from your target profile so you can rehearse. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 11, and write your "Done when" sentence at the top of `step-11-plan-customer-discovery/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-11-plan-customer-discovery/README.md, venture/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Write the target profile.**

```text
From venture/docs/vertical-decision.md, problem.md and market.md, help me write venture/docs/discovery/target-profile.md: titles, company types and sizes, seniority, where these people gather (online and in person), and a priority order for whom to reach first with a reason for each. If there is more than one persona, give each its own section. Don't name any real person or company.
```

**3. Audit your guide.** Write `interview-guide.md` yourself first: about ten questions, from your three riskiest assumptions in `problem.md`.

```text
Audit my venture/docs/discovery/interview-guide.md. For each question, say whether it is leading, about the future, too broad, or likely to get a socially desirable answer, and suggest a rewrite about the last time it happened. Add two probes for the moments people deflect. Check that every one of my three riskiest assumptions is tested by at least one question and that nothing in it pitches my idea. Show the findings as a table I can accept or reject; don't rewrite the file until I say which.
```

**4. Outreach, consent and the tracker.**

```text
Draft venture/docs/discovery/outreach.md: a short message for each channel in my target profile, asking for 20 minutes to learn about how they handle [the problem] today, not to sell anything, and a follow-up cadence (when to follow up, at most twice). Draft consent.md from this step's README. Then create venture/evidence/discovery-tracker.csv with the columns in this README and no rows. Remind me that real names and contact details stay outside the repo, and never write any here.
```

### Meeting 2 (after your first five interviews, one to three weeks later)

#### Step 12: Talk to Real People

Today: instruction 4, in this order. The [step itself](../../step-12-talk-to-real-people/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** ten shop owners and bookkeepers, each telling you about the last month they closed. Some will tell you the problem is real and painful. Some will tell you they solved it years ago. Both are worth hearing.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks what surprised you after each interview. As your **developer**, it keeps the tracker and the synthesis tidy. As your **domain expert**, it helps you understand the terms and workflows people mention, which you then check with them. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**4. Synthesize every five.**

```text
Read INT-01 to INT-05 in venture/evidence/interviews/ and venture/docs/problem.md. Write synthesis-1.md with two lists, evidence for and evidence against each of my three riskiest assumptions, each point linked to the interviews it comes from, and any pattern by segment. Then check the balance: if one list is much longer, say whether that reflects what people said or what I chose to write down, citing the notes. Tell me what to ask differently in the next five.
```

### 🎭 Client role-play (10 minutes)

Your buddy plays a shop owner from your target profile, with a card from the instructor; you run the first ten minutes of your interview guide, asking only about the last time, until you have one real story, before you decide whom to talk to first. Then swap roles with a different card. Write three lines in `NOTES.md` under **Client role-play**: what the client said, what you learned, what you changed.

### 🔍 Peer check (10 minutes)

Swap seats with a classmate and check their work as a skeptic: swap interview guides and mark every question that asks about the future, leads, or pitches; then open your buddy's tracker and check it holds no name, phone, email or company name. Tell each other what you found before you commit; it isn't graded.

## Done today when

Tick each box before you leave. A box you can't tick is the first thing you do at home.

- [ ] Step 11: today's work (instructions 1 to 4) is done, or you know exactly what is left
- [ ] Your main decision for step 11 (whom you talk to first, and why them) is in the decision log, written with every AI app closed and committed before your AI built on it
- [ ] Step 12: today's work (instruction 4) is done, or you know exactly what is left
- [ ] Three role-play lines are in `NOTES.md`
- [ ] No real person's name, contact details or customer data in any file you changed
- [ ] The work-checker skill has checked each step you worked on (`Use the work-checker skill to check my step NN before I commit.`)
- [ ] Today's work committed and pushed in GitHub Desktop

**Commit before you leave.** Ask the work-checker skill, in your step's session, to check each step you worked on; anything it lists that you finish at home is fine. Then read the whole diff in GitHub Desktop, make one commit for today's work, naming the steps in its summary, and push. You tag a step `step-NN-done` when it is finished, usually at home.

## Home work after class 7

Plan about 14 to 16 hours, over two to six weeks of interviews. Short of time? See [what to cut first](../semester-edition.md#your-home-work-budget). Each prompt below is exact: copy it as it is.

**1. Finish the work.** Step 11: instructions 5 and 6, then tag `step-11-done` and push; Step 12: instructions 1, 2, 3, 5, 6 and 7, then tag `step-12-done` and push. In short: Step 11's talk-through and commit, tagged; then the interviews themselves, at least ten real ones, each debriefed the same day with your `interview-debrief` skill; the second synthesis after ten, the problem updated, your decision, the talk-through and the commit, tagged `step-12-done`.

**2. Practice questions,** on their own pages: [step 11](https://panaversity.github.io/learn-ai-native-startup/practice/step-11.html) and [step 12](https://panaversity.github.io/learn-ai-native-startup/practice/step-12.html). Answer each one on your own first, then read the answer and the reasons. At the end, the page gives you the step's `Practice:` and `Missed:` lines for its `NOTES.md` (your score and the domain of each miss), which step 52 gathers. Or practise with the practice-questions skill, in a new session of Claude Code or Codex (or the Claude chat tab with the skill uploaded). It gives you the same lines, and Claude or Codex also answers your questions:

```text
Practice questions for class 7.
```

Want more? The book's own lesson quizzes for the same steps:

```text
Use the practice-questions skill for the book's questions for step 11.
Use the practice-questions skill for the book's questions for step 12.
```

**3. Your notes and reflection.** Fill in each step's `NOTES.md` ([the layout](../notes-template.md)): the "Done when" sentence first, your route and your hours, your Dr. Gilsdorf grades, what the step asks for in it, and your reflection last: what you learned, what was hard and how you got past it, and what you will learn next on your own. Each decision goes in the decision log, not in `NOTES.md`.

**4. Check each step before you commit it,** in that step's session. Fix what it lists, then commit, tag the finished step `step-NN-done` and push in GitHub Desktop:

```text
Use the work-checker skill to check my step 11 before I commit.
Use the work-checker skill to check my step 12 before I commit.
```

**5. Read for the next class:** the lessons under **Before class** on [class 8](class-08.md)'s page.

**As an FDE:** Inside one client, discovery means two groups: the people who do the work and the people who own the result. As you plan your interviews, write one optional line in `NOTES.md` under **FDE lens**: if this were one client, who would be the sponsor, the daily users, the expert, and the person who signs off?

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex). **Free route:** the same; interviews cost nothing but time.

---

← [Class 6](class-06.md) · [All classes](README.md) · [Class 8](class-08.md) →
