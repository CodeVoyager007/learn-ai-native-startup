# Step 15: The Idea Gate

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts your next unfinished step by itself (or type `Teach me step 15` for this one) and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

This is the end of the Idea stage, and its exit test. You put your evidence through four gates: the problem is real and specific; your solution fits the problem you found, not the one you assumed; you have enough signal to build; and a first price could leave a margin. You map them to the playbook's exit questions, then make an honest decision: **proceed**, **pivot**, **start as a service first**, or **park**. Every one of them can pass. The academy grades the quality of your evidence and the honesty of your decision, never whether the idea worked.

> 🚀 **For your venture:** if the owners you met close their books happily with their bank's free tool, the honest answer is "pivot" or "park", and saying so with evidence passes. If they spend a weekend a month on it and would pay a fair price to stop, you proceed, or start by doing the work by hand with AI help while the product is built.

> 🎓 **In a class?** This step is part of **class 9 of 31**. Open the [class 9 workspace](../docs/classes/class-09.md) for the day's plan and prompts. In class: instructions 1 to 4. At home: instructions 5 to 8, the practice questions and `NOTES.md`. Record defence 2 at home, then submit milestone 2. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

**Time:** about 6 hours, plus the defence.

## Learn first

- [*The Founder's Playbook*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup), the Idea stage's exit criteria: a real and specific problem, a solution that addresses what you found, and enough evidence to justify building.
- [Starting an AI-native services firm](https://agentfactory.panaversity.org/from-skills-to-income/starting-an-ai-native-services-firm/). Why starting as a service, with the work done by hand and AI, is often the fastest honest route.
- [The numbers and the risks](https://agentfactory.panaversity.org/from-skills-to-income/the-numbers-and-the-risks/). What has to be true about the numbers before you build.

## Why this step matters

A gate is where a founder stops and asks whether the evidence supports what they are about to do next. Skipping it is how startups spend a year building something nobody needed. The MVP stage costs real money and months of your time; this step is the last cheap moment to change course.

## The four gates

| Gate | Passes when | Evidence from |
| --- | --- | --- |
| **1. The problem is real and specific** | People in your beachhead have it, often, and it costs them time or money, in their own words | Steps 9 and 12 |
| **2. The solution fits the problem you found** | The solution concept answers what interviewees described, not what you assumed before step 12 | Steps 12 and 14 |
| **3. Enough signal to build** | Several people from the beachhead want it enough to act: a pilot agreed, a letter of intent, a referral, time given | Steps 12 and 14 |
| **4. A price that could leave a margin** | A first price, from what buyers spend today, leaves a positive contribution in the cost model | Step 13 |

## The four honest exits

- **Proceed** to the MVP stage.
- **Pivot**: a new problem hypothesis from what you learned, and back to step 9 with it.
- **Start as a service first**: sell the work by hand, with AI help, to the people who want it now, while you build the product in the MVP stage. Often the strongest choice for a services startup.
- **Park**: stop this idea, and continue the academy with a pivot or the default venture, Ledger Desk, saying so in `NOTES.md`.

If one named fact that decides the gate will be known within a few weeks, you may choose no exit yet: write down the question, who answers it and the date on which you will decide.

## What you will learn

- Judge your own evidence against a fixed test
- Tell a signal (someone acted) from a compliment (someone said something nice)
- Make a decision that follows from the evidence, and say what would reverse it
- Defend it in your own words

## What you will build

`venture/docs/idea-gate.md`:

1. **The four gates**, each marked passed, partly passed or not passed, with links to the evidence for and the evidence against.
2. **The playbook's exit questions**, each answered from the gates.
3. **The decision**: proceed, pivot, start as a service first, or park, with the reasons and what evidence would reverse it. If you choose no exit yet: the open question, who answers it and the date on which you will decide.
4. **The final vertical decision**: `vertical-decision.md` updated and marked final, including its entry route (piggyback first or native first) checked against what your interviews found about the systems buyers run.
5. **One thing Claude found that you had missed.**

Improved in Dr. Gilsdorf rounds, then reviewed by a second AI. Plus **Defence 2**, recorded.

## Key concepts

- **Exit test**: The fixed test a stage must pass before the next begins.
- **Signal**: Someone acted (agreed to a pilot, signed a letter of intent, referred a friend, gave you their time).
- **Compliment**: Someone said something kind. Not evidence.
- **Honest exit**: A pivot, a service-first start or a park, argued from the evidence. It passes.

## Outline

1. Gather the evidence
2. Four gates
3. The exit questions
4. The decision
5. A second opinion
6. Defence 2

## Prerequisites

- [Step 14](../step-14-the-prototype-as-a-prop/), and all your interviews from [step 12](../step-12-talk-to-real-people/)

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** This is a milestone step: a second AI reviews the gate document after you write your decision.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it argues the gate both ways. As your **developer**, it has no code to write in this step. As your **domain expert**, it checks whether your evidence would convince a professional in the field. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 15, and write your "Done when" sentence at the top of `step-15-the-idea-gate/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-15-the-idea-gate/README.md, venture/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Put the evidence through the gates.**

```text
Read everything in venture/docs/ and venture/evidence/. Create venture/docs/idea-gate.md with the five sections in this step's README. For each of the four gates, list the evidence for and against with links to the files, and propose passed, partly passed or not passed, citing the evidence. Count only actions as signals, not compliments, and tell me which of my "signals" are compliments. Don't propose a decision yet.
```

**3. Argue it both ways.**

```text
Make the strongest case for each of the four exits (proceed, pivot, start as a service first, park), from my evidence only. Then tell me which you think the evidence supports and why, and one thing in my evidence that I seem to have missed or underweighted. I'll decide.
```

**4. Decide and improve.** Write the decision yourself in section 3, with what evidence would reverse it. Then:

```text
Grade idea-gate.md out of 10 in three areas: the evidence is real and linked, the evidence against is weighed fairly, and the decision follows from the evidence. Give evidence for each grade and improve it for at most three rounds. Don't change my decision; if you think it doesn't follow from the evidence, say so plainly.
```

**5. A second opinion.** Give `idea-gate.md` and the evidence folder (it holds no personal details) to a second AI, as the [method](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) describes, without Claude's grades. Paste its review back and let Claude weigh it.

**6. Record Defence 2.** Up to five minutes, in your own words (see [SUBMITTING.md, section 10](../SUBMITTING.md#10-defend-your-project)): the evidence for and against, your decision, the strongest argument against it, and one thing you changed because of it. Put the link at the top of `NOTES.md`.

**7. Talk it through with your co-founder.** Face the gate's hardest questions first. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
Be the investor at my Idea gate. Ask me the hardest question for each of the four gates, and judge each answer only on the evidence I link. Then tell me whether you would proceed, pivot, start as a service first or park, and why, and whether my written decision holds. Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md.
```

**8. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let Claude improve the work in rounds. Then, in GitHub Desktop, read the whole diff (no secrets, no personal details, no customer data), commit it as `step-15: <what you did>`, tag it `step-15-done` in **History**, and click **Push origin**. Make sure the defence link is at the top of `NOTES.md` before you tag.

## Testing targets

- Each gate is marked with linked evidence for and against
- The decision states what would reverse it

## Practice questions

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-15.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Eleven questions written like the exam's, each at another startup's moment of decision. The first five are on one shared case: read the case, and look for the fact or the constraint that decides each question. The other six stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 15` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: The missing chimney papers

> Halina and Kuba want to build an AI Worker for people who manage the city's blocks of flats in Łódź. Every chimney is inspected once a year, and the sweep must then send the papers. Often nothing comes, and the manager writes and calls for weeks. Eleven city managers described this work, which takes two to four days a month.
>
> The worker would write to the sweeps and follow each paper. All eleven managers keep rents and repairs in the same program, Domek. It has a busy app store, and an API for rents and repairs only. The chimney papers come by email, and managers keep them in folders.
>
> The head of a hotel group has signed a letter of intent, in case papers go missing one day. Today the hotels pay their sweeps for every paper that comes on time, and none is missing.
>
> **Constraints**
>
> 1. City managers may not sign anything with a new supplier before the council's vote in March. The founders' gate is in January.
> 2. The sweeps answer only letters from the manager's own mailbox. The city lets checked software use it, but no person from outside.
> 3. The national building register holds only blocks built after 2015. All the city's blocks are older.

**1.** Three city managers each spent a day with Halina to sort last year's papers. Two brought a colleague to her. None has signed. How should the founders mark gate 3, enough signal to build? *Choose one.*

- **A.** Passed, as managers have acted in the ways open to them
- **B.** Not passed, as a day of help is a kind of compliment
- **C.** Not passed, until at least one of them signs for a pilot
- **D.** Partly passed, as only the hotels have signed so far

**2.** Suppose that all four gates pass. Which exit should the founders choose? *Choose one.*

- **A.** Proceed, with Kuba answering from the mailbox at the start
- **B.** Proceed, with software that works in the manager's mailbox
- **C.** Start as a service, with the hotels as first customer
- **D.** Start as a service, with Kuba writing to the chimney sweeps

**3.** On the day of the gate, a newspaper reports a new rule. From next year, chimney sweeps must send their papers straight to the national register, for every block in it. What should the gate document do? *Choose one.*

- **A.** Delay the decision, until the new rule has started to work
- **B.** Keep the decision, but build for the national register first
- **C.** Keep the decision, and say why the news leaves it as it is
- **D.** Mark gate 1 as failed, and look for another problem to solve

**4.** The vertical decision becomes final at this gate. Which entry route should it name for the city's managers? *Choose one.*

- **A.** Piggyback first, through the national register's data
- **B.** Native first, with a new program for rents and repairs
- **C.** Native first, with the founders' own record of papers
- **D.** Piggyback first, as an app in the store of Domek

**5.** How should the gate document count the letter of intent from the hotels? *Choose one.*

- **A.** As the strongest signal so far, since the letter carries a signature
- **B.** As no support for the gates, since the hotels lack the problem
- **C.** As a reason to choose hotels, since they can sign before March
- **D.** As a compliment, since a letter of intent brings in no money yet

#### Single questions

**6.** A founder tested an AI Worker for dentists' insurance claims. In ten interviews, claims took an hour a week, and nobody minded. But eight dentists said, without being asked, that ordering materials costs them two days a month. The founder had no question about ordering, and doesn't know how it works today. Which exit fits? *Choose one.*

- **A.** Proceed with ordering, as eight of ten named it
- **B.** Pivot to ordering, with a new problem hypothesis
- **C.** Start as a service, and do the claims by hand
- **D.** Park the idea, as claims are too small a problem

**7.** A founder first planned a route planner for plumbers. After the interviews, the concept became a check of parts before each trip. At the Idea gate, the founder collects evidence for gate 2, that the solution fits the problem that was found. Which TWO pieces belong there? *Choose two.*

- **A.** Two plumbers have signed to pay for a pilot of the first version
- **B.** Nine of ten had driven twice for lack of a part, and the check would prevent that
- **C.** Three asked if the product could write invoices too
- **D.** Four of five used the check on a made-up job, and packed the part

**8.** A founder's interviews show a costly problem, and two pilots are agreed. In the cost model, a job at the first price leaves $3. Review was timed at 12 minutes on average in 20 trial jobs, and each minute costs $1. How should the gate document treat gate 4, a price that could leave a margin? *Choose one.*

- **A.** Not passed, as a few slow reviews could lose money
- **B.** Passed, with nothing to add, as the margin is above zero
- **C.** Partly passed, until a year of real jobs has been measured
- **D.** Passed, and more than 15 minutes of review would reverse it

**9.** A founder has passed the Idea gate and has no customer yet. A larger rival uses the same AI model and has just hired two experts in the field. A partner asks what will protect the company. What should the founder write in the plan? *Choose one.*

- **A.** The founder's expert, whose rules no rival has
- **B.** The corrections from its customers' work, still to come
- **C.** The speed of a small team, which ships before the rival can
- **D.** The prompts and the workflow, which will be kept secret

**10.** Before ten interviews, a founder wrote: "Stop if fewer than 4 of 10 pay for this work today." Two pay. Then the tracker shows that six of the ten clubs have no paid treasurer. The target profile, written before the interviews, asks for clubs that have one. What should the founder do? *Choose one.*

- **A.** Stop, as two is below the limit that was set
- **B.** Count two of four, and mark the test as passed
- **C.** Keep the limit, and replace the six clubs
- **D.** Lower the limit to two, and log the reason for it

**11.** Put these in order for an Idea gate: (1) make the final decision: proceed, pivot, service first or park; (2) map the evidence to the four gates; (3) let the agent make the strongest case against proceeding; (4) record the decision and its evidence. *Choose one.*

- **A.** 1, 2, 3, 4
- **B.** 2, 1, 3, 4
- **C.** 2, 3, 1, 4
- **D.** 3, 2, 4, 1

### Answers

<details>
<summary>Open the answers only after you have answered all eleven</summary>

**1. A.** Time given and a referral are actions, and the gate counts them. A signature isn't possible before March (constraint 1), so its absence says nothing. (B) mixes up words and deeds. A manager's working day costs something. (C) asks for the strongest signal, and is right when managers are free to sign but put it off. Here nobody may sign yet. (D) gives weight to a buyer outside the group that the gate is about. *Domain 2, Idea Validation and Customer Discovery (2.5 Gate Decisions from Evidence).* Re-read: [The four gates](#the-four-gates)

**2. B.** The sweeps answer only that mailbox, and only software may use it (constraint 2). So the founders can't do this work by hand first. (A) puts an outside person in the mailbox, which the city forbids. (C) needs a customer with the problem, and the hotels get every paper on time. (D) is often the best start, as it earns trust and money before the product exists. But the sweeps wouldn't answer Kuba. *Domain 2, Idea Validation and Customer Discovery (2.5 Gate Decisions from Evidence).* Re-read: [The four honest exits](#the-four-honest-exits)

**3. C.** The city's blocks aren't in the register (constraint 3), so their papers will still be missing. The document should show that the founders weighed this. (A) waits for something that can't change the result for these managers. (B) serves newer blocks, which the city's managers don't have. (D) would be the honest answer if the rule covered these blocks, as the pain would soon end. *Domain 2, Idea Validation and Customer Discovery (2.5 Gate Decisions from Evidence).* Re-read: [What you will build](#what-you-will-build)

**4. C.** The work lives in emails and folders, and no program holds it. So there is nothing to work inside, and the founders keep the record themselves. (A) leans on a register that has none of the city's blocks. (B) replaces a program that managers haven't complained about. (D) looks ideal, with one program, an API and a store. But Domek holds not one chimney paper, and its API gives an app no place for them. *Domain 3, Market Entry and Defensibility (3.1 Market Entry with the PPP Strategy).* Re-read: [Step 7, What you will build](../step-07-choose-your-vertical/#what-you-will-build)

**5. B.** The gates ask if people with this problem want it solved. The hotels get every paper on time, so their letter can't show that. (A) is how a signed letter normally counts, when it comes from a buyer in the target group with the problem. (C) follows the easy signature to a group where the worker would have nothing to do. (D) is too hard on the letter. A signature is an action, but it comes from the wrong buyer. *Domain 2, Idea Validation and Customer Discovery (2.5 Gate Decisions from Evidence).* Re-read: [The four gates](#the-four-gates)

**6. B.** The evidence points to another problem, and so far it is only a hint. A pivot goes back to step 9 with it. (A) is tempting with eight voices, but nobody was asked how ordering works, what it costs or what was tried. (C) is a strong start when people want the work done now. Here nobody minds the claims. (D) is right when the interviews show no better problem. These did. *Domain 2, Idea Validation and Customer Discovery (2.5 Gate Decisions from Evidence).* Re-read: [The four honest exits](#the-four-honest-exits)

**7. B, D.** The first links the concept to the problem that was found, and the second shows the check at work. (A) is strong evidence, but for gate 3, enough signal to build. (C) shows another wish. It says nothing about the check of parts. *Domain 2, Idea Validation and Customer Discovery (2.5 Gate Decisions from Evidence).* Re-read: [The four gates](#the-four-gates)

**8. D.** The gate asks for a positive contribution on paper, and there is one, from a measured time. The $3 are gone when review takes 3 minutes more, so the document names that number. (A) is right when the average job loses money. Here a slow job is covered by quicker ones. (B) hides how thin the margin is. (C) asks for proof that only the next stage can bring. *Domain 2, Idea Validation and Customer Discovery (2.5 Gate Decisions from Evidence).* Re-read: [The four gates](#the-four-gates)

**9. B.** What reviewers correct in real jobs can't be bought or copied. It doesn't exist yet, and the plan says so. (A) would count for more if the rival had no experts. It has just hired two. (C) helps in the first months, but a rival with more people can catch up. (D) keeps little safe, because a rival with the same model can write prompts of its own. *Domain 3, Market Entry and Defensibility (3.2 The Moat).* Re-read: [Key concepts](#key-concepts)

**10. C.** Only four of the ten can say anything about this test, so it hasn't been held yet. The limit and the profile stay as they were written. The new six come from the profile. (A) is right when all ten fit the profile. (B) turns four talks into a result that was planned for ten. (D) changes the limit after seeing the result, and then the test measures nothing. *Domain 2, Idea Validation and Customer Discovery (2.5 Gate Decisions from Evidence).* Re-read: [Key concepts](#key-concepts)

**11. C.** Map the evidence, hear the strongest case against, decide, then record the decision. (A) deciding before mapping the evidence makes the gate a formality; (B) hearing the case against after deciding comes too late to change the decision; (D) recording before deciding has nothing to record. *Domain 2, Idea Validation and Customer Discovery (2.5 Gate Decisions from Evidence).* Re-read: [Key concepts](#key-concepts)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-15-the-idea-gate/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] `idea-gate.md` has the four gates with linked evidence, the exit questions, the decision and what would reverse it (or the open question, who answers it and the date on which you will decide)
- [ ] `vertical-decision.md` is marked final, and the decision log has the gate decision
- [ ] A second AI reviewed the gate document, and `NOTES.md` says what you changed
- [ ] If you pivoted or parked, `NOTES.md` says how you continue (a new hypothesis from step 9, or the default venture)
- [ ] Defence 2 recorded and linked at the top of `NOTES.md`
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** this step's main decision is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the step's main decision is yours, made after your AI argued every exit and before the second AI's review
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-15-done` and pushed

## References

- [*The Founder's Playbook*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup)
- [Starting an AI-native services firm](https://agentfactory.panaversity.org/from-skills-to-income/starting-an-ai-native-services-firm/)

---

← [Step 14: The Prototype as a Prop](../step-14-the-prototype-as-a-prop/) · [Roadmap](../README.md#roadmap) · [Step 16: Choose the Foundation](../step-16-choose-the-foundation/) →
