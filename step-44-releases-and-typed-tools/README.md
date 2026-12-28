# Step 44: Releases and Typed Tools

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts your next unfinished step by itself (or type `Teach me step 44` for this one) and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

A lesson that passed the gate still isn't trusted by every job. In this step you build the second half of the self-improvement platform: candidate states and immutable releases with a manifest; a canary that tries a new release on about one assignment in ten, and a rollback; one repeated activity turned into a typed tool that calls no model at all, proposed by dreaming, built by Claude Code (or Codex) and approved by you; a learning budget with stop rules; and the verified autonomy rate and cost per assignment, before and after.

> 🚀 **For your venture:** dreaming notices that Ledger Desk asks a model to read the same bank's statement format a thousand times a month. You turn it into a plain parser, a typed tool that costs nothing per call. The canary shows closes are as accurate and cheaper. If anything goes wrong, one command rolls back.

> 🎓 **In a class?** This step is part of **class 26 of 31**, with step 43. Open the [class 26 workspace](../docs/classes/class-26.md) for the day's plan and prompts. In class: instructions 1 and 2. At home: instructions 3 to 7, the practice questions and `NOTES.md`. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

**Time:** about 10 hours.

## Learn first

- [36.5 Evolution: from candidate to release](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-self-improvement-platform/from-candidate-to-release/), [36.6 From reasoning to code](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-self-improvement-platform/from-reasoning-to-code/), [36.7 Learning on a budget, and who learns from whom](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-self-improvement-platform/learning-on-a-budget/), [36.8 Measuring improvement](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-self-improvement-platform/measuring-improvement/) and [36.9 When Claude Code gets it wrong, and the limits](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-self-improvement-platform/when-claude-code-gets-it-wrong/).
- [37.5 Is learning worth it?](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-economics-of-digital-ftes/is-learning-worth-it/). Whether the learning pays for itself.
- [29.5 Release planning](https://agentfactory.panaversity.org/building-ai-workers/model-selection-and-cost/release-planning/).

## Why this step matters

Releases make learning safe: every change to what the worker reads is a numbered version, tried on a few jobs first, and undone in one step. Typed tools make learning profitable: every repeated piece of reasoning turned into code is a model call you never pay for again, and can't get wrong in a new way. And a learning budget keeps the second loop from costing more than it saves.

## Why this technology for a startup: releases, canaries and typed tools

- **What it is.** A release is an immutable, numbered set of what the worker reads (instructions, memory, tools), with a manifest. A canary runs a new release on a small share of assignments and compares. A typed tool is a plain function with a typed input and output that replaces a repeated model activity.
- **Why a founder uses it.** You can change the product every week without betting every customer's work on each change, and your cost per job falls as the worker learns.
- **What it solves.** Learning that breaks things silently; reasoning paid for again and again.
- **Alternatives.** Changing memory in place (one bad lesson reaches every job at once), or never turning reasoning into code (you pay the model forever).

## What you will learn

- Move candidates through states into immutable releases with a manifest
- Run a canary on about one assignment in ten, compare, and roll back
- Turn a repeated activity into a typed tool that calls no model
- Set a learning budget with stop rules
- Measure the verified autonomy rate and cost per assignment, before and after

## What you will build

In `venture/product/`:

- Candidate states (proposed, gated, approved, released, retired) and immutable releases, each with a manifest of what it contains and why, per company and for the shared layer.
- A canary: a new release runs on about one assignment in ten for its company, with the results compared against the current release; an automatic rollback when the canary does worse on your measures; a manual rollback in one command.
- One typed tool: an activity dreaming found repeated, specified by you, built by Claude Code (or Codex) with tests, approved by you, that calls no model; the worker uses it instead of reasoning.
- A learning budget per company (model spend on dreaming and gating per month) with stop rules (stop dreaming when the budget is spent, or when three dreams in a row produce nothing that passes).
- `docs/learning-report.md`: the verified autonomy rate and cost per assignment before and after the release and the typed tool, and whether learning paid for itself, as in 37.5.

## Key concepts

- **Release**: An immutable, numbered set of what the worker reads, with a manifest.
- **Canary**: Trying a release on a small share of work first.
- **Rollback**: Returning to the previous release in one step.
- **Typed tool**: Code, with typed input and output, that replaces a repeated model activity.
- **Learning budget**: The most you will spend on learning per period, with rules for stopping.

## Outline

1. From candidate to release
2. The manifest
3. The canary and the rollback
4. From reasoning to code
5. Learning on a budget
6. Did it get better, and cheaper?

## Prerequisites

- [Step 43](../step-43-the-worker-that-learns/)

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** You approve every release and every typed tool; Claude proposes.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks which reasoning step should become code. As your **developer**, it builds the releases, the canary and the typed tools. As your **domain expert**, it says which decisions in the field are fixed rules and which need judgment. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 44, and write your "Done when" sentence at the top of `step-44-releases-and-typed-tools/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-44-releases-and-typed-tools/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Tests first.**

```text
Read book lessons 36.5 to 36.9. Write failing tests: a release is immutable once created; a canary sends about one assignment in ten for its company to the new release and never to another company's; a canary that does worse than the current release on my measures rolls back automatically; a manual rollback restores the previous release in one command; a release that fails my step 31 canary suite is never promoted; dreaming stops when the company's learning budget is spent. Show me them failing.
```

**3. Releases and the canary.**

```text
Build candidate states, immutable releases with a manifest (what is in it, from which candidates, gated how, approved by whom), the canary on a share of assignments per company that I choose (about one in ten is a sensible start; record my choice in venture/docs/decision-log.md), comparison against the current release, and automatic and manual rollback. Run the tests after each part. Then release one approved lesson from step 43 to a made-up company and show me the canary's comparison.
```

**4. From reasoning to code.**

```text
From my experience records, list the activities the worker repeats most that a plain function could do, with how often each happens and what it costs. I'll pick one and write its spec in venture/product/docs/typed-tools/. Then write the tests from my spec, show them failing, and build the typed tool so it calls no model. Make the worker use it, and run the golden set before and after.
```

**5. The budget and the report.**

```text
Add a learning budget per company with stop rules from book lesson 36.7. Then write docs/learning-report.md: verified autonomy rate and cost per assignment before and after the release and the typed tool, and whether learning paid for itself as book lesson 37.5 works it out. Use measured numbers only, and say how many assignments they rest on.
```

**6. Talk it through with your co-founder.** Defend your release rules, then plan for a bad release. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
Argue against my canary share and my rollback rule as well as you can: what a smaller or larger canary would catch or cost us, and what my rule would miss. I decide whether to keep or change them. Then walk me through what happens if tomorrow's release makes the worker worse for one company only. Ask me when we would notice, who would notice first and how fast we could roll back, and point out every step that depends on me being awake. Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md, with who decided.
```

**7. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let Claude improve the work in rounds. Then, in GitHub Desktop, read the whole diff (no secrets, no personal details, no customer data), commit it as `step-44: <what you did>`, tag it `step-44-done` in **History**, and click **Push origin**.

## Testing targets

- The release, canary, rollback and budget tests pass
- The typed tool passes its Vitest tests and the Promptfoo golden set, with no model call

## Practice questions

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-44.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Ten questions written like the exam's, each at another startup's moment of decision. The first five are on one shared case: read the case, and look for the fact or the constraint that decides each question. The other five stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 44` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: Delivery notes in Jeddah

> Rukam Sites, in Jeddah, reads suppliers' delivery notes for building contractors. Its AI Worker matches each note with an order, and the contractor's clerk accepts or corrects the match. Lama runs the product. Nayef, a former site manager, is the expert.
>
> One customer, Sarhan Works, gets 60 notes a week. Since May it has had a new clerk, who accepts nearly every match without opening the note.
>
> On notes from Hadid Steel, "T" means tonnes for rods, but pieces for mesh. The worker has mixed them up twice, and Sarhan paid for the wrong quantity both times. Nobody knows yet why its other errors on these notes happen. Another supplier, Dibaj Blocks, will print its notes with new software from July.
>
> On 22 June, when release 14 already did all its notes, Sarhan asked Rukam to delete all lessons about a third supplier, Marsa Timber. Release 13 contains two of them. Releases 12 and 14 contain none.
>
> **Constraints**
>
> 1. Lama judges a canary after two weeks. By then, the new release must have done at least 50 notes, and the current release must have done some too.
> 2. Sarhan's learning budget for June is already spent. Only a lesson that repairs wrong results may go over it.

**1.** It is 5 June, and release 14 for Sarhan is ready for its canary. What share of the notes should it get? *Choose one.*

- **A.** 10 percent
- **B.** 25 percent
- **C.** 100 percent
- **D.** 50 percent

**2.** The two weeks are over. Which two measures can Lama trust when they compare the releases? *Choose two.*

- **A.** The minutes that the clerk needed for each note
- **B.** The cost of the model calls for each note
- **C.** The errors that Nayef finds in a sample of each
- **D.** The share of matches that were accepted unchanged

**3.** On 25 June, release 14 starts to match notes with the wrong orders. What should Lama do first? *Choose one.*

- **A.** Correct the lesson in release 14
- **B.** Send a release 15 to the gate
- **C.** Switch back to release 12
- **D.** Switch back to release 13

**4.** In late June, Lama wants to replace one kind of reading at Sarhan with a typed tool.

```text
Sarhan's notes in one month

| Supplier | Notes | Errors found by Nayef |
| --- | --- | --- |
| Dibaj Blocks | 95 | 0 |
| Hadid Steel | 80 | 9 |
| Tilal Sand | 50 | 0 |
| 12 small suppliers | 15 | 0 |
```

Whose notes should the tool read? *Choose one.*

- **A.** Hadid Steel
- **B.** Small suppliers
- **C.** Tilal Sand
- **D.** Dibaj Blocks

**5.** On 20 June, two candidate lessons wait for the gate. One lets the worker read notes from Tilal Sand in fewer steps. The other explains the letter "T" on notes from Hadid Steel. What should Lama do? *Choose one.*

- **A.** Test both of them now, and take the money from July
- **B.** Test the one with fewer steps now, and the other in July
- **C.** Test neither one now, and both of them in July
- **D.** Test the one about "T" now, and the other one in July

#### Single questions

**6.** In Cork, a startup's worker reads mails about repairs in rented homes, and chooses the right craftsman. It reads 900 mails a month, and people hardly ever correct it. Tenants describe each problem in their own words. The dream proposes a typed tool with a list of words. In a test, the tool chose wrongly for 160 of the 900 mails, and gave no warning. The founder wants to pay less for the model. What should the founder do? *Choose one.*

- **A.** Build the tool, as the work comes often and is rarely corrected
- **B.** Build the tool, and give the model only what it can't sort
- **C.** Keep the model, and try a cheaper one on the golden set
- **D.** Keep the model, and ask the dream for a longer list

**7.** A startup in Santos adds up road tolls for trucks with a new typed tool. On Monday the tool passed the gate, and the founder approved it. On Tuesday the coding agent repaired a mistake in the rounding, and all the tests pass. The release is planned for today. What should the founder do? *Choose one.*

- **A.** Release the new version, as it is better than the approved one
- **B.** Send the new version through the gate, and then approve it
- **C.** Release Monday's version, as this is the one that was approved
- **D.** Release the new version for one truck in ten, and approve it later

**8.** A startup in Riga reads photos of water meters. It does 2,000 jobs a month, and a reviewer costs $0.30 a minute. Learning cost $900 in the last quarter.

| For each job | Before | After |
| --- | --- | --- |
| Review time | 3 minutes | 2 minutes |
| Model cost | $0.20 | $0.25 |

After how many months has the learning paid for itself? *Choose one.*

- **A.** 1.5 months
- **B.** 1.3 months
- **C.** 9 months
- **D.** 1.8 months

**9.** A startup's release 8 sent 40 of its 600 customers a wrong delivery date on Monday. The same evening, the founder rolled back to release 7, which works correctly. The trucks for the 40 wrong dates leave on Thursday. What should the founder do on Tuesday morning? *Choose one.*

- **A.** Nothing more, as release 7 is active again and works correctly
- **B.** Correct the 40 dates, after a person has checked the list
- **C.** Send the repaired lesson to the gate as release 9
- **D.** Let release 7 send every customer a new message

**10.** A startup in Lagos prepares papers for exporters of cocoa. Its learning budget is $60 a month, and $25 are spent. The last three dreams proposed seven lessons about a new export tax, and the gate rejected all of them. The expert learned how the tax works in a meeting at the tax office, and has told nobody yet. What should the founder do? *Choose one.*

- **A.** Stop the dreams, and ask the expert to write the rule
- **B.** Go on with the dreams, as $35 of the budget is left
- **C.** Let a stronger model run the next dream on the same records
- **D.** Let the next dream read the records of a whole year

### Answers

<details>
<summary>Open the answers only after you have answered all ten</summary>

**1. D.** In two weeks Sarhan gets 120 notes. Half of them are 60 notes on the new release, which is enough (constraint 1), and 60 stay on the current one for the comparison. (A) is a good start for a customer with many notes. Here it gives only 12 notes in two weeks. (B) limits the harm better, but it gives 30 notes, and Lama needs 50. (C) gives the most notes, but none are left on the current release to compare with. *Domain 4, Building Universal AI Applications (4.13 Improving the Worker Safely).* Re-read: [Key concepts](#key-concepts)

**2. B, C.** The clerk accepts matches without reading the notes, so acceptance says nothing about quality. Nayef's own check and the measured cost don't depend on the clerk. (A) often shows that a worker needs less help. Here it is short with any release, good or bad. (D) is the usual measure of a better worker. It is worth something only if the person who accepts has really looked. *Domain 4, Building Universal AI Applications (4.13 Improving the Worker Safely).* Re-read: [Learn first](#learn-first)

**3. C.** Work must return to a release that is safe and allowed. Release 13 would bring back lessons that Sarhan asked to have deleted, so release 12 is the newest one that is left. (A) changes a release after it was tested. A release never changes, or nobody knows what is running. (B) is the way to a lasting repair, but the wrong matches would go on until it is ready. (D) is the normal rollback, to the release just before. Here it would use the deleted lessons about Marsa Timber again. *Domain 4, Building Universal AI Applications (4.13 Improving the Worker Safely).* Re-read: [Learn first](#learn-first)

**4. C.** The worker reads these notes the same way each time and without errors, and their form isn't about to change. Then code can take over, and it calls no model. (A) comes often, and the rule for "T" is clear. But nobody can explain most of the nine errors yet, so nobody can write the code that avoids them. (B) would need 12 kinds of reading in one tool, for 15 notes a month. (D) has the most notes and no errors, so it looks best. But from July its notes look different, and the tool would have to be built again. *Domain 4, Building Universal AI Applications (4.13 Improving the Worker Safely).* Re-read: [Learn first](#learn-first)

**5. D.** The budget for June is spent (constraint 2), so a lesson that only saves money waits. The lesson about "T" repairs wrong quantities that the customer pays for, and that may go over the budget. (A) looks fair to both, but then the budget is no limit at all. Fewer steps can wait. (B) starts with the lesson that saves money, and leaves the wrong quantities as they are. (C) is what the stop rule asks for with ordinary lessons. But the wrong quantities would be paid for more weeks. *Domain 4, Building Universal AI Applications (4.13 Improving the Worker Safely).* Re-read: [Learn first](#learn-first)

**6. C.** To understand free text is judgment, and a list of words can't do it. A cheaper model that passes the golden set lowers the cost without the 160 mistakes. (A) is right for work that is done the same way each time. Here every mail is different, and the test shows it. (B) is right when a tool knows its own limits. This one sorted 160 mails wrongly without a warning, so the model would never see them. (D) may lower the number of mistakes a little, but tenants will always find new words. *Domain 4, Building Universal AI Applications (4.13 Improving the Worker Safely).* Re-read: [Learn first](#learn-first)

**7. B.** The gate and the approval count for one exact version. After a change it is another tool, so both have to be done again. (A) may be true, but nobody except the agent has looked at it. The approval was for Monday's code. (C) keeps to the approval, but the founder now knows that this version rounds wrongly. (D) limits the harm, but a canary comes after the approval, and it doesn't take its place. *Domain 4, Building Universal AI Applications (4.13 Improving the Worker Safely).* Re-read: [Learn first](#learn-first)

**8. D.** Each job saves $0.30 of review and costs $0.05 more for the model, so $0.25 is left. That is $500 a month, and $900 / $500 = 1.8 months. (A) leaves out that the model now costs $0.05 more for each job. (B) adds the higher model cost to the saving. It has to be taken away. (C) divides by the higher model cost alone, 2,000 x $0.05 = $100, which is no saving. *Domain 4, Building Universal AI Applications (4.13 Improving the Worker Safely).* Re-read: [Learn first](#learn-first)

**9. B.** A rollback changes what the worker does from now on. It doesn't take back the 40 messages, so somebody must correct them before Thursday. (A) is right when a bad release has changed nothing outside, but these customers have a wrong date in their hands. (C) is the right way to a better release. It can wait, and it doesn't repair one date. (D) would reach the 40, but also 560 customers whose dates were right all the time. *Domain 4, Building Universal AI Applications (4.13 Improving the Worker Safely).* Re-read: [Learn first](#learn-first)

**10. A.** The missing knowledge is in the expert's head, and no record contains it. More thinking about the same records can't find it. (B) is right while the dreams still bring lessons that pass. A budget is a limit, and not an amount to use up. (C) helps when the answer is in the records and the model misses it. Here the answer isn't there. (D) brings more records, but none of them explains the new tax either. *Domain 4, Building Universal AI Applications (4.13 Improving the Worker Safely).* Re-read: [Learn first](#learn-first)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-44-releases-and-typed-tools/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] Immutable releases with manifests, a canary on about one assignment in ten, and rollback, with tests, and no release promoted that fails the step 31 canary suite
- [ ] One repeated activity turned into a typed tool that calls no model, specified and approved by you
- [ ] A learning budget with stop rules
- [ ] `learning-report.md` gives the verified autonomy rate and cost per assignment before and after, from measured numbers
- [ ] Tenant isolation: a company's release and canary only ever run on that company's assignments, with a test
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** this step's main decision is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the step's main decision is yours, made before your AI argued the other side
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-44-done` and pushed

## References

- [36.5 Evolution: from candidate to release](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-self-improvement-platform/from-candidate-to-release/)
- [36.6 From reasoning to code](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-self-improvement-platform/from-reasoning-to-code/)
- [37.5 Is learning worth it?](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-economics-of-digital-ftes/is-learning-worth-it/)

---

← [Step 43: The Worker That Learns](../step-43-the-worker-that-learns/) · [Roadmap](../README.md#roadmap) · [Step 45: Your Moat](../step-45-your-moat/) →
