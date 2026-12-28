# Step 9: A Problem You Can Test

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts your next unfinished step by itself (or type `Teach me step 09` for this one) and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

A startup idea is a guess about someone else's problem. In this step you write that guess so it can be proved wrong: who has the problem, how often, how badly in time or money, and what they do about it today. You sharpen it with Claude, in rounds, until a stranger could test it. Then you name the three assumptions your idea depends on most, what would have to be true for each, and what you will do if one turns out false. Claude argues against the problem before you move on.

> 🚀 **For your venture:** "Small businesses hate bookkeeping" can't be tested. "Owners of independent shops with one to three outlets spend six to ten hours a month on their books, pay a part-time bookkeeper or fall months behind, and find out about cash problems too late" can, and step 12 will.

> 🎓 **In a class?** This step is part of **class 6 of 31**, with step 10. Open the [class 6 workspace](../docs/classes/class-06.md) for the day's plan and prompts. In class: instructions 1 to 4. At home: instructions 5 to 7, the practice questions and `NOTES.md`. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

**Time:** about 3 hours.

## Learn first

- [*The Founder's Playbook*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup), the Idea stage: its goal, its exit criteria, and what it says about defining and pressure-testing a problem hypothesis.
- [Starting an AI-native services firm](https://agentfactory.panaversity.org/from-skills-to-income/starting-an-ai-native-services-firm/). How a services firm states the problem it solves for its clients.

## Why this step matters

The playbook's main point is that the hard part is no longer building, it is choosing what to build. A problem statement you can test is the first tool for choosing: it tells you whom to interview, what to listen for, and what result would make you stop. A statement that can't be wrong can't guide you.

## The trap to avoid

Mistaking building for validating. With Claude Code (or Codex) you could have a working demo by tonight, and it would feel like progress. It proves only that you can build it, not that anyone needs it. In the Idea stage, a conversation with a stranger beats a feature.

## What you will learn

- Write a problem statement that names who, how often, how badly and what they do now
- Sharpen it in rounds until it can be proved wrong
- Find the three assumptions your idea depends on most
- Decide in advance what result would change your mind

## What you will build

`venture/docs/problem.md`:

1. **The problem statement**: who has it, how often, how badly (in hours or money), and what they do about it now. Every word should be testable.
2. **Version history**: each round's version and what changed, so a reader sees how it sharpened.
3. **The three riskiest assumptions**, each with what would have to be true, how step 12's interviews will test it, and what you will do if it is false.
4. **The case against**: Claude's devil's-advocate argument, and what you changed because of it.

## Key concepts

- **Problem hypothesis**: A guess about someone's problem, written so it can be proved wrong.
- **Current alternative**: What people do about the problem today, including doing nothing. It is your real competitor.
- **Riskiest assumption**: The belief that, if false, ends the idea.
- **Kill criterion**: A result, decided in advance, that would make you change course.

## Outline

1. Who, how often, how badly, what now
2. Rounds of sharpening
3. The three riskiest assumptions
4. What would change your mind
5. The case against

## Prerequisites

- [Step 8](../step-08-the-founding-pair/)

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** Here the Gilsdorf rounds sharpen a statement, not code.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it pushes back where your problem statement is vague. As your **developer**, it has no code to write yet. As your **domain expert**, it tells you how people in the field describe this problem, and which words they would never use. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 9, and write your "Done when" sentence at the top of `step-09-a-problem-you-can-test/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-09-a-problem-you-can-test/README.md, venture/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Write the first version yourself.** Write the problem statement in four sentences, by hand, before you ask Claude anything.

**3. Sharpen it in rounds.**

```text
Here is my problem statement: [paste]. Create venture/docs/problem.md with it as version 1. Grade it out of 10 on one question: could a stranger test it and prove it wrong? For each part (who, how often, how badly, what they do now), say what is vague and ask me one question to make it specific. Write each improved version below the last, with what changed, for at most four rounds. Don't add facts I haven't given you.
```

**4. Find the riskiest assumptions.**

```text
List every assumption my idea depends on, from the problem statement, venture/docs/vertical-decision.md and the expert's rules in venture/ksor/knowledge/rules/. Then help me pick the three that would end the idea if false. For each, write what would have to be true, the interview question that would test it (about the last time it happened, never about the future), and what I will do if it is false. Add them to problem.md.
```

**5. Hear the case against.**

```text
Act as a devil's advocate who believes this problem isn't worth solving. Make the strongest case: the problem is rare, mild, already solved well enough, or felt by people who won't pay. Then help me write, in problem.md, what I changed because of your argument and what I chose not to change, and why.
```

**6. Talk it through with your co-founder.** Try to prove your problem wrong. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
Challenge my problem hypothesis like a co-founder who wants it to be wrong. Ask me what would make it false, which assumption I'm most afraid to test, and who I'd be uncomfortable asking. Then help me rank the riskiest assumptions by what it would cost us to be wrong. Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md.
```

**7. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let Claude improve the work in rounds. Then, in GitHub Desktop, read the whole diff (no secrets, no personal details, no customer data), commit it as `step-09: <what you did>`, tag it `step-09-done` in **History**, and click **Push origin**.

## Testing targets

- The final statement names who, how often, how badly and what they do now, each testable
- Each riskiest assumption has an interview question about the last time, and a kill criterion

## Practice questions

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-09.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Ten questions written like the exam's, each at another startup's moment of decision. The first five are on one shared case: read the case, and look for the fact or the constraint that decides each question. The other five stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 9` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: Lost parcels in Guadalajara

> Ximena wants to get money back for small online shops. When a courier loses a parcel, the shop can claim its value. Ximena's first problem statement says: "Owners who send 100 to 500 parcels a month don't claim for most of the lost ones, because one claim takes an hour."
>
> The two couriers publish that they lose 2 parcels in 100. Their contracts don't say if another company may make a shop's claims, but both answer such questions by email within a day. An owner can open the parcel list of any past month on the courier's site.
>
> Most of these shops sell on Plaza, a marketplace that finds each lost parcel and pays the shop by itself. The rest sell on their own websites. In December, shops send four times as many parcels as in other months.
>
> An AI Worker would make the claims. One claim costs Ximena 60 pesos, and about half of all claims succeed.
>
> **Constraints**
>
> 1. Ximena's fee is 30 percent of the money that comes back. A claim that fails brings nothing.
> 2. Ximena wrote before the first interview: "If fewer than 5 of 10 owners left a lost parcel without a claim in the month I ask about, I change the problem."

**1.** It is December. Which assumption should Ximena test first? *Choose one.*

- **A.** That owners leave many lost parcels without a claim
- **B.** That an AI Worker can fill in a claim without mistakes
- **C.** That shops of this size lose a parcel in most months
- **D.** That couriers accept a claim from another company

**2.** Ximena wants to say how large the loss must be. From which average value of a parcel does the fee cover the cost of the claims? *Choose one.*

- **A.** 400 pesos
- **B.** 120 pesos
- **C.** 200 pesos
- **D.** 460 pesos

**3.** Claude argues that the problem is already solved for many of these shops. Which shops should the next version of the statement name? *Choose one.*

- **A.** The shops that sell on their own websites
- **B.** The shops that send the most parcels a month
- **C.** All the shops that send 100 to 500 parcels
- **D.** The shops that sell on Plaza's marketplace

**4.** The interviews take place in January. For which month should Ximena ask about lost parcels and claims? *Choose one.*

- **A.** For October, read from the courier's list
- **B.** For December, as the owner remembers it
- **C.** For December, read from the courier's list
- **D.** For the whole year, as the owner remembers it

**5.** Ten interviews are done. All ten owners fit the newest problem statement.

```text
Left a lost parcel without a claim that month    6 of 10
Would pay 30 percent of what comes back          2 of 10
Like the idea of an AI Worker for claims         9 of 10
```

What should Ximena do now? *Choose one.*

- **A.** Change the problem, as only two would pay
- **B.** Keep the problem and the fee, as nine like the idea
- **C.** Keep the problem, and plan a test of the fee
- **D.** Interview ten more owners before any decision

#### Single questions

**6.** A founder in Quito asks ten small hotels about lost towels. Eight know the problem well. It costs each of them about 15 dollars a month, and they do nothing about it. The founder's service can't be offered for less than 40 dollars a month. What should the founder do? *Choose one.*

- **A.** Go on, because eight of ten hotels know the problem
- **B.** Show the hotels what the towels cost them in a year
- **C.** Ask ten more hotels, as ten answers are not many
- **D.** Look for a bigger problem than this one

**7.** A founder in Kochi has written: "Spice exporters with up to 20 staff lose a lot of time on customs papers." The interviews start in a week. Which TWO changes make this sentence easier to prove wrong? *Choose two.*

- **A.** Say which of the papers an AI could write
- **B.** Say how many hours a month the papers take
- **C.** Say how they get the papers done today
- **D.** Say how fast the export of spices is growing

**8.** A founder in Aarhus wants to plan shifts for bakeries. This is the plan for ten interviews.

```text
Owners ...                 True if                 If false
plan 3+ hours a week       6 of 10 say so          change the buyer
pay for help today         4 of 10 show a bill     change the problem
want changes by phone      some of them say so     leave out the phone
```

Which part has to change before the first interview? *Choose one.*

- **A.** The limit in the third row
- **B.** The limit in the first row
- **C.** The proof in the second row
- **D.** The action in the third row

**9.** A founder in Windhoek had three talks with farmers at a fair, and now wants to test the idea properly. Claude's objections usually change whom a statement names. Put the next steps in the best order: (1) set the limits for the riskiest assumptions; (2) interview ten farmers; (3) write a first problem statement from the three talks; (4) let Claude argue against the statement, and sharpen it. *Choose one.*

- **A.** 3, 1, 4, 2
- **B.** 3, 4, 1, 2
- **C.** 1, 3, 4, 2
- **D.** 3, 4, 2, 1

**10.** A startup in Utrecht wants to call back patients for animal doctors. Its plan works only if at least half of the practices miss five or more calls a week. Every practice has a phone system that lists missed calls. The founder can visit ten practices. Which limit should the founder write down before the visits? *Choose one.*

- **A.** 5 of 10 owners say that they miss too many calls
- **B.** The ten lists show five missed calls on average
- **C.** 5 of 10 lists show five or more missed calls
- **D.** 2 of 10 lists show ten or more missed calls

### Answers

<details>
<summary>Open the answers only after you have answered all ten</summary>

**1. D.** If the couriers refuse, there is no business, and the contracts leave this open. One email answers it in a day, before any interview. (A) could end the idea too, and is usually the first thing to test. But it takes weeks of interviews, and they are wasted if the couriers refuse. (B) can be tested on a few forms at home. An owner can't answer it, and a mistake can be repaired. (C) is answered by the couriers' own number: 100 parcels bring about two losses. *Domain 2, Idea Validation and Customer Discovery (2.3 Problem Hypotheses and Markets).* Re-read: [Key concepts](#key-concepts)

**2. A.** Two claims cost 120 pesos, and one of them succeeds. Its fee is 30 percent of the parcel's value, and 30 percent of 400 is 120. (B) is the cost of two claims. It would be enough only if Ximena kept all the money that comes back. (C) is right if every claim succeeds: 30 percent of 200 is 60. Half of them fail. (D) adds the cost of one claim once more. The two claims were already counted. *Domain 2, Idea Validation and Customer Discovery (2.3 Problem Hypotheses and Markets).* Re-read: [What you will build](#what-you-will-build)

**3. A.** Plaza pays its shops without a claim, so they have no problem left. The shops with their own websites have to claim themselves. (B) lose the most parcels, but many of them may sell on Plaza and be paid already. (C) keeps the first version, although most of these shops get their money back already. (D) are the larger group and easy to find in one place, but Plaza already does this work for them. *Domain 2, Idea Validation and Customer Discovery (2.3 Problem Hypotheses and Markets).* Re-read: [Key concepts](#key-concepts)

**4. A.** The statement speaks of a normal month, and December has four times as many parcels. The list makes October as clear as last week. (B) has the same fault, and leaves out a list that anyone can open. (C) is the freshest month, and usually the best one to ask about. Here it would make the problem look larger than it is. (D) covers every month, but nobody remembers single parcels for so long. *Domain 2, Idea Validation and Customer Discovery (2.3 Problem Hypotheses and Markets).* Re-read: [What you will build](#what-you-will-build)

**5. C.** Six owners left a parcel without a claim, and the limit was five (constraint 2). So the problem stands. The fee is now the weakest point, and it needs a test and a limit of its own. (A) mixes the problem with the price. No limit for the fee was written before the interviews, and another fee may work. (B) counts a friendly opinion, and passes over the eight who wouldn't pay this fee. (D) makes sense when the owners don't fit the statement. These ten fit, and the limit was written for ten. *Domain 2, Idea Validation and Customer Discovery (2.3 Problem Hypotheses and Markets).* Re-read: [Key concepts](#key-concepts)

**6. D.** What people do today is the real competitor, and here it is doing nothing, for 15 dollars. A service for 40 dollars can't beat that. (A) takes knowing for needing. The hotels know it, and have decided to live with it. (B) helps when buyers don't see a large loss. Here even a full year costs less than five months of the service. (C) is right when the answers don't agree. These do, and the numbers leave no room. *Domain 2, Idea Validation and Customer Discovery (2.3 Problem Hypotheses and Markets).* Re-read: [Key concepts](#key-concepts)

**7. B, C.** "A lot of time" fits every answer, but a number can turn out wrong. What they do today can be checked with each exporter, and it shows what the founder has to beat. (A) describes the solution. The interviews test if the problem is there. (D) belongs in the market section. It can be true while no exporter has this problem. *Domain 2, Idea Validation and Customer Discovery (2.3 Problem Hypotheses and Markets).* Re-read: [What you will build](#what-you-will-build)

**8. A.** "Some" is true with one bakery and with nine, so this row can never come out false. The other two can. (B) is a choice that the founder can defend. What counts is that it is a number, written before the talks. (C) asks for more than words, and a bill is better proof than an opinion. (D) is clear: the founder knows what to leave out. *Domain 2, Idea Validation and Customer Discovery (2.3 Problem Hypotheses and Markets).* Re-read: [Key concepts](#key-concepts)

**9. B.** The statement has to be stable before it gets limits, and the limits have to be there before the first interview. (A) sets limits for a group that will probably change in the next step, so they have to be written twice. (C) sets limits before there is a statement, so nobody knows which assumptions carry it. (D) writes the limits when the answers are known, and then any result can look good. *Domain 2, Idea Validation and Customer Discovery (2.3 Problem Hypotheses and Markets).* Re-read: [Build it with Claude Code (or Codex)](#build-it-with-claude-code-or-codex)

**10. C.** The limit says exactly what the plan needs, half of the practices with five calls, and it is read from a list and not from memory. (A) is useful when there is no list. Here an opinion would replace a number that can be read. (B) can be reached by one very large practice, while nine others miss almost none. (D) finds a few bad cases, but the plan needs half of all practices. *Domain 2, Idea Validation and Customer Discovery (2.3 Problem Hypotheses and Markets).* Re-read: [Key concepts](#key-concepts)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-09-a-problem-you-can-test/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] `problem.md` shows each version of the statement and what changed
- [ ] Three riskiest assumptions, each with a test and a kill criterion
- [ ] A devil's-advocate round is committed beside the statement: Claude's case against the problem, and what you changed because of it
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** this step's main decision is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the step's main decision is yours, made before your AI argued the other side
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-09-done` and pushed

## References

- [*The Founder's Playbook*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup)
- [Starting an AI-native services firm](https://agentfactory.panaversity.org/from-skills-to-income/starting-an-ai-native-services-firm/)

---

← [Step 8: The Founding Pair](../step-08-the-founding-pair/) · [Roadmap](../README.md#roadmap) · [Step 10: Market and Competitors](../step-10-market-and-competitors/) →
