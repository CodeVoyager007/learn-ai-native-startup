# Step 13: Price It Before You Build

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts your next unfinished step by itself (or type `Teach me step 13` for this one) and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

Most founders set a price after they build, and find out too late that each job costs more than they charge. In this step you build a small cost model in TypeScript, with tests, before any product exists: model tokens per job by kind of work, runtime, and the minutes a person spends reviewing each job. You set a first price per result from what your interviewees say they spend today, work out the contribution for one customer on paper, and find the line that matters most.

> 🚀 **For your venture:** a shop owner told you they pay a bookkeeper a fixed amount a month, or lose a weekend to it. If Ledger Desk charges less than that, and each closed month costs it a fraction in model calls and accountant review, there is a business. If not, better to know now.

> 🎓 **In a class?** This step is part of **class 8 of 31**, with step 14. Open the [class 8 workspace](../docs/classes/class-08.md) for the day's plan and prompts. In class: instructions 1 to 3. At home: instructions 4 to 6, the practice questions and `NOTES.md`. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

**Time:** about 5 hours.

## Learn first

- [32.3 The model is the biggest bill](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/choosing-the-foundation/the-model-is-the-biggest-bill/). Why tokens, not servers, decide what a worker costs.
- [32.4 Price your own worker](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/choosing-the-foundation/price-your-own-worker/). The cost model this step is modelled on.
- [37.1 Contribution, not profit](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-economics-of-digital-ftes/contribution-not-profit/). What a worker earns after the costs it causes.
- [The numbers and the risks](https://agentfactory.panaversity.org/from-skills-to-income/the-numbers-and-the-risks/). The economics of a services firm that sells the work.

## Why this step matters

A price is a hypothesis too, and the cheapest time to test it is before you build. A cost model with honest labels (measured, quoted by an interviewee, or guessed) shows which guess your business depends on, so you can check it in the next conversation instead of discovering it in your first month's bill.

Selling [outcomes](https://agentfactory.panaversity.org/from-skills-to-income/sell-the-work-not-the-software/#outcome-as-a-service-the-theme-of-this-book) starts with this arithmetic. A price per result works only if you know what one accepted result costs you, including the minutes of the person who checks it. The book's [outcome contract](https://agentfactory.panaversity.org/from-skills-to-income/sell-the-work-not-the-software/#the-outcome-contract) lists what to pin down first: the defined result, how it is accepted, the evidence, who answers for mistakes, and the margin.

## Why this technology for a startup: a cost model as code

- **What it is.** A small TypeScript module that computes the cost of one job from its parts (tokens per kind of work, model prices, runtime, review minutes) and the contribution at a given price, with tests.
- **Why a founder uses it.** Numbers in code can be tested, changed in one place and run for many scenarios, and steps 16, 18 and 36 replace its guesses with measurements.
- **What it solves.** Prices set by feel, and costs nobody added up.
- **Alternatives.** A spreadsheet (fine for a first look, but hard to test and easy to break), or no model at all.

## What you will learn

- Break one job into its costs: model calls, runtime and a person's review
- Label every number as measured, quoted or guessed
- Set a first price per result from what buyers spend today
- Work out contribution for one customer
- Find the line that matters most, and how to test it

## What you will build

`venture/toolkit/cost-model/`:

- `model.ts`: the kinds of work in one job (for Ledger Desk: categorizing transactions, matching bank lines, chasing exceptions, preparing the month's reports), each with tokens in and out per item, items per job, and the model it runs on; runtime per job; review minutes per job and the reviewer's hourly cost; prices in one place with the date you read them.
- `model.test.ts`: tests that a job's cost is the sum of its parts, that a price below cost shows a negative contribution, and that changing one assumption changes only what it should.
- `venture/docs/first-price.md`: the first price per result and how you set it (what interviewees spend today, quoted from your interview files), Contribution I for one customer for one month, the line that matters most, and every assumption labelled **measured**, **quoted** or **guessed**.

## Key concepts

- **Cost per job**: Model calls, runtime and review time for one finished result.
- **Price per result**: What the customer pays for one finished result, not for seats or hours.
- **Contribution I**: Revenue from a customer minus the costs that customer causes.
- **Sensitivity**: How much the contribution moves when one assumption changes.

## Outline

1. One job, broken into its parts
2. Tokens, runtime and review minutes
3. Labels: measured, quoted, guessed
4. A first price from what buyers spend
5. Contribution for one customer
6. The line that matters most

## Prerequisites

- [Step 12](../step-12-talk-to-real-people/), at least five interviews in (you may start this step while waiting for the rest)

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** Write the tests in the spec before Claude writes `model.ts`, as in step 3.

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

**4. Price it and find the line that matters.**

```text
Run the model for one typical customer for one month. Then help me write venture/docs/first-price.md: a first price per result based on what my interviewees said they spend now (quote the interview IDs), Contribution I at that price, and a sensitivity table that changes each assumption by half and by double. Tell me which line moves the contribution most, and the question I should ask in my next interview to test it.
```

**5. Talk it through with your co-founder.** Defend your price. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
Negotiate with me: you are a buyer from my target profile who thinks my price is too high, and you push back with what you pay today. Then step out of the role and tell me which line of my cost model you would attack as an investor, and whether my price still leaves a margin if that line is wrong. Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md.
```

**6. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let Claude improve the work in rounds. Then, in GitHub Desktop, read the whole diff (no secrets, no personal details, no customer data), commit it as `step-13: <what you did>`, tag it `step-13-done` in **History**, and click **Push origin**.

## Testing targets

- The cost model's tests pass, including a negative contribution below cost
- Every assumption is labelled measured, quoted or guessed

## Practice questions

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-13.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Eleven questions written like the exam's, each at another startup's moment of decision. The first five are on one shared case: read the case, and look for the fact or the constraint that decides each question. The other six stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 13` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: A file for each used car

> Hoda, a founder in Damietta, plans an AI Worker for people who deal in used cars. For each car sold, it prepares the papers for the new owner, which she calls a file. In nine interviews, dealers said that they pay a clerk $20 for each file today, and that includes the office's filing.
>
> Her cost model has these lines for one file. Model calls and runtime cost $2, as the founder of a similar tool told her. The traffic office takes $5 for a filing, and each car now has its own. Sherif, a retired traffic officer, reviews every file. He timed himself on ten old files, and they took 12 minutes each on average. He can review 400 files a month.
>
> **Constraints**
>
> 1. The traffic office accepts one filing for two cars, if the same dealer sold both that week.
> 2. Sherif has a contract for one year. He gets $800 a month, however many files he reviews.
> 3. With the worker, dealers still need the clerk to fetch the number plates. The clerks ask $6 for that.
> 4. The office turns down about one car in ten, always because of the car's condition and never because of the papers. Clerks are paid for those cars too.

**1.** A dealer sells 40 cars a month, and wants a file for each. How much should Hoda take from this customer's revenue to get Contribution I? *Choose one.*

- **A.** $360, with a share of Sherif's pay on each file
- **B.** $280, for model calls, runtime and filings
- **C.** $80, for model calls and runtime alone
- **D.** $1,080, with all of Sherif's pay for the month

**2.** Hoda has time to try one change this month. Which one could add the most to the contribution of a file? *Choose one.*

- **A.** A review screen that halves Sherif's time for a file
- **B.** One filing at the office that covers two of the cars
- **C.** A first price that is $1 higher for each car's file
- **D.** A model that does the same work at half the cost

**3.** Hoda wants the highest first price at which a dealer still spends less on a file than now. Which price is that? *Choose one.*

- **A.** $13 a file
- **B.** $19 a file
- **C.** $15 a file
- **D.** $7 a file

**4.** Hoda's co-founder reads the labels in the cost model:

```text
Line                               Value    Label
Clerk's price for a file today     $20      quoted
Model calls and runtime, a file    $2       measured
Sherif's review, a file            12 min   measured
Clerk for the number plates        $6       quoted
```

Which label has to change? *Choose one.*

- **A.** Clerk for number plates, to guessed
- **B.** Model calls and runtime, to quoted
- **C.** Clerk's price today, to measured
- **D.** Sherif's review, from measured to guessed

**5.** The offer has to say when a file counts as finished, so that Hoda can charge for it. Which moment fits? *Choose one.*

- **A.** When the office puts the car in a new name
- **B.** When the month begins, for all expected sales
- **C.** When Sherif signs the papers as complete
- **D.** When the worker has filled in every form

#### Single questions

**6.** A startup's worker answers calls for garages. The garage pays for each booked repair, and one call in four ends with a booking. Each call costs $0.40 for the model and the phone line. A person checks only the bookings, for 2 minutes each. The startup pays $50 a month for its calendar program, however many garages and bookings it has. Which TWO does it subtract from the price of a booking to get Contribution I? *Choose two.*

- **A.** $0.40, for the call in which it was made
- **B.** The 2 minutes that a person needs to check it
- **C.** A share of the $50 for the calendar program
- **D.** $1.60, for the four calls that it takes

**7.** A worker writes inspection reports for lifts, at $12 each. Model calls cost $1 a report. Review takes 10 minutes, and the reviewer gets $30 for each hour of review. A customer with 100 reports a month asks for 25 percent off. How many reports a month must this customer then send, to leave the same Contribution I as today? *Choose one.*

- **A.** 125
- **B.** 133
- **C.** 150
- **D.** 200

**8.** Exhibit: a founder's first contribution on paper for one customer, per month.

| Line | Amount |
| --- | --- |
| Revenue: 40 results × $15 | $600 |
| Model and runtime | $40 |
| Review: 40 × 10 min at $36/h | $240 |

The founder can run one test this month. Which one could change the contribution of a result the most? *Choose one.*

- **A.** Ten jobs, reviewed with a checklist that should halve the time
- **B.** Ten jobs, run on a model that should cost half as much
- **C.** Ten jobs from a customer who has twice as many of them
- **D.** Ten jobs, run on a much stronger model at twice today's cost

**9.** A founder's worker files customs declarations. In the interviews, importers named what they pay an agent for one declaration. One importer needs 5 of them in a quiet month and 300 before a holiday. Each one costs the founder $4, mostly for review. Which first price fits? *Choose one.*

- **A.** $400 a month, with no limit on declarations
- **B.** $90 a month for each employee who signs in
- **C.** $9 for each declaration that is accepted
- **D.** $25 for each hour in which the worker runs

**10.** A founder's cost model has one test, a job of 10 pages, with its own review time of 6 minutes, that was worked out by hand. It passes. Today the founder changed the review time for all customers from 6 to 9 minutes. The total went up, but the cost of the model calls went up too. Which new test would catch this fault? *Choose one.*

- **A.** A change of the review time moves the review line only
- **B.** A price below the cost gives a negative contribution
- **C.** The total of a job is the sum of all its lines
- **D.** A second job of 40 pages, also at 6 minutes, gives the right sum

**11.** A worker prepares leases. Small landlords pay a clerk $12 for each lease. A housing company has its own staff do its 80 leases a month, and those people will stay in any case. But about two leases a month are late, and each late one costs the company $200. The worker would end these delays. What should the first price for the housing company start from? *Choose one.*

- **A.** The $12 that a clerk gets, as the work is the same
- **B.** The staff's pay, divided by the number of leases
- **C.** The $400 a month that the company loses on delays
- **D.** The founder's cost for a lease, with a fair margin

### Answers

<details>
<summary>Open the answers only after you have answered all eleven</summary>

**1. B.** One file causes $2 + $5 = $7, and 40 × $7 = $280. Sherif's $800 stays the same with or without this customer (constraint 2), so it belongs with the company's fixed costs. (A) adds $800 / 400 = $2 for each file. That is right when a reviewer is paid for each file, but Sherif isn't. (C) leaves out the office's $5, which every filing causes. (D) loads one customer with a cost that all customers share, and that this one doesn't cause. *Domain 7, Unit Economics, Pricing and Growth (7.2 Unit Economics).* Re-read: [Learn first](#learn-first)

**2. B.** Two cars in one filing save $2.50 on each file (constraint 1). No other change adds more than $1. (A) looks best, because review is so often the biggest line. But Sherif's pay is fixed (constraint 2), so shorter reviews save no money now. (C) adds $1, and it has to be won from the buyer. (D) saves $1 at most, because model calls and runtime are only $2 together. *Domain 7, Unit Economics, Pricing and Growth (7.2 Unit Economics).* Re-read: [Key concepts](#key-concepts)

**3. A.** The dealer will still pay the clerk $6 (constraint 3). $13 + $6 = $19, which is just below today's $20. (B) compares with the whole $20. With the clerk's $6, the dealer would spend $25. (C) comes to $21 with the clerk, $1 more than today. (D) only covers what a file costs Hoda, and a dealer would still save money at a higher price. *Domain 7, Unit Economics, Pricing and Growth (7.1 Pricing per Result and Getting Paid).* Re-read: [What you will build](#what-you-will-build)

**4. B.** Another founder gave Hoda the $2, and she hasn't run the worker on a file yet. A number from someone else is quoted, even when it is exact. (A) is right for a number that Hoda made up. This one comes from the clerks. (C) needs a count of real payments. Hoda has only what dealers told her. (D) would be right if Sherif had named a time from memory. He timed ten files. *Domain 7, Unit Economics, Pricing and Growth (7.1 Pricing per Result and Getting Paid).* Re-read: [What you will build](#what-you-will-build)

**5. C.** Sherif's signature shows that the papers are right, and that is all Hoda delivers. The office turns cars down only for their condition (constraint 4). (A) is the stronger promise when bad papers can cause a refusal. Here Hoda would lose one payment in ten for something that she can't change. (B) charges for a plan. The customer pays for files that may never be needed. (D) charges for work that nobody has checked. *Domain 7, Unit Economics, Pricing and Growth (7.1 Pricing per Result and Getting Paid).* Re-read: [Why this step matters](#why-this-step-matters)

**6. B, D.** Three calls bring no money, so the one booking has to carry them too: 4 × $0.40 = $1.60. The check happens once for each booking. (A) would be right if every call ended with a booking. (C) is a cost of the company. It stays $50 with one booking more or less. *Domain 7, Unit Economics, Pricing and Growth (7.1 Pricing per Result and Getting Paid).* Re-read: [Key concepts](#key-concepts)

**7. D.** Review costs $5, so a report leaves $12 - $1 - $5 = $6 today, and 100 of them leave $600. At $9 a report leaves $3, and $600 / $3 = 200. (A) adds 25 percent to the number, as if costs didn't matter. (B) brings back the revenue of $1,200, but not the contribution. (C) sees that half of the $6 is gone, and adds only half more reports. *Domain 7, Unit Economics, Pricing and Growth (7.2 Unit Economics).* Re-read: [Key concepts](#key-concepts)

**8. A.** Review costs $6 for each result, so half the time saves $3. No other test touches a number of that size. (B) looks at a line of $1 for each result, so it can save 50 cents. (C) brings more revenue, but each result carries the same costs as before. (D) is right when mistakes of the model cause most of the review, and nothing here says so. By itself it adds $1 to each result. *Domain 7, Unit Economics, Pricing and Growth (7.1 Pricing per Result and Getting Paid).* Re-read: [Key concepts](#key-concepts)

**9. C.** It is the unit in which importers already compare prices, and each one leaves $5. (A) is easy to plan, and it is right when the volume is steady. Here 300 declarations cost $1,200 against $400. (B) fits software that people use all day. Here two employees may file 5 or 300. (D) follows the founder's effort, but importers can't compare it with what they pay today, and most of the cost is review. *Domain 7, Unit Economics, Pricing and Growth (7.1 Pricing per Result and Getting Paid).* Re-read: [Key concepts](#key-concepts)

**10. A.** One changed assumption should change only what it touches, and here it touched a second line. (B) is a good test for a price that is too low, but it passes with this fault. (C) passes too, because the wrong line is part of a correct sum. (D) finds a fault that comes with larger jobs. That job has its own 6 minutes, like the first test. *Domain 7, Unit Economics, Pricing and Growth (7.1 Pricing per Result and Getting Paid).* Re-read: [What you will build](#what-you-will-build)

**11. C.** The company's only spending that would stop is the $400, or $5 a lease. (A) is right for the small landlords, who would no longer pay the clerk. The housing company pays no clerk. (B) would count if the company needed fewer people. They stay, so nothing is saved. (D) shows the lowest price that the founder can accept, but not what this buyer gains. *Domain 7, Unit Economics, Pricing and Growth (7.1 Pricing per Result and Getting Paid).* Re-read: [What you will build](#what-you-will-build)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-13-price-it-before-you-build/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] `venture/toolkit/cost-model/` has `SPEC.md`, `model.ts` and passing tests
- [ ] `first-price.md` sets a price per result from what interviewees spend today, with interview IDs
- [ ] Every assumption is labelled as measured, quoted by an interviewee, or guessed
- [ ] The line that matters most is named, with how you will test it
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** this step's main decision is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the step's main decision is yours, made before your AI argued the other side
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-13-done` and pushed

## References

- [32.4 Price your own worker](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/choosing-the-foundation/price-your-own-worker/)
- [37.1 Contribution, not profit](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-economics-of-digital-ftes/contribution-not-profit/)
- [The numbers and the risks](https://agentfactory.panaversity.org/from-skills-to-income/the-numbers-and-the-risks/)

---

← [Step 12: Talk to Real People](../step-12-talk-to-real-people/) · [Roadmap](../README.md#roadmap) · [Step 14: The Prototype as a Prop](../step-14-the-prototype-as-a-prop/) →
