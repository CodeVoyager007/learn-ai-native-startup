# Step 46: The Company Runs on Workers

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

> 📝 **Practice in the PCSF-F style.** Ten questions written like the exam's: most are short scenarios about another startup at a moment of decision, and some show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on your own with the answers at the end, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 46` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

**1.** A founder maps everything that waits for them. What does the bottleneck map show? *Choose one.*

- **A.** The hours the founder spends on each kind of task each week
- **B.** The founder's calendar of meetings for the next month
- **C.** Which customers wait longest for support
- **D.** Each waiting item, and the work it blocks

**2.** A founder hands two internal operations to AI Workers on their own platform. Which TWO must each worker have? *Choose two.*

- **A.** A role contract saying what it may do alone
- **B.** Access to every company's data, so it can help any customer
- **C.** An escalation path: who it hands a case to, and how fast
- **D.** A daily summary sent to the founder of everything it did

**3.** What is an internal tenant? *Choose one.*

- **A.** A test company filled with made-up data for demos
- **B.** The startup's own company, as a tenant on its platform
- **C.** A staging copy of the platform used to test releases
- **D.** A shared tenant where every customer's support tickets land

**4.** A founder plans a week away but keeps answering messages "just in case". What does the academy say? *Choose one.*

- **A.** Check messages once a day, and handle only what looks urgent
- **B.** Replace the week with a written plan of what would happen in each case
- **C.** Answering a few messages is fine, as long as each one is short and quick
- **D.** A week away planned but not taken proves nothing; take it and log what broke

**5.** Exhibit: a week-away log.

| Day | What stalled | Why | Fix |
| --- | --- | --- | --- |
| Tue | Two refunds above limit | Escalation went to the founder | Name a second approver |
| Thu | Weekly brief | Ran fine | — |

What does the log show? *Choose one.*

- **A.** Refund escalations still went to the founder; add a second approver
- **B.** Send the weekly brief to a second person too, in case it fails
- **C.** The week failed and should be repeated without any change
- **D.** Refunds should be paused whenever the founder is away

**6.** Why does the academy want the startup to run its own operations on its own platform? *Choose one.*

- **A.** Because the platform's usage numbers look larger with the startup's jobs in
- **B.** The company proves its product by depending on it for real work
- **C.** Because customers can then see how the startup runs its own internal work
- **D.** Because it is cheaper than buying the operations tools other companies use

**7.** A worker running the startup's invoicing reaches a case its role contract doesn't cover. What should it do? *Choose one.*

- **A.** Stop all invoicing until the founder returns
- **B.** Make its best guess: invoicing must not stop
- **C.** Escalate to the named person and record the case
- **D.** Apply the rule from the most similar case in its memory

**8.** Which operation is the best first candidate to hand to a worker? *Choose one.*

- **A.** The task the founder spends the most hours on each week, whatever it is
- **B.** A frequent, documented operation with clear rules, like routine invoices
- **C.** A task nobody has written down yet, so the worker can define it as it goes
- **D.** A rare, high-stakes decision such as signing a new partner

**9.** A founder's week away was five working days with the founder unreachable. Two things stalled. Has the step passed? *Choose one.*

- **A.** No; nothing may stall during the week
- **B.** No; the founder must repeat it until nothing at all stalls
- **C.** It can, with the log of what stalled and the fixes made
- **D.** Yes, but only if the stalls are left out of the log

**10.** Put these in order: (1) take the week away and log what stalls; (2) map what waits for the founder; (3) hand at least two operations to workers with contracts and escalation; (4) fix what stalled. *Choose one.*

- **A.** 1, 2, 3, 4
- **B.** 3, 2, 1, 4
- **C.** 2, 1, 3, 4
- **D.** 2, 3, 1, 4

### Answers

<details>
<summary>Open the answers only after you have answered all ten</summary>

**1. D.** It shows where the company moves at the founder's speed. (A) a time audit shows hours; the map shows what is blocked, and by what; (B) a calendar isn't a map of blocked work; (C) that is one symptom, not the map. *Domain 8, Scaling a Company That Runs Without Its Founder (8.1 The Founder Bottleneck and Operations on Workers).* Re-read: [Key concepts](#key-concepts)

**2. A, C.** Limits are explicit and enforced. Workers stop safely at their limits. (B) workers get least privilege, in their own tenant; (D) a summary helps, but it isn't a limit or a way to stop safely. *Domain 8, Scaling a Company That Runs Without Its Founder (8.1 The Founder Bottleneck and Operations on Workers).* Re-read: [Key concepts](#key-concepts)

**3. B.** The company proves its product by using it. (A) it runs the startup's real operations; (C) an internal tenant runs real operations in production, not a test copy; (D) customer tickets belong in each customer's tenant; the internal tenant is the startup itself. *Domain 8, Scaling a Company That Runs Without Its Founder (8.1 The Founder Bottleneck and Operations on Workers).* Re-read: [Key concepts](#key-concepts)

**4. D.** The test only counts if the founder is unreachable. (A) a daily check keeps the founder in the path and hides what would stall; (B) a plan isn't evidence; (C) it hides what would have stalled. *Domain 8, Scaling a Company That Runs Without Its Founder (8.1 The Founder Bottleneck and Operations on Workers).* Re-read: [Key concepts](#key-concepts)

**5. A.** The log finds the remaining founder dependencies. (B) the brief ran fine; the stall was the refund escalation; (C) the log shows what to fix; (D) that keeps the founder as the bottleneck. *Domain 8, Scaling a Company That Runs Without Its Founder (8.1 The Founder Bottleneck and Operations on Workers).* Re-read: [Key concepts](#key-concepts)

**6. B.** If it works for the company, it is credible to customers. (A) padding numbers isn't the reason; (C) internal data stays private; (D) cost isn't the main reason. *Domain 8, Scaling a Company That Runs Without Its Founder (8.1 The Founder Bottleneck and Operations on Workers).* Re-read: [Key concepts](#key-concepts)

**7. C.** Escalation at the limit, with a record. (A) one case shouldn't stop everything; (B) guessing outside its contract is the risk; (D) a similar case is still a guess outside its contract. *Domain 8, Scaling a Company That Runs Without Its Founder (8.1 The Founder Bottleneck and Operations on Workers).* Re-read: [Key concepts](#key-concepts)

**8. B.** Clear, repeated work hands off best. (A) time alone doesn't make a task suitable; (C) undocumented work has no rules to follow; (D) high-stakes decisions stay with people. *Domain 8, Scaling a Company That Runs Without Its Founder (8.1 The Founder Bottleneck and Operations on Workers).* Re-read: [Key concepts](#key-concepts)

**9. C.** Honest evidence of gaps and fixes passes. (A) stalls found and fixed are the point; (B) repeating isn't required; (D) hiding them fails the honesty rule. *Domain 8, Scaling a Company That Runs Without Its Founder (8.1 The Founder Bottleneck and Operations on Workers).* Re-read: [Key concepts](#key-concepts)

**10. D.** Map, hand off, test, fix. (A) the week away tests nothing before handing off; (B) handing off before mapping hands off the wrong work; (C) testing before handing off has little to test. *Domain 8, Scaling a Company That Runs Without Its Founder (8.1 The Founder Bottleneck and Operations on Workers).* Re-read: [Key concepts](#key-concepts)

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
- [ ] **Practice questions:** your score out of ten and the domains of any misses are in `NOTES.md`, from answering the ten questions on your own before opening the answers
- [ ] **Decision log:** this step's main decision is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the step's main decision is yours, made before your AI argued the other side
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-46-done` and pushed

## References

- [*The Founder's Playbook*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup)
- [35.3 The control plane](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/the-control-plane/)

---

← [Step 45: Your Moat](../step-45-your-moat/) · [Roadmap](../README.md#roadmap) · [Step 47: Enterprise Ready](../step-47-enterprise-ready/) →
