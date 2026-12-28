# Step 50: The Company Story

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts your next unfinished step by itself (or type `Teach me step 50` for this one) and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

Everything you have built is evidence. In this step you turn it into the story of your company, for the people who will decide its future: customers, partners, investors and future colleagues. You write a case study of your first client, with their written permission; an investor or partner memo built only from your own evidence, improved in Gilsdorf rounds and reviewed by a second AI; a data room; and a portfolio a stranger can check. And you choose where to go next.

> 🚀 **For your venture:** "A three-shop retailer used to close its books six weeks late; with Ledger Desk it closes by the fifth working day, signed by a qualified accountant, for less than its part-time bookkeeper cost." That sentence, with the client's permission and the numbers behind it, is worth more than any pitch deck.

> 🎓 **In a class?** This step is part of **class 30 of 31**, with step 51. Open the [class 30 workspace](../docs/classes/class-30.md) for the day's plan and prompts. In class: instructions 1 to 3 (first meeting). At home: instructions 4 to 6, the practice questions and `NOTES.md`. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

**Time:** about 10 hours.

## Learn first

- [Sell the work, not the software](https://agentfactory.panaversity.org/from-skills-to-income/sell-the-work-not-the-software/) and [Starting an AI-native services firm](https://agentfactory.panaversity.org/from-skills-to-income/starting-an-ai-native-services-firm/). The story an AI-native services firm tells.
- [From Skills to Income](https://agentfactory.panaversity.org/from-skills-to-income/overview/). Where your skills, product and company lead next.
- [*The Founder's Playbook*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup), its closing section on how a founder's job changes as the company grows, and its resources.

## Why this step matters

A founder is always telling the company's story: to the next customer, a partner, an investor, a first hire. A story built only from evidence you can show is persuasive and safe. A story that runs ahead of the evidence wins a meeting and loses the relationship. Building it from your own files, with a second AI checking every claim, keeps you on the right side of that line.

## The trap to avoid

Claims your evidence doesn't support. Under pressure to impress, numbers round up, pilots become customers, and "a shop said it would pay" becomes revenue. Every claim in this step links to its evidence, and Claude and a second AI check each link.

## What you will learn

- Write a case study a client approves
- Write an investor or partner memo only from your own evidence
- Build a data room someone else can navigate
- Build a portfolio a stranger can check
- Choose your next step: programmes, incubators, partners or investors

## What you will build

In `venture/docs/story/`:

- `case-study.md`: your first client's problem, what you did, and the result in numbers, approved in writing by the client (a redacted approval in `venture/evidence/`). If they won't be named, anonymize it and say so.
- `memo.md`: a two-page memo for an investor or partner (whichever you need next): the problem, the evidence, the product, the numbers (contribution, price, CAC, LTV, payback, runway), the moat, the team, and what you are asking for. Every claim links to its evidence. Improved in Dr. Gilsdorf rounds and reviewed by a second AI.
- `data-room.md`: an index of the documents an investor or enterprise buyer would ask for (the gate documents, metrics, contribution statements, the security pack, redacted contracts), with where each lives and who may see it. Sensitive originals stay outside the public repo.
- `portfolio.md`: what a stranger can check about you and the company: your certifications, the product (the directory listing or a demo link), the case study, a reference (by role, with permission), and your public work.
- `next.md`: where you go next (founder programmes, incubators, the startup programmes of the model providers, partners or investors), with why each fits, from their official pages.

## Key concepts

- **Case study**: A client's story with real numbers, approved by the client.
- **Memo**: A short written argument for your company, built from evidence.
- **Data room**: The organized set of documents a serious buyer or investor reviews.
- **Portfolio**: What a stranger can verify about you without taking your word.

## Outline

1. Your first client's story
2. A memo from evidence only
3. A second AI checks every claim
4. The data room
5. A portfolio a stranger can check
6. Where you go next

## Prerequisites

- [Step 49](../step-49-the-financial-model/)
- Your first client's agreement to a case study (or to an anonymized one)

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** Every claim links to evidence; a claim with no evidence comes out.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks which claim you can't prove. As your **developer**, it assembles the data room from your evidence. As your **domain expert**, it checks that the case study reads true to a professional in the field. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 50, and write your "Done when" sentence at the top of `step-50-the-company-story/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-50-the-company-story/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. The case study.**

```text
From venture/evidence/pilots/, my contribution statements and the client's contract of success, draft venture/docs/story/case-study.md: the client's problem, what we did, and the result in numbers, each number linked to its evidence. Use roles, not names, until the client approves. Flag any claim the evidence doesn't fully support.
```

Send it to the client for written approval, and save a redacted copy of their approval.

**3. The memo, from evidence only.**

```text
Draft venture/docs/story/memo.md, two pages, for [an investor / a partner]: problem, evidence, product, numbers (contribution, price, CAC, LTV, payback, runway), moat, team and the ask. Every claim must link to a file in venture/docs/ or venture/evidence/. Then grade it out of 10 in three areas (every claim evidenced, clear to a stranger, persuasive without overstating) and improve it for at most three rounds. Remove anything you can't link to evidence.
```

Give the memo and the evidence it links to a second AI, as the [method](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) describes, and ask it specifically to find claims the evidence doesn't support. Let Claude weigh its review.

**4. Data room, portfolio and next steps.**

```text
Draft venture/docs/story/data-room.md: an index of the documents an investor or enterprise buyer would ask for, where each lives, and who may see it, keeping sensitive originals outside the public repo. Then portfolio.md: what a stranger can verify about me and the company. Then next.md: founder programmes, incubators, model providers' startup programmes, partners or investors that fit my company, from their official pages (link each), with why each fits.
```

**5. Talk it through with your co-founder.** Hear your story as a sceptic. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
Hear my pitch as a sceptical investor. After I paste it, ask me the three hardest questions you can, and for each answer tell me whether I backed it with evidence. Then list every claim in the memo that runs ahead of the evidence. Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md.
```

**6. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let Claude improve the work in rounds. Then, in GitHub Desktop, read the whole diff (no secrets, no personal details, no customer data), commit it as `step-50: <what you did>`, tag it `step-50-done` in **History**, and click **Push origin**.

## Testing targets

- Every claim in the memo and the case study links to evidence
- The client approved the case study in writing

## Practice questions

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-50.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Ten questions written like the exam's, each at another startup's moment of decision. The first five are on one shared case: read the case, and look for the fact or the constraint that decides each question. The other five stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 50` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: Visits at home

> Hilal runs Dhow Care in Muscat. Its AI worker plans the visits of nurses to patients at home. The first client is the only home-care firm in Oman that has a children's team.
>
> Before the product, the client missed 9 of 100 visits. In May, the first month with it, 5 of 100 were missed. In June the client also hired four nurses, and since then it misses 2 of 100.
>
> Hilal now writes a memo for a hospital group, which could recommend the product to home-care firms. The group's main question is how much time a nurse needs for the product at each visit. The client's signed reports give it: six minutes in every month. The group's nurses would use it in the same way.
>
> **Constraints**
>
> 1. The client has approved in writing the case study and this memo, with any number from its signed monthly reports. Nobody may be able to tell which firm it is.
> 2. By contract, the client's prices may not be shown to a company that sells planning software. The hospital group owns half of such a company.
> 3. The group decides at a single meeting. Before it, the group's security team must read Dhow Care's security pack and test results.

**1.** How should the case study describe the client? *Choose one.*

- **A.** "A home-care firm in Oman with a children's team"
- **B.** "A home-care firm, named to the hospital group only"
- **C.** "A home-care firm with nurses, in the Gulf region"
- **D.** "A care firm in Oman that also looks after children"

**2.** Which result can the memo claim for the product? *Choose one.*

- **A.** From 9 to 5 missed visits in 100, in May
- **B.** From 5 to 2 missed visits in 100, since June
- **C.** From 9 to 2 missed visits in 100, at one client
- **D.** A fall in missed visits of up to 78 percent

**3.** The client has signed its report for July. Hilal adds the July number to the case study, and changes nothing else. What does Hilal still need from the client? *Choose one.*

- **A.** A short yes by phone, with the date written down
- **B.** A new written approval of the whole case study
- **C.** A signed list of the readers who will see the number
- **D.** Nothing, as the approval already covers this number

**4.** What should the memo say about the nurses' time? *Choose one.*

- **A.** Six minutes a visit, measured at the one client so far
- **B.** Less than ten minutes, marked as Hilal's own estimate
- **C.** That it isn't known yet, and how a trial would measure it
- **D.** Nothing, as the result about missed visits is stronger

**5.** Which part of the data room should Hilal open to the group before the meeting? *Choose one.*

- **A.** The security pack and the test results
- **B.** All of it, under a signed secrecy agreement
- **C.** All of it, with the client's name removed
- **D.** The index only, so that the group can ask for more

#### Single questions

**6.** A founder in Faro writes a memo for an investor. In March, the startup's bank account received 15,000 euros from customers. One hotel paid 12,000 euros for the whole year ahead. The other customers paid their monthly plans, 3,000 euros in all. Which number should the memo give as the revenue of one month? *Choose one.*

- **A.** 4,000 euros
- **B.** 15,000 euros
- **C.** 3,000 euros
- **D.** 1,250 euros

**7.** An investor reads the data room of a startup in Asuncion. The memo of 20 April says "40 customers". The contribution statement for March shows 37. Both are right, because three customers signed in April. The investor writes that the numbers don't fit. Which TWO changes spare the next reader this doubt? *Choose two.*

- **A.** The newer number, 40, in both papers
- **B.** A mail to this investor that names the three new customers
- **C.** The date beside each number of customers
- **D.** An index of the contracts, with the month of each

**8.** A founder writes the first sentence of the moat section. The startup's worker gets 54 of the expert's 60 hard cases right. Since last month, a plain model without any skills gets 52. Of the 36 customers, 28 build their own monthly report on the startup's export file. In a survey, 33 customers said that they are happy. Which sentence is the strongest one that the evidence supports? *Choose one.*

- **A.** "Our worker gets 54 of our expert's 60 hard cases right."
- **B.** "33 of our 36 customers say that they are happy with us."
- **C.** "28 of our 36 customers build a monthly report on our file."
- **D.** "No rival's worker can do the hard cases that ours can do."

**9.** A startup in Hobart gets 65 percent of its revenue through a vendor's marketplace. Its written trigger says: "When the vendor copies our main feature, our own channel comes first." Last week the vendor did so. The founder's memo for investors still says: "To sell mainly through the marketplace is our choice today." The own channel has won three customers so far. What should the memo say now? *Choose one.*

- **A.** That the marketplace stays first, and the trigger is looked at each month
- **B.** That the trigger is reached, and what the plan and its first results are
- **C.** That the own channel has already taken the place of the marketplace
- **D.** That the trigger is changed, as one copied feature is not enough

**10.** A startup in Turin writes a case study of its first client, for its memo. The client will read the text only once, and every change after that needs a new approval. Put the steps in order: (1) a second AI checks each claim against its evidence; (2) the client approves the text in writing; (3) the memo quotes the case study; (4) the founder writes the case study from the evidence.

Which order fits? *Choose one.*

- **A.** 4, 2, 1, 3
- **B.** 4, 1, 3, 2
- **C.** 4, 1, 2, 3
- **D.** 1, 4, 2, 3

### Answers

<details>
<summary>Open the answers only after you have answered all ten</summary>

**1. C.** There is only one home-care firm in Oman with a children's team, so these details would name it. The wider region hides it and still tells the reader what it does. (A) gives the kind of firm and its country, which is often enough to hide a name. Here it fits one firm only. (B) breaks the approval. The client doesn't want to be known to anybody (constraint 1). (D) leaves out a word or two, but a reader in Oman would still know the firm. *Domain 5, Trust: Security, Compliance and Honest Evidence (5.3 Real People, Privacy and Honest Evidence).* Re-read: [What you will build](#what-you-will-build)

**2. A.** In May the product was the only change. Since June, the four new nurses may explain part of the better number. (B) covers the time when both changes worked together, so nobody can say which one helped. (C) is measured, and it speaks of one client only, so it looks careful. But it gives the product the credit for the new nurses' work too. (D) is the same fall from 9 to 2, written as a percentage. It has the same fault. *Domain 7, Unit Economics, Pricing and Growth (7.4 The Financial Model and the Company Story).* Re-read: [The trap to avoid](#the-trap-to-avoid)

**3. D.** The approval includes any number from a signed monthly report (constraint 1), and July's report is signed. The text must still name the four new nurses beside this number. (A) wouldn't be enough if an approval were missing, and here none is missing. (B) is right when a client has approved one fixed text. This client has approved later numbers too, so it would be asked twice. (C) adds a condition that the client never set. It only wants to stay unknown. *Domain 5, Trust: Security, Compliance and Honest Evidence (5.3 Real People, Privacy and Honest Evidence).* Re-read: [What you will build](#what-you-will-build)

**4. A.** The client's signed reports give this number, and the approval covers it (constraint 1). It answers the group's main question, and the sentence says plainly that it comes from one client. (B) is careful in its tone, but it puts an opinion in the place of a measured number. (C) is the honest answer when nobody has measured it. Here it would hide the number that the group asks for. (D) leaves the main question open, and the group decides at one meeting (constraint 3). *Domain 7, Unit Economics, Pricing and Growth (7.4 The Financial Model and the Company Story).* Re-read: [The trap to avoid](#the-trap-to-avoid)

**5. A.** The security team has to read these two (constraint 3). The rest holds the client's prices, and the group owns half of a planning software company (constraint 2). (B) is a common way to open a data room to a serious partner. It wouldn't allow Hilal to show prices that the client's contract keeps back. (C) still shows the prices, and the contract speaks about those too. (D) is a careful first step when there is time for questions. The security team must read the documents before the only meeting. *Domain 7, Unit Economics, Pricing and Growth (7.4 The Financial Model and the Company Story).* Re-read: [What you will build](#what-you-will-build)

**6. A.** The hotel's payment covers twelve months, so 1,000 euros belong to each of them. With the 3,000 euros of the monthly plans, this makes 4,000 euros. (B) is what the bank shows for March. But the hotel won't pay again until next March. (C) is careful, but it leaves out a customer that has already paid for this month. (D) spreads the monthly plans over a year too. They are paid again every month. *Domain 7, Unit Economics, Pricing and Growth (7.4 The Financial Model and the Company Story).* Re-read: [The trap to avoid](#the-trap-to-avoid)

**7. C, D.** With the dates, a reader sees that both numbers are right. The index then lets the reader check the three contracts from April. (A) makes the two numbers equal, but the statement would then be wrong for March. (B) answers this investor, but the next reader of the data room finds the same two numbers without a reason. *Domain 7, Unit Economics, Pricing and Growth (7.4 The Financial Model and the Company Story).* Re-read: [Key concepts](#key-concepts)

**8. C.** These customers would have to rebuild their own work to leave, and a rival can't copy that quickly. (A) is true, and it was a strong sentence until last month. Now a plain model does nearly as well. (B) is good news, but a happy customer can still move to a copy that costs less. (D) claims more than anybody has tested, and the plain model's 52 speaks against it. *Domain 3, Market Entry and Defensibility (3.2 The Moat).* Re-read: [What you will build](#what-you-will-build)

**9. B.** The founder set the rule before, and it has now come true. The memo has to say so, and has to show the small start of the own channel as it is. (A) was right until last week. Now it would hide from the investors what the startup's own rule says. (C) claims too much. Three customers can't take the place of 65 percent of the revenue. (D) moves the line after it was crossed, so no reader could trust the other triggers. *Domain 3, Market Entry and Defensibility (3.1 Market Entry with the PPP Strategy).* Re-read: [The trap to avoid](#the-trap-to-avoid)

**10. C.** Weak claims have to be gone before the client reads the text, because the client reads it only once. The memo can use the text after the approval. (A) is a common order when a client is happy to read twice. Here each claim that the second AI finds would need a new approval. (B) puts the client's story before an investor when the client hasn't agreed to it yet. (D) sends the second AI to check a text that doesn't exist yet. *Domain 7, Unit Economics, Pricing and Growth (7.4 The Financial Model and the Company Story).* Re-read: [What you will build](#what-you-will-build)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-50-the-company-story/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] `case-study.md`, approved by the client in writing (redacted approval in `venture/evidence/`), or anonymized and said so
- [ ] `memo.md` with every claim linked to evidence, improved in Gilsdorf rounds and reviewed by a second AI for unsupported claims
- [ ] `data-room.md` and `portfolio.md`, with sensitive originals kept outside the public repo
- [ ] `next.md` names where you go next and why
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** this step's main decision is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the step's main decision is yours, made before your AI argued the other side
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-50-done` and pushed

## References

- [Sell the work, not the software](https://agentfactory.panaversity.org/from-skills-to-income/sell-the-work-not-the-software/)
- [From Skills to Income](https://agentfactory.panaversity.org/from-skills-to-income/overview/)
- [*The Founder's Playbook*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup)

---

← [Step 49: The Financial Model](../step-49-the-financial-model/) · [Roadmap](../README.md#roadmap) · [Step 51: Capstone, Demo Day](../step-51-capstone-demo-day/) →
