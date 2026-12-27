# Class 2: How AI Workers work, and code you can direct

**Steps:** [Step 2](../../step-02-how-ai-workers-work/README.md), [Step 3](../../step-03-code-you-can-direct/README.md) · **3 hours** · [week by week](README.md) · [the semester timetable](../semester-edition.md)

**The job.** Your company will sell work done by an AI Worker, so first you see one work, by hand. In Part A you build a tiny worker for your venture: given a bank line, it looks up the business's categories with a tool and suggests one. It has one model call, one tool and a loop that stops at a turn cap or a dollar cap, and every call is traced. You set the model key's spending limit before the first call, and the worker's test replays a recorded answer, so it needs no key. In Part B you learn the build method you will use in every technical step: you write the spec and the failure tests, the AI writes the code until they pass, and you review it. What you learn to check: the trace and the tests say what happened; the AI's summary doesn't.

> This page is your workspace for the class: start here, work down it, and tick the boxes at the end. Every prompt you need today is below, copied from the steps; the step READMEs stay the reference for the reading, the full checklists and anything this page doesn't cover.

**Before class: read in the book** (at home, so class time goes on building). Read the starred lesson at least; the rest are each step's *Learn first* lessons.

⭐ **If you read only one:** [21.8 The stops you add yourself](https://agentfactory.panaversity.org/building-ai-workers/agent-loop-by-hand/the-stops-you-add-yourself/), because it explains the caps you will set on your first worker in class 2, before it can run up a bill.

- Step 2: How AI Workers Work: [21.1 What is an agent, in code?](https://agentfactory.panaversity.org/building-ai-workers/agent-loop-by-hand/what-an-agent-is-in-code/); [21.8 The stops you add yourself](https://agentfactory.panaversity.org/building-ai-workers/agent-loop-by-hand/the-stops-you-add-yourself/); [17.1 MCP in one picture](https://agentfactory.panaversity.org/building-ai-workers/connectors-and-mcp/mcp-in-one-picture/)
- Step 3: Code You Can Direct: [32.8 Set up once, and build with Claude Code](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/choosing-the-foundation/set-up-once-with-claude-code/); [13.1 You read, the agent writes](https://agentfactory.panaversity.org/building-ai-workers/programming-fundamentals/you-read-the-agent-writes/); [13.11 Tests first](https://agentfactory.panaversity.org/building-ai-workers/programming-fundamentals/tests-first/); [15.3 Layers of trust](https://agentfactory.panaversity.org/building-ai-workers/code-review/why-review-changes/)

**New words:** **token**, the unit a model reads and writes, and the unit it is priced in; **tool**, a function your code offers the model, with a name, a description and an input schema; the model asks, your code runs it; **stop reason**, the field in each model response that says why it stopped: it finished, it wants a tool, or it hit a limit; **turn and dollar caps**, limits your code checks before every model call, so a worker always stops by itself; **recorded answer**, a saved model response the tests replay, so tests need no key and cost nothing; **spec**, a short description of what the code must do, including its edge cases, written before any code; **failure test**, a test that fails until the code is right, written by you before the AI writes the code.

**By the end of this class, you can:**

- build a tiny AI Worker by hand for your venture: one model call, one tool, a loop with caps, and a trace of every call
- test the worker from a recorded answer, with no key and no cost, and read its trace to say what it did and what it cost
- write a spec and failure tests yourself, let Claude Code (or Codex) write the code until they pass, and review it with a checklist

**Your main decisions:** step 02, the worker's turn and dollar caps (before the build); step 03, the spec's edge cases: what counts as a match (before the build). Each is yours: with every AI app closed, write two real options and your choice in `venture/docs/decision-log.md`, commit a decision marked *before the build* before your AI builds on it, and only then let your co-founder argue the other side ([How every class works](../student-guide.md#how-every-class-works)).

**Have open:** Claude Code (or Codex) on your fork, a new session for each step, GitHub Desktop, `venture/docs/decision-log.md` and a terminal for keys and secrets.

**What you'll make** (much of it is finished at home): `venture/toolkit/tiny-worker/` with its caps, one tool, `trace.json` from one real run and a test from a recorded answer, tagged `step-02-done`; `venture/toolkit/match-bank-line/` (or your venture's function) with your `SPEC.md`, `match.test.ts` written by you, `match.ts` written by the AI, and your `REVIEW.md`, tagged `step-03-done`; your caps and your edge cases as your decisions in the decision log.

## The plan for the 3 hours

| Start | Do | Where |
| --- | --- | --- |
| 0:00 | Recall of the reading, then a 10-minute concept talk | — |
| 0:15 | Start a new session for this step | Step 2, instruction 1 |
| 0:25 | Set the key and the limit first | Step 2, instruction 2 |
| 0:50 | Build the loop | Step 2, instruction 3 |
| 1:15 | Run it once, for real | Step 2, instruction 4 |
| 1:40 | Start a new session for this step | Step 3, instruction 1 |
| 1:50 | Learn to read the code first | Step 3, instruction 2 |
| 2:15 | Write the spec and the tests yourself | Step 3, instruction 3 |
| 2:40 | 🔍 Peer check: a classmate checks your work as a skeptic | Below |
| 2:50 | Check each step with the work-checker skill, then commit and push | Done today when |

The times are a plan, not a rule: if a block runs over, finish its checks and move the next block home. A main decision is never moved after your AI: if it runs late, write and commit it at home before you ask your AI anything about it.

## Today, step by step

### Step 2: How AI Workers Work

Today: instructions 1 to 4, in this order. The [step itself](../../step-02-how-ai-workers-work/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** before you promise a customer that an AI Worker will do their work, see one do a small piece of it, and see exactly what it did and what it cost. For Ledger Desk: given a bank line, look up the business's categories with a tool and suggest one.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks what you want the worker to do, and why. As your **developer**, it builds the first loop, runs it and tests it with no key. As your **domain expert**, it plays a professional in your field so the worker has a realistic task. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 2, and write your "Done when" sentence at the top of `step-02-how-ai-workers-work/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-02-how-ai-workers-work/README.md, venture/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Set the key and the limit first.** In the [Console](https://platform.claude.com/), create a workspace for this academy, set its monthly spending limit, and create a key in it.

```text
Set up venture/toolkit/tiny-worker/ as a small TypeScript project (strict mode, Node 24, Vitest for tests). Put ANTHROPIC_API_KEY in a git-ignored .env and add an .env.example with a placeholder. Check that .env is ignored before you do anything else. Explain each file you create in one line.
```

**3. Build the loop.**

```text
Read the Messages API and tool use docs. Build a tiny worker for my venture in venture/toolkit/tiny-worker/: one tool, [for Ledger Desk: lookupCategories, returning a made-up chart of accounts for a made-up bakery], and a loop that sends the task, runs the tool when the model asks, sends back the result, and stops on the model's answer, after five turns, or when the run's cost passes five cents, whichever comes first. Write each call's input tokens, output tokens, cost and time to trace.json. Keep the code short enough that I can read every line, with a comment on why each part exists. Plan first and show me the plan before writing.
```

**4. Run it once, for real.**

```text
Run the worker once on this task: [for Ledger Desk: "Suggest a category for the bank line 'METRO FLOUR SUPPLY 4,250.00 DR' and say why"]. Show me the trace: each call, whether the model asked for the tool, the stop reason, and the total cost. Then walk me through the loop line by line and ask me three questions to check I understood it.
```

### Step 3: Code You Can Direct

Today: instructions 1 to 3, in this order. The [step itself](../../step-03-code-you-can-direct/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** your product will be written mostly by an AI. The founder's protection is a spec and tests that only the right code passes. For Ledger Desk: match each bank line to the transaction already recorded for it, or say there is no match.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it challenges whether your spec says what you mean. As your **developer**, it writes the code to your spec and tests, and runs them. As your **domain expert**, it checks that your test cases match how the work is really done. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 3, and write your "Done when" sentence at the top of `step-03-code-you-can-direct/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-03-code-you-can-direct/README.md, venture/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Learn to read the code first.**

```text
Teach me enough TypeScript to read the tiny worker in venture/toolkit/tiny-worker/: types, interfaces, functions, async/await, imports and exports, and how a Vitest test is written and how it fails. Use lines from that code as examples, one idea at a time, and after each idea give me a two-line exercise and check my answer. Don't change any files.
```

**3. Write the spec and the tests yourself.** Write `SPEC.md` by hand, with your expert if you have one. Then ask Claude only to check it:

```text
Read my venture/toolkit/match-bank-line/SPEC.md. Don't write any code. List cases I've missed that a real bookkeeper would meet, and any rule that is ambiguous. I'll decide which to add.
```

Then write `match.test.ts` yourself, one test per case, and ask Claude to run it, so you see every test fail. Commit the spec and the failing tests in GitHub Desktop, so the history shows they came first.

### 🔍 Peer check (10 minutes)

Swap seats with a classmate and check their work as a skeptic: run your buddy's tiny worker test with no key set; it must pass from the recorded answer. Then read their `REVIEW.md` against the diff: did the review find anything, and did the AI write any of the tests? Tell each other what you found before you commit; it isn't graded.

## Done today when

Tick each box before you leave. A box you can't tick is the first thing you do at home.

- [ ] Step 2: today's work (instructions 1 to 4) is done, or you know exactly what is left
- [ ] Your main decision for step 2 (the worker's turn and dollar caps) is in the decision log, written with every AI app closed and committed before your AI built on it
- [ ] Step 3: today's work (instructions 1 to 3) is done, or you know exactly what is left
- [ ] Your main decision for step 3 (the spec's edge cases: what counts as a match) is in the decision log, written with every AI app closed and committed before your AI built on it
- [ ] No real person's name, contact details or customer data in any file you changed
- [ ] The work-checker skill has checked each step you worked on (`Use the work-checker skill to check my step NN before I commit.`)
- [ ] Today's work committed and pushed in GitHub Desktop

**Commit before you leave.** Ask the work-checker skill, in your step's session, to check each step you worked on; anything it lists that you finish at home is fine. Then read the whole diff in GitHub Desktop, make one commit for today's work, naming the steps in its summary, and push. You tag a step `step-NN-done` when it is finished, usually at home.

## Home work after class 2

Plan about 8 to 10 hours. Short of time? See [what to cut first](../semester-edition.md#your-home-work-budget). Each prompt below is exact: copy it as it is.

**1. Finish the work.** Step 2: instructions 5 to 7, then tag `step-02-done` and push; Step 3: instructions 4 to 7, then tag `step-03-done` and push. In short: Step 02's test with no key, the talk-through and the commit, tagged; step 03: let the AI write the code until your tests pass, review it with the checklist in `REVIEW.md`, talk it through and commit, tagged.

**2. Practice questions,** on their own pages: [step 2](https://panaversity.github.io/learn-ai-native-startup/practice/step-02.html) and [step 3](https://panaversity.github.io/learn-ai-native-startup/practice/step-03.html). Answer each one on your own first, then read the answer and the reasons. At the end, the page gives you the step's `Practice:` and `Missed:` lines for its `NOTES.md` (your score and the domain of each miss), which step 52 gathers. Or practise with the practice-questions skill, in a new session of Claude Code or Codex (or the Claude chat tab with the skill uploaded). It gives you the same lines, and Claude or Codex also answers your questions:

```text
Practice questions for class 2.
```

Want more? The book's own lesson quizzes for the same steps:

```text
Use the practice-questions skill for the book's questions for step 2.
Use the practice-questions skill for the book's questions for step 3.
```

**3. Your notes and reflection.** Fill in each step's `NOTES.md` ([the layout](../notes-template.md)): the "Done when" sentence first, your route and your hours, your Dr. Gilsdorf grades, what the step asks for in it, and your reflection last: what you learned, what was hard and how you got past it, and what you will learn next on your own. Each decision goes in the decision log, not in `NOTES.md`.

**4. Check each step before you commit it,** in that step's session. Fix what it lists, then commit, tag the finished step `step-NN-done` and push in GitHub Desktop:

```text
Use the work-checker skill to check my step 2 before I commit.
Use the work-checker skill to check my step 3 before I commit.
```

**5. Read for the next class:** the lessons under **Before class** on [class 3](class-03.md)'s page.

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex), plus a little model API credit in a workspace or project with a monthly spending limit (cents for this class). **Free route:** Codex on ChatGPT's free plan, and the worker on a free AI API that supports tool calling, through Cloudflare AI Gateway; write the provider's daily limit in `NOTES.md` in place of a spending limit.

---

← [Class 1](class-01.md) · [All classes](README.md) · [Class 3](class-03.md) →
