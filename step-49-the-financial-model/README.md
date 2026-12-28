# Step 49: The Financial Model

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts your next unfinished step by itself (or type `Teach me step 49` for this one) and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

A company needs a plan for its money as much as for its product. In this step you build a twelve-month financial model from your own numbers: a fleet of workers and its price, your fixed costs and the volume at which you break even, when building your own platform pays and when renting one is better, your runway, and the choice between bootstrapping and raising money, with what a round would cost you in ownership. You assemble the First Reference Worker from your own platform, with its limits stated. And you plan the three ways an AI-native firm earns, and when each pays.

> 🚀 **For your venture:** at what number of shops does Ledger Desk cover its accountants, its hosting and its founders' pay? How many months of money are left at today's growth? Would an investor's money buy growth you can't get otherwise, or only a bigger bill?

> 🎓 **In a class?** This step is part of **class 29 of 31**, with step 48. Open the [class 29 workspace](../docs/classes/class-29.md) for the day's plan and prompts. In class: instructions 1 and 2. At home: instructions 3 to 7, the practice questions and `NOTES.md`. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

**Time:** about 9 hours.

## Learn first

- [37.6 A fleet and its price](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-economics-of-digital-ftes/a-fleet-and-its-price/), [37.7 Build or rent, once more](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-economics-of-digital-ftes/build-or-rent-once-more/) and [37.9 The First Reference Worker](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-economics-of-digital-ftes/the-first-reference-worker/).
- [The numbers and the risks](https://agentfactory.panaversity.org/from-skills-to-income/the-numbers-and-the-risks/). The economics and risks of an AI-native services firm.
- [From Skills to Income](https://agentfactory.panaversity.org/from-skills-to-income/overview/). The routes from skills to income, and when each pays.
- [Founding across borders](../docs/founding-across-borders.md). Where your company is registered, and the taxes and currency costs your model must include.

## Why this step matters

Most startups don't fail because the product is bad. They run out of money before the good product finds enough customers. A model built from your own contribution statements and funnel, with its assumptions labelled, tells you how long you have, what has to go right, and whether outside money would speed you up or only make the stakes higher.

## The three earning routes

An AI-native firm can earn in three ways, and they pay at different times:

1. **Services** earn soonest: the work done for customers, priced per result.
2. **Recurring revenue** builds over time: subscriptions, plans and renewals as customers stay.
3. **Training and enablement** follow deployments: teaching customers' and partners' teams to work with your workers, once you have deployments to teach from.

Your model shows which you rely on, when, and how they add up.

## What you will learn

- Price a fleet of workers, and see how fixed costs spread
- Find your break-even volume
- Decide when to build your own platform and when to rent
- Build a twelve-month model with runway
- Weigh bootstrapping against raising
- Read a cap table, work out dilution over several rounds, and know when not to raise
- Assemble a reference worker from your platform, with its limits

## What you will build

- `venture/product/reports/financial-model.ts` (or a spreadsheet exported to CSV, if you prefer, with its formulas explained): twelve months of customers, revenue by earning route, contribution from your step 36 statements, fixed costs (founders, the expert's review time, hosting, tools), break-even volume, cash and runway, with tests on the core calculations and every assumption labelled measured or assumed.
- `venture/docs/finance/fleet-and-price.md`: your fleet of workers, its price as 37.6 works it out, and build or rent as 37.7 does, for your numbers.
- `venture/docs/finance/plan.md`: three scenarios (slow, expected, fast), runway in each, the earning routes and their timing, and the bootstrapping or raising decision with its reasons and what would change it.
- `venture/docs/finance/raising.md`, whether or not you plan to raise: the milestone outside money would buy that your own revenue can't, and by when; a cap table before and after one round from assumptions you set and label (pre-money valuation, amount raised, an option pool for future hires); each owner's share after that round and after two more; and the signs you shouldn't raise (the model reaches break-even within its runway, the money would buy only a bigger bill, or step 10's road to scale says the market can't carry the return investors need). Instruments and terms differ by country and change over time, so a qualified adviser checks any real term sheet; nothing is signed in this step.
- `venture/docs/finance/reference-worker.md`: the First Reference Worker assembled from your own platform, as 37.9 describes, with what it can and can't do yet stated plainly.

## Key concepts

- **Fleet**: The set of workers a company runs, priced together.
- **Break-even**: The volume at which contribution covers fixed costs.
- **Runway**: How many months of cash are left at the current rate.
- **Build or rent**: Whether to run your own platform or pay for a hosted one, decided by numbers.
- **Reference worker**: A worker you can show as the standard of what your platform produces.
- **Cap table**: A table of who owns what share of the company.
- **Dilution**: The share each owner gives up when new shares are issued, to investors or to an option pool.
- **Pre-money valuation**: What the company is valued at just before new money comes in; the post-money valuation adds the new money.

## Outline

1. A fleet and its price
2. Fixed costs and break-even
3. Build or rent, with your numbers
4. Twelve months, three scenarios
5. Runway, bootstrapping or raising
6. Three earning routes
7. Raising: dilution, and when not to
8. Your reference worker

## Prerequisites

- [Step 48](../step-48-build-go-to-market/)

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** Label every assumption; a model is only as honest as its labels.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it challenges each assumption as an investor would. As your **developer**, it builds the model tests first. As your **domain expert**, it checks that your assumptions match how the field works. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 49, and write your "Done when" sentence at the top of `step-49-the-financial-model/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-49-the-financial-model/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Fleet, price, build or rent.**

```text
Read book lessons 37.6 and 37.7, venture/docs/unit-economics.md and the contribution statements. Help me write venture/docs/finance/fleet-and-price.md: my fleet, its price worked out as 37.6 does, and build or rent as 37.7 does, with my numbers, every assumption labelled measured or assumed.
```

**3. The model, tests first.**

```text
Write venture/product/reports/financial-model.ts, tests first on the core calculations (contribution, fixed costs, break-even, cash and runway): twelve months of customers from my funnel, revenue by the three earning routes, contribution from my statements, fixed costs I give you, break-even volume, and runway. Run three scenarios (slow, expected, fast) from assumptions I set, and show me each month's cash in a table.
```

**4. The plan and the reference worker.**

```text
Help me write venture/docs/finance/plan.md: the three scenarios, runway in each, the earning routes and when each pays, and the case for bootstrapping and for raising, with what would change the decision. I decide. Then, from book lesson 37.9 and my platform, draft venture/docs/finance/reference-worker.md: the First Reference Worker assembled from our platform, with what it can and can't do yet.
```

**5. Raising: dilution, and when not to.** First write in `NOTES.md`, on your own, the milestone you would raise money for, if any, and the share of the company you would accept giving up for it.

```text
Read my NOTES.md answer, venture/docs/finance/plan.md and section 6 of venture/docs/market.md. Add a dilution calculation to financial-model.ts, tests first: a cap table before and after a round from a pre-money valuation, an amount raised and an option pool I give you, then after two more rounds on assumptions I set. Help me write venture/docs/finance/raising.md: the milestone the money buys, the cap tables, each owner's share after every round, and the signs we shouldn't raise. Show me where my NOTES.md answer and the numbers disagree. Don't give me legal or tax advice; mark where a qualified adviser is needed.
```

**6. Talk it through with your co-founder.** Challenge the model before you choose how to fund it. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
Challenge our financial model as an investor who has seen many. Ask which assumption the whole model rests on, show me the slow scenario if that assumption is wrong, and only then ask me whether we should bootstrap or raise. Don't let me answer before the numbers. Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md.
```

**7. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let Claude improve the work in rounds. Then, in GitHub Desktop, read the whole diff (no secrets, no personal details, no customer data), commit it as `step-49: <what you did>`, tag it `step-49-done` in **History**, and click **Push origin**.

## Testing targets

- The financial model's tests pass
- Three scenarios with runway, from labelled assumptions
- The dilution calculation's tests pass, across one round and two more

## Practice questions

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-49.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Twelve questions written like the exam's, each at another startup's moment of decision. The first six are on two shared cases: read the case, and look for the fact or the constraint that decides each question. The other six stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 49` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: The coffee season

> Tigist and Abel run Buna Records in Addis Ababa. Their AI workers prepare the export records of coffee cooperatives. Each cooperative pays $500 a month. The model calls, hosting and other direct costs of its work come to $100.
>
> The company's fixed costs are $18,000 a month. They include one qualified reviewer, who can check the work for 40 cooperatives. So far, 30 cooperatives have signed.
>
> The workers run on a rented platform, which keeps its data in the United States. At today's size, a platform of their own would cost $300 a month more than the rent.
>
> **Constraints**
>
> 1. Every further reviewer costs $2,000 a month.
> 2. The cooperatives export from January to June. In the other months they send no records and pay nothing, but the fixed costs stay.
> 3. From next January, the buyers in Europe accept only records that are kept in the European Union, and nowhere else. All 30 cooperatives sell to these buyers.

**1.** How many cooperatives does the company need to cover its costs in a month such as March? *Choose one.*

- **A.** 36 cooperatives
- **B.** 45 cooperatives
- **C.** 50 cooperatives
- **D.** 40 cooperatives

**2.** It is August. What should the founders do about the platform? *Choose one.*

- **A.** Move everything to their own one in Europe by January
- **B.** Move only new cooperatives, and leave the 30 on the rent
- **C.** Stay on the rented one, and add a daily copy in Europe
- **D.** Stay on the rented one, as it costs less at this size

**3.** On 1 July, the company has $54,000 in the bank. How long will it last, if nothing else changes? *Choose one.*

- **A.** Until the end of December
- **B.** Until the middle of November
- **C.** Until the end of March
- **D.** Until the end of September

#### Case 2: A licence by September

> Chiara and Fausto run Molo Nove in Livorno, and own all of it. Its AI workers prepare claims for cargo that is damaged at sea. Today a licensed broker checks each claim, sends it, and keeps the whole fee of 60 euros.
>
> With its own licence, Molo Nove could do this itself. The licence needs a deposit of 300,000 euros by 30 September. The company can't add any money of its own by then, so an investor has to bring all of it.
>
> The financial model says that the claims will double in a year, as they did in the last 12 months. It also says that the check will take Molo Nove 20 minutes a claim. The founders have never done this check, and the broker doesn't talk about it. At 45 minutes, each claim would lose money.
>
> Six freight firms have used the product since last year, and ask for paid courses for their staff.
>
> **Constraints**
>
> 1. Without the licence, Molo Nove may not earn anything from claims, in any form.
> 2. The two founders must keep at least 75 percent of the company, or they lose a grant from the region.

**4.** Four investors have made an offer. The option pool is a share of the company after the round.

```text
Investor   Money     Pre-money valuation   New option pool
Arno       300,000     900,000             none
Brenta     500,000   2,000,000             10 percent
Cecina     300,000   1,200,000             10 percent
Dora       200,000   1,800,000             none
```

Which offer should the founders take further? *Choose one.*

- **A.** Brenta's offer
- **B.** Dora's offer
- **C.** Cecina's offer
- **D.** Arno's offer

**5.** The founders now build the slow scenario. Which figure should they make worse first? *Choose one.*

- **A.** The size of the deposit
- **B.** The fee for every claim
- **C.** The time of each check
- **D.** The growth in the claims

**6.** Which income should the plan count on for the summer? *Choose one.*

- **A.** A monthly plan for steady customers
- **B.** Courses for the freight firms' staff
- **C.** A share of what the broker is paid
- **D.** A price for each accepted claim

#### Single questions

**7.** A startup in Kigali earns $2,000 a month after all its costs. From July, 300 tanneries must hand in a new report. They will choose a supplier in July, and will sign for three years. To serve them, the startup has to train reviewers before July, for $60,000. It is January. Which TWO facts speak most for raising money? *Choose two.*

- **A.** A well-known investor has asked for a second meeting
- **B.** Its own profit can't pay for the training in time
- **C.** The tanneries choose once, and then stay for three years
- **D.** Its largest rival has raised money this winter

**8.** A startup in Valparaiso has $30,000 on 1 March. Its costs are $20,000 a month. Customers pay each bill two months after the startup has sent it.

| Month | Bills sent |
| --- | --- |
| January | $10,000 |
| February | $10,000 |
| March and later | $25,000 a month |

What is the lowest cash at the end of any month from March to June? *Choose one.*

- **A.** $10,000, at the end of April
- **B.** $20,000, at the end of March
- **C.** $35,000, at the end of March
- **D.** Minus $10,000, at the end of April

**9.** A startup in Malmo sells to dentists through a vendor's marketplace, for $200 a month. From January, the fee rises from 15 to 30 percent. A sales channel of its own would cost $3,000 a month, and the same customers would then pay no fee. Today the startup has 30 customers. From how many customers does its own channel pay, after January? *Choose one.*

- **A.** From 15 customers
- **B.** From 100 customers
- **C.** From 50 customers
- **D.** From 30 customers

**10.** A startup in Plovdiv has put together its reference worker. It handles loans of paintings between museums, has passed all its crash tests, and shows its monthly cost. It has worked only with made-up loans. A museum has seen it, and wants to use it for 20 real loans from next Monday. What should the founder offer? *Choose one.*

- **A.** The 20 loans, as the crash tests have all passed
- **B.** One real loan on Monday, and the others later
- **C.** Twenty more made-up loans, chosen by the museum
- **D.** A pilot, after a security review for real data

**11.** A startup in Trieste is 15 months old and has won 30 customers, all on yearly contracts. For ten of them, the first year has ended, and nine have renewed. Of all 30, 26 have built their own reports on the product. The number will be marked as an assumption. How long should a customer stay in the expected case of the financial model? *Choose one.*

- **A.** Ten years, as only one in ten leaves each year
- **B.** Three years, as the renewals are good but few
- **C.** One year, as this is what the contracts promise
- **D.** Seven years, as at a large and older rival

**12.** A founder owns 100 percent of a company. In a first round, the company issues new shares, and the investors own 20 percent of it afterwards. In a second round, new investors get new shares and own 25 percent afterwards. The founder sells no shares. What share does the founder own after both rounds? *Choose one.*

- **A.** 55 percent
- **B.** 60 percent
- **C.** 64 percent
- **D.** 75 percent

### Answers

<details>
<summary>Open the answers only after you have answered all twelve</summary>

**1. C.** Each cooperative leaves $400. More than 40 of them need a second reviewer, so the fixed costs are $20,000, and $20,000 / $400 = 50. (A) divides $18,000 by the price. It forgets both the direct costs and the second reviewer. (B) divides $18,000 by $400. But 45 cooperatives are more than one reviewer can check. (D) divides $20,000 by the price of $500, and forgets the $100 that each one costs. *Domain 7, Unit Economics, Pricing and Growth (7.4 The Financial Model and the Company Story).* Re-read: [Key concepts](#key-concepts)

**2. A.** From January, the records of all 30 cooperatives must be kept in the European Union only (constraint 3). The rented platform can't do that, so the higher cost is the price of staying in business. (B) lowers the risk of a move. But the 30 cooperatives sell to the same buyers. (C) leaves the first copy in the United States, and the buyers accept no copy outside the Union. (D) is the usual answer for a few dozen workers, when only the cost decides. In January, the buyers would refuse the records. *Domain 7, Unit Economics, Pricing and Growth (7.4 The Financial Model and the Company Story).* Re-read: [Key concepts](#key-concepts)

**3. D.** From July to December nobody pays, and the fixed costs go on (constraint 2). $54,000 / $18,000 = 3 months. (A) is how long the money has to last, until the cooperatives pay again. It ends three months earlier. (B) divides $54,000 by $12,000. That is what 30 cooperatives bring in a month of the season, and not what is spent. (C) takes a loss of $6,000 a month, as in the season. Then 30 cooperatives bring $12,000 of the $18,000. *Domain 7, Unit Economics, Pricing and Growth (7.4 The Financial Model and the Company Story).* Re-read: [Key concepts](#key-concepts)

**4. D.** Arno gets 300,000 / 1,200,000 = 25 percent, so the founders keep 75. It is the only offer that pays the deposit and keeps the grant. (A) has the highest valuation and the most money. The founders keep only 70 percent. (B) leaves the founders 90 percent, but it is 100,000 euros short of the deposit. (C) takes 20 percent for the investor and 10 for the pool. The founders keep 70. *Domain 7, Unit Economics, Pricing and Growth (7.4 The Financial Model and the Company Story).* Re-read: [What you will build](#what-you-will-build)

**5. C.** Nobody has measured the check, and at 45 minutes each claim loses money. The whole plan rests on this guess. (A) is fixed for the licence, so a scenario doesn't change it. (B) is known, as the broker is paid 60 euros today. (D) is the usual first choice for a slow case. Here it comes from a year of real sales, so it is the safer number. *Domain 7, Unit Economics, Pricing and Growth (7.4 The Financial Model and the Company Story).* Re-read: [What you will build](#what-you-will-build)

**6. B.** Until the licence comes, nothing may be earned from claims (constraint 1). The six firms have worked with the product since last year and ask for courses. (A) grows well as customers stay, but it would still be money for claims. (C) looks like a way around the licence. Constraint 1 forbids it in any form. (D) usually pays soonest, as services do. Here it has to wait for the licence. *Domain 7, Unit Economics, Pricing and Growth (7.4 The Financial Model and the Company Story).* Re-read: [The three earning routes](#the-three-earning-routes)

**7. B, C.** Until July the startup earns about $12,000, and it needs $60,000. And it can't grow slowly into this market, because the tanneries won't choose again for three years. (A) makes a round easier. But it doesn't show that the money would buy something that the startup needs. (D) may be a reason to look at the market again. What the rival does with the money isn't known. *Domain 7, Unit Economics, Pricing and Growth (7.4 The Financial Model and the Company Story).* Re-read: [What you will build](#what-you-will-build)

**8. A.** March ends with 30,000 + 10,000 - 20,000 = $20,000, and April with 20,000 + 10,000 - 20,000 = $10,000. From May, $25,000 comes in each month, so the cash grows again. (B) is right for March, but April brings only the $10,000 from February, and costs $20,000 again. (C) counts March's own bill as paid in March, and not January's. The bill of March is paid in May. (D) takes away the costs of two months, but forgets the bills of January and February. *Domain 7, Unit Economics, Pricing and Growth (7.4 The Financial Model and the Company Story).* Re-read: [What you will build](#what-you-will-build)

**9. C.** The fee is 30 percent of $200, which is $60 for each customer. $3,000 / $60 = 50, so this is a trigger that the founder can write down and watch. (A) divides $3,000 by the whole price of $200. Only the fee is saved. (B) counts only the rise of 15 percent. The own channel saves the whole fee of 30 percent. (D) takes today's number, as if any large rise were a reason to leave. At 30 customers, the fee is $1,800 and the channel costs $3,000. *Domain 3, Market Entry and Defensibility (3.1 Market Entry with the PPP Strategy).* Re-read: [Key concepts](#key-concepts)

**10. D.** The reference worker proves that its parts work together on made-up data. Before real data goes in, it needs a security review, and the museum should hear this limit now. (A) takes the tests for more than they are. They show that the parts work together, and not that real loans are safe with it. (B) is a small step, which is often wise. But the first real loan already brings real names and values into a worker that nobody has reviewed for them. (C) is right when the museum doubts that the worker can do the job. This one is ready, and made-up loans can't show whether its real data is safe. *Domain 7, Unit Economics, Pricing and Growth (7.4 The Financial Model and the Company Story).* Re-read: [Learn first](#learn-first)

**11. B.** The renewals and the customers' own reports show that most stay for more than a year. But nobody has been there for three years yet, so a much higher number would only be a hope. (A) is the right sum for many years of data. Here it rests on ten renewals in the first year, so one more loss would halve it. (C) is safe, but nine of ten customers have already stayed longer. It fits the slow case better. (D) rests on another firm's customers, who may stay for other reasons. *Domain 3, Market Entry and Defensibility (3.2 The Moat).* Re-read: [What you will build](#what-you-will-build)

**12. B.** Each round dilutes what is left: 100 × 0.8 × 0.75 = 60 percent. (A) subtracting both percentages ignores that the second round dilutes the first investors too; (C) it applies the 20 percent round twice; (D) it counts only the second round. *Domain 7, Unit Economics, Pricing and Growth (7.4 The Financial Model and the Company Story).* Re-read: [What you will build](#what-you-will-build)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-49-the-financial-model/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] A tested twelve-month model with break-even and runway, every assumption labelled
- [ ] `fleet-and-price.md` with build or rent decided by your numbers
- [ ] `plan.md` with three scenarios, the three earning routes and their timing, and the bootstrapping or raising decision
- [ ] `raising.md` with the milestone money would buy, cap tables before and after one round and two more, and the signs you shouldn't raise, from labelled assumptions
- [ ] `reference-worker.md` states the reference worker's limits plainly
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** this step's main decision is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the step's main decision is yours, made before your AI argued the other side
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-49-done` and pushed

## References

- [37.6 A fleet and its price](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-economics-of-digital-ftes/a-fleet-and-its-price/)
- [37.9 The First Reference Worker](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-economics-of-digital-ftes/the-first-reference-worker/)
- [The numbers and the risks](https://agentfactory.panaversity.org/from-skills-to-income/the-numbers-and-the-risks/)

---

← [Step 48: Build Go-to-Market](../step-48-build-go-to-market/) · [Roadmap](../README.md#roadmap) · [Step 50: The Company Story](../step-50-the-company-story/) →
