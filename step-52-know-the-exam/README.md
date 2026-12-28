# Step 52: Know the Exam

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts your next unfinished step by itself (or type `Teach me step 52` for this one) and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

The first of three exam-preparation steps, after the capstone. Fifty-one steps taught you to make a founder's decisions with evidence, on your own company, with your AI co-founder beside you. The PCSF-F exam asks for the same judgment in a different form: a short scenario about someone else's startup at a moment of decision, four options, and under two minutes to choose the best one, with no AI to help. In this step you learn the exam itself, map its 44 objectives to the evidence in your fork (and your Part II fork, for Domain 9), build a small scorer for your practice answers, and take a timed diagnostic that shows where you start in every domain. Step 53 revises what this step finds, and step 54 takes you to two full mock exams, a readiness gate and a booking decision.

> 🚀 **For your venture:** you know why Ledger Desk takes the company from the sign-in and never from a document, because you built it that way. Could you spot the same mistake in three lines about a stranger's payroll startup, in ninety seconds? This step measures that, domain by domain, before you spend an hour revising.

> 🎓 **In a class?** This step is part of **class 31 of 31**, with steps 53 and 54. Open the [class 31 workspace](../docs/classes/class-31.md) for the day's plan and prompts. In class: instructions 1 to 6 (first meeting). At home: instructions 7 to 10 and `NOTES.md`. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

**Time:** about 6 to 8 hours, including one hour for the timed diagnostic.

> 🧭 **This step deploys nothing.** It adds no code to your product, creates no Worker, branch or database, and changes nothing in `venture/` except your decision log. Your work goes in this step's `exam/` folder. Steps 52 to 54 are graded pass or fail on that evidence, outside the capstone.

## Learn first

- [The PCSF-F exam guide](../docs/pcsf-f-exam-guide.md). The whole guide: the exam's facts, the nine domains and their weights, the 44 objectives, what is not on the exam, the question types, the seven sample questions, scoring, and the rules for exam day. This step works through it.
- [The PCSF-F skills map](../docs/pcsf-f-skills-map.md). Which step practised which objective, and the evidence each step leaves in your fork.
- [Take charge of your own learning](../docs/take-charge-of-your-own-learning.md). Exam preparation is where self-directed learning is easiest to fake: a score you measured beats a feeling, and a plan you wrote beats one you were handed.

## Why this step matters

The exam doesn't ask you to build anything. It shows you another founder's evidence, plan, log or numbers, and asks what to do next. Three of the four options are tempting, because each sounds like something a busy founder would do: trust the enthusiastic customer, put the rule in the prompt, build the feature the big buyer wants, add a channel to grow faster. The right answer is usually the one that gets evidence before deciding, puts the check in code, keeps a person accountable for what can't be undone, and changes the least. You have made those choices again and again on Ledger Desk. This step teaches you to recognise them in a stranger's company.

It also makes your preparation honest. A score is evidence, like an interview note or an eval result. Before you revise, you measure where you are from three sources: your practice-question scores, your own rating of each objective with the file that proves it, and a timed diagnostic. Revising on a feeling wastes your hours on what you already know.

## The trap to avoid

The trap is preparing the way a founder pitches: confidently, from memory, with the AI filling the gaps. It feels productive and proves nothing. The exam is closed book and has no co-founder in the room. So in these three steps your AI helps you build tools, find evidence in your fork and challenge your reasoning, but it **never answers an exam-style question for you**, and it never sees a mock question outside the practice-questions skill's timed mode.

## What you will learn

- What PCSF-F tests, how it is run and scored, and its rules for exam day and retakes
- How the nine domains and 44 objectives map to the work in your forks, and where the gaps are
- How the guide's sample questions are built, and the patterns behind their right answers
- How to score yourself by domain and objective, with a tool you built and tested
- Make your own design call (which domains and objectives to revise first), and record who decided it

## What you will build

An `exam/` folder in this step's folder, written by you, with your AI's help where an instruction says so:

- `exam/exam-facts.md`: the facts of PCSF-F in your own words, checked against the guide
- `exam/blueprint.md`: the 44 objectives, each with the steps where you practised it, the file in your fork that proves it, and your own rating
- `exam/scorer/`: a small TypeScript tool with Zod and Vitest that reads the answer keys in the step READMEs, scores your practice answers by domain and objective, and draws a timed diagnostic weighted by the guide's domain counts
- `exam/my-answers.md` and `exam/readiness.md`: your answers to the practice questions of steps 1 to 51, and your scores by step, domain and objective
- `exam/patterns.md`: the patterns behind the guide's seven sample questions, each with a moment from your own work
- `exam/diagnostic-1.md`: one timed 35-question diagnostic, sat without AI, with its score by domain
- `exam/baseline.md`: your starting point in every domain, and the domains and objectives you will revise first

## Key concepts

- **Scenario question**: A short situation at another startup, a question and four options; each says whether to choose one or two.
- **Distractor**: A wrong option written to look right, usually because it trusts a compliment, a prompt or a model's word, or does more than the evidence supports.
- **Objective**: One of the guide's 44 skills, such as 4.6 The Three Governed Records; the unit you revise by.
- **Domain score**: Your percentage right in one of the nine domains; the exam's result shows it, and it tells you what to revise.
- **Diagnostic**: A short, timed sitting drawn from the practice questions in the guide's domain proportions, used to measure, not to learn.
- **Baseline**: Your measured starting score in each domain, taken before you revise, so you can tell later whether revision worked.

## Outline

1. The exam's facts
2. The blueprint, objective by objective, with your evidence
3. A scorer you can trust
4. Your practice-question scores
5. How the guide's questions think
6. The timed diagnostic
7. Your starting point, and what you will revise first

## Prerequisites

- [Step 51](../step-51-capstone-demo-day/), or as many steps as your venture has reached. Objectives from steps you haven't done yet are marked *not yet practised* in your blueprint, and they become revision targets
- Each step's practice questions answered on your own, with the score and missed domains in its `NOTES.md`; any you skipped, you answer in instruction 4
- The [main README](../README.md)

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** In the exam steps your AI helps you prepare, but it **never answers an exam-style question for you and never sees a mock question** outside the practice-questions skill's timed mode. Close every AI app while you answer questions or sit a diagnostic, and never paste a mock question into an AI chat, now or later. Record only question numbers, domains, objectives and the sections to re-read.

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

**7. The timed diagnostic.** On another day if you can, run the diagnostic command with a seed you choose, close every AI app, and answer the 35 questions in 60 minutes, writing your answers on paper or in a plain text file. Pace yourself: at question 18, about 30 minutes should have passed. Flag any question you are unsure of and come back to it rather than stalling. Then score it, and write `exam/diagnostic-1.md`: your score by domain, the objectives of the questions you missed, and how long you took. You have seen these questions before, so the diagnostic measures what you kept under time pressure, not what you can work out from nothing; step 54's mocks are the unseen test.

**8. Your design call: where you start.** The rails: the evidence decides, and you revise objectives, never memorised questions. Yours: which two or three domains, and which objectives inside them, you will revise first in step 53, weighing each domain's question count against how weak you are in it. A heavy domain that is a little weak can matter more than a light one that is very weak. Write `exam/baseline.md` yourself: one row per domain with its question count, your practice-question percentage, your diagnostic percentage and your ratings from `blueprint.md`; then your choice and why. Record it in `venture/docs/decision-log.md` with the options you weighed, marked as decided by you, and commit it in GitHub Desktop (`step-52: design call`) before you ask your co-founder.

**9. Talk it through with your co-founder.** Have your baseline challenged before you spend a week on it. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
Read step-52-know-the-exam/exam/baseline.md, readiness.md, diagnostic-1.md and blueprint.md, and my design call in venture/docs/decision-log.md. Don't tell me what to revise. Check my arithmetic, tell me where my three sources disagree and what each disagreement could mean (for example a domain I rate confident but keep missing), and ask me the one question most likely to change my choice. Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record my final choice in the decision log, marked as mine.
```

**10. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let your AI improve the scorer and the files you wrote (never a question or an answer). Then, in GitHub Desktop, read the whole diff, commit it as `step-52: <what you did>`, tag it `step-52-done` in **History**, and click **Push origin**.

## Testing targets

- Every figure in `exam-facts.md` matches the guide
- Every file `blueprint.md` names exists in your fork
- The scorer's tests pass, and one step's extracted keys match its README by hand
- Three rows of `readiness.md` match the `NOTES.md` files they came from
- No prompt in this step's session contains a mock question, and no AI answered a practice question for you

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `step-52-know-the-exam/exam/`, with your notes in `step-52-know-the-exam/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] `exam/exam-facts.md`, checked against the guide, with every correction made by you
- [ ] `exam/blueprint.md`: all 44 objectives, each with its evidence (or "none found" or "not yet practised") and your own rating
- [ ] `exam/scorer/` with passing tests, including choose-two and malformed-input cases
- [ ] `exam/readiness.md`: your scores for steps 1 to 51 by step, domain and objective, with missing steps marked "missing"
- [ ] `exam/patterns.md`, written by you, each pattern tied to a step and file in your own work
- [ ] `exam/diagnostic-1.md`: one timed 35-question sitting with no AI app open, scored by domain
- [ ] `exam/baseline.md`: every domain from all three sources, and the domains and objectives you will revise first
- [ ] `NOTES.md` starts with your "Done when" sentence, and records your diagnostic score by domain, your Gilsdorf grades for the scorer, and how many hours the step took you
- [ ] **Decision log:** this step's design call is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the decision is yours, committed before your AI argued the other side
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-52-done` and pushed

## References

- [The PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) and [skills map](../docs/pcsf-f-skills-map.md)
- [The Panaversity AI Method](../docs/panaversity-ai-method.md)
- [Vitest](https://vitest.dev/guide/) and [Zod](https://zod.dev/), for the scorer

---

← [Step 51: Capstone, Demo Day](../step-51-capstone-demo-day/) · [Roadmap](../README.md#roadmap) · [Step 53: Revise Your Weak Domains](../step-53-revise-weak-domains/) →
