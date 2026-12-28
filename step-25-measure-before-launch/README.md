# Step 25: Measure Before Launch

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts your next unfinished step by itself (or type `Teach me step 25` for this one) and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

Before your first user arrives, you decide what success would look like, so you can't fool yourself afterwards. In this step you write the numbers that would show real product-market fit for your product (activation, Day 7 and Day 30 retention, revenue and referral) and what a false positive would look like. You add usage rows with one correlation ID per job, a first measure of how often a person had to correct the worker (the baseline for your verified autonomy rate), a weekly report query, and the Sean Ellis survey, ready to send.

> 🚀 **For your venture:** for Ledger Desk, "activated" might mean a shop's first month closed and signed; "retained" means it is still closing with you at Day 30 and Day 60; and a false positive is twenty sign-ups that never connect a bank feed.

> 🎓 **In a class?** This step is part of **class 16 of 31**, with step 26. Open the [class 16 workspace](../docs/classes/class-16.md) for the day's plan and prompts. In class: instructions 1 to 3 (first meeting). At home: instructions 4 to 7, the practice questions and `NOTES.md`. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

**Time:** about 6 hours.

## Learn first

- [*The Founder's Playbook*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup), the MVP stage: building your measurement framework before launch, and falling for false product-market fit.
- [35.6 Context on a budget, and seeing the cost](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/context-and-cost/). One correlation ID per assignment, and cost you can see per job.
- [36.8 Measuring improvement](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-self-improvement-platform/measuring-improvement/). The verified autonomy rate: how much work the worker finished that a person accepted without correcting.
- [24.6 Metrics you can defend](https://agentfactory.panaversity.org/building-ai-workers/evaluating-ai-workers/metrics-you-can-defend/) and [29.6 Reading a usage report](https://agentfactory.panaversity.org/building-ai-workers/model-selection-and-cost/reading-a-usage-report/).

**Official docs:**

- [The Sean Ellis test](https://pmfsurvey.com/). The question "How would you feel if you could no longer use this product?" and why 40 percent "very disappointed" is a common bar.

## Why this step matters

After launch, every number looks like good news if you want it to. Targets written before the first user, with a definition of a false positive, make your step 27 verdict honest. And usage rows built in now become your contribution statement (step 36) and your learning loop (step 43).

## The trap to avoid

False product-market fit, named in the playbook: sign-ups without activation, activation without retention, revenue from a friend, praise without use. Write down now what each would look like for your product, so you recognize it in step 27.

## What you will learn

- Define activation, retention, revenue and referral for your product
- Set targets before the first user, and write what a false positive looks like
- Record usage per job with one correlation ID
- Measure how often a person corrected the worker
- Write a weekly report and get the Sean Ellis survey ready

## What you will build

- `venture/docs/metrics.md`: the definition and target for activation, Day 7 and Day 30 retention, revenue and referral; what a false positive looks like for each; and the date written (before any user).
- In `venture/product/`: a `usage` table in Neon (company, job, correlation ID, kind of work, model, tokens in and out, cost, review minutes, accepted or corrected), written by the worker and the Workflow for every job, under row-level security; and a correlation ID that follows each job through the worker, the Workflow, the MCP server and the logs.
- A query and a script for the weekly report: active companies, activation, retention by weekly cohort, jobs, cost per job, and the share of jobs a person accepted without correcting (your verified autonomy rate's baseline).
- `venture/docs/sean-ellis-survey.md`: the survey, when it is sent (after a customer's second completed job), and how answers are stored without personal details.

## Key concepts

- **Activation**: The first moment a customer gets the value they came for.
- **Retention**: Whether they keep getting it, by cohort, at Day 7, Day 30 and later.
- **False positive**: A number that looks like product-market fit and isn't.
- **Correlation ID**: One ID that follows a job through every part of the system.
- **Verified autonomy rate**: The share of work a person accepted without correcting it.
- **Sean Ellis test**: Asking users how they would feel without the product; 40 percent "very disappointed" is a common signal.

## Outline

1. What success means for your product
2. Targets, before the first user
3. What a false positive looks like
4. Usage per job, one correlation ID
5. How often a person corrected the worker
6. The weekly report
7. The survey, ready

## Prerequisites

- [Step 24](../step-24-security-review-before-any-user/)

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** Commit `metrics.md` before any user arrives: its date is part of the evidence.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks which number would make you change course. As your **developer**, it builds the usage rows, the report and the survey. As your **domain expert**, it says which outcome a professional in the field would measure. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 25, and write your "Done when" sentence at the top of `step-25-measure-before-launch/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-25-measure-before-launch/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Write the targets.**

```text
Read the playbook's MVP-stage advice on measurement as I describe it, book lesson 24.6, and venture/docs/idea-gate.md. Help me draft venture/docs/metrics.md: a definition and target for activation, Day 7 and Day 30 retention, revenue and referral for my product, each with what a false positive would look like. Challenge any target that is too easy to hit. Date it today.
```

Commit `metrics.md` on its own now.

**3. Usage rows and correlation IDs.**

```text
Read book lesson 35.6. Add a usage table to venture/product/ (company, job, correlation ID, kind of work, model, tokens in and out, cost, review minutes, accepted or corrected) under forced row-level security, written by the worker and the Workflow for every job. Generate one correlation ID per job and carry it through the worker, the Workflow, the MCP server and every log line. Write tests: every job writes exactly one usage row per model call, and a company can only read its own rows.
```

**4. The weekly report and the baseline.**

```text
Write a query and a script for the weekly report: active companies, activation, retention by weekly cohort, jobs, cost per job, and the share of jobs accepted without correction, as in book lesson 36.8. Run it on fifty made-up jobs on the dev branch and show me the report. Record the made-up baseline separately; the real one starts in step 26.
```

**5. The survey.**

```text
Draft venture/docs/sean-ellis-survey.md: the main question and two follow-ups (what is the main benefit, what would you use instead), when it is sent, and how answers are stored without names or contact details.
```

**6. Talk it through with your co-founder.** Commit to predictions before the data arrives. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
Ask me to predict our activation, retention, revenue and referral numbers for the pilot before we see any data, and write my predictions in this step's NOTES.md. Then show me what a false positive would look like for each target, so I recognise it if it happens. Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md.
```

**7. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let Claude improve the work in rounds. Then, in GitHub Desktop, read the whole diff (no secrets, no personal details, no customer data), commit it as `step-25: <what you did>`, tag it `step-25-done` in **History**, and click **Push origin**.

## Testing targets

- Every job writes its usage rows with one correlation ID, with tests
- The weekly report runs on the dev branch

## Practice questions

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-25.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Eleven questions written like the exam's, each at another startup's moment of decision. The first five are on one shared case: read the case, and look for the fact or the constraint that decides each question. The other six stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 25` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: Papers for each container

> Hai Trinh, a startup in Da Nang, builds an AI worker that prepares the export papers for containers of frozen fish. Its first 25 customers all belong to one exporters' association. Each of them ships about one container every 40 days. The founder writes the targets this week, before any of them starts.
>
> For each container, the worker drafts a set of papers. The exporter's clerk reads the set, corrects it and signs it, usually within an hour. Then the port office checks it, which takes two days. The office sends about one set in six back, and the worker has to prepare it again. No container leaves until the office has accepted its papers.
>
> **Constraints**
>
> 1. In the first year, the association pays the fee for each container that goes to Japan, which is about half of them. For other countries, an exporter pays alone, or the clerk writes the papers without the worker.
> 2. Hai Trinh charges one price for a container whose papers are accepted, however many sets that takes.
> 3. When a ship leaves early, there is no time to use the worker, and the clerk writes the papers alone.

**1.** Which number should carry the main retention target? *Choose one.*

- **A.** Exporters with a second container within 60 days
- **B.** Exporters who sign in at least once in each week
- **C.** Exporters who use the worker again by Day 7 and Day 30
- **D.** All containers prepared in the first 60 days

**2.** The founder looks for the event that shows that an exporter is activated. Which one fits best? *Choose one.*

- **A.** The worker finishes its first draft for the exporter
- **B.** The exporter's clerk signs the first set and sends it off
- **C.** The exporter brings in the records of an earlier container
- **D.** The port office accepts the exporter's first set of papers

**3.** The founder tries the monthly report on made-up numbers for 100 containers.

```text
Draft signed unchanged, then accepted      54
Draft corrected by clerk or office         18
Worker gave up, and the clerk finished      8
Ship left early                            20
                                          ---
Containers                                100
```

Which verified autonomy rate should the report show? *Choose one.*

- **A.** 54 of 100, which is 54 percent
- **B.** 54 of 72, which is 75 percent
- **C.** 54 of 80, which is 67.5 percent
- **D.** 72 of 80, which is 90 percent

**4.** The founder wants to read from the usage rows whether the price covers the cost. What should get one correlation ID? *Choose one.*

- **A.** A container, from its first draft until its papers are accepted
- **B.** A call to the model, with the time and the number of its tokens
- **C.** An exporter, for all the containers that it ships in one month
- **D.** A set of papers, from its first draft until the clerk has signed it

**5.** Which revenue target would tell the founder most about product-market fit? *Choose one.*

- **A.** The association renews the deal for all 25 members
- **B.** Ten exporters pay for containers to other countries
- **C.** The full fee arrives for ten exporters in month four
- **D.** Ten exporters say in month three that they will pay

#### Single questions

**6.** An app plans the night shift for bakeries. Before launch, the founder wrote: "Fit means that bakers who don't know me use it, and pay or bring others." Which TWO results after two months are false positives? *Choose two.*

- **A.** Nine bakeries paid again in the second month, with no call from the founder
- **B.** Fourteen bakers praised the plan in writing, and none made a second one
- **C.** The founder's cousin pays the full fee for three shops, and uses it daily
- **D.** Two bakers each brought in another bakery, which now plans every night

**7.** A report counts companies that finished at least one job. In May, the first month, there were 40, and in June there were 40 again. The founder writes, "We keep our customers." But 25 of the 40 companies in June were new. How many of May's companies came back in June? *Choose one.*

- **A.** 40 of 40, which is 100 percent
- **B.** 25 of 40, which is 62.5 percent
- **C.** 15 of 25, which is 60 percent
- **D.** 15 of 40, which is 37.5 percent

**8.** A founder has a tool for wedding florists. The plan, written before launch, says that the survey goes to florists who came back to the tool. Now 30 florists have signed up. Of these, 3 have finished no job yet, 18 have finished one, and 9 have finished two or more. The report is due on Friday. Who should get the survey? *Choose one.*

- **A.** The 9 florists with two or more jobs
- **B.** The 27 florists with at least one job
- **C.** All 30 florists, for a larger sample
- **D.** Nobody, until 30 florists have two jobs

**9.** A worker does three kinds of job for a fixed price each. Documents have 2 to 60 pages, and two models are used. The provider's bill says $90 for the month. The founder thinks that one kind of job costs more than its price. What shows it best? *Choose one.*

- **A.** The bill, divided by the number of jobs in the month
- **B.** A row for each model call, with the job, kind and cost
- **C.** One test job of each kind, with its cost times the number
- **D.** The bill of each model, set beside the income of the month

**10.** The first users of a tool for boat repairs start on Monday. The targets are written and committed. Four things are open, and the founder has two days for them. The survey goes out after a month. What should be ready on Monday? *Choose one.*

- **A.** The weekly report, with numbers that the founder counts by hand
- **B.** The text of the survey, and the message that goes with it
- **C.** A page on which each customer sees the money that they saved
- **D.** The row that the product writes for each job, with its cost

**11.** A worker writes care plans for a nursing service. By law, a nurse must sign each plan. Last month the worker made 100 plans. The nurses signed 82 without a change. They corrected 12 and then signed them, and they threw 6 away. The report shows a verified autonomy rate of 82 percent. A partner says that the rate must be 0, as a nurse signs every plan. What should the founder do? *Choose one.*

- **A.** Write 0 percent, as no plan went out without a nurse
- **B.** Keep 82 percent, and count the signatures apart
- **C.** Write 94 percent, as the nurses signed so many plans
- **D.** Leave the rate out, as the law asks for a nurse anyway

### Answers

<details>
<summary>Open the answers only after you have answered all eleven</summary>

**1. A.** An exporter ships only every 40 days, so a happy customer has nothing to do on Day 7 or Day 30. The second container is the first real chance to come back. (B) measures visits to the site. An exporter without a container has no reason to sign in. (C) fits a product that is needed every few days. Here nearly every exporter would look lost, even the happy ones. (D) mixes everyone together, so a few busy exporters can hide that the others left. *Domain 6, Product-Market Fit (6.1 Measures Before Launch).* Re-read: [Key concepts](#key-concepts)

**2. D.** The exporter came for a container that can leave, and it can't leave before the office accepts the papers. One set in six still comes back after the clerk has signed. (A) shows that the worker ran. The clerk may still find that the draft is useless. (B) is a good event when nobody checks the papers after the clerk. Here a signed set can still fail. (C) is a step of the setup. The exporter has not received anything yet. *Domain 6, Product-Market Fit (6.1 Measures Before Launch).* Re-read: [Key concepts](#key-concepts)

**3. C.** The worker never started on the 20 containers whose ships left early (constraint 3). It attempted the other 80, and 54 of those needed no correction. (A) counts 20 containers that the worker was never asked to do. (B) leaves out the 8 that the worker gave up. It tried them, so they stay in the count. (D) adds the 18 that a person had to correct. It shows how much was finished, and not how much was right alone. *Domain 6, Product-Market Fit (6.1 Measures Before Launch).* Re-read: [What you will build](#what-you-will-build)

**4. A.** The price is for one accepted container, and sets that come back are part of its cost (constraint 2). One ID for the container adds up all the work behind one price. (B) writes a row for each call, which is needed too, but nothing then ties the calls of one container together. (C) gives one sum for the month. The founder can't see which container cost more than its price. (D) is right when each set is paid for. Here the cost of a returned set would stand under another ID, and the container would look too cheap. *Domain 6, Product-Market Fit (6.1 Measures Before Launch).* Re-read: [Key concepts](#key-concepts)

**5. B.** Only for other countries does an exporter choose between its own money and its clerk (constraint 1). That payment shows that the exporter wants the worker. (A) shows that the association is happy. It doesn't show that an exporter would pay for the worker. (C) is a strong sign when each exporter pays for itself by then. Here the association may have paid for all ten. (D) counts a promise that costs nothing, while real payments can be counted from the first month. *Domain 6, Product-Market Fit (6.1 Measures Before Launch).* Re-read: [The trap to avoid](#the-trap-to-avoid)

**6. B, C.** The fourteen bakers gave praise, but none of them used the app again. The cousin really uses it and pays, but the founder's own rule leaves out people who know them. (A) is a payment without a push, from bakers with their own money. (D) is a referral that led to real use. *Domain 6, Product-Market Fit (6.1 Measures Before Launch).* Re-read: [Key concepts](#key-concepts)

**7. D.** In June, 40 - 25 = 15 companies were not new. They are what is left of May's 40, so 15 / 40 = 37.5 percent. (A) compares two totals. New companies hide those that left. (B) is the share of new companies in June. (C) divides by the new companies, and they were not there in May. *Domain 6, Product-Market Fit (6.1 Measures Before Launch).* Re-read: [Key concepts](#key-concepts)

**8. A.** A second job shows that a florist came back, so the plan covers these nine and nobody else. The report then says how few they are. (B) triples the sample, but most of these florists finished one job and haven't come back for another. (C) also asks three people who have never used the tool. (D) gives a better number some day, but the report on Friday would have no answer at all. *Domain 6, Product-Market Fit (6.1 Measures Before Launch).* Re-read: [What you will build](#what-you-will-build)

**9. B.** The rows add up to the real cost of each job, long or short, so the three kinds can be compared. (A) gives one average for all three kinds. (C) is a quick first guess when all jobs are alike. Here one document can be thirty times as long as another. (D) shows which model costs most, but not which kind of job. *Domain 6, Product-Market Fit (6.1 Measures Before Launch).* Re-read: [What you will build](#what-you-will-build)

**10. D.** A job that leaves no row on Monday can't be measured later. The other three can be made when the data is there. (A) can be built in the second week, from the rows of the first. (B) has a month's time. (C) is useful for selling, but it needs the same rows, and nobody has saved anything yet. *Domain 6, Product-Market Fit (6.1 Measures Before Launch).* Re-read: [What you will build](#what-you-will-build)

**11. B.** The law asks for the signature on good and bad plans alike, so it is no sign of a mistake. A correction is one, and 82 of 100 plans needed none. (A) would be right if the nurses had changed every plan. The rate would stay at 0 however good the plans become. (C) is the share of accepted plans, and it hides 12 corrections. (D) hides the only number that shows whether the worker gets better. *Domain 6, Product-Market Fit (6.1 Measures Before Launch).* Re-read: [Key concepts](#key-concepts)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-25-measure-before-launch/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] `metrics.md` defines activation, retention, revenue and referral, with targets and false positives, committed before any user
- [ ] Usage rows with one correlation ID per job, from the worker, the Workflow and the MCP server
- [ ] The weekly report runs and shows the share of jobs accepted without correction
- [ ] The Sean Ellis survey is ready, with answers stored without personal details
- [ ] Tenant isolation: usage rows are under forced row-level security, and a test proves a company reads only its own
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** this step's main decision is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the step's main decision is yours, made before your AI argued the other side
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-25-done` and pushed

## References

- [36.8 Measuring improvement](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-self-improvement-platform/measuring-improvement/)
- [35.6 Context on a budget, and seeing the cost](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/context-and-cost/)
- [*The Founder's Playbook*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup)

---

← [Step 24: Security Review Before Any User](../step-24-security-review-before-any-user/) · [Roadmap](../README.md#roadmap) · [Step 26: First Users](../step-26-first-users/) →
