# Step 42: The Founder Operating System

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts your next unfinished step by itself (or type `Teach me step 42` for this one) and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

The last part of the Launch exit test is the hardest for founders: operations that run without you. In this step you audit everything you personally handle and sort it into automate, delegate and founder-only. You set a sprint cadence, a minimum spec template that every feature needs before Claude Code (or Codex) touches it, a bug-triage decision tree, and a weekly metrics brief built from your real data that runs on a schedule without you. Then you defend the Launch gate, all three parts, with evidence. This is where the [one-person unicorn](../docs/one-person-unicorn.md) starts to become real: your time goes only to what a founder must do, and Claude and your workers do the rest.

> 🚀 **For your venture:** every Monday at 8, without you lifting a finger, the founders get a one-page brief: shops closed on time, open exceptions, cost per close, new customers from the channel, and the one number that moved most. Bugs arrive already sorted, and no feature reaches Claude Code (or Codex) without a spec.

> 🎓 **In a class?** This step is part of **class 25 of 31**. Open the [class 25 workspace](../docs/classes/class-25.md) for the day's plan and prompts. In class: instructions 1 to 3. At home: instructions 4 to 7, the practice questions and `NOTES.md`. Record defence 6 at home, then submit milestone 6. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

**Time:** about 8 hours, plus the defence.

## Learn first

- [*The Founder's Playbook*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup), the Launch stage: the founder becoming the bottleneck, building the systems that replace founder attention, and standing up product management processes; and its exit criteria.
- [34.3 How work arrives: web events and schedules](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/workers-delegate-workflows-execute/how-work-arrives/). Schedules that run without you.
- [33.2 Write the spec](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/building-a-durable-ai-worker/write-the-spec/). The spec your template is built from.

**Official docs:**

- [Cron Triggers](https://developers.cloudflare.com/workers/configuration/cron-triggers/). A brief that runs every Monday.

## Why this step matters

A company whose every decision waits for the founder grows only as fast as the founder's day. The playbook calls this the moment the founder becomes the bottleneck. The fix isn't working harder; it is writing down how decisions are made, so the routine runs without you and only the real decisions reach you.

## The Launch gate

| Part | Passes when | Evidence from |
| --- | --- | --- |
| **Repeatable growth with known unit economics** | One channel brings customers at a known CAC, and LTV and payback are known and defensible | Steps 36 and 41 |
| **A product that holds production load** | Load, service levels, alerts, restores and a drill, all evidenced | Step 35 |
| **Operations that run without the founder** | The routine runs on schedule and by written rules; you can name what you stopped doing | This step |

## What you will learn

- Audit your own time, and sort it into automate, delegate and founder-only
- Set a sprint cadence and a minimum spec for every feature
- Write a bug-triage decision tree
- Build a weekly metrics brief that runs on a schedule without you
- Defend a stage gate with evidence

## What you will build

In `venture/docs/operations/`:

- `founder-audit.md`: two weeks of everything you personally handled, each item sorted into **automate**, **delegate** or **founder-only**, with what you will do about each.
- `cadence.md`: your sprint length, the weekly rhythm (planning, review, metrics), and who does what.
- `spec-template.md`: the minimum spec every feature needs before Claude Code (or Codex) touches it (the problem, the user evidence that meets the scope's evidence rule, the done-when sentence, failure cases, tenant impact, cost impact).
- `bug-triage.md`: a decision tree from a reported bug to its severity, owner and response time (a cross-tenant leak is always the top severity).

In `venture/product/`: a weekly metrics brief, built from usage rows, the contribution report and the funnel, run by a Cron Trigger (or a scheduled Claude task), delivered to the founders without anyone starting it.

`venture/docs/launch-gate.md`: the three parts of the Launch gate, each with linked evidence, and your decision: **go on to Scale**, or **stay in Launch** and fix what's missing. Plus **Defence 6**.

## Key concepts

- **Founder bottleneck**: Work that waits because only the founder can do or decide it.
- **Automate, delegate, founder-only**: The three places a task can go.
- **Minimum spec**: The least a feature needs written down before it is built.
- **Triage**: Sorting incoming work by severity and owner, by rule.
- **Metrics brief**: A short, scheduled report of the numbers that matter.

## Outline

1. Two weeks of your time
2. Automate, delegate, founder-only
3. Cadence and the minimum spec
4. Bug triage by rule
5. The brief that runs without you
6. The Launch gate
7. Defence 6

## Prerequisites

- [Step 41](../step-41-a-repeatable-channel/)

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** This is a milestone step: a second AI reviews the gate document.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks what only you can do. As your **developer**, it builds the brief and the triage that run without you. This step doesn't need its **domain expert** role.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 42, and write your "Done when" sentence at the top of `step-42-the-founder-operating-system/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-42-the-founder-operating-system/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Audit your time.** For two weeks, keep a rough log of everything you handled for the company, outside the repo if it names anyone. Then:

```text
Here is my log of everything I handled for the company over two weeks, anonymized: [paste]. Sort each item into automate, delegate or founder-only, with a reason, and for each automate item say how (a worker, a Workflow, a schedule, a rule). Write venture/docs/operations/founder-audit.md. Challenge anything I've marked founder-only that a written rule could handle.
```

**3. Cadence, spec template and triage.**

```text
Draft venture/docs/operations/cadence.md, spec-template.md (from book lesson 33.2 and my scope's evidence rule, including tenant impact and cost impact) and bug-triage.md (a decision tree from a report to severity, owner and response time, with a cross-tenant leak always at the top). Keep each to a page.
```

**4. The brief that runs without you.**

```text
Build a weekly metrics brief in venture/product/: from usage rows, the contribution report and the funnel, a one-page summary of the numbers in my metrics.md and unit-economics.md, the one that moved most, and anything over a threshold, delivered to the founders every Monday by a Cron Trigger. Tests first, from made-up data. Every company's figures are read under its own row-level security or by an audited service identity, and the brief shows no customer names.
```

**5. Defend the gate.**

```text
Read venture/docs/ and venture/evidence/. Create venture/docs/launch-gate.md with the three parts of the Launch gate from this step's README, each with linked evidence for and against, and propose whether each passes. Then make the strongest case that I'm not ready for Scale. I'll decide and write the decision.
```

Give `launch-gate.md` to a second AI, as the [method](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) describes, and let Claude weigh its review. Then record **Defence 6**, up to five minutes (see [SUBMITTING.md, section 10](../SUBMITTING.md#10-defend-your-project)): the Launch exit test, all three parts, with evidence; your decision and the strongest argument against it; and one thing you stopped doing yourself. Put the link at the top of `NOTES.md`.

**6. Talk it through with your co-founder.** Find the decisions that don't need you. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
Ask me to list every decision I made this week. For each, ask whether it needed me, and if not, who or what should make it next time and by what rule. Then tell me which three would free the most of my time. Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md.
```

**7. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let Claude improve the work in rounds. Then, in GitHub Desktop, read the whole diff (no secrets, no personal details, no customer data), commit it as `step-42: <what you did>`, tag it `step-42-done` in **History**, and click **Push origin**. Make sure the defence link is at the top of `NOTES.md` before you tag.

## Testing targets

- The weekly brief runs on schedule without you, from tested code
- Each part of the Launch gate has linked evidence

## Practice questions

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-42.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Ten questions written like the exam's, each at another startup's moment of decision. The first five are on one shared case: read the case, and look for the fact or the constraint that decides each question. The other five stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 42` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: Upendo's two weeks

> Upendo founded Pampu Plan in Mwanza. Village water groups use it to plan the repair of their hand pumps. Mwajuma is the office assistant. An AI Worker answers written messages from approved help pages.
>
> For two weeks, Upendo wrote down all their own work. Eighteen hours went to phone calls from water groups that wanted to know which dealer had a spare part. The dealers keep lists on paper and answer only by phone. Upendo also decided 22 discount requests. They arrive on a web form with the payment plan. Each group that pays a year ahead got 10 percent. Each group that pays monthly got nothing.
>
> Pampu Plan has 26 customers. Nineteen came through district water fairs, at a known cost. Contracts run for one year, and the first one ends in five months. The LTV in Upendo's plan assumes that each group stays for four years. The load test and the restore drill have passed.
>
> **Constraints**
>
> 1. The technicians note repairs on their phones. The notes reach the server every Wednesday evening, when the technicians are back in town.
> 2. The team plans the week's repairs on Thursday at 2 p.m.
> 3. From June to October, a village with a broken pump has no other water.

**1.** Who or what should take over the calls about spare parts? *Choose one.*

- **A.** A stock page, which the dealers fill in each day
- **B.** The AI Worker, with new approved help pages
- **C.** Mwajuma, with the dealers' phone numbers
- **D.** Upendo, until the same question comes back often

**2.** How should discount requests like these 22 be decided from now on? *Choose one.*

- **A.** By Mwajuma, who gets the rule on one page
- **B.** By Upendo, because prices are for the founder
- **C.** By a fixed rule in the product's code
- **D.** By the AI Worker, which weighs each reason

**3.** The metrics brief will run on a schedule. When should it go out? *Choose one.*

- **A.** On Friday at 5 p.m.
- **B.** On Thursday at 8 a.m.
- **C.** On Wednesday at 4 p.m.
- **D.** On Monday at 8 a.m.

**4.** Four bugs are reported on the morning of 12 August. Which one should the team repair first? *Choose one.*

- **A.** The repair reminder for two pumps of one small group wasn't sent
- **B.** The largest customer can't add a new technician to its account
- **C.** The app has opened very slowly for every user since last night
- **D.** The yearly report shows a wrong total cost for all 26 customers

**5.** A month later, the audit's changes are in place. Upendo was away for two weeks, and the routine went on by written rules. The Launch gate asks for unit economics with evidence, a product that holds its load, and operations without the founder. What should Upendo decide? *Choose one.*

- **A.** Go on to Scale, because each part of the gate has its evidence
- **B.** Stay in Launch, because operations have always depended on Upendo
- **C.** Stay in Launch, because nobody knows yet how long customers stay
- **D.** Stay in Launch, because one channel isn't enough for growth

#### Single questions

**6.** A founder's partner sends feature requests to the coding agent in one line each. The last four features passed all their tests and had no bugs. Three of them have not been used by any customer since. The partner now writes a short template that every request must fill in. Which line would have helped most? *Choose one.*

- **A.** Which customers met the problem, and what they do about it today
- **B.** What must be true before the feature counts as done
- **C.** What the feature does when a customer's data is missing or wrong
- **D.** What the feature adds to the monthly bill for models and hosting

**7.** At a startup of five people, each reported bug waits about three days. The reports are clear, and their severity is judged by a written rule. But nobody knows who should take a bug on the invoices or on the app. And nobody but the founder may stop the work on a feature to repair one. Which TWO changes let bugs move without the founder? *Choose two.*

- **A.** A form that asks the customer for more details of the bug
- **B.** A named owner for each part of the product
- **C.** A weekly meeting that ranks all the open bugs
- **D.** A rule that says which severity stops other work

**8.** It is March, and a founder has time to hand over one task this month.

| Task | Hours a week | What it needs |
| --- | --- | --- |
| Prices for special orders | 6 | The founder's judgment of each order |
| Quotes for standard orders | 5 | A price list, which is ready in May |
| Comparing couriers' bills with trips | 4 | Two numbers that must be equal |
| Questions about the scanner | 2 | The help page, which is ready |

Which one should it be? *Choose one.*

- **A.** Prices for special orders, to a sales assistant
- **B.** Comparing the couriers' bills, to a rule in code
- **C.** Questions about the scanner, to an AI Worker
- **D.** Quotes for standard orders, to an AI Worker

**9.** A startup in Izmir works in sprints of two weeks. Only a bug of the highest severity may enter a sprint that has begun. On the third day, the customer that brings a fifth of the revenue asks for a new export. It needs the export in six weeks. What should the founder do? *Choose one.*

- **A.** Start it today, as this customer matters most
- **B.** Tell the customer that new wishes have to wait
- **C.** Let the coding agent build it now from the customer's mail
- **D.** Write its spec now, and plan it into the next sprint

**10.** In a startup in Leeds, the two founders decide refunds. They have often decided the same kind of case in different ways. An AI Worker should do it from now on. Put the steps in order: (1) write the refund rule; (2) let the worker decide alone; (3) read the last 60 decisions together; (4) compare the worker's proposals with the founders' own answers for two weeks.

Which order fits? *Choose one.*

- **A.** 1, 3, 4, 2
- **B.** 3, 1, 4, 2
- **C.** 3, 1, 2, 4
- **D.** 3, 4, 1, 2

### Answers

<details>
<summary>Open the answers only after you have answered all ten</summary>

**1. C.** The answer changes every day, and only a phone call to a dealer finds it. A person can do this by a simple written rule, and it needn't be Upendo. (A) would let a machine answer, but the dealers use paper and the phone, so it would stay empty. (B) is the best place for routine questions with a written answer. No help page can say what a dealer has today. (D) leaves the work with the founder. Eighteen hours in two weeks already show that it comes back. *Domain 8, Scaling a Company That Runs Without Its Founder (8.1 The Founder Bottleneck and Operations on Workers).* Re-read: [Key concepts](#key-concepts)

**2. C.** All 22 answers followed one rule, and the form already holds what the rule needs. Code can give the same answer at once, and nobody has to wait. (A) would free Upendo, but it gives a person work that needs neither a call nor a judgment. (B) is right for a new price or an unusual request. Here Upendo has made the same decision 22 times. (D) uses a model for a rule with two clear cases, and it may give two equal groups different answers. *Domain 8, Scaling a Company That Runs Without Its Founder (8.1 The Founder Bottleneck and Operations on Workers).* Re-read: [Key concepts](#key-concepts)

**3. B.** The last week's repairs reach the server on Wednesday evening (constraint 1), and the team plans on Thursday afternoon (constraint 2). On Thursday morning the numbers are complete and still in time. (A) has complete numbers, but the week has been planned a day earlier without them. (C) gives a day to read it, but it comes just before the new notes arrive. (D) is the usual time, at the start of the week. The repairs of the last days would still be on the technicians' phones. *Domain 8, Scaling a Company That Runs Without Its Founder (8.1 The Founder Bottleneck and Operations on Workers).* Re-read: [What you will build](#what-you-will-build)

**4. A.** In August, such a village has no water at all (constraint 3), so a missed repair does the most harm. Severity follows the harm, and not the number or size of the customers. (B) touches the most important contract, but the customer's size isn't the severity of a bug. (C) disturbs everyone a little, but the work can still be done. (D) reaches every customer, and that often decides. But a wrong total can be corrected next week, and nobody goes without water. *Domain 8, Scaling a Company That Runs Without Its Founder (8.1 The Founder Bottleneck and Operations on Workers).* Re-read: [Key concepts](#key-concepts)

**5. C.** The gate asks for an LTV that can be defended. This one rests on four years for each group, and no contract has come to its end yet. Nobody has seen one group renew. (A) is right for operations and for production load. But the first part also needs an LTV with evidence, and the four years are a guess. (B) is often the part that fails. Here two weeks without Upendo went by the written rules, and this is real evidence. (D) asks for more than the gate does. One channel with a known cost is enough. *Domain 4, Building Universal AI Applications (4.14 Production Readiness and Release Gates).* Re-read: [The Launch gate](#the-launch-gate)

**6. A.** The features were built well, but three of them solved nobody's problem. Evidence from customers would have stopped them before the build. (B) is right when the agent builds something other than what was meant. Here the features did what the requests said. (C) is right when features break in real use, but these had no bugs. (D) is worth knowing, and it helps when costs rise. A cheap feature that nobody uses is still wasted work. *Domain 8, Scaling a Company That Runs Without Its Founder (8.1 The Founder Bottleneck and Operations on Workers).* Re-read: [What you will build](#what-you-will-build)

**7. B, D.** Bugs wait for an owner, and for leave to stop other work. A name and a rule settle both without the founder. (A) helps when the reports are too thin to act on, but these are clear. (C) is right for bugs that can wait, but it adds up to a week, and the written rule already ranks them. *Domain 8, Scaling a Company That Runs Without Its Founder (8.1 The Founder Bottleneck and Operations on Workers).* Re-read: [What you will build](#what-you-will-build)

**8. B.** This frees four hours a week now. The two numbers are equal or they aren't, so code can decide, and it hands over only the bills that differ. (A) would free the most hours, but each order still needs the founder's judgment. (C) is easy to hand over too, but it frees only two hours. (D) would free five hours. The worker has no price list to follow before May. *Domain 8, Scaling a Company That Runs Without Its Founder (8.1 The Founder Bottleneck and Operations on Workers).* Re-read: [Key concepts](#key-concepts)

**9. D.** The next sprint begins in less than two weeks and ends before the six weeks are over. The rule and the customer's date can both be kept. (A) would be worth a break of the rule if the customer needed it this week. Here it stops work that is half done, and wins nothing. (B) keeps the sprint safe, but it sends away a wish that can be met in time. (C) seems to cost the team nothing. But the build would start without a spec, and somebody has to check it during the sprint. *Domain 8, Scaling a Company That Runs Without Its Founder (8.1 The Founder Bottleneck and Operations on Workers).* Re-read: [What you will build](#what-you-will-build)

**10. B.** The old decisions show where the founders differ, and they have to settle this before they write a rule. The worker gets the task only after its proposals have been checked against the rule. (A) is right when the founders already agree. Here the first rule would show only what one of them thinks. (C) lets the worker pay money before anybody has seen whether it follows the rule. (D) compares proposals that rest on no rule yet, so a difference would teach nothing. *Domain 8, Scaling a Company That Runs Without Its Founder (8.1 The Founder Bottleneck and Operations on Workers).* Re-read: [Key concepts](#key-concepts)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-42-the-founder-operating-system/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] `founder-audit.md` sorts two weeks of your work into automate, delegate and founder-only
- [ ] `cadence.md`, `spec-template.md` and `bug-triage.md` are written, and one feature this week went through the template
- [ ] A weekly metrics brief runs on schedule without you
- [ ] `launch-gate.md` answers all three parts with evidence, and a second AI reviewed it
- [ ] Tenant isolation: the brief reads each company's figures under its own walls or an audited service identity, and shows no customer names
- [ ] Defence 6 recorded and linked at the top of `NOTES.md`
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** this step's main decision is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the step's main decision is yours, made before your AI argued the other side
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-42-done` and pushed

## References

- [*The Founder's Playbook*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup)
- [Cron Triggers](https://developers.cloudflare.com/workers/configuration/cron-triggers/)

---

← [Step 41: A Repeatable Channel](../step-41-a-repeatable-channel/) · [Roadmap](../README.md#roadmap) · [Step 43: The Worker That Learns](../step-43-the-worker-that-learns/) →
