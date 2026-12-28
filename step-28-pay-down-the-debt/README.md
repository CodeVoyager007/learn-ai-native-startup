# Step 28: Pay Down the Debt

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts your next unfinished step by itself (or type `Teach me step 28` for this one) and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

The Launch stage begins by paying for the speed of the MVP. Code written fast, by many AI sessions, under pilot pressure, has brittle parts, expensive shortcuts and thin tests. In this step Claude Code (or Codex) audits your whole product, Claude triages what it finds into fix now, fix in parallel and acceptable debt, and you sequence the fixes across sprints. You do the first sprint, with tests added, and write the decisions that lived only in your head into `CLAUDE.md`.

> 🚀 **For your venture:** the close Workflow that worked for two shops may have a query that scans every transaction, a retry that hides an error, and no test for a shop with two bank accounts. At fifty shops, each of those becomes an incident.

> 🎓 **In a class?** This step is part of **class 18 of 31**, with step 29. Open the [class 18 workspace](../docs/classes/class-18.md) for the day's plan and prompts. In class: instructions 1 to 3 (first meeting). At home: instructions 4 to 7, the practice questions and `NOTES.md`. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

**Time:** about 10 hours.

## Learn first

- [*The Founder's Playbook*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup), the Launch stage: why technical debt comes due as soon as you grow.
- [33.8](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/building-a-durable-ai-worker/when-claude-code-gets-it-wrong/), [34.8 Mistakes, limits and how today's tools realize it](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/workers-delegate-workflows-execute/limits-and-todays-tools/) and [35.8](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/when-claude-code-gets-it-wrong/). The mistakes Claude Code makes on this stack, to audit for.
- [15.7 Checks that block](https://agentfactory.panaversity.org/building-ai-workers/code-review/checks-that-block/) and [24.3 Regression tests in CI](https://agentfactory.panaversity.org/building-ai-workers/evaluating-ai-workers/checks-and-regression-tests-in-ci/). Checks that stop a bad change before it merges.
- [19.6 Changing tables that are in use](https://agentfactory.panaversity.org/building-ai-workers/business-data-and-retrieval/changing-the-tables-safely/). Migrations with customers on the system.
- [27.6 Diagnosing a misbehaving agent](https://agentfactory.panaversity.org/building-ai-workers/agent-architecture/diagnosing-a-misbehaving-agent/).

**Official docs:**

- [GitHub Actions: quickstart](https://docs.github.com/en/actions/writing-workflows/quickstart). Running your tests on every push.

## Why this step matters

Debt isn't a moral failing; it is a loan you took to learn faster. The founders who get into trouble are the ones who don't know what they owe. An audit, a triage and a sequence turn a vague worry into a plan, and checks that block stop new debt from arriving faster than you pay the old.

## The trap to avoid

Debt that grows faster than you pay it. With Claude Code (or Codex), every session adds code in minutes, so shortcuts pile up at the speed of your prompts, and each one looked reasonable when it was written. The playbook calls this the moment technical debt comes due. Don't try to fix everything at once, and don't ignore it until a customer finds it: audit, triage, pay the riskiest items first, and let checks that block keep new debt out while you do.

## What you will learn

- Run an architectural audit with Claude Code (or Codex), and read it critically
- Triage debt into fix now, fix in parallel and acceptable
- Sequence the work across sprints without stopping customer work
- Add tests and checks that block a bad change
- Move decisions from your head into `CLAUDE.md`

## What you will build

- `venture/product/docs/debt-audit.md`: findings in brittle parts, expensive shortcuts, thin test coverage, unsafe migrations, missing limits and drift from `CLAUDE.md`, each with its evidence (file and line) and its risk at ten times today's customers.
- `venture/product/docs/debt-plan.md`: each finding triaged into **fix now**, **fix in parallel** or **acceptable debt** (with a reason and a date to revisit), and sequenced across sprints.
- The first sprint done: every fix-now item fixed with a test.
- Continuous integration in your fork's GitHub Actions: type check, tests, the cross-tenant suite and the tool-selection eval on every push, blocking a merge to `main` when any fails.
- `venture/product/CLAUDE.md` updated with every decision the audit found that lived only in your head.

## Key concepts

- **Technical debt**: Shortcuts that save time now and cost time later.
- **Triage**: Sorting by risk: fix now, fix alongside other work, or accept.
- **Acceptable debt**: Debt you choose to keep, in writing, with a reason and a date.
- **Check that blocks**: An automated check that stops a change from merging.
- **Drift**: Code that no longer follows the decisions in `CLAUDE.md`.

## Outline

1. Claude Code (or Codex) audits the product
2. Read the audit critically
3. Triage
4. A sequence across sprints
5. The first sprint
6. Checks that block
7. Decisions out of your head

## Prerequisites

- [Step 27](../step-27-the-pmf-verdict/), with a decision to launch

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** Read the audit before you accept any finding: Claude can be wrong about its own code.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks which debt would hurt a customer first. As your **developer**, it audits the code, fixes it in sprints and adds blocking checks. This step doesn't need its **domain expert** role.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 28, and write your "Done when" sentence at the top of `step-28-pay-down-the-debt/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-28-pay-down-the-debt/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. The audit.**

```text
Audit venture/product/ as a senior engineer who must run it at ten times today's customers. Look for brittle parts, expensive shortcuts (queries, model calls, retries), thin test coverage, unsafe migrations, missing limits, and code that drifts from venture/product/CLAUDE.md, and check the mistakes listed in book lessons 33.8, 34.8 and 35.8. For each finding give the file and line, the evidence, and what happens at ten times the load. Write venture/product/docs/debt-audit.md. Don't fix anything.
```

**3. Triage and sequence.** Read every finding. Mark any you think is wrong, and why. Then:

```text
Triage the findings in debt-audit.md that I haven't rejected into fix now, fix in parallel and acceptable debt, with the reason for each, and sequence them across three sprints so that customer work continues. Write venture/product/docs/debt-plan.md. For acceptable debt, give a date to revisit.
```

**4. The first sprint.**

```text
Do sprint 1 of debt-plan.md. For each item, write a failing test that shows the problem first, then fix it, then run all tests including the cross-tenant suite. Any migration must be safe on a table in use, as in book lesson 19.6, and tested on a Neon branch from production first.
```

**5. Checks that block, and decisions written down.**

```text
Add a GitHub Actions workflow to my fork that runs the type check, the tests, the cross-tenant suite and the tool-selection eval (from recorded answers, no key) on every push and pull request, and explain how I make it block merges to main in my fork's settings. Then list every decision you found in the audit that isn't in venture/product/CLAUDE.md, and add the ones I approve.
```

**6. Talk it through with your co-founder.** Question every debt you keep. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
Go through the debt plan with me as the co-founder who must explain it to a new engineer. For each item marked acceptable debt, ask me why we keep it and what event would make it urgent. Challenge any reason that really means 'we're busy'. Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md.
```

**7. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let Claude improve the work in rounds. Then, in GitHub Desktop, read the whole diff (no secrets, no personal details, no customer data), commit it as `step-28: <what you did>`, tag it `step-28-done` in **History**, and click **Push origin**.

## Testing targets

- Every fix-now item has a test that failed before the fix
- CI runs on every push and blocks a merge when a check fails

## Practice questions

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-28.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Ten questions written like the exam's, each at another startup's moment of decision. The first five are on one shared case: read the case, and look for the fact or the constraint that decides each question. The other five stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 28` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: Forty more factories

> LeafLot, a startup in Kandy, builds an AI worker that lists tea for the weekly auction. Six tea factories use it. On 1 March, 40 more will join. The founder works alone with a coding agent, and has just read the agent's audit of the product.
>
> Factories send their weights until 6 a.m. on Thursday. Then a job lists each factory's tea on the broker's site, one factory after another. It takes 8 minutes for each. The site closes at noon.
>
> In January, two lots of tea were missing at the auction. The site had refused both, because one field was empty, and LeafLot's code had still noted them as listed. The broker's test site is always up and answers within seconds. It follows the real site, which changes its rules every few weeks without notice.
>
> **Constraints**
>
> 1. Factories with paper records used a special import screen. The last of them has finished with it, and the 40 new ones have no paper records. The screen goes on 28 February.
> 2. The instructions file says that weights are stored in kilograms. In October the founder and the tea expert chose grams, because the broker had changed its rules. Nobody wrote this down.

**1.** The audit finds that the import screen has no tests at all. How should the founder sort this finding? *Choose one.*

- **A.** Fix it now, with tests that are written in the first sprint
- **B.** Accept it in writing, with the end of February as its date
- **C.** Fix it in parallel, with tests spread over three sprints
- **D.** Reject it, as an audit should only list faults that happened

**2.** The audit also names the Thursday job, which has never run late. Where does it belong in the plan? *Choose one.*

- **A.** Fix in parallel, as it gets slower but still fits
- **B.** Accept, with a date to look again in the summer
- **C.** Accept, as it has been on time every Thursday
- **D.** Fix now, as it can't finish in time from March

**3.** The coding agent proposes a check that lists a made-up lot on the broker's test site at each push. The founder wants every listing change checked against the broker's present rules before it merges. How should this be set up? *Choose one.*

- **A.** The live check only reports, and the founder decides about each merge
- **B.** The live check blocks a merge, and the agent may skip it for small changes
- **C.** Recorded answers of the site block a merge, and the live check runs at night
- **D.** The live check blocks a merge, and the founder reads each failure

**4.** The agent is about to repair the code that sends lots to the broker. Which failing test should it write first? *Choose one.*

- **A.** The site is down for an hour, and the job tries until it is back
- **B.** The site takes a lot and answers late, and the lot is listed once
- **C.** The site refuses a lot, and the lot is noted as refused, not as listed
- **D.** The site gets the same lot from two factories, and lists both

**5.** The audit reports drift: the code stores weights in grams. What should the founder have the agent do? *Choose one.*

- **A.** Correct the instructions file, and leave the code
- **B.** List it as acceptable debt, with a date in summer
- **C.** Correct the code, and leave the instructions file
- **D.** Store both units, and let each tool choose one

#### Single questions

**6.** An audit of an app for ferry tickets finds four facts that live only in the founder's head. Which TWO belong in the instructions file that each coding session reads? *Choose two.*

- **A.** "Prices are whole cents, as the bank's file has no decimals"
- **B.** "The export was slow on 3 May, and a restart helped"
- **C.** "The import of old tickets waits until the summer"
- **D.** "Only the tenant module may open the database"

**7.** Exhibit: three findings in the audit of an app for clinics.

| Finding | What the audit says |
| --- | --- |
| The list of public holidays is read without the tenant module | It holds no customer data |
| The reminder job has no limit on how often it tries again | One bad number can send hundreds of messages to a patient |
| The month report takes 9 seconds | It would take a minute with ten times the customers |

Which should be fixed now? *Choose one.*

- **A.** The holiday list, as each read must use the tenant module
- **B.** The month report, as every customer waits for it
- **C.** The reminder job, as one bad number is enough
- **D.** All three together, in one change that is tested once

**8.** A coding agent tidies up the price code. The task was "no change in behaviour". All tests pass. In the diff, the founder sees that the agent also changed two expected prices in the tests. What should the founder do first? *Choose one.*

- **A.** Merge the change, as all of the tests pass with the new code
- **B.** Put the two old prices back in the tests, and run them again
- **C.** Ask the agent for more tests of the new price code
- **D.** Read the new price code, and leave the tests as they are now

**9.** A sprint has five days for debt. Three faults are open. The import can lose rows (2 days). The payment job can charge twice (3 days). The founder's own admin page breaks on old browsers (4 days). In two weeks, a new customer starts with an import and a payment. What should the sprint contain? *Choose one.*

- **A.** The import and the payment job, in five days
- **B.** The admin page alone, as it is the largest item
- **C.** The import and the admin page, in six days
- **D.** The payment job alone, with two days in reserve

**10.** The column `terms` in a table gets the new name `payment_terms`. The app stays online, and customers add rows all day. The team has four steps: (1) the app reads the new column; (2) the app stops using the old column, and it is removed; (3) the app writes each new row to both columns; (4) old rows are copied to the new column. Which order loses nothing? *Choose one.*

- **A.** 4, 3, 1, 2
- **B.** 4, 1, 3, 2
- **C.** 3, 1, 4, 2
- **D.** 3, 4, 1, 2

### Answers

<details>
<summary>Open the answers only after you have answered all ten</summary>

**1. B.** Nobody uses the screen any more, and it is removed on 28 February (constraint 1). Tests would protect code that is about to go. (A) is right for code that many new customers will depend on. None of the 40 will use this screen. (C) costs less at a time, but the screen is gone before the work is done. (D) loses a true finding. The plan should say why it stays, and until when. *Domain 4, Building Universal AI Applications (4.14 Production Readiness and Release Gates).* Re-read: [Key concepts](#key-concepts)

**2. D.** From March there are 46 factories, and 46 x 8 = 368 minutes. From 6 a.m. to noon there are 360, so the last tea would miss the auction. (A) would be right with a few minutes to spare. Here the job already runs past noon on the first Thursday in March. (B) comes months after the first missed auction. (C) looks at six factories. The audit asks what happens with many more. *Domain 4, Building Universal AI Applications (4.14 Production Readiness and Release Gates).* Re-read: [What you will build](#what-you-will-build)

**3. D.** The test site is steady, so a red result means something. It also knows the broker's rules of today, and old recordings don't. (A) doesn't stop anything, so a bad change can merge on a busy day. (B) lets the agent open the gate that should hold its own changes back. (C) is right when the live site often breaks down, because a random failure would stop good changes. Here the recordings can be weeks behind the rules, and the night run comes after the merge. *Domain 4, Building Universal AI Applications (4.14 Production Readiness and Release Gates).* Re-read: [What you will build](#what-you-will-build)

**4. C.** In January the site refused two lots, and the code noted them as listed. The test must show this fault before the repair. (A) tests what happens without any answer. In January the site was up and answered. (B) is the first test when a lot stands on the site twice. In January each lot was sent once, and the answer was a clear no. (D) describes two real lots with the same data. In January the reason was an empty field. *Domain 1, The AI-Native Founder's Toolkit (1.2 Directing Code You Did Not Write).* Re-read: [Testing targets](#testing-targets)

**5. A.** The founder and the expert chose grams in October (constraint 2). The code follows the decision, and the file is out of date. (B) leaves a wrong rule for each new session to follow, and correcting one line takes a minute. (C) is right when a session changed the code and nobody had decided it. Here it would bring back a unit that the broker no longer takes. (D) leaves two units in the product, and sooner or later a tool picks the wrong one. *Domain 4, Building Universal AI Applications (4.14 Production Readiness and Release Gates).* Re-read: [Key concepts](#key-concepts)

**6. A, D.** Both are decisions that the next session could break without knowing it, and both stay true. (B) belongs in a log of incidents. As a rule, it would teach sessions to restart and not to look for the cause. (C) belongs in the plan for the sprints. After the summer it is out of date, and the file would then mislead each session. *Domain 4, Building Universal AI Applications (4.14 Production Readiness and Release Gates).* Re-read: [What you will build](#what-you-will-build)

**7. C.** This fault can happen with today's customers, and it hurts a patient and the clinic. (A) is the first thing to fix when the table holds customer data. This one doesn't. (B) is slow today and a real problem later, so it can be fixed beside other work. (D) mixes three changes, so a failed test doesn't show which one broke something. *Domain 4, Building Universal AI Applications (4.14 Production Readiness and Release Gates).* Re-read: [Key concepts](#key-concepts)

**8. B.** The old prices say what the code did before. If they fail now, the behaviour has changed, and this was not the task. (A) trusts tests that were changed to fit the new code. (C) would add more tests that agree with the new prices. (D) can find the reason later, but the tests would go on saying that all is well. *Domain 1, The AI-Native Founder's Toolkit (1.2 Directing Code You Did Not Write).* Re-read: [Build it with Claude Code (or Codex)](#build-it-with-claude-code-or-codex)

**9. A.** The new customer will use both, and 2 + 3 = 5 days fit the sprint exactly. (B) takes the biggest item first, but only the founder sees this page, and another browser helps. (C) runs over the sprint and leaves the double charge in place. (D) fixes the worst fault, but the customer's first import could lose rows while two days are free. *Domain 4, Building Universal AI Applications (4.14 Production Readiness and Release Gates).* Re-read: [What you will build](#what-you-will-build)

**10. D.** First both columns get each new row, then the old rows follow. Now the new column is complete, so the app can read it, and the old one can go. (A) works when nobody writes during the change. Here rows that arrive between the copy and step 3 are missing. (B) has the same gap, and the app already reads the new column. (C) reads the new column before the old rows are in it. *Domain 4, Building Universal AI Applications (4.14 Production Readiness and Release Gates).* Re-read: [Build it with Claude Code (or Codex)](#build-it-with-claude-code-or-codex)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-28-pay-down-the-debt/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] `debt-audit.md` has findings with evidence, and `NOTES.md` lists any you rejected and why
- [ ] `debt-plan.md` triages and sequences the findings, with dates for acceptable debt
- [ ] Sprint 1 done, each fix with a test that failed first
- [ ] CI runs the tests, the cross-tenant suite and the tool-selection eval, and blocks merges to `main`
- [ ] Tenant isolation: the cross-tenant suite runs in CI on every push and passes
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** this step's main decision is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the step's main decision is yours, made before your AI argued the other side
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-28-done` and pushed

## References

- [*The Founder's Playbook*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup)
- [15.7 Checks that block](https://agentfactory.panaversity.org/building-ai-workers/code-review/checks-that-block/)
- [19.6 Changing tables that are in use](https://agentfactory.panaversity.org/building-ai-workers/business-data-and-retrieval/changing-the-tables-safely/)

---

← [Step 27: The PMF Verdict](../step-27-the-pmf-verdict/) · [Roadmap](../README.md#roadmap) · [Step 29: The Worker Platform](../step-29-the-worker-platform/) →
