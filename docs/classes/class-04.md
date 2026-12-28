# Class 4: Measure an AI Worker

**Steps:** [Step 6](../../step-06-measure-an-ai-worker/README.md) · **3 hours** · [week by week](README.md) · [the semester timetable](../semester-edition.md)

**The job.** A worker you can't measure is a worker you can't sell, price or improve. Your price, your margin and your promise to customers all rest on two numbers: how often the worker is right, and what each job costs. So you write twenty cases with your expert, each with the answer an accountant would give, check the worker's answers with code first and a judge second, and run the same set on a cheaper model. Before you see the numbers you write down what "good enough" means, so the numbers can't talk you into it afterwards. The class ends the Founder's Toolkit with the first AI-free challenge and your first defence. What you learn to check: a score is only as good as its cases, and a judge is only as good as its agreement with your expert.

> This page is your workspace for the class: start here, work down it, and tick the boxes at the end. Every prompt you need today is below, copied from the steps; the step READMEs stay the reference for the reading, the full checklists and anything this page doesn't cover.

**Before class: read in the book** (at home, so class time goes on building). Read the starred lesson at least; the rest are each step's *Learn first* lessons.

⭐ **If you read only one:** [24.2 Golden sets](https://agentfactory.panaversity.org/building-ai-workers/evaluating-ai-workers/golden-sets/), because class 4 measures your worker against a golden set, and this lesson shows what makes a case worth keeping.

- Step 6: Measure an AI Worker: [24.2 Golden sets](https://agentfactory.panaversity.org/building-ai-workers/evaluating-ai-workers/golden-sets/); [24.4 LLM-as-judge](https://agentfactory.panaversity.org/building-ai-workers/evaluating-ai-workers/llm-as-judge/); [21.12 What each call costs](https://agentfactory.panaversity.org/building-ai-workers/agent-loop-by-hand/tokens-caching-and-what-a-call-costs/); [29.1 Tokens and why output varies](https://agentfactory.panaversity.org/building-ai-workers/model-selection-and-cost/tokens-and-why-output-varies/); [29.3 Tiers: quality, latency and cost](https://agentfactory.panaversity.org/building-ai-workers/model-selection-and-cost/tiers/); [32.3 The model is the biggest bill](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/choosing-the-foundation/the-model-is-the-biggest-bill/)

**New words:** **golden set**, cases with the right answer for each, written with your expert, that every version of the worker must face; **held-out case**, a case kept out of the prompt and the examples, so the score shows how the worker does on work it hasn't seen; **code check**, a check written in code, such as an exact category match, run before any judge; **judge**, a model that grades an answer against a rubric, used only where code can't decide, and checked against your expert; **cost per job**, what one job costs, worked out from its tokens and the model's price; **project defence**, a short screen recording, in your own voice, walking through your own work at the end of a milestone.

**By the end of this class, you can:**

- write a golden set of twenty cases with your expert, and score the worker with code checks first and a judge second
- work out the cost of each call from its tokens, and compare a cheaper model on quality and cost
- defend the Founder's Toolkit in five minutes: it works, one job through the code, one call's cost, one decision you made yourself

**Your main decisions:** step 06, what "good enough" means, and whether the cheaper model meets it (after the evidence). Each is yours: with every AI app closed, write two real options and your choice in `venture/docs/decision-log.md`, commit a decision marked *before the build* before your AI builds on it, and only then let your co-founder argue the other side ([How every class works](../student-guide.md#how-every-class-works)).

**Have open:** Claude Code (or Codex) on your fork, a new session for each step, GitHub Desktop, `venture/docs/decision-log.md`, a terminal for keys and secrets and the Cloudflare and Neon dashboards.

**What you'll make** (much of it is finished at home): `venture/toolkit/tiny-worker/golden/cases.jsonl` (twenty cases, with your expert), `promptfooconfig.yaml`, `provider.ts` and `eval-report.md` comparing two models on quality and cost per job; your "good enough" bar and your verdict on the cheaper model in the decision log; the AI-free challenge line and the Defence 1 link in `NOTES.md`, tagged `step-06-done`.

## The plan for the 3 hours

| Start | Do | Where |
| --- | --- | --- |
| 0:00 | Recall of the reading, then a 10-minute concept talk | — |
| 0:15 | Start a new session for this step | Step 6, instruction 1 |
| 0:35 | Write the golden set with your expert | Step 6, instruction 2 |
| 1:25 | Build the eval | Step 6, instruction 3 |
| 2:15 | 🧠 AI-free challenge, every AI app closed | Below |
| 2:35 | 🎙️ Defence rehearsal in pairs | Below |
| 2:50 | Check each step with the work-checker skill, then commit and push | Done today when |

The times are a plan, not a rule: if a block runs over, finish its checks and move the next block home. A main decision is never moved after your AI: if it runs late, write and commit it at home before you ask your AI anything about it.

## Today, step by step

### Step 6: Measure an AI Worker

Today: instructions 1 to 3, in this order. The [step itself](../../step-06-measure-an-ai-worker/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** your price, your margin and your promise to customers all rest on two numbers: how often the worker is right, and what each job costs. For Ledger Desk: twenty bank lines, the category an accountant would choose for each, and the cost of categorizing all twenty on two models.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it challenges whether a cheaper model is good enough. As your **developer**, it builds and runs the eval. As your **domain expert**, it drafts golden-set cases and the expected answers for your expert to correct. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 6, and write your "Done when" sentence at the top of `step-06-measure-an-ai-worker/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-06-measure-an-ai-worker/README.md, venture/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Write the golden set with your expert.**

```text
Help me write venture/toolkit/tiny-worker/golden/cases.jsonl: twenty cases for my worker's job [for Ledger Desk: categorize a bank line], with fifteen common cases, three awkward ones and two that would be costly to get wrong. All data must be made up or anonymized. Leave the "expected" field empty: my expert and I fill in every right answer ourselves. Mark five cases held_out: true.
```

Fill in every expected answer with your expert. Don't let Claude fill them.

**3. Build the eval.**

```text
Read the evaluation docs and book lesson 24.4. Read the Promptfoo getting-started, custom-provider and assertion docs. Set up Promptfoo in venture/toolkit/tiny-worker/ with promptfooconfig.yaml and provider.ts (the worker as a custom TypeScript provider), loading the cases that aren't held out from golden/cases.jsonl. Check the category with a code assertion, and only for the reason use a model-graded rubric (sound, weak, wrong). Work out each case's cost from its input and output tokens and the published prices, kept in one prices.ts file with the date you read them. Have a small script turn Promptfoo's results into eval-report.md with the score, each failure with the worker's answer and the right one, and the total and per-case cost. Run it once with npx promptfoo eval, and show me the results view.
```

### 🧠 AI-free challenge (20 minutes)

With every AI app closed, take one job from your trace and work out its cost by hand from the tokens and the price page; then name one golden case your worker would get wrong and say why. Write one line in `NOTES.md` under **AI-free challenge**: what you found, and what you couldn't.

### 🎙️ Defence rehearsal

In pairs, take turns with the defence's four parts in your own words ([SUBMITTING, section 10](../../SUBMITTING.md#10-defend-your-project)): it works; one job through the code or one piece of evidence end to end; one isolation, approval or cost decision; one decision you made yourself, and one thing your AI proposed that you changed. Your partner asks one question a grader would. You record the real defence at home, in one take.

## Done today when

Tick each box before you leave. A box you can't tick is the first thing you do at home.

- [ ] Step 6: today's work (instructions 1 to 3) is done, or you know exactly what is left
- [ ] Your AI-free challenge line is in `NOTES.md`
- [ ] You rehearsed your defence, and your partner asked you a grader's question
- [ ] No real person's name, contact details or customer data in any file you changed
- [ ] The work-checker skill has checked each step you worked on (`Use the work-checker skill to check my step NN before I commit.`)
- [ ] Today's work committed and pushed in GitHub Desktop

**Commit before you leave.** Ask the work-checker skill, in your step's session, to check each step you worked on; anything it lists that you finish at home is fine. Then read the whole diff in GitHub Desktop, make one commit for today's work, naming the steps in its summary, and push. You tag a step `step-NN-done` when it is finished, usually at home.

## Home work after class 4

Plan about 2 to 4 hours, plus the defence. Short of time? See [what to cut first](../semester-edition.md#your-home-work-budget). Each prompt below is exact: copy it as it is.

**1. Finish the work.** Step 6: instructions 4 to 7, then tag `step-06-done` and push. In short: Compare the cheaper model and write `eval-report.md`; your decision on the cheaper model; record Defence 1 (up to five minutes, your voice, a link the grader can open); the talk-through and the commit, tagged `step-06-done`.

**2. Practice questions,** on their own page: [step 6](https://panaversity.github.io/learn-ai-native-startup/practice/step-06.html). Answer each one on your own first, then read the answer and the reasons. At the end, the page gives you the step's `Practice:` and `Missed:` lines for its `NOTES.md` (your score and the domain of each miss), which step 52 gathers. Or practise with the practice-questions skill, in a new session of Claude Code or Codex (or the Claude chat tab with the skill uploaded). It gives you the same lines, and Claude or Codex also answers your questions:

```text
Practice questions for class 4.
```

Want more? The book's own lesson quizzes for the same steps:

```text
Use the practice-questions skill for the book's questions for step 6.
```

**3. Your notes and reflection.** Fill in each step's `NOTES.md` ([the layout](../notes-template.md)): the "Done when" sentence first, your route and your hours, your Dr. Gilsdorf grades, what the step asks for in it, and your reflection last: what you learned, what was hard and how you got past it, and what you will learn next on your own. Each decision goes in the decision log, not in `NOTES.md`.

**4. Check each step before you commit it,** in that step's session. Fix what it lists, then commit, tag the finished step `step-NN-done` and push in GitHub Desktop:

```text
Use the work-checker skill to check my step 6 before I commit.
```

**5. Read for the next class:** the lessons under **Before class** on [class 5](class-05.md)'s page.

**6. Submit milestone 1,** last, once everything above is committed, tagged and pushed: update the form with your fork's URL, `6` as the last step you completed, and your latest defence video's link ([SUBMITTING, section 8](../../SUBMITTING.md#8-submit-your-work)).

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex), plus model API credit for two eval runs on two models (a dollar or two). **Free route:** run the eval on two free models through AI Gateway, and price the paid model you would use from its price page; say so in `eval-report.md`.

---

← [Class 3](class-03.md) · [All classes](README.md) · [Class 5](class-05.md) →
