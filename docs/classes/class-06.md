# Class 6: A problem you can test, and the market around it

**Steps:** [Step 9](../../step-09-a-problem-you-can-test/README.md), [Step 10](../../step-10-market-and-competitors/README.md) · **3 hours** · [week by week](README.md) · [the semester timetable](../semester-edition.md)

**The job.** A startup idea is a guess about someone else's problem. Today you write that guess so it can be proved wrong. "Small businesses hate bookkeeping" can't be tested; "owners of shops with one to three outlets spend six to ten hours a month on their books and find out about cash problems too late" can, and class 7 will. You write the first version yourself, sharpen it in rounds, and name the assumptions that would sink it, each with a kill criterion you set before you look. Then you look around: every problem worth solving already has someone solving it. You map the competitors, make the strongest case for each, size the market from public data, and work back from the company you want to the customers it needs. What you learn to check: every number has a source, and the evidence against is written with the same care as the evidence for.

> This page is your workspace for the class: start here, work down it, and tick the boxes at the end. Every prompt you need today is below, copied from the steps; the step READMEs stay the reference for the reading, the full checklists and anything this page doesn't cover.

**Before class: read in the book** (at home, so class time goes on building). Read the starred lesson at least; the rest are each step's *Learn first* lessons.

⭐ **If you read only one:** [Starting an AI-native services firm](https://agentfactory.panaversity.org/from-skills-to-income/starting-an-ai-native-services-firm/), because it shows what a services firm must prove before it builds, which is what your problem statement in class 6 sets out to test.

- Step 9: A Problem You Can Test: [Starting an AI-native services firm](https://agentfactory.panaversity.org/from-skills-to-income/starting-an-ai-native-services-firm/)
- Step 10: Market and Competitors: [How AI-native firms change whole industries](https://agentfactory.panaversity.org/from-skills-to-income/how-ai-native-firms-change-industries/)

**New words:** **problem hypothesis**, who has the problem, how often, how badly in time or money, and what they do about it now, written so it can be proved wrong; **current alternative**, what people do about the problem today, even if it is a spreadsheet and a tired owner; **riskiest assumption**, the belief your idea depends on most, and the one to test first; **kill criterion**, the result that would make you drop or change the idea, written before you look; **bottom-up sizing**, a market size built from buyers you can count times what they pay, with every assumption stated; **work back**, start from the size of company you want, and work back to the revenue and customers it needs.

**By the end of this class, you can:**

- write your problem so a stranger could test it, sharpen it in rounds, and name its three riskiest assumptions with kill criteria
- map your competitors in four tiers, argue each one's strongest case, and mine their customers' public reviews
- size your market bottom-up with sources, find who holds the budget, check three trends, and work back from the company you want to build

**Your main decisions:** step 09, the problem hypothesis and its kill criteria (after the evidence); step 10, which competitor is the real threat, and whether the market can carry the company you want (after the evidence). Each is yours: with every AI app closed, write two real options and your choice in `venture/docs/decision-log.md`, commit a decision marked *before the build* before your AI builds on it, and only then let your co-founder argue the other side ([How every class works](../student-guide.md#how-every-class-works)).

**Have open:** Claude Code (or Codex) on your fork, a new session for each step, GitHub Desktop and `venture/docs/decision-log.md`.

**What you'll make** (much of it is finished at home): `venture/docs/problem.md` (the hypothesis, the current alternative, three riskiest assumptions with what would have to be true and your kill criteria, and the case against), tagged `step-09-done`; `venture/docs/market.md` (competitors in four tiers with the strongest case for each, review mining, TAM, SAM and SOM bottom-up with a source for every number, the budget holder, three trends, and the road to scale), tagged `step-10-done`.

## The plan for the 3 hours

| Start | Do | Where |
| --- | --- | --- |
| 0:00 | Recall of the reading, then a 10-minute concept talk | — |
| 0:15 | Start a new session for this step | Step 9, instruction 1 |
| 0:25 | Write the first version yourself | Step 9, instruction 2 |
| 0:50 | Sharpen it in rounds | Step 9, instruction 3 |
| 1:15 | Find the riskiest assumptions | Step 9, instruction 4 |
| 1:40 | Start a new session for this step | Step 10, instruction 1 |
| 1:50 | Map the competitors | Step 10, instruction 2 |
| 2:15 | Argue their case | Step 10, instruction 3 |
| 2:40 | 🔍 Peer check: a classmate checks your work as a skeptic | Below |
| 2:50 | Check each step with the work-checker skill, then commit and push | Done today when |

The times are a plan, not a rule: if a block runs over, finish its checks and move the next block home. A main decision is never moved after your AI: if it runs late, write and commit it at home before you ask your AI anything about it.

## Today, step by step

### Step 9: A Problem You Can Test

Today: instructions 1 to 4, in this order. The [step itself](../../step-09-a-problem-you-can-test/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** "Small businesses hate bookkeeping" can't be tested. "Owners of independent shops with one to three outlets spend six to ten hours a month on their books, pay a part-time bookkeeper or fall months behind, and find out about cash problems too late" can, and step 12 will.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it pushes back where your problem statement is vague. As your **developer**, it has no code to write yet. As your **domain expert**, it tells you how people in the field describe this problem, and which words they would never use. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 9, and write your "Done when" sentence at the top of `step-09-a-problem-you-can-test/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-09-a-problem-you-can-test/README.md, venture/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Write the first version yourself.** Write the problem statement in four sentences, by hand, before you ask Claude anything.

**3. Sharpen it in rounds.**

```text
Here is my problem statement: [paste]. Create venture/docs/problem.md with it as version 1. Grade it out of 10 on one question: could a stranger test it and prove it wrong? For each part (who, how often, how badly, what they do now), say what is vague and ask me one question to make it specific. Write each improved version below the last, with what changed, for at most four rounds. Don't add facts I haven't given you.
```

**4. Find the riskiest assumptions.**

```text
List every assumption my idea depends on, from the problem statement, venture/docs/vertical-decision.md and the expert's rules in venture/ksor/knowledge/rules/. Then help me pick the three that would end the idea if false. For each, write what would have to be true, the interview question that would test it (about the last time it happened, never about the future), and what I will do if it is false. Add them to problem.md.
```

### Step 10: Market and Competitors

Today: instructions 1 to 3, in this order. The [step itself](../../step-10-market-and-competitors/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** Ledger Desk competes with bookkeeping software, local bookkeepers and accounting firms, the bank's own tools, and the owner who does it at midnight. Each one wins for some buyers, and you need to know which.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it argues each competitor's case. As your **developer**, it has no code to write yet. As your **domain expert**, it explains how buyers in the field choose, buy and switch today. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 10, and write your "Done when" sentence at the top of `step-10-market-and-competitors/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-10-market-and-competitors/README.md, venture/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Map the competitors.**

```text
Using web search, list competitors for my vertical (venture/docs/vertical-decision.md) and beachhead in four tiers: direct, indirect (including doing nothing or a spreadsheet), possible acquirers and adjacent players. For each, give who they serve, how they charge and a link to a page that shows it; for the systems my buyers already run, also their public API and app marketplace. Mark anything you couldn't confirm from a source. Don't start market.md yet.
```

**3. Argue their case.**

```text
For each of the five most important competitors, make the strongest case for why a buyer in my beachhead chooses them and not me, as their best salesperson would. Then search public reviews of each and group the top complaints, with links, without copying any reviewer's name. Create venture/docs/market.md with sections 1 and 2.
```

### 🔍 Peer check (10 minutes)

Swap seats with a classmate and check their work as a skeptic: read your buddy's problem statement aloud: could a stranger test it next week? Then pick one number in their market size and find its source together; a number with no source goes back. Tell each other what you found before you commit; it isn't graded.

## Done today when

Tick each box before you leave. A box you can't tick is the first thing you do at home.

- [ ] Step 9: today's work (instructions 1 to 4) is done, or you know exactly what is left
- [ ] Step 10: today's work (instructions 1 to 3) is done, or you know exactly what is left
- [ ] No real person's name, contact details or customer data in any file you changed
- [ ] The work-checker skill has checked each step you worked on (`Use the work-checker skill to check my step NN before I commit.`)
- [ ] Today's work committed and pushed in GitHub Desktop

**Commit before you leave.** Ask the work-checker skill, in your step's session, to check each step you worked on; anything it lists that you finish at home is fine. Then read the whole diff in GitHub Desktop, make one commit for today's work, naming the steps in its summary, and push. You tag a step `step-NN-done` when it is finished, usually at home.

## Home work after class 6

Plan about 7 to 9 hours. Short of time? See [what to cut first](../semester-edition.md#your-home-work-budget). Each prompt below is exact: copy it as it is.

**1. Finish the work.** Step 9: instructions 5 to 7, then tag `step-09-done` and push; Step 10: instructions 4 to 8, then tag `step-10-done` and push. In short: Step 09's case against, your decision on the hypothesis and its kill criteria, the talk-through and the commit, tagged; step 10's market size, budget holder, trends and road to scale, your decision, the talk-through and the commit, tagged.

**2. Practice questions,** on their own pages: [step 9](https://panaversity.github.io/learn-ai-native-startup/practice/step-09.html) and [step 10](https://panaversity.github.io/learn-ai-native-startup/practice/step-10.html). Answer each one on your own first, then read the answer and the reasons. At the end, the page gives you the step's `Practice:` and `Missed:` lines for its `NOTES.md` (your score and the domain of each miss), which step 52 gathers. Or practise with the practice-questions skill, in a new session of Claude Code or Codex (or the Claude chat tab with the skill uploaded). It gives you the same lines, and Claude or Codex also answers your questions:

```text
Practice questions for class 6.
```

Want more? The book's own lesson quizzes for the same steps:

```text
Use the practice-questions skill for the book's questions for step 9.
Use the practice-questions skill for the book's questions for step 10.
```

**3. Your notes and reflection.** Fill in each step's `NOTES.md` ([the layout](../notes-template.md)): the "Done when" sentence first, your route and your hours, your Dr. Gilsdorf grades, what the step asks for in it, and your reflection last: what you learned, what was hard and how you got past it, and what you will learn next on your own. Each decision goes in the decision log, not in `NOTES.md`.

**4. Check each step before you commit it,** in that step's session. Fix what it lists, then commit, tag the finished step `step-NN-done` and push in GitHub Desktop:

```text
Use the work-checker skill to check my step 9 before I commit.
Use the work-checker skill to check my step 10 before I commit.
```

**5. Read for the next class:** the lessons under **Before class** on [class 7](class-07.md)'s page.

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex). **Free route:** the same; nothing here needs a paid plan. A free AI's web research needs every source opened and checked by hand.

---

← [Class 5](class-05.md) · [All classes](README.md) · [Class 7](class-07.md) →
