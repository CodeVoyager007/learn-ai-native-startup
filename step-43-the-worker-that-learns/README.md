# Step 43: The Worker That Learns

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts your next unfinished step by itself (or type `Teach me step 43` for this one) and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

The Scale stage begins with a worker that gets better every month without you rewriting it. In this step you build the first half of Part IV's self-improvement platform: an experience record for every finished assignment; memory in Neon with pgvector, with provenance and permission checks, kept on your platform and outside any model provider, so it survives a change of model; dreaming as a Workflow on the cheapest model that qualifies, which reads past evidence and writes only candidate lessons; and an evaluation gate on held-out cases, code checks first, then a judge that is not the lesson's author.

> 🚀 **For your venture:** after six months, Ledger Desk has seen hundreds of closes. Dreaming notices that one supplier's invoices always arrive split in two, and that owners in one segment always answer "personal" for fuel. Each becomes a candidate lesson, tested on held-out closes before any customer's worker uses it, and a lesson from one shop never reaches another.

> 🎓 **In a class?** This step is part of **class 26 of 31**, with step 44. Open the [class 26 workspace](../docs/classes/class-26.md) for the day's plan and prompts. In class: instructions 1 to 3. At home: instructions 4 to 7, the practice questions and `NOTES.md`. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

**Time:** about 12 hours.

## Learn first

- [Chapter 36. The Self-Improvement Platform](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-self-improvement-platform/overview/), sections [36.1 Recall, and what changes on the open stack](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-self-improvement-platform/recall-and-what-changes/), [36.2 Memory that survives a change of model](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-self-improvement-platform/memory-that-survives-a-change-of-model/), [36.3 Dreaming as a Workflow](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-self-improvement-platform/dreaming-as-a-workflow/) and [36.4 Evaluation the author cannot game](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-self-improvement-platform/evaluation-the-author-cannot-game/).
- [Lab 36: A worker that learns, on any model](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-self-improvement-platform/lab/).
- [Chapter 31. Self-improving AI Workers](https://agentfactory.panaversity.org/building-ai-workers/self-improving-ai-workers/overview/). The two loops, memory and dreaming, from zero.
- [19.13 Search by meaning](https://agentfactory.panaversity.org/building-ai-workers/business-data-and-retrieval/retrieval-from-zero/) and [24.5 Calibrating the judge](https://agentfactory.panaversity.org/building-ai-workers/evaluating-ai-workers/calibrating-the-judge/).

**Official docs:**

- [Neon: pgvector](https://neon.com/docs/extensions/pgvector). Vectors in Postgres, under the same row-level security; memory reuses the passages, embeddings and question-set pattern from step 32.
- [Cloudflare Workflows](https://developers.cloudflare.com/workflows/). Dreaming runs as one.

## Why this step matters

A worker that learns from its own work is how an AI-native company's margin and quality improve together: fewer corrections, less review, lower cost per job. It is also how a worker teaches itself something false, or carries one customer's secret into another's work. The gate between "the worker noticed something" and "every job now relies on it" is the whole point of this step.

## Why this technology for a startup: memory on your platform, and a gate

- **What it is.** An experience record of every assignment (what it did, what a person changed). Memory: approved lessons in Neon, searchable by meaning with pgvector, each with where it came from and who may see it. Dreaming: a scheduled Workflow that reads experience and proposes candidate lessons. An evaluation gate that tests each candidate on cases it never saw.
- **Why a founder uses it.** Your memory is a company asset: it stays yours when you change model or provider, and it improves the product every month.
- **What it solves.** A worker that repeats the same mistakes; lessons locked inside one provider's product; learning nobody checked.
- **Alternatives.** A provider's hosted memory (simple, tied to that provider), or no learning (your product is as good on day 300 as on day 30).

## What you will learn

- Record every finished assignment as experience
- Keep memory in Neon with pgvector, with provenance and permissions, outside any model provider
- Run dreaming as a Workflow on the cheapest qualifying model, writing only candidates
- Gate candidates on held-out cases, with code checks first and a judge that isn't the author
- Keep every lesson inside the company it came from, unless it is approved as shared

## What you will build

In `venture/product/`:

- An `experience` table: per finished assignment, the inputs, the worker's output, what a person accepted or corrected, cost and correlation ID, under row-level security.
- A `memory` table with pgvector: each lesson with its text, embedding, scope (one company, or shared across companies only after explicit approval), provenance (the experience it came from), version and status; search that filters by company before similarity, always.
- A `Dream` Workflow, scheduled weekly per company and skipped when too little is new since the last run, on the cheapest model that passes a qualifying eval and may see that company's data, that reads that company's recent experience and writes candidate lessons, each with its evidence, to a candidates table. It never writes memory.
- A way of working that recurs across case files (step 19) may be proposed as a **draft** document in your KSoR (`venture/ksor/`), with the matters it came from as evidence. Only the expert's approval admits it; the worker never approves its own procedure.
- An evaluation gate in Promptfoo: each candidate run on held-out cases from that company's golden set, code checks first, then a model-graded check by a judge model different from the one that proposed it, with a pass bar written in advance.
- Tests, including that a lesson from company A never reaches company B's memory or search results.

## Key concepts

- **Experience record**: What happened in one assignment, including what a person corrected.
- **Memory**: Approved lessons the worker reads, kept on your platform.
- **Provenance**: Where a lesson came from, so it can be checked and removed.
- **Dreaming**: A second loop that reads many past assignments and proposes lessons.
- **Candidate**: A proposed lesson, not yet trusted.
- **Evaluation gate**: The test a candidate must pass on cases it never saw.

## Outline

1. Experience from every assignment
2. Memory that outlives the model
3. Search that respects the walls
4. Dreaming as a Workflow
5. Only candidates
6. A gate the author can't game

## Prerequisites

- [Step 42](../step-42-the-founder-operating-system/), with a decision to go on to Scale

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** Write the gate's pass bar before the first dream, and don't change it after seeing a candidate.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks what the worker should never learn on its own. As your **developer**, it builds experience, memory and the gate, tests first. As your **domain expert**, it decides which lessons are safe to learn, for your expert to approve. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 43, and write your "Done when" sentence at the top of `step-43-the-worker-that-learns/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-43-the-worker-that-learns/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Write the rules first.** In `venture/product/docs/learning-rules.md`, write yourself: what counts as evidence for a lesson, the minimum number of independent assignments, which sources may never become a lesson alone (customer documents, supplier text), the scopes a lesson can have, and the gate's pass bar. Date it and commit it before step 4.

**3. Tests first.**

```text
Read Chapter 36, sections 36.1 to 36.4, Lab 36 and my learning-rules.md. Write failing tests: every finished assignment writes one experience row; a memory search for company A never returns company B's lesson, even with an identical query; a dream writes only to candidates and leaves memory byte-for-byte unchanged; a candidate from customer document text alone is rejected; the gate uses held-out cases only and a judge model different from the proposer. Show me them failing.
```

**4. Build experience, memory and dreaming.**

```text
Build, running the tests after each: the experience table written by the worker and Workflows, its text passed through my step 31 privacy module with the action personal-data-flows.md gives memory (add a row for experience and memory if it isn't there yet, and add both to the canary suite); the memory table with pgvector in Neon under forced row-level security, with scope, provenance, version and status, and search that filters by company before similarity; and a Dream Workflow scheduled weekly per company that reads that company's recent experience and writes candidates with evidence. Run a small qualifying eval of the dream's candidate models and show me the results; I choose, and you record my choice and why in venture/docs/decision-log.md. Read the installed docs before using any API.
```

**5. Build the gate and run it.**

```text
Build the evaluation gate from book lesson 36.4 and my learning-rules.md as a Promptfoo run the Workflow starts: each candidate run on held-out cases from that company's golden set, code checks first, then a judge different from the proposer, against the pass bar. Run a dream and the gate on two made-up companies with a month of made-up experience, and show me each candidate, its evidence and its gate result.
```

**6. Talk it through with your co-founder.** Judge what the worker learned. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
Show me three lessons the worker proposed this week, and for each ask whether I would accept it, and why. Then tell me which one could carry one company's knowledge to another or quietly make the worker worse, and how our gate would catch it. Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md.
```

**7. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let Claude improve the work in rounds. Then, in GitHub Desktop, read the whole diff (no secrets, no personal details, no customer data), commit it as `step-43: <what you did>`, tag it `step-43-done` in **History**, and click **Push origin**.

## Testing targets

- The learning tests pass, including memory unchanged after a dream
- One dream and gate run per made-up company, with results in `NOTES.md`

## Practice questions

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-43.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Ten questions written like the exam's, each at another startup's moment of decision. The first five are on one shared case: read the case, and look for the fact or the constraint that decides each question. The other five stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 43` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: Messages from bus passengers

> Dure Ride, in Incheon, sorts passengers' messages for bus companies. For each message, its AI Worker chooses one of eight receivers (departments or outside firms) and one of three levels of urgency. Hae-won, a former station manager, has marked the right receiver and level for every case in the golden set. In October, the workshop and the drivers' office divided their work anew. The marks are older than that.
>
> Every message becomes one assignment. When a bus breaks down, many passengers may write about it at the same time.
>
> Haneul Bus, the largest customer, sends about 2,000 messages a week. It chooses its cleaning firm again every March, for one year. Sorae Bus, a small customer, sends about 200 a week, and its managers correct one in ten, half of them for one mistake.
>
> **Constraints**
>
> 1. The learning rules were committed before the first dream. A lesson needs evidence from at least five separate events.
> 2. A model may run the dream if it scores 80 or more in the qualifying test.
> 3. The contract with Haneul Bus allows its data to be processed only in South Korea.

**1.** The dream for Haneul Bus runs every Sunday. Each run reads what is new since the last one. When should the dream for Sorae Bus run? *Choose one.*

- **A.** Every night, because a small run costs little
- **B.** Every Sunday, as one run over both records
- **C.** Every Sunday, after the run for Haneul Bus
- **D.** After every 1,000 new messages, on any day

**2.** In January, a lesson for Haneul Bus passes the gate and is approved: "Complaints about dirty seats go to the firm Daon." What should its memory record say about how long it is valid? *Choose one.*

- **A.** Until March, when it has to be checked again
- **B.** Until a manager corrects a result that used it
- **C.** For 30 days, the same as for every new lesson
- **D.** Without an end, because a person has approved it

**3.** A candidate lesson should help the worker tell a message for the workshop from one for the drivers' office. How should the gate mark the results on the held-out cases? *Choose one.*

- **A.** Three models judge each result, and the majority decides
- **B.** A model that didn't propose the lesson judges each result
- **C.** Hae-won marks these cases again, and code then compares
- **D.** Code compares each result with its mark in the golden set

**4.** A dream proposes this candidate for Haneul Bus.

```text
Lesson:    Messages about a cold bus go to the workshop,
           not to the drivers' office.
Evidence:  9 assignments, all corrected by a manager
Dates:     14 November, 07:10 to 07:45
Bus:       number 4417 on line 12, in all nine
```

What should happen to it? *Choose one.*

- **A.** Send it to Hae-won, who can approve it without the gate
- **B.** Send it to the gate, because nine is more than five
- **C.** Reject it now, and keep the nine records as experience
- **D.** Send it to the gate, with cases from other buses only

**5.** Four models took the qualifying test for the dream of Haneul Bus.

```text
| Model | Score | Cost a month | Runs in |
| --- | --- | --- | --- |
| Byeol | 93 | $9 | South Korea |
| Nabi | 82 | $4 | South Korea |
| Haru | 86 | $2 | Another country |
| Sol | 74 | $1 | South Korea |
```

Which one should run it? *Choose one.*

- **A.** Haru, for $2 a month
- **B.** Byeol, for $9 a month
- **C.** Sol, for $1 a month
- **D.** Nabi, for $4 a month

#### Single questions

**6.** A startup in Quito uses its model provider's own memory. An expert has approved 300 lessons there. In March the startup will change to another provider. The export gives only the text of each lesson, without its source, its date or the approval. The startup's own records of all past assignments are in Neon. What should happen to the lessons? *Choose one.*

- **A.** They are copied as approved, since an expert approved them
- **B.** They stay with the old provider, which is kept for memory
- **C.** They become candidates, linked to their records, for the gate
- **D.** They are left behind, and new dreams find them again

**7.** A startup in Tampere plans the clearing of snow. Its gate has 40 held-out cases, and the expert marked them last month. In the same month, a colleague copied ten of them into the worker's skill as examples. The model Kaste proposes the lessons, and it also judges the plans that are written as free text. Which TWO changes does the gate need? *Choose two.*

- **A.** New cases in the place of the ten that were copied
- **B.** A second marking of all 40 cases by the expert
- **C.** Three votes by Kaste on each plan, not one
- **D.** Another model as the judge of the free text

**8.** A startup's worker serves two dairies. From 60 corrections at Dairy A it learned: "A delivery note without a temperature goes back to the driver." The startup's expert says that this holds at every dairy. Both contracts allow the startup to share general rules, but no records or details of a customer. What has to happen before Dairy B's worker uses the lesson? *Choose one.*

- **A.** Nothing may happen, because a lesson never leaves the company that it came from
- **B.** Dairy B agrees in writing, and then the lesson is copied to its memory
- **C.** The name of Dairy A is removed, and then the lesson is copied to Dairy B
- **D.** The expert approves a general version, and it passes a test on Dairy B's cases

**9.** A startup in Cusco applies for permits to hike. Its approved rule says: "Reserve the date first, then ask for the passport copies." The worker has begun to ask for the copies first. It did so in 30 jobs, nobody corrected it, and the permits came two days sooner. What should happen now? *Choose one.*

- **A.** It becomes a lesson in memory, as 30 jobs without a correction prove it
- **B.** The rule is changed at once, and the expert reads it afterwards
- **C.** The worker goes back to the rule, and the idea is dropped
- **D.** The expert gets it as a draft, and the old rule holds until then

**10.** A startup in Bergen plans meals for care homes. On the held-out cases, the release in use gets 44 of 50 right. With a new candidate lesson it gets 47. The lesson repairs four cases and breaks one. In this case, the guest's file says "nut allergy", and the plan now has an almond cake on Sunday. What should happen to the candidate? *Choose one.*

- **A.** Reject it, and let a later dream find a narrower one
- **B.** Approve it, as three more cases are right than before
- **C.** Approve it for the homes where no guest has a nut allergy
- **D.** Approve it, and add the one case to the worker's prompt

### Answers

<details>
<summary>Open the answers only after you have answered all ten</summary>

**1. C.** A week at Sorae brings about 200 messages and 20 corrections, half of them for one mistake. That is enough to find a lesson with five separate events (constraint 1), so a weekly run has something to read. (A) would read about three corrections each time. No lesson could reach five events in one night. (B) would find more patterns, but a dream may read only one company's records. (D) is right for a customer with very few corrections. Here the same mistakes would go on for five weeks, though one week shows them. *Domain 4, Building Universal AI Applications (4.13 Improving the Worker Safely).* Re-read: [What you will build](#what-you-will-build)

**2. A.** Haneul chooses its cleaning firm again every March, so the lesson may be wrong from then on. A date in the record stops it before it sends work to an old firm. (B) finds the mistake only after the wrong firm has had the work. (C) is careful, but it stops a true lesson in February for no reason. (D) is right for a fact that doesn't change. The approval says that the lesson is true today. *Domain 4, Building Universal AI Applications (4.13 Improving the Worker Safely).* Re-read: [Learn first](#learn-first)

**3. C.** The marks for these two receivers are older than the new division of work, so some of them are wrong now. Only the expert can put them right. After that, code can compare them exactly. (A) makes a judge more steady. But three models that don't know the new division don't know it better than one. (B) is the right second check for free text, where two good answers can look different. This judge doesn't know how the work is divided now. (D) is the right check when the marks are right. Here it would reject a lesson because it follows the new division of work. *Domain 4, Building Universal AI Applications (4.13 Improving the Worker Safely).* Re-read: [What you will build](#what-you-will-build)

**4. C.** Nine messages about one bus on one morning are one broken heater, so this is one event, and the rules ask for five (constraint 1). The records stay, and a later dream can use them. (A) asks the right expert, but no lesson goes around the gate, even a likely one. (B) counts assignments. That is right when each one is a separate event, but here many passengers wrote about the same bus. (D) is a stricter test, but the lesson hasn't yet earned a test. The rules were fixed before the dream. *Domain 4, Building Universal AI Applications (4.13 Improving the Worker Safely).* Re-read: [Build it with Claude Code (or Codex)](#build-it-with-claude-code-or-codex)

**5. D.** The cheapest model that qualifies should run the dream, but it must also be allowed to see the data. Nabi scores above 80 (constraint 2) and runs in South Korea (constraint 3). (A) is the cheapest one that passes the test. But it runs abroad, and the contract doesn't allow that. (B) has the best score, but it costs more than twice as much. The gate tests each lesson later, so a pass is enough here. (C) is allowed and cheap, but its score is below 80. *Domain 4, Building Universal AI Applications (4.13 Improving the Worker Safely).* Re-read: [What you will build](#what-you-will-build)

**6. C.** The records can show where each lesson came from, and the gate shows whether it works with the new model. After that, the lessons are kept in the startup's own tables. (A) is quick, but nobody could say later where a lesson came from or whether it is still true. (B) avoids the move, but the startup would go on renting its memory, and would pay two providers. (D) is right when the lessons are few or old. Here 300 lessons and their evidence would be thrown away. *Domain 4, Building Universal AI Applications (4.13 Improving the Worker Safely).* Re-read: [Key concepts](#key-concepts)

**7. A, D.** The worker has seen the ten cases, so they no longer test anything. And Kaste shouldn't judge its own lessons. (B) is right when the work or the rules have changed since the marking. These marks are a month old. (C) makes the judge more steady, but the author of a lesson would still judge it. *Domain 4, Building Universal AI Applications (4.13 Improving the Worker Safely).* Re-read: [Key concepts](#key-concepts)

**8. D.** Both contracts allow a general rule. It may cross only after a check that no detail of Dairy A is in it, an approval as shared, and a test at Dairy B. (A) is the rule for every lesson that nobody has approved as shared, and for contracts that don't allow it. Here they do. (B) asks the wrong dairy: the lesson comes from the work of Dairy A. (C) takes out a name, but nobody has checked the rest, and nobody has approved it. *Domain 4, Building Universal AI Applications (4.7 Multi-Tenant Data on Neon and Better Auth).* Re-read: [What you will build](#what-you-will-build)

**9. D.** The jobs are good evidence, but only the expert can change an approved rule. Until that happens, the worker follows the rule that counts today. (A) would be right for a habit of one customer that no rule speaks about. A lesson in memory can't overrule an approved rule. (B) saves some days, but the expert may know why the date has to come first. (C) keeps the rule safe, but it throws away what 30 jobs have shown. *Domain 4, Building Universal AI Applications (4.13 Improving the Worker Safely).* Re-read: [What you will build](#what-you-will-build)

**10. A.** The lesson breaks a case that worked, and it is one where a mistake is dangerous. A better average doesn't make up for that. (B) is right when the new mistake does no harm that the old ones didn't do. This one can make a guest very ill. (C) is a narrower lesson, and nobody has tested it. A new guest can also change the list. (D) changes the worker after the test, so nobody has tested what the homes would get. *Domain 4, Building Universal AI Applications (4.13 Improving the Worker Safely).* Re-read: [Learn first](#learn-first)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-43-the-worker-that-learns/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] Experience is recorded for every finished assignment, through your step 31 privacy module, with experience and memory in the canary suite
- [ ] Memory lives in Neon with pgvector, with provenance and scope, outside any model provider
- [ ] Dreaming runs as a Workflow and writes only candidates; a test proves memory is unchanged by a dream
- [ ] `learning-rules.md` was committed before the first dream; the gate uses held-out cases, code checks first and a judge that isn't the author
- [ ] Tenant isolation: a lesson learned from one customer never reaches another's memory or search results, with a test
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** this step's main decision is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the step's main decision is yours, made before your AI argued the other side
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-43-done` and pushed

## References

- [Chapter 36](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-self-improvement-platform/overview/)
- [Lab 36](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-self-improvement-platform/lab/)
- [Neon: pgvector](https://neon.com/docs/extensions/pgvector)

---

← [Step 42: The Founder Operating System](../step-42-the-founder-operating-system/) · [Roadmap](../README.md#roadmap) · [Step 44: Releases and Typed Tools](../step-44-releases-and-typed-tools/) →
