# Class 8: Price it before you build, and the prototype as a prop

**Steps:** [Step 13](../../step-13-price-it-before-you-build/README.md), [Step 14](../../step-14-the-prototype-as-a-prop/README.md) · **3 hours** · [week by week](README.md) · [the semester timetable](../semester-edition.md)

**The job.** Most founders set a price after they build, and find out too late that each job costs more than they charge. You do it the other way round. With a small cost model, tests first, you work out what a closed month costs in model calls, runtime and the accountant's review minutes, set a first price from what your interviewees say they spend today, and find the line that decides the margin. Then you build a prototype, but only as a prop: the one interaction your solution depends on, built with your AI and nothing more. You rehearse a session with a classmate, then show it to five people from your target profile and write down what each one did, not what they said. What you learn to check: the price comes from interview evidence, the cost from the model's price page, and the prop's verdict from behaviour.

> This page is your workspace for the class: start here, work down it, and tick the boxes at the end. Every prompt you need today is below, copied from the steps; the step READMEs stay the reference for the reading, the full checklists and anything this page doesn't cover.

**Before class: read in the book** (at home, so class time goes on building). Read the starred lesson at least; the rest are each step's *Learn first* lessons.

⭐ **If you read only one:** [32.3 The model is the biggest bill](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/choosing-the-foundation/the-model-is-the-biggest-bill/), because class 8 prices the work before you build it, and the model bill is the first line of that price.

- Step 13: Price It Before You Build: [32.3 The model is the biggest bill](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/choosing-the-foundation/the-model-is-the-biggest-bill/); [32.4 Price your own worker](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/choosing-the-foundation/price-your-own-worker/); [37.1 Contribution, not profit](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-economics-of-digital-ftes/contribution-not-profit/); [The numbers and the risks](https://agentfactory.panaversity.org/from-skills-to-income/the-numbers-and-the-risks/)
- Step 14: The Prototype as a Prop: [27.1 Workflow or agent](https://agentfactory.panaversity.org/building-ai-workers/agent-architecture/workflow-or-agent/)

**New words:** **price per result**, what a customer pays for one finished result, such as one closed month, set from what they spend today; **Contribution I**, the price of a result minus the model calls, runtime and review minutes it took; **sensitivity**, how much the contribution moves when one assumption moves, so you know which line matters most; **prop**, a prototype built only to start a conversation, not to prove a business; **core interaction**, the single moment your solution depends on, such as the owner answering three questions on their phone; **behaviour over opinion**, writing down what people did with the prop, not what they said about it.

**By the end of this class, you can:**

- build a small cost model in TypeScript, tests first, from tokens per job, runtime and review minutes
- set a first price per result from what your interviewees spend today, work out the contribution on paper, and find the line that matters most
- build only the core interaction as a prop, run it with five people, and change your solution from what they did

**Your main decisions:** step 13, the first price per result (after the evidence); step 14, the one core interaction the prop shows (before the build). Each is yours: with every AI app closed, write two real options and your choice in `venture/docs/decision-log.md`, commit a decision marked *before the build* before your AI builds on it, and only then let your co-founder argue the other side ([How every class works](../student-guide.md#how-every-class-works)).

**Have open:** Claude Code (or Codex) on your fork, a new session for each step, GitHub Desktop, `venture/docs/decision-log.md` and your evidence folders (no names, ever).

**What you'll make** (much of it is finished at home): `venture/toolkit/cost-model/` with `model.ts` and `model.test.ts` (your tests first) and `venture/docs/first-price.md` (price per result, contribution for one customer, sensitivity, the line that matters most, and your business-value sheet), tagged `step-13-done`; `venture/prototype/` with its `README.md`, `venture/evidence/prototype-sessions.md` (five sessions, behaviour not opinions) and `venture/docs/solution-concept.md` updated from them, tagged `step-14-done`.

## The plan for the 3 hours

| Start | Do | Where |
| --- | --- | --- |
| 0:00 | Recall of the reading, then a 10-minute concept talk | — |
| 0:15 | Start a new session for this step | Step 13, instruction 1 |
| 0:30 | Break the job down | Step 13, instruction 2 |
| 1:05 | Specify and test, then let Claude build | Step 13, instruction 3 |
| 1:40 | 🎭 Client role-play, just before the decision it informs | Below |
| 1:50 | Start a new session for this step | Step 14, instruction 1 |
| 2:05 | Find the core interaction | Step 14, instruction 2 |
| 2:40 | 🔍 Peer check: a classmate checks your work as a skeptic | Below |
| 2:50 | Check each step with the work-checker skill, then commit and push | Done today when |

The times are a plan, not a rule: if a block runs over, finish its checks and move the next block home. A main decision is never moved after your AI: if it runs late, write and commit it at home before you ask your AI anything about it.

## Today, step by step

### Step 13: Price It Before You Build

Today: instructions 1 to 3, in this order. The [step itself](../../step-13-price-it-before-you-build/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** a shop owner told you they pay a bookkeeper a fixed amount a month, or lose a weekend to it. If Ledger Desk charges less than that, and each closed month costs it a fraction in model calls and accountant review, there is a business. If not, better to know now.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it plays a buyer who thinks your price is too high. As your **developer**, it builds the cost model to your tests. As your **domain expert**, it explains how the work is priced and billed in your field today. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 13, and write your "Done when" sentence at the top of `step-13-price-it-before-you-build/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-13-price-it-before-you-build/README.md, venture/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Break the job down.**

```text
Read book lessons 32.3 and 32.4, venture/docs/problem.md and my interview files. Help me list the kinds of work in one job of my venture [for Ledger Desk: one month of books kept and closed for one small shop], with how many items of each a typical customer has, which need a model and which can be plain code, and which a person reviews. Ask me, rather than guess, where my interviews or my expert have the answer. Don't write code yet.
```

**3. Specify and test, then let Claude build.** Write `SPEC.md` in `venture/toolkit/cost-model/` with the parts of a job and three tests you want, and commit it. Then:

```text
Read venture/toolkit/cost-model/SPEC.md. Write model.test.ts from it first and show me the tests failing, then model.ts until they pass. Keep prices in one object with the date read, and label every input as measured, quoted or guessed. Use the step 6 eval report for the tokens per item where it applies, and label those as measured. Don't change my spec.
```

### Step 14: The Prototype as a Prop

Today: instructions 1 and 2, in this order. The [step itself](../../step-14-the-prototype-as-a-prop/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** for Ledger Desk, the core interaction might be "the owner gets three questions about unclear transactions on their phone, answers them in a minute, and sees the month close". Watching five owners answer those questions tells you more than any survey.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks what the prop must prove, and what it must not promise. As your **developer**, it builds the prop. As your **domain expert**, it plays a user from the field so you can rehearse a session before the real five. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 14, and write your "Done when" sentence at the top of `step-14-the-prototype-as-a-prop/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-14-the-prototype-as-a-prop/README.md, venture/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Find the core interaction.**

```text
From venture/docs/problem.md, my interview syntheses and my vertical decision, help me write venture/docs/solution-concept.md: the solution in one paragraph, the single interaction it depends on most, and what a prop should leave out. Challenge me if the interaction I pick isn't the riskiest one. Don't build anything yet.
```

### 🎭 Client role-play (10 minutes)

Your buddy plays a shop owner trying your prop for the first time, with a card from the instructor; you say only what the task is, then watch and ask "what are you looking for now?", without explaining the screen, before you decide on the core interaction. Then swap roles with a different card. Write three lines in `NOTES.md` under **Client role-play**: what the client said, what you learned, what you changed.

### 🔍 Peer check (10 minutes)

Swap seats with a classmate and check their work as a skeptic: run your buddy's cost-model tests, then change one assumption (review minutes per job) and see if the price still leaves a margin. Then read their prototype-session notes: behaviour, or opinions? Tell each other what you found before you commit; it isn't graded.

## Done today when

Tick each box before you leave. A box you can't tick is the first thing you do at home.

- [ ] Step 13: today's work (instructions 1 to 3) is done, or you know exactly what is left
- [ ] Step 14: today's work (instructions 1 and 2) is done, or you know exactly what is left
- [ ] Your main decision for step 14 (the one core interaction the prop shows) is in the decision log, written with every AI app closed and committed before your AI built on it
- [ ] Three role-play lines are in `NOTES.md`
- [ ] No real person's name, contact details or customer data in any file you changed
- [ ] The work-checker skill has checked each step you worked on (`Use the work-checker skill to check my step NN before I commit.`)
- [ ] Today's work committed and pushed in GitHub Desktop

**Commit before you leave.** Ask the work-checker skill, in your step's session, to check each step you worked on; anything it lists that you finish at home is fine. Then read the whole diff in GitHub Desktop, make one commit for today's work, naming the steps in its summary, and push. You tag a step `step-NN-done` when it is finished, usually at home.

## Home work after class 8

Plan about 8 to 10 hours, plus five prototype sessions. Short of time? See [what to cut first](../semester-edition.md#your-home-work-budget). Each prompt below is exact: copy it as it is.

**1. Finish the work.** Step 13: instructions 4 to 6, then tag `step-13-done` and push; Step 14: instructions 3 to 6, then tag `step-14-done` and push. In short: Step 13: price it, find the line that matters, fill in the business-value sheet, your decision on the first price, the talk-through and the commit, tagged; step 14: finish the prop on synthetic data, run five sessions with people from your target profile, update the solution concept, the talk-through and the commit, tagged.

**2. Practice questions,** on their own pages: [step 13](https://panaversity.github.io/learn-ai-native-startup/practice/step-13.html) and [step 14](https://panaversity.github.io/learn-ai-native-startup/practice/step-14.html). Answer each one on your own first, then read the answer and the reasons. At the end, the page gives you the step's `Practice:` and `Missed:` lines for its `NOTES.md` (your score and the domain of each miss), which step 52 gathers. Or practise with the practice-questions skill, in a new session of Claude Code or Codex (or the Claude chat tab with the skill uploaded). It gives you the same lines, and Claude or Codex also answers your questions:

```text
Practice questions for class 8.
```

Want more? The book's own lesson quizzes for the same steps:

```text
Use the practice-questions skill for the book's questions for step 13.
Use the practice-questions skill for the book's questions for step 14.
```

**3. Your notes and reflection.** Fill in each step's `NOTES.md` ([the layout](../notes-template.md)): the "Done when" sentence first, your route and your hours, your Dr. Gilsdorf grades, what the step asks for in it, and your reflection last: what you learned, what was hard and how you got past it, and what you will learn next on your own. Each decision goes in the decision log, not in `NOTES.md`.

**4. Check each step before you commit it,** in that step's session. Fix what it lists, then commit, tag the finished step `step-NN-done` and push in GitHub Desktop:

```text
Use the work-checker skill to check my step 13 before I commit.
Use the work-checker skill to check my step 14 before I commit.
```

**5. Read for the next class:** the lessons under **Before class** on [class 9](class-09.md)'s page.

**As an FDE:** The business-value sheet is the business case an FDE agrees with a client's sponsor before building. Mark which numbers a client would have to give you, and which you could only measure in a pilot.

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex), plus a few cents of model credit to time one real job for the cost model. **Free route:** price the paid model you would use from its price page and say so; the prop can run on a free model.

---

← [Class 7](class-07.md) · [All classes](README.md) · [Class 9](class-09.md) →
