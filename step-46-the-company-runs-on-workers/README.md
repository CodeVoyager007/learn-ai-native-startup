# Step 46: The Company Runs on Workers

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts your next unfinished step by itself (or type `Teach me step 46` for this one) and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

The Scale stage's exit test is a company that keeps working without its founder in the loop. In this step you find everything that still runs through you, hand at least two of your own operations to AI Workers on your own platform, with role contracts and escalation paths, and then test it for real: a week away (or five working days with the founder unreachable), with a log of what stalled and the fixes. Your company proves its own product by depending on it. This is the heart of the [one-person unicorn](../docs/one-person-unicorn.md): one human, with Claude or ChatGPT and AI Workers as the workforce, running a company that doesn't stop when the human does.

> 🚀 **For your venture:** Ledger Desk's support triage and its renewal tracking run as workers on the Ledger Desk platform. Support questions are answered from the docs or routed to the right person; renewals due next month get their reminders and their contracts of success reviewed. The founders take a week off, and the closes still finish by the fifth.

> 🎓 **In a class?** This step is part of **class 28 of 31**, with step 47. Open the [class 28 workspace](../docs/classes/class-28.md) for the day's plan and prompts. In class: instructions 1 to 3 (first meeting). At home: instructions 4 to 6, the practice questions and `NOTES.md`. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

**Time:** about 10 hours, plus the week away.

> ⏳ **Week away not over yet?** Do everything else, book the week, add a `Waiting on time:` line to `NOTES.md`, tag the step and carry on. You can submit without waiting, and no marks are taken off for the week still to come ([Steps that wait on time](../SUBMITTING.md#9-how-each-step-is-graded)). Never write up a week that hasn't happened.

## Learn first

- [*The Founder's Playbook*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup), the Scale stage: delegating the operational layer, and handing off day-to-day tasks.
- [35.3 The control plane](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/the-control-plane/) and [35.5 The role contract in code](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/the-role-contract-in-code/). Your own workers, registered and governed like your customers'.
- [34.6 Approval at two levels](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/workers-delegate-workflows-execute/approval-at-two-levels/). Escalation to a person when a worker reaches its limit.
- [Automating Repeatable Processes with AI](https://agentfactory.panaversity.org/automating-repeatable-processes/overview/), a case study for FDEs and AI-native startup founders. The Panaversity Process Automation Ladder: place each of your company's processes on it before you hand it to workers, keep a person at every judgement call and irreversible step, and relax a gate only on audit evidence.

## Why this step matters

A company that stops when its founder is ill, on holiday or busy selling isn't a company yet. Running your own operations on your own platform does two things at once: it frees you, and it proves to customers and investors that the platform works for real operations, because you bet your own company on it.

## The trap to avoid

Becoming the bottleneck without noticing. Founders say yes to every approval, answer every question and fix every stall, because it is quicker than writing it down, until the company moves at the speed of their inbox. Handing work to AI Workers only helps if each one knows what it may do alone and who to escalate to. And a week away planned but never taken proves nothing: take it, and log what broke.

## What you will learn

- Map every workflow, decision and approval that still runs through you
- Pick the operations to hand to workers first
- Give your own workers role contracts and escalation paths
- Run the company for a week without you, and learn from what stalled

## What you will build

- `venture/docs/operations/bottleneck-map.md`: every workflow, decision and approval that still routes through you, how often, and what stalls if you are away for a week.
- At least **two of your own operations** run as AI Workers on your platform (for example, support triage and renewal tracking, or the monthly finance report), each registered in the control plane as a worker of your own company (an internal tenant), with a role contract (what it may do alone, what it must escalate, to whom) and escalation paths that reach a named person (by role) within a stated time.
- Tests for each worker's role contract and escalation, from recorded answers.
- `venture/docs/operations/week-away.md`: the dates, who was reachable for what (by role), a log of everything that stalled, needed a person, or went wrong, and the fix for each.

## Key concepts

- **Bottleneck map**: Everything that waits for the founder, and what it blocks.
- **Internal tenant**: Your own company, as a tenant on your own platform.
- **Escalation path**: Who a worker hands a case to when it reaches its limit, and how fast.
- **Week away**: The real test of whether the company runs without you.

## Outline

1. What still runs through you
2. Two operations to hand over
3. Role contracts and escalation
4. A week away
5. What stalled, and the fixes

## Prerequisites

- [Step 45](../step-45-your-moat/)

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** Your own workers get the same tests and walls as your customers'.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks which work you still do that a worker could. As your **developer**, it builds your company's own workers. As your **domain expert**, it explains how a firm in your field runs its back office. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 46, and write your "Done when" sentence at the top of `step-46-the-company-runs-on-workers/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-46-the-company-runs-on-workers/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Map the bottlenecks.**

```text
Read venture/docs/operations/founder-audit.md, cadence.md and bug-triage.md, and my decision log. Help me write venture/docs/operations/bottleneck-map.md: every workflow, decision and approval that still routes through me, how often, and what stalls if I'm unreachable for a week. Rank them by what a week's stall would cost. Recommend two operations to hand to workers first.
```

**3. Build your own workers.** Write each worker's role contract yourself in `venture/product/docs/internal-workers.md`: its job, its tools, what it may do alone, what it must escalate, to whom (by role) and how fast.

```text
Read my internal-workers.md. Register my company as an internal tenant on our platform and build the two workers as worker definitions in the control plane, with their role contracts checked in code and escalation through the approval mechanism, tests first from recorded answers. Each escalation must reach the named role within the stated time, and nothing outside the contract may happen without a person. Run the full test suite, including the cross-tenant suite.
```

**4. A week away.** Agree the dates with your partner or a trusted helper, set who may be reached for what, and step away for five working days. Keep a log yourself afterwards from the workers' records and escalations.

```text
Read the workers' records, escalations, the weekly brief and the support and renewal logs for my week away (anonymized). Help me write venture/docs/operations/week-away.md: everything that stalled, needed a person or went wrong, with the cause and a fix for each. Tell me plainly whether the company ran without me, and what to fix before the capstone.
```

**5. Talk it through with your co-founder.** Review the week away honestly. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
Review the week-away log with me. For every stall, ask whether a worker, a rule or a person should have handled it, and help me choose the fix. Then tell me honestly whether the company ran without me or only waited for me. Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md.
```

**6. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let Claude improve the work in rounds. Then, in GitHub Desktop, read the whole diff (no secrets, no personal details, no customer data), commit it as `step-46: <what you did>`, tag it `step-46-done` in **History**, and click **Push origin**.

## Testing targets

- Each internal worker's role contract and escalation are tested
- A real week away, logged

## Practice questions

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-46.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Ten questions written like the exam's, each at another startup's moment of decision. The first five are on one shared case: read the case, and look for the fact or the constraint that decides each question. The other five stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 46` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: Boats out of Muscat

> Badriya runs Bahr Lists in Muscat. Its product sends the passenger lists of tour boats to the port, by 6 p.m. on the evening before each trip. The startup also pays the port fees, from its own port account. Badriya plans five working days away in November. Rashid, the operations lead, works until 2 p.m.
>
> Every week, this work waits for Badriya:
>
> 60 refunds after cancelled trips, under written rules. Rashid does them when Badriya is out.
>
> 9 price quotes for new boat operators, from a price list. Nobody else sends them, and an operator who waits two days usually goes elsewhere.
>
> 4 requests for special terms. Each one is different.
>
> 2 or 3 corrections of wrong port fees. A worker already finds them and fills in the forms, and Badriya signs.
>
> **Constraints**
>
> 1. Only the boat operator may change a passenger's details. The operators' offices are open until 8 p.m.
> 2. The port accepts a fee correction only with Badriya's own signature, up to 30 days after the trip.
> 3. When the port closes for bad weather, the operators' contracts promise every passenger a full refund within ten days. The port publishes each closure.

**1.** Badriya has time to hand over one operation before November. Which one should go to an AI Worker? *Choose one.*

- **A.** The signing of the fee corrections
- **B.** The quotes for new operators
- **C.** The refunds after cancelled trips
- **D.** The requests for special terms

**2.** On the second day of the week away, the worker finds a wrong fee for yesterday's trip and fills in the form. What should happen to the form next? *Choose one.*

- **A.** It goes to Badriya's phone, as an agreed exception
- **B.** It goes to Rashid, who approves it by 2 p.m.
- **C.** It waits on a list, and Badriya signs the week after
- **D.** It goes to the port at once, and Badriya signs later

**3.** At 4 p.m., the worker sees that a birth date on tomorrow's list can't be right. Who should get the case? *Choose one.*

- **A.** The operations lead, with a reply time of one hour
- **B.** The boat operator, with a reply time of one hour
- **C.** The port's own desk, with a note beside the wrong date
- **D.** Badriya, by phone, as the list has to leave by 6 p.m.

**4.** The worker that finds wrong fees has to be registered in the control plane. Which company should it belong to? *Choose one.*

- **A.** A shared company that holds the trips of all operators
- **B.** Bahr Lists' own company, as one of its workers
- **C.** Each boat operator, with one worker for each
- **D.** A test company, with copies of the operators' trips

**5.** By spring, all the work with clear rules has gone to AI Workers. The one for refunds is in its first week, and Rashid has already corrected two of its payments. It sends every refund above 50 rials to Rashid. After three days of storms he has 25 of them, about two hours of work. What should change? *Choose one.*

- **A.** Rashid checks only one of every ten large refunds
- **B.** The worker's limit rises to 100 rials for all refunds
- **C.** Nothing yet, as Rashid can approve them all in time
- **D.** The worker alone pays refunds for a published closure

#### Single questions

**6.** A startup in Tallinn will let an AI Worker remind its own customers of unpaid bills. The role contract lists the worker's tools, and says that it "passes on difficult cases quickly". In a test, a case about 4,000 euros lay for three days. Two colleagues couldn't agree whether it was difficult, and each thought that the other would answer. Which TWO lines does the contract need? *Choose two.*

- **A.** The sum above which a person has to decide
- **B.** A copy of every passed-on case for the founder
- **C.** The role that gets such a case, and the hours it has to answer
- **D.** Ten old cases, with which the worker can compare a new one

**7.** A founder in Zadar was away for five working days. This is the log.

| What happened | Who got it | Answer after |
| --- | --- | --- |
| 3 refunds above the limit | Operations lead | 40 minutes |
| 14 questions about a new tax | Support lead | 3 hours |
| 1 change to a contract | Founder | 5 days |
| Mail service was down | Technical partner | 1 hour |

Which fix should come first? *Choose one.*

- **A.** Write a help page about the new tax for the worker
- **B.** Raise the worker's limit for refunds a little
- **C.** Set up a second mail service for such a day
- **D.** Name a second person who may change contracts

**8.** An AI Worker pays the wages at a startup in Suva. Today at five the payments for nine people have to leave. For one of them there is a bonus in a foreign currency, and the role contract says nothing about that. The finance lead can answer tomorrow. The bank takes only one payment a month for each person, and accepts a late one for a small fee. What should the worker do? *Choose one.*

- **A.** Hold all nine payments until the finance lead has answered
- **B.** Pay the other eight today, and pass the ninth case on
- **C.** Pay all nine, and use today's exchange rate for the bonus
- **D.** Pay all nine, and add the bonus to next month's wage

**9.** A founder planned five working days away. The plan named one exception: the bank accepts only the founder's signature. On Wednesday the bank called, and the founder signed one paper. Two other things stalled that week, and both now have a fix. What should the founder write about the week? *Choose one.*

- **A.** It doesn't count, as the founder was reached once and must start again
- **B.** It counts, with the signature named as the exception and both stalls listed
- **C.** It counts, as one short task a day never changes the result of the test
- **D.** It doesn't count, as two things stalled while the founder was away

**10.** In a startup in Arequipa, every case that an AI Worker can't decide goes to the operations partner. The partner usually answers within an hour. But of last week's twelve cases, nine still reached the founder. In five, the partner needed to know what a contract says, and in four, a customer waited for a payment. Both are open only to the founder. What should the founder change? *Choose one.*

- **A.** Decide the nine cases together with the partner once a week
- **B.** Let the worker decide more of the twelve cases by itself
- **C.** Let the partner see contracts and allow payments up to a sum
- **D.** Send such cases straight to the founder, without the partner

### Answers

<details>
<summary>Open the answers only after you have answered all ten</summary>

**1. B.** In a week without Badriya, the quotes stop and new operators are lost. They follow a price list, so a worker can send them. (A) can't be handed over, as the port wants Badriya's own signature. It gives 30 days for it. (C) is the usual first choice, as it is the most frequent job with clear rules. But Rashid keeps it going when Badriya is out, so nothing stalls. (D) has no rules that a worker could follow. Each request needs a person's judgment. *Domain 8, Scaling a Company That Runs Without Its Founder (8.1 The Founder Bottleneck and Operations on Workers).* Re-read: [What you will build](#what-you-will-build)

**2. C.** Only Badriya may sign, and the port takes the form for 30 days (constraint 2). Nothing is lost by waiting, so the week away stays a real test. (A) is right for something that only Badriya can do and that can't wait. This can wait for weeks. (B) is the right path for most escalations: a named person who isn't the founder. The port wouldn't accept Rashid's approval. (D) sends a form that the port refuses, because the signature is missing. *Domain 8, Scaling a Company That Runs Without Its Founder (8.1 The Founder Bottleneck and Operations on Workers).* Re-read: [What you will build](#what-you-will-build)

**3. B.** The operator is the one who may correct the date, and its office is open until 8 p.m. (constraint 1). An hour leaves time to send the list. (A) is a good path in the morning for the startup's own decisions. Rashid has gone home by then, and may not change the date. (C) passes on a list that is known to be wrong, and the port can't correct it. (D) brings the founder back into the path, and Badriya may not change the date either. *Domain 8, Scaling a Company That Runs Without Its Founder (8.1 The Founder Bottleneck and Operations on Workers).* Re-read: [Key concepts](#key-concepts)

**4. B.** The fees leave the startup's own port account, so a wrong fee is its own loss. The worker does the startup's own work, so it runs in its internal tenant. (A) removes the walls between the customers, only to make one check easier. (C) is right for work that belongs to the customers, such as their passenger lists. The fees are not theirs. (D) is useful before a release. Here it would find fees in copies, and nobody would get money back. *Domain 8, Scaling a Company That Runs Without Its Founder (8.1 The Founder Bottleneck and Operations on Workers).* Re-read: [Key concepts](#key-concepts)

**5. C.** The passengers have to get their money within ten days (constraint 3), and two hours of work fit into that. A payment can't be taken back, and the worker's short record doesn't justify paying large sums alone. (A) is right after a long record without errors. In the first week, nine of ten large payments would go out unseen. (B) lets larger refunds of every kind go out without a person, and the worker has already got two payments wrong. (D) is a good rule for later, as the contract is clear and code can check the port's notice. But a gate is relaxed on a clean record, and this one isn't clean yet. *Domain 8, Scaling a Company That Runs Without Its Founder (8.1 The Founder Bottleneck and Operations on Workers).* Re-read: [Learn first](#learn-first)

**6. A, C.** A sum says when a case is passed on. A role with a time says who answers it and by when, and these are the two things that failed in the test. (B) helps a founder who wants to learn from the cases. Here it would add a third person who may or may not answer. (D) helps with cases that need judgment. But "difficult" would still mean something else to each reader. *Domain 8, Scaling a Company That Runs Without Its Founder (8.1 The Founder Bottleneck and Operations on Workers).* Re-read: [Key concepts](#key-concepts)

**7. D.** The change to the contract is the only thing that waited for the founder, and it waited all week. The other cases reached a person who answered in time. (A) would save the support lead some hours, and it is a good second step. But all 14 questions were answered on the same day. (B) makes 40 minutes shorter, and it lets more money out without a person. (C) is worth it when mail is often down. Here one hour was lost, and nobody had to wait for the founder. *Domain 8, Scaling a Company That Runs Without Its Founder (8.1 The Founder Bottleneck and Operations on Workers).* Re-read: [Key concepts](#key-concepts)

**8. B.** Eight payments are inside the contract and are due today. The ninth isn't, so a person decides, and the delay costs only a small fee. (A) is right when one open case could make the others wrong. Here the eight payments have nothing to do with the bonus. (C) is probably close to the right sum. But which rate counts is exactly what nobody has told the worker. (D) pays everybody today. But the ninth person waits a month for the bonus, and nobody has allowed that. *Domain 8, Scaling a Company That Runs Without Its Founder (8.1 The Founder Bottleneck and Operations on Workers).* Re-read: [Key concepts](#key-concepts)

**9. B.** The plan said before the week who may be reached and for what, and the bank takes no other signature. The stalls are what the week is there to find. (A) is right when a founder answers a call that the plan didn't name, because this hides a stall. (C) has the right result, but a founder who does a task every day never tests the company. (D) asks for a perfect week. Stalls that are found and repaired are the use of the test. *Domain 8, Scaling a Company That Runs Without Its Founder (8.1 The Founder Bottleneck and Operations on Workers).* Re-read: [What you will build](#what-you-will-build)

**10. C.** The path names the right person, but this person can't act. With the access and a limit, the nine cases end where they were meant to end. (A) saves the founder many interruptions, but the founder still decides, and a case can wait for a week. (B) is right for cases that follow a clear rule. These cases need a person, and the partner is ready. (D) is quicker for each case, but it makes the founder the path. *Domain 8, Scaling a Company That Runs Without Its Founder (8.1 The Founder Bottleneck and Operations on Workers).* Re-read: [Key concepts](#key-concepts)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-46-the-company-runs-on-workers/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] `bottleneck-map.md` lists what runs through you and what a week's absence would stall
- [ ] At least two of your own operations run as AI Workers on your platform, with role contracts and escalation paths, tested
- [ ] `week-away.md` records a real week (or five working days) with you unreachable, what stalled, and the fixes
- [ ] Tenant isolation: your internal workers run as your own company's tenant and can't read customers' data beyond what their contract allows, with a test
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** this step's main decision is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the step's main decision is yours, made before your AI argued the other side
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-46-done` and pushed

## References

- [*The Founder's Playbook*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup)
- [35.3 The control plane](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/the-control-plane/)

---

← [Step 45: Your Moat](../step-45-your-moat/) · [Roadmap](../README.md#roadmap) · [Step 47: Enterprise Ready](../step-47-enterprise-ready/) →
