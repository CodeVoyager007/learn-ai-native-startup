# Class 22: Know your numbers, and get paid

**Steps:** [Step 36](../../step-36-know-your-numbers/README.md), [Step 37](../../step-37-get-paid/README.md) · **3 hours** · [week by week](README.md) · [the semester timetable](../semester-edition.md)

**The job.** The Launch stage asks whether your growth is repeatable with unit economics you know and can defend. For each shop, last month's fee minus the model calls, runtime and accountant review its close took: if review is two-thirds of the cost, the next step to a better margin isn't a cheaper model, it's a worker that needs less review. You build the statement from real usage rows, check it against the bills, and work out what winning a customer costs and earns. Then a company becomes a business: customers pay. You rehearse a pricing conversation with a classmate playing an owner who pushes back, then put the price live in Stripe test mode, charging only for accepted results, with every call checking on your server that the company has paid. What you learn to check: the statement reconciles to the bills, and no payment ever happens inside a chat screen.

> This page is your workspace for the class: start here, work down it, and tick the boxes at the end. Every prompt you need today is below, copied from the steps; the step READMEs stay the reference for the reading, the full checklists and anything this page doesn't cover.

**Before class: read in the book** (at home, so class time goes on building). Read the starred lesson at least; the rest are each step's *Learn first* lessons.

⭐ **If you read only one:** [37.3 The biggest line is people](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-economics-of-digital-ftes/the-biggest-line-is-people/), because class 22 builds your contribution statement, and this lesson explains why people's review time is usually its biggest line.

- Step 36: Know Your Numbers: [Chapter 37. The Economics of Digital FTEs](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-economics-of-digital-ftes/overview/); [37.1 Contribution, not profit](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-economics-of-digital-ftes/contribution-not-profit/); [37.2 The worked example](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-economics-of-digital-ftes/the-worked-example/); [37.3 The biggest line is people](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-economics-of-digital-ftes/the-biggest-line-is-people/); [37.4 Pay for accepted work](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-economics-of-digital-ftes/pay-for-accepted-work/); [37.8 Build the contribution report with Claude Code](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-economics-of-digital-ftes/build-the-contribution-report/)
- Step 37: Get Paid: [37.4 Pay for accepted work](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-economics-of-digital-ftes/pay-for-accepted-work/); [From Skills to Income](https://agentfactory.panaversity.org/from-skills-to-income/overview/); [Why the value stays on your server](https://agentfactory.panaversity.org/from-skills-to-income/why-the-value-stays-on-your-server/); [17.9 How do you charge for a connector?](https://agentfactory.panaversity.org/building-ai-workers/connectors-and-mcp/charging-for-a-connector/)

**New words:** **Contribution II**, Contribution I minus the costs that grow with each customer, such as support and payment fees; **price floor**, the lowest price that still leaves your target margin, here at 50 and 70 percent; **CAC, LTV and payback**, what it costs to win a customer, what a customer is worth over their life, and how many months it takes to earn the cost back; **accepted result**, a result the customer's reviewer accepted, the only kind you charge for; **paid check**, a check on every call, on your server, that the caller's company has paid; payment always happens outside the AI; **order form**, the document a customer signs that names the plan, the price, the term and the contract of success it renews.

**By the end of this class, you can:**

- write a monthly contribution statement per worker and per customer from usage rows, checked against the provider bills, and find the biggest line
- set a price floor, run the sensitivity of what moves it most, and work out CAC, LTV and payback from your records
- charge per accepted result in Stripe test mode, metered from usage rows, with a paid check on every call, an order form, terms and a plan for payments from abroad

**Your main decisions:** step 36, the price floor, and the line you attack first (after the evidence); step 37, the plan: by seat, organization, subscription or use (before the build). Each is yours: with every AI app closed, write two real options and your choice in `venture/docs/decision-log.md`, commit a decision marked *before the build* before your AI builds on it, and only then let your co-founder argue the other side ([How every class works](../student-guide.md#how-every-class-works)).

**Have open:** Claude Code (or Codex) on your fork, a new session for each step, GitHub Desktop, `venture/docs/decision-log.md`, a terminal for keys and secrets, the Cloudflare and Neon dashboards, your evidence folders (no names, ever) and Stripe's dashboard in test mode.

**What you'll make** (much of it is finished at home): `venture/product/reports/contribution.ts` and `reports/sensitivity.ts` and `venture/docs/unit-economics.md` (the statement against the bills, the biggest line, the price floor, CAC, LTV and payback, and the business-value sheet updated), tagged `step-36-done`; Stripe in test mode with metered billing, credits and disputes, the paid check on every call, `venture/docs/pricing.md`, `order-form.md`, `terms.md`, `renewal.md` and `payments-from-abroad.md`, and `venture/evidence/payments/` (no card or bank details), tagged `step-37-done`.

## The plan for the 3 hours

| Start | Do | Where |
| --- | --- | --- |
| 0:00 | Recall of the reading, then a 10-minute concept talk | — |
| 0:15 | Start a new session for this step | Step 36, instruction 1 |
| 0:30 | The statement | Step 36, instruction 2 |
| 1:05 | Check it against the bills | Step 36, instruction 3 |
| 1:40 | 🎭 Client role-play, just before the decision it informs | Below |
| 1:50 | Start a new session for this step | Step 37, instruction 1 |
| 2:05 | Choose the plan | Step 37, instruction 2 |
| 2:40 | 🔍 Peer check: a classmate checks your work as a skeptic | Below |
| 2:50 | Check each step with the work-checker skill, then commit and push | Done today when |

The times are a plan, not a rule: if a block runs over, finish its checks and move the next block home. A main decision is never moved after your AI: if it runs late, write and commit it at home before you ask your AI anything about it.

## Today, step by step

### Step 36: Know Your Numbers

Today: instructions 1 to 3, in this order. The [step itself](../../step-36-know-your-numbers/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** for each shop, last month's fee minus the model calls, runtime and accountant review minutes its close took. If the accountant's review is two-thirds of the cost, the next step to a better margin isn't a cheaper model, it's a worker that needs less review.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it challenges the line in your numbers you trust least. As your **developer**, it builds the statement and checks it against the bills. As your **domain expert**, it explains your field's busy seasons and how they change costs. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 36, and write your "Done when" sentence at the top of `step-36-know-your-numbers/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-36-know-your-numbers/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. The statement.**

```text
Read book lessons 37.1 to 37.3 and 37.8, and Lab 37. Write venture/product/reports/contribution.ts, tests first, that builds a monthly contribution statement per customer and per worker from the usage table: revenue, model cost, runtime (with the step 31 privacy filter's Container as its own line), review minutes times the reviewer's hourly cost, Contribution I, then worker and platform costs and Contribution II. Run it on last month's production usage and show me the result, aggregated, with no customer names.
```

**3. Check it against the bills.** Download last month's bills from Cloudflare, Neon and each model provider. Don't commit them.

```text
Here are last month's bill totals by provider and service: [paste totals only]. Reconcile them with the contribution statement's costs and explain every difference over five percent. Fix the statement if it's wrong; tell me if the bill includes something the statement can't see.
```

### Step 37: Get Paid

Today: instructions 1 and 2, in this order. The [step itself](../../step-37-get-paid/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** Ledger Desk charges each shop a monthly fee per closed month, by volume band, invoiced when the accountant signs the close. A month the accountant rejected isn't charged. A shop that hasn't paid can still read its books, but no new close starts.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks what you will do when a customer pays late. As your **developer**, it builds billing tests first, with payment outside the AI. As your **domain expert**, it explains how clients in the field expect to be invoiced and to pay. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 37, and write your "Done when" sentence at the top of `step-37-get-paid/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-37-get-paid/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Choose the plan.** Decide first, yourself: write in `venture/docs/decision-log.md` which pricing model you would choose (by seat, by organization, by subscription or by use) and why, and commit it before you ask your AI.

```text
Read venture/docs/unit-economics.md, my pilots' contracts of success and book lesson 37.4. Lay out plans by seat, by organization, by subscription and by use for my product, with what each would have charged my pilot customers last month and the margin at each. Don't recommend one: compare the numbers with the choice I logged in venture/docs/decision-log.md, tell me where they argue against it, and ask me one question at a time. I decide. Write my choice and its limits in venture/docs/pricing.md.
```

### 🎭 Client role-play (10 minutes)

Your buddy plays a pilot shop owner deciding whether to pay after the pilot, with a card from the instructor; you find out what the result is worth to them and what would make them say no, without defending your price, before you decide the plan. Then swap roles with a different card. Write three lines in `NOTES.md` under **Client role-play**: what the client said, what you learned, what you changed.

### 🔍 Peer check (10 minutes)

Swap seats with a classmate and check their work as a skeptic: reconcile one month of your buddy's contribution statement to the provider bills; then call their connector as a company that hasn't paid and check no new close starts. Tell each other what you found before you commit; it isn't graded.

## Done today when

Tick each box before you leave. A box you can't tick is the first thing you do at home.

- [ ] Step 36: today's work (instructions 1 to 3) is done, or you know exactly what is left
- [ ] Step 37: today's work (instructions 1 and 2) is done, or you know exactly what is left
- [ ] Your main decision for step 37 (the plan: by seat, organization, subscription or use) is in the decision log, written with every AI app closed and committed before your AI built on it
- [ ] Three role-play lines are in `NOTES.md`
- [ ] No real person's name, contact details or customer data in any file you changed
- [ ] The work-checker skill has checked each step you worked on (`Use the work-checker skill to check my step NN before I commit.`)
- [ ] Today's work committed and pushed in GitHub Desktop

**Commit before you leave.** Ask the work-checker skill, in your step's session, to check each step you worked on; anything it lists that you finish at home is fine. Then read the whole diff in GitHub Desktop, make one commit for today's work, naming the steps in its summary, and push. You tag a step `step-NN-done` when it is finished, usually at home.

## Home work after class 22

Plan about 15 to 17 hours. Short of time? See [what to cut first](../semester-edition.md#your-home-work-budget). Each prompt below is exact: copy it as it is.

**1. Finish the work.** Step 36: instructions 4 to 6, then tag `step-36-done` and push; Step 37: instructions 3 to 7, then tag `step-37-done` and push. In short: Step 36: sensitivity, the price floor and acquisition numbers, the value sheet, your decision on the line to attack, the talk-through and the commit, tagged; step 37: tests first, then billing, payment kept outside the AI, the paperwork, the talk-through and the commit, tagged.

**2. Practice questions,** on their own pages: [step 36](https://panaversity.github.io/learn-ai-native-startup/practice/step-36.html) and [step 37](https://panaversity.github.io/learn-ai-native-startup/practice/step-37.html). Answer each one on your own first, then read the answer and the reasons. At the end, the page gives you the step's `Practice:` and `Missed:` lines for its `NOTES.md` (your score and the domain of each miss), which step 52 gathers. Or practise with the practice-questions skill, in a new session of Claude Code or Codex (or the Claude chat tab with the skill uploaded). It gives you the same lines, and Claude or Codex also answers your questions:

```text
Practice questions for class 22.
```

Want more? The book's own lesson quizzes for the same steps:

```text
Use the practice-questions skill for the book's questions for step 36.
Use the practice-questions skill for the book's questions for step 37.
```

**3. Your notes and reflection.** Fill in each step's `NOTES.md` ([the layout](../notes-template.md)): the "Done when" sentence first, your route and your hours, your Dr. Gilsdorf grades, what the step asks for in it, and your reflection last: what you learned, what was hard and how you got past it, and what you will learn next on your own. Each decision goes in the decision log, not in `NOTES.md`.

**4. Check each step before you commit it,** in that step's session. Fix what it lists, then commit, tag the finished step `step-NN-done` and push in GitHub Desktop:

```text
Use the work-checker skill to check my step 36 before I commit.
Use the work-checker skill to check my step 37 before I commit.
```

**5. Read for the next class:** the lessons under **Before class** on [class 23](class-23.md)'s page.

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex). Stripe in test mode is free (or your country's processor's official sandbox). **Free route:** the same.

---

← [Class 21](class-21.md) · [All classes](README.md) · [Class 23](class-23.md) →
