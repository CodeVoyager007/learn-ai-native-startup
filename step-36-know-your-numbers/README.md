# Step 36: Know Your Numbers

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts your next unfinished step by itself (or type `Teach me step 36` for this one) and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

The Launch stage asks whether your growth is repeatable with unit economics you know and can defend. In this step you build them from real data. You write a monthly contribution statement per worker and per customer from your usage rows, checked against the provider bills (Contribution I and II, as Part IV's Chapter 37 defines them). You build a sensitivity runner for the assumptions that move it most, find the biggest line (usually people's review time), set a price floor at 50 and 70 percent margins, and work out your customer acquisition cost, lifetime value and payback from your pilot and outreach records.

> 🚀 **For your venture:** for each shop, last month's fee minus the model calls, runtime and accountant review minutes its close took. If the accountant's review is two-thirds of the cost, the next step to a better margin isn't a cheaper model, it's a worker that needs less review.

> 🎓 **In a class?** This step is part of **class 22 of 31**, with step 37. Open the [class 22 workspace](../docs/classes/class-22.md) for the day's plan and prompts. In class: instructions 1 to 3. At home: instructions 4 to 6, the practice questions and `NOTES.md`. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

**Time:** about 8 hours.

> ⏳ **Still waiting for a full month of usage?** Build and test everything else, run the statement on the days you have, add a `Waiting on time:` line to `NOTES.md`, tag the step and carry on. You can submit without waiting, and no marks are taken off for the missing month ([Steps that wait on time](../SUBMITTING.md#9-how-each-step-is-graded)). Never estimate the missing days.

## Learn first

- [Chapter 37. The Economics of Digital FTEs](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-economics-of-digital-ftes/overview/), sections [37.1 Contribution, not profit](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-economics-of-digital-ftes/contribution-not-profit/), [37.2 The worked example](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-economics-of-digital-ftes/the-worked-example/), [37.3 The biggest line is people](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-economics-of-digital-ftes/the-biggest-line-is-people/), [37.4 Pay for accepted work](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-economics-of-digital-ftes/pay-for-accepted-work/) and [37.8 Build the contribution report with Claude Code](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-economics-of-digital-ftes/build-the-contribution-report/).
- [Lab 37: Run the books, set the price](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-economics-of-digital-ftes/lab/).
- [*The Founder's Playbook*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup), the Launch stage's exit criteria: CAC, LTV and payback as numbers you know and can defend.

## Why this step matters

A worker that costs more than it earns is a hobby, not a business. Founders often find out which theirs is only when the money runs out. A monthly contribution statement from real usage, checked against the bills, tells you every month, per customer, whether you are building a business, and which line to work on.

## Why this technology for a startup: a contribution statement from usage rows

- **What it is.** A report, built by code from the usage rows of step 25, that subtracts each customer's direct costs (model calls, runtime, review time) from what they pay (Contribution I), then the costs of running the workers and the platform (Contribution II).
- **Why a founder uses it.** It is the truth about your unit economics, per customer and per worker, every month.
- **What it solves.** Prices set by hope; margins nobody measured; growth that loses more money with each customer.
- **Alternatives.** A spreadsheet from the bills (no per-customer view), or accounting software alone (it sees costs, not jobs).

## What you will learn

- Build Contribution I and II per customer and per worker from usage rows
- Reconcile them with the provider bills
- Run sensitivity on review rate, model mix and context length
- Find the biggest line and what would shrink it
- Set a price floor at a target margin
- Work out CAC, LTV and payback from your own records

## What you will build

In `venture/product/`:

- `reports/contribution.ts`: a monthly contribution statement per customer and per worker from usage rows (revenue, model cost, runtime, review minutes at the reviewer's cost, Contribution I; then worker and platform costs, Contribution II), with tests, modelled on 37.8.
- A reconciliation with the month's provider bills (Cloudflare, Neon, each model provider), explaining every difference over five percent.
- `reports/sensitivity.ts`: what happens to contribution when the review rate, model mix or context length changes.

In `venture/docs/`:

- `unit-economics.md`: the statement for the last pilot month, the biggest line and what would shrink it, a price floor at 50 and 70 percent margins, and CAC, LTV and payback from your pilot and outreach records, each with how it was worked out and how sure you are (a small number of customers is said to be small).

## Key concepts

- **Contribution I**: A customer's revenue minus the direct costs of their jobs.
- **Contribution II**: Contribution I minus the costs of running the workers and platform.
- **Price floor**: The lowest price that still reaches a target margin.
- **CAC**: Customer acquisition cost: what you spent to win each customer.
- **LTV**: Lifetime value: the contribution you expect from a customer over the time they stay.
- **Payback**: How many months of a customer's contribution it takes to recover their CAC.

## Outline

1. Contribution, not profit
2. The statement from usage rows
3. Checked against the bills
4. The biggest line
5. Sensitivity
6. A price floor
7. CAC, LTV and payback

## Prerequisites

- [Step 35](../step-35-production-ready/), with at least one month of pilot usage

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** Every number in `unit-economics.md` comes from code or a bill, not from a guess.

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

**4. Sensitivity, the floor and the acquisition numbers.**

```text
Write reports/sensitivity.ts for review rate, model mix and context length, and run it. Then help me write venture/docs/unit-economics.md: the statement, the biggest line and what would shrink it, a price floor at 50 and 70 percent margins, and CAC, LTV and payback from my pilot and outreach records in venture/evidence/. Show each calculation, and say plainly how few customers it rests on.
```

**5. Talk it through with your co-founder.** Stress-test your numbers. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
Be the investor reading our contribution statement. Ask me what drives CAC, LTV and payback, and which number I'm least sure of. Then show me how payback changes if that number is 30 percent worse, and ask me what I would do. Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md.
```

**6. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let Claude improve the work in rounds. Then, in GitHub Desktop, read the whole diff (no secrets, no personal details, no customer data), commit it as `step-36: <what you did>`, tag it `step-36-done` in **History**, and click **Push origin**.

## Testing targets

- The contribution report's tests pass, and it reconciles with the bills within five percent or explains why
- CAC, LTV and payback each show their calculation

## Practice questions

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-36.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Ten questions written like the exam's, each at another startup's moment of decision. The first five are on one shared case: read the case, and look for the fact or the constraint that decides each question. The other five stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 36` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: A surveyor and 250 boats

> Peilstok, in Rotterdam, writes damage reports on pleasure boats for insurers. Every insurer pays the same price, 40 euros for a report that it accepts, and nothing for one that it refuses. Last month Peilstok wrote 250 reports, and 200 were accepted.
>
> Wietske, a boat surveyor, checks each report. That takes 12 minutes and costs 12 euros. Models and runtime cost 3 euros a report.
>
> Peilstok has won five insurers. Three came through Wietske's old colleagues, at no cost, and there are no more of them to ask. Two came from boat fairs, which cost 3,600 euros in all.
>
> The founders try out new versions of the worker with a model key of their own. The provider sends one bill for this key and the product's key.
>
> **Constraints**
>
> 1. The contracts say that a surveyor reads each report before the insurer gets it.
> 2. Wietske can work 60 hours a month for Peilstok at most. No other surveyor works for it yet.

**1.** Which change would do most for next month's Contribution I? *Choose one.*

- **A.** A cheaper platform, at 700 euros less a month
- **B.** A check of every second report only
- **C.** Better drafts, for checks of 9 minutes
- **D.** A cheaper model, at 1 euro less a report

**2.** The founders want to keep half of the price after direct costs. What is the price floor for an accepted report? *Choose one.*

- **A.** 22.50 euros
- **B.** 37.50 euros
- **C.** 30.00 euros
- **D.** 28.13 euros

**3.** The plan for next year has ten new insurers. What acquisition cost should it use for each? *Choose one.*

- **A.** 3,600 euros
- **B.** 1,200 euros
- **C.** 720 euros
- **D.** 1,800 euros

**4.** A sixth insurer writes to the founders and wants 100 reports a month. What must they settle before they say yes? *Choose one.*

- **A.** Whether a cheaper model could write the reports
- **B.** Whether this insurer pays back what it cost to win
- **C.** Whether the price covers a report's cost
- **D.** Whether another surveyor can help

**5.** The statement is compared with the provider's bill.

```text
usage rows, model calls of all reports     610 euros
provider's bill                            795 euros
of which the founders' own key             185 euros
```

What should the statement do with the 185 euros? *Choose one.*

- **A.** Take it off after Contribution I
- **B.** Ask the provider to correct the bill
- **C.** Spread it over the 250 reports
- **D.** Leave it out, as no customer caused it

#### Single questions

**6.** A startup in Tallinn translates manuals. In May a customer paid $1,200. The customer's jobs cost $300 in model calls and runtime, and a reviewer spent 14 hours on them, at $30 an hour. The customer's share of running the workers and the platform is $80. The founders also divide their office rent among six customers, which gives $200 for each. What is Contribution II for this customer? *Choose one.*

- **A.** $480
- **B.** $820
- **C.** $400
- **D.** $200

**7.** A startup in Cali sells a planning tool to gyms. At a fair it spent $6,000 and won 4 gyms. Each one brings a contribution of $500 a month. Through a partner it spent $2,400 and won 4 small studios. Each one brings $100 a month. The founders have little cash, so the money spent on any channel must be back within four months. Where should next month's money go? *Choose one.*

- **A.** To the partner, as a customer costs $600 there and not $1,500
- **B.** To the fair, as its money is back after 3 months
- **C.** To both, as the money for all eight is back after 3.5 months
- **D.** To neither, as no customer pays back in the first month

**8.** A startup's contribution statement shows that model costs fell by 30 percent last month. Before the founders believe it, they want to follow the figure back to records of what really happened. Which TWO records should they use? *Choose two.*

- **A.** The providers' actual bills
- **B.** The estimate in the founder's cost model from before launch
- **C.** Industry averages for similar startups
- **D.** The usage rows recorded per job

**9.** A customer pays a startup $500 a month. Model calls, runtime and review for this customer cost $200 a month. Customers stay for 20 months on average, and winning one costs $1,500. Which lifetime value should the founder compare with the cost of winning a customer? *Choose one.*

- **A.** $10,000
- **B.** $3,600
- **C.** $6,000
- **D.** $4,500

**10.** Exhibit: Contribution I for the three customers of a startup in Cusco that reads laboratory forms. Each customer pays a fixed price a month. In May, customer B sent the forms of the last two years, once, for the same monthly price.

| Customer | March | April | May |
| --- | --- | --- | --- |
| A | $610 | $600 | $605 |
| B | $120 | $125 | -$120 |
| C | $230 | $140 | $50 |

What should the founders look at first? *Choose one.*

- **A.** Customer A, who brings in the most money
- **B.** Customer B, who lost money in May
- **C.** All three, with the same rise in price
- **D.** Customer C, who falls month by month

### Answers

<details>
<summary>Open the answers only after you have answered all ten</summary>

**1. C.** Three minutes less save 3 euros on each of 250 reports, or 750 euros. Every report is still read by the surveyor (constraint 1). (A) saves nearly as much, but platform costs come off later, in Contribution II. (B) would save 1,500 euros, and it is a common way to shrink review. Here it breaks the contracts. (D) saves 250 euros, a third as much. *Domain 7, Unit Economics, Pricing and Growth (7.2 Unit Economics).* Re-read: [Key concepts](#key-concepts)

**2. B.** All 250 reports cost 15 euros each, or 3,750 euros, and only 200 are paid. That is 18.75 for each accepted one, and 18.75 / 0.5 = 37.50. (A) is 15 x 1.5. It forgets the refused reports, and adds half of the cost in place of doubling it. (C) is 15 / 0.5. It forgets that the refused reports cost money too. (D) is 18.75 x 1.5. It adds half of the cost, so only a third of the price is left. *Domain 7, Unit Economics, Pricing and Growth (7.2 Unit Economics).* Re-read: [Key concepts](#key-concepts)

**3. D.** New insurers can only come from the fairs now, and the fairs cost 3,600 euros for two of them. (A) is the whole cost of the fairs, which won two insurers and not one. (B) divides the cost of the fairs by the three insurers that didn't come from there. (C) is the average over all five, and it is true for the past. But the free way is used up. *Domain 7, Unit Economics, Pricing and Growth (7.2 Unit Economics).* Re-read: [Key concepts](#key-concepts)

**4. D.** Now 250 checks take 50 hours. With 350 they take 70, and Wietske has 60 (constraint 2). Without a second surveyor the reports can't be sent. (A) saves a little money. The models can write 350 reports, but nobody can check them all. (B) matters for a customer from the fairs. This insurer came by itself. (C) is the first question for a new price. This one is known, and 40 euros is well above the 18.75 that an accepted report costs. *Domain 7, Unit Economics, Pricing and Growth (7.2 Unit Economics).* Re-read: [What you will learn](#what-you-will-learn)

**5. A.** The money was spent on improving the worker, and on no customer's report. So it belongs with the costs of running the workers, between Contribution I and II. (B) looks for a mistake that isn't there. 610 and 185 make 795. (C) is right for a cost that the reports caused. Here it would make each report look dearer than it is. (D) is true about customers, but the bill has to be paid. The statement would then not agree with it. *Domain 7, Unit Economics, Pricing and Growth (7.2 Unit Economics).* Re-read: [Why this technology for a startup: a contribution statement from usage rows](#why-this-technology-for-a-startup-a-contribution-statement-from-usage-rows)

**6. C.** The review costs 14 x 30 = $420. So Contribution I is 1,200 - 300 - 420 = $480, and Contribution II is 480 - 80 = $400. (A) stops at Contribution I. (B) leaves out the reviewer's hours, the largest cost here. (D) also takes off the rent. That is a cost of the company, and it would be the same without this customer. *Domain 7, Unit Economics, Pricing and Growth (7.2 Unit Economics).* Re-read: [Key concepts](#key-concepts)

**7. B.** A gym costs 6,000 / 4 = $1,500, and 1,500 / 500 = 3 months. A studio costs 2,400 / 4 = $600, and 600 / 100 = 6 months. (A) compares only the cost of winning. The cheaper customer brings so little that the money comes back too late. (C) is a correct average, 8,400 / 2,400, but it hides that the partner alone takes six months. (D) uses a stricter limit than the founders' four months. *Domain 7, Unit Economics, Pricing and Growth (7.2 Unit Economics).* Re-read: [Key concepts](#key-concepts)

**8. A, D.** The usage rows show which jobs the figure was added up from, and the bills show from outside whether any cost is missing. (B) an estimate says what the founder expected, not what happened; (C) averages can show that a figure is unusual, but they aren't this company's costs. *Domain 7, Unit Economics, Pricing and Growth (7.2 Unit Economics).* Re-read: [Key concepts](#key-concepts)

**9. C.** Each month brings a contribution of $300, and 20 x 300 = 6,000. (A) is 20 x 500. That is revenue, and $200 of it is spent on the work each month. (B) counts only twelve months, but customers stay for 20. (D) takes the $1,500 off first. The founder wants to compare the two numbers, so this counts the cost of winning twice. *Domain 7, Unit Economics, Pricing and Growth (7.2 Unit Economics).* Re-read: [Key concepts](#key-concepts)

**10. D.** C loses $90 each month, and in June it would be below zero. Something in its jobs or its price has changed. (A) is steady, so there is nothing to repair. (B) has the only minus, and that is usually the first place to look. Here a single delivery explains it, and it won't come again. (C) is right when costs rise for everyone. Only C's contribution keeps falling. *Domain 7, Unit Economics, Pricing and Growth (7.2 Unit Economics).* Re-read: [Key concepts](#key-concepts)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-36-know-your-numbers/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] A monthly contribution statement per customer and per worker, built by tested code from usage rows
- [ ] Reconciled with the provider bills, with differences over five percent explained (bills themselves not committed)
- [ ] `unit-economics.md` names the biggest line, a price floor at 50 and 70 percent margins, and CAC, LTV and payback with their calculations
- [ ] Tenant isolation: per-customer figures are computed under each company's row-level security or by a service identity that is audited, and committed reports are aggregated with no customer names
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** this step's main decision is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the step's main decision is yours, made before your AI argued the other side
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-36-done` and pushed

## References

- [Chapter 37](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-economics-of-digital-ftes/overview/)
- [Lab 37](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-economics-of-digital-ftes/lab/)

---

← [Step 35: Production Ready](../step-35-production-ready/) · [Roadmap](../README.md#roadmap) · [Step 37: Get Paid](../step-37-get-paid/) →
