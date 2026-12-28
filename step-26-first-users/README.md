# Step 26: First Users

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts your next unfinished step by itself (or type `Teach me step 26` for this one) and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

Now real customers use your product. You deploy to production on your own accounts and run a pilot with at least two customer companies, so the walls between tenants are tested for real. Each pilot has a named sponsor inside the customer (the person who wants it to succeed and can say yes to paying) and a written contract of success: what result, by when, measured how, and at what price after the pilot. You onboard them, set up a feedback loop with structured intake, read each week's feedback before Claude does, and log at least three iteration cycles.

> 🚀 **For your venture:** two shops let Ledger Desk keep and close their books for a month, each with the owner as sponsor and a one-page contract of success: "October closed and signed by the fifth working day, with fewer than ten questions to the owner, then a monthly fee per shop."

> 🎓 **In a class?** This step is part of **class 16 of 31**, with step 25. Open the [class 16 workspace](../docs/classes/class-16.md) for the day's plan and prompts. In class: instructions 1 to 3 (first meeting); instruction 5 (second meeting). At home: instructions 4, 6 and 7, the practice questions and `NOTES.md`. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

**Time:** about 15 hours of work, over three to eight weeks of pilot.

## Learn first

- [33.7 Deploy and read the bill](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/building-a-durable-ai-worker/deploy-and-read-the-bill/). Deploying to production, and reading what it costs.
- [*The Founder's Playbook*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup), the MVP stage: managing discovery and user feedback logistics.
- [Starting an AI-native services firm](https://agentfactory.panaversity.org/from-skills-to-income/starting-an-ai-native-services-firm/). How a services firm runs its first engagements.
- [docs/privacy-and-evidence.md](../docs/privacy-and-evidence.md). Pilot data stays in production, never in Git.
- [Founding across borders](../docs/founding-across-borders.md). The company, contract and data questions to settle before you sign a pilot with a customer in another country.

## Why this step matters

A pilot is where your product meets the mess of a real customer's work, and where your first revenue and your first reference come from. A sponsor makes the pilot matter inside the customer; a contract of success turns "let's try it" into a decision at the end. Structured feedback and logged cycles make step 27's verdict something you can defend.

## The sponsor and the contract of success

- **The sponsor** is the person at the customer who wants the result, will make time for it, and can say yes to paying. A pilot without one drifts.
- **The contract of success** is one page, agreed before the pilot starts: the result (in the customer's terms), the date, how it will be measured, who signs it off, and the price after the pilot if it succeeds. If the customer won't agree to one, that is evidence too.

## What you will learn

- Deploy to production with staging in front, and secrets set
- Find a sponsor and agree a contract of success
- Onboard a customer company and its people
- Run a feedback loop: structured intake, a weekly synthesis, logged cycles
- Keep pilot data in production and out of Git

## What you will build

- A production deploy: your Worker as `<venture>-prod` with the `production` Neon branch, `<venture>-staging` in front of it, secrets set with `cf workers secrets update`, and a deploy checklist in `venture/product/docs/deploy.md`.
- A pilot with **at least two customer companies** (proxy evidence is allowed only as the academy's rules say: a written pilot agreement counts, a verbal "sure" doesn't), each with a named sponsor (by role) and a signed contract of success. Redacted copies in `venture/evidence/pilots/`.
- Onboarding: the steps a new company goes through (invitation, sign-in, data permission, bringing in their existing records, first job, connecting the MCP connector in Claude or ChatGPT if they use one), in `venture/docs/onboarding.md`. If you chose native first in step 7, bringing in their records is an import of what their current system exports (for Ledger Desk, the bank statements and the chart of accounts from the shop's accounting software), validated and written through the governed door with its evidence, never a hand edit in the database; if you chose piggyback first, it is connecting their own account to your adapter.
- A feedback loop: an intake form or address that records bugs and requests as structured items (no personal details in Git), a weekly synthesis in `venture/evidence/pilots/week-NN.md` that you write first and Claude checks second, and an iteration log of at least three cycles (what you heard, what you changed, what happened).

## Key concepts

- **Pilot**: A limited, real use of the product by a customer, with an agreed end and decision.
- **Sponsor**: The person at the customer who wants the result and can say yes to paying.
- **Contract of success**: The result, date, measure, sign-off and price, agreed before the pilot.
- **Iteration cycle**: Hear, change, measure, in one loop, logged.
- **Staging**: A copy of production where every change goes first.

## Outline

1. Production, with staging in front
2. A sponsor for each pilot
3. The contract of success
4. Onboarding
5. Feedback, read by you first
6. Three cycles

## Prerequisites

- [Step 25](../step-25-measure-before-launch/), with `metrics.md` committed
- At least two customer companies from your interviews willing to pilot

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** Real customers' data from here on: every prompt that touches it reminds Claude of the privacy rule.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks what each pilot must prove. As your **developer**, it deploys to production with your approval and fixes what users find. As your **domain expert**, it answers users' domain questions in your onboarding material, with your expert checking it. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 26, and write your "Done when" sentence at the top of `step-26-first-users/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-26-first-users/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Deploy to production.**

```text
Read book lesson 33.7. Prepare a production deploy of venture/product/: a staging Worker [venture]-staging on the dev branch and a production Worker [venture]-prod on the production Neon branch, secrets set with cf workers secrets update (list the commands; I run them), migrations run on production, and a deploy checklist in venture/product/docs/deploy.md that runs all tests and the cross-tenant suite first. Ask me before each deploy.
```

**3. Agree the contracts of success.** With each sponsor, agree the one-page contract of success. Then:

```text
Draft a one-page contract of success template in venture/docs/contract-of-success.md: the result in the customer's words, the date, how it is measured (using my metrics.md), who signs it off, and the price after the pilot. I will fill it in with each sponsor. Leave fields for roles, not names.
```

Save a redacted copy of each signed contract in `venture/evidence/pilots/`.

**4. Onboard and listen.**

```text
Write venture/docs/onboarding.md: every step a new pilot company goes through, from invitation to its first finished job, including connecting our MCP connector if they use Claude or ChatGPT. Then set up structured intake for feedback: each item recorded with company ID, kind (bug, request, praise, confusion), the job's correlation ID and a short description, with no names or contact details, in a production table, not in Git.
```

**5. Each week.** Write your own synthesis of the week's feedback and usage in `venture/evidence/pilots/week-NN.md` first. Then:

```text
Here is my synthesis for this week: [paste]. Read this week's feedback items and weekly report (anonymized output only). Tell me what I missed, what I overweighted, and which single change would most help the contract of success. Add the cycle to venture/evidence/pilots/iteration-log.md: what we heard, what I changed, and what happened, once I tell you.
```

**6. Talk it through with your co-founder.** Hold a weekly pilot review. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
Run our weekly pilot review as my co-founder, from the anonymized feedback and the metrics: what did we learn, what are we avoiding, and what one change will we make next week? Push back if the change isn't supported by the feedback. Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md.
```

**7. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let Claude improve the work in rounds. Then, in GitHub Desktop, read the whole diff (no secrets, no personal details, no customer data), commit it as `step-26: <what you did>`, tag it `step-26-done` in **History**, and click **Push origin**.

## Testing targets

- The cross-tenant suite passes against production with two real companies' accounts (using test users, never reading their data)
- At least three iteration cycles logged

## Practice questions

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-26.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Eleven questions written like the exam's, each at another startup's moment of decision. The first five are on one shared case: read the case, and look for the fact or the constraint that decides each question. The other six stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 26` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: Swings and slides

> Spielwart, a startup in Kassel, builds an AI worker that writes safety reports on playgrounds. Its two pilot customers are inspection firms, which work for towns. The pilot runs in April and May.
>
> The first firm lost a town as a customer because its reports came too late. Its director then asked Spielwart for a pilot. The head of inspections, who leads the daily work, wants it too, and may approve costs of up to 5,000 euros a year. After the pilot, Spielwart will cost this firm 9,000 euros a year. The director decides about it on 5 June, when the budget closes.
>
> Each firm brings a file from its old system, with one row for each swing, slide and climbing frame. Since January, towns ask for a new kind of report. The first firm has one accepted report of this kind, from January. Renate, a freelance inspector, works for the first firm in April and May, and only then for the second.
>
> **Constraints**
>
> 1. A town answers about six weeks after it gets a report.
> 2. One report covers a whole playground. If it misses one piece of equipment, the town refuses it.

**1.** Who should sign as the first firm's sponsor? *Choose one.*

- **A.** The director of the firm
- **B.** An officer in the town
- **C.** An inspector in the team
- **D.** The head of inspections

**2.** The first firm's contract of success needs a measure. Which one should it name? *Choose one.*

- **A.** The share of the pilot's reports that the towns accept
- **B.** The number of reports that the worker drafts in May
- **C.** The share of May's reports, checked, that leave in three days
- **D.** The hours that each inspector says the worker has saved

**3.** The import checks the first firm's file. It refuses 14 of 1,900 rows, because they have no equipment number. The 14 rows belong to three playgrounds. What should happen next? *Choose one.*

- **A.** Import nothing yet, and ask the firm to export a corrected file from its system
- **B.** Import all 1,900 rows, with a number from Spielwart where one is missing
- **C.** Import all playgrounds except these three, and ask the firm for the numbers
- **D.** Import the 1,886 good rows now, and ask the firm for the missing numbers

**4.** The director wants to know in the first week whether a town would accept the worker's reports. Which job should come first? *Choose one.*

- **A.** A playground from this week, with the report sent to its town
- **B.** A made-up playground, with six faults that the team has planted
- **C.** The largest playground of last year, set beside its accepted report
- **D.** A small playground from January, set beside its accepted report

**5.** Both firms want Renate to use the product. How should Spielwart set up the access? *Choose one.*

- **A.** Invite Renate from both firms now, and work in one firm at a time
- **B.** Give Renate a role from Spielwart that can open both firms' records
- **C.** Make a third company for Renate, which both firms share records with
- **D.** Invite Renate from the first firm now, and from the second in June

#### Single questions

**6.** A startup plans the vans of a hotel laundry. The draft contract of success says: "From 1 to 31 May, the worker plans all vans, so that hotels get their towels on time. If the laundry is happy in June, it goes on for $300 a month." Which TWO changes help most? *Choose two.*

- **A.** Add a list of the features that will be ready in May
- **B.** Offer a lower price for the first three months
- **C.** Write how many late deliveries a week are still a success
- **D.** Write who at the laundry decides, and on which day

**7.** At four o'clock, a pilot customer finds a wrong total in a report that must go out at six. The founder has a fix by half past four. The checks on staging take twenty minutes, and a deploy takes five. What should the founder do? *Choose one.*

- **A.** Put the fix on production now, and run the checks after it
- **B.** Correct this customer's total by hand in the database
- **C.** Run the checks on staging, and then deploy to production
- **D.** Tell the customer that the fix comes with Friday's release

**8.** Exhibit: a pilot's iteration log.

| Cycle | Heard | Changed | What happened |
| --- | --- | --- | --- |
| 1 | Matching misses split payments | Added split-payment matching | Misses down from 9 to 2 a week |
| 2 | Review screen is slow | Pictures load on a click | One customer says that it feels faster |

What does cycle 2 still need? *Choose one.*

- **A.** A second customer who also says that it feels faster
- **B.** The time that the screen needs, before and after
- **C.** The name of the customer who said that it was slow
- **D.** Nothing, as the customer has noticed the change

**9.** A startup's scope document says, "A new feature needs requests from two customers, and it must serve the result in a contract of success." In the pilot, both customers ask for a calendar view. Both contracts are about fewer late deliveries, and both customers see late deliveries in a list today. What should the founder do? *Choose one.*

- **A.** Log the requests, and tell both why the view waits
- **B.** Build the view now, as two customers have asked for it
- **C.** Build a small view for the customer who needs it more
- **D.** Promise the view to both for the month after the pilot

**10.** A pilot customer has signed: "You may publish our name, and the percentage of hours that we saved." The founder's draft also has a chart of the customer's monthly sales, because it shows how busy they were. The case study should go online tomorrow. What should the founder do? *Choose one.*

- **A.** Publish all of it, as the customer has agreed to a case study
- **B.** Keep the chart, but remove the numbers from its axis
- **C.** Publish it without the chart, and with what was agreed
- **D.** Put the chart in the private repository, and link to it

**11.** Put these in order for a pilot with a new customer: (1) bring the company in, up to its first finished job; (2) agree the contract of success with the sponsor; (3) make one change, and measure what it did; (4) read the first week's feedback yourself. *Choose one.*

- **A.** 1, 2, 4, 3
- **B.** 2, 1, 4, 3
- **C.** 2, 4, 1, 3
- **D.** 1, 4, 3, 2

### Answers

<details>
<summary>Open the answers only after you have answered all eleven</summary>

**1. A.** A sponsor wants the result and can say yes to paying. The price is above what the head of inspections may approve, and the director asked for the pilot. (B) judges the reports, but doesn't work for the customer and doesn't pay Spielwart. (C) knows best how the product feels in use, but can't decide about paying. (D) is close to the work and wants the pilot, but can't approve 9,000 euros. The yes would have to come from someone else. *Domain 6, Product-Market Fit (6.2 Pilots and the Product-Market Fit Verdict).* Re-read: [The sponsor and the contract of success](#the-sponsor-and-the-contract-of-success)

**2. C.** The firm lost a town because its reports were late, and this number is complete before the director decides on 5 June. Only reports that the firm has checked count, so speed alone doesn't help. (A) is what counts in the end, and it is better when it is known in time. A town needs six weeks (constraint 1), so the answers to every report sent after 24 April come too late. (B) shows that the worker is busy. A hundred late drafts would count as a success. (D) rests on what people feel, and the firm didn't lose the town over hours. *Domain 6, Product-Market Fit (6.2 Pilots and the Product-Market Fit Verdict).* Re-read: [The sponsor and the contract of success](#the-sponsor-and-the-contract-of-success)

**3. C.** A playground without all its rows would lead to a report that the town refuses (constraint 2). The other playgrounds are complete, and work on them can start. (A) is safe, but it holds up every playground because of three. (B) puts invented numbers into the firm's records, and nobody checks them against the real equipment. (D) is the usual way when each row stands alone. Here three playgrounds would look complete, and their reports would miss equipment. *Domain 4, Building Universal AI Applications (4.6 The Three Governed Records).* Re-read: [What you will build](#what-you-will-build)

**4. D.** Towns have asked for a new kind of report since January, and the one from January was accepted. It shows today what a town wants to see. (A) is real work, and it would be the best test if towns answered at once. Here the answer comes when the pilot is nearly over (constraint 1). (B) shows whether the worker finds faults. No town has ever said how a report on it must look. (C) is a harder test, and right when the rules stay the same. Here it shows what towns accepted before the change. *Domain 6, Product-Market Fit (6.2 Pilots and the Product-Market Fit Verdict).* Re-read: [What you will build](#what-you-will-build)

**5. D.** Until the end of May, Renate has no work at the second firm, and so no reason to see its records. In June the first firm ends the membership, and the second one starts it. (A) is right for a person who works for both firms in the same weeks. Here Renate could read the second firm's records two months too early. (B) opens both firms at once, and more than a member of one firm may see. That role belongs to neither firm. (C) copies two customers' records into one place, where nothing keeps them apart. *Domain 4, Building Universal AI Applications (4.7 Multi-Tenant Data on Neon and Better Auth).* Re-read: [Step 20, What you will build](../step-20-the-customer-door/#what-you-will-build)

**6. C, D.** "Happy" can mean anything in June, and nobody is named who says yes. With a number, a person and a day, the pilot ends in a decision. (A) promises work and not a result. The laundry wants towels on time. (B) can help when the price is the problem. Nobody has questioned the $300 yet. *Domain 6, Product-Market Fit (6.2 Pilots and the Product-Market Fit Verdict).* Re-read: [Key concepts](#key-concepts)

**7. C.** The checks and the deploy take 25 minutes, so the fix is live at about five, an hour before the report. (A) saves twenty minutes that nobody needs, and risks a second fault for every customer. (B) repairs one number without a record, and the next report is wrong again. (D) is right for a fault that can wait. This report goes out today. *Domain 4, Building Universal AI Applications (4.14 Production Readiness and Release Gates).* Re-read: [Key concepts](#key-concepts)

**8. B.** The screen was too slow, so the measure is its time, as the misses were in cycle 1. (A) adds another feeling, and still nobody knows what the change did. (C) is a personal detail that doesn't belong in the log. (D) takes a kind word as a result. The customer knew about the change, and may only be polite. *Domain 6, Product-Market Fit (6.2 Pilots and the Product-Market Fit Verdict).* Re-read: [Key concepts](#key-concepts)

**9. A.** Two customers have asked, so the first half of the rule is met. But the view doesn't serve the agreed result, so the second half isn't. (B) looks at the first half of the rule only. (C) costs less, but it still builds something that no contract needs. (D) is a promise about work that the evidence may never support. *Domain 6, Product-Market Fit (6.2 Pilots and the Product-Market Fit Verdict).* Re-read: [Why this step matters](#why-this-step-matters)

**10. C.** The signature covers the name and one percentage, and these can go online tomorrow. (A) stretches the permission to data that it doesn't name. (B) still shows how the customer's sales go up and down. (D) puts customer data in the repository, and a private one is no place for it either. *Domain 5, Trust: Security, Compliance and Honest Evidence (5.3 Real People, Privacy and Honest Evidence).* Re-read: [What you will build](#what-you-will-build)

**11. B.** Agree what success means, let the customer work with the product, listen, and then change one thing. (A) agrees the result when the first job has shown how it goes, so the goal can follow what is easy to reach; (C) reads feedback before anybody has used the product; (D) agrees on success last, when the numbers are known. *Domain 6, Product-Market Fit (6.2 Pilots and the Product-Market Fit Verdict).* Re-read: [The sponsor and the contract of success](#the-sponsor-and-the-contract-of-success)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-26-first-users/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] Production and staging deployed on your own accounts, with the deploy checklist
- [ ] At least two pilot companies, each with a named sponsor (by role) and a signed contract of success (redacted copies committed)
- [ ] Pilot data stays in production, never in Git; the intake holds no personal details
- [ ] Each pilot company's existing records came in through the governed door (an import or their own connected account), with a test that a malformed import is refused
- [ ] At least three iteration cycles in `iteration-log.md`, each with what you heard, changed and saw
- [ ] Tenant isolation: two real companies run on one production platform, and the cross-tenant suite passes against production with test users
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** this step's main decision is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the step's main decision is yours, made before your AI argued the other side
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-26-done` and pushed

## References

- [33.7 Deploy and read the bill](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/building-a-durable-ai-worker/deploy-and-read-the-bill/)
- [*The Founder's Playbook*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup)
- [docs/privacy-and-evidence.md](../docs/privacy-and-evidence.md)

---

← [Step 25: Measure Before Launch](../step-25-measure-before-launch/) · [Roadmap](../README.md#roadmap) · [Step 27: The PMF Verdict](../step-27-the-pmf-verdict/) →
