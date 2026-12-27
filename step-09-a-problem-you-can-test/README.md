# Step 9: A Problem You Can Test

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

**6.** A founder says their only competitor is a large software company. Interviews show most owners use a spreadsheet and a part-time bookkeeper. What does the founder's statement miss? *Choose one.*

- **A.** That the software company will soon copy the founder, so the founder should move faster than it can
- **B.** That the software company sells mainly to large firms, so it isn't a competitor for small owners
- **C.** That bookkeepers are customers, not competitors, so the founder should sell to them instead of owners
- **D.** The current alternative, the spreadsheet and bookkeeper, is the real competitor though it isn't software

**7.** Which TWO actions sharpen a problem hypothesis in rounds before interviews? *Choose two.*

- **A.** Replace vague words like "struggle" with numbers a person could report, such as hours or money per month
- **B.** Add more benefits of the solution, so the hypothesis shows why customers will want the product
- **C.** Widen the target group, so that more people fit the hypothesis and the market looks larger
- **D.** Ask the coding agent to argue against the problem, and write down the strongest objection and what would settle it

**8.** Exhibit: a founder's hypothesis table.

| Assumption | Must be true | If false |
| --- | --- | --- |
| Owners spend 6+ hours a month | 6 of 10 report it | Change buyer |
| Owners pay for help today | 4 of 10 pay | ? |
| Owners trust AI with their books | — | — |

What should the founder add? *Choose one.*

- **A.** A fourth assumption about the product's main features, so that the table covers the solution as well as the problem
- **B.** The missing action for the second assumption, and both missing parts for the third, before the interviews
- **C.** Nothing: the first assumption is the only one that interviews can actually test
- **D.** A column for the agent's estimate of how likely each assumption is to be true

**9.** Put these in the order a founder should use: (1) write the riskiest assumptions with thresholds; (2) hold interviews; (3) write the problem hypothesis; (4) sharpen it until a stranger could test it. *Choose one.*

- **A.** 3, 1, 2, 4
- **B.** 1, 3, 4, 2
- **C.** 2, 3, 4, 1
- **D.** 3, 4, 1, 2

**10.** A founder's hypothesis says shop owners "lose money" to late bookkeeping. Which revision is most testable? *Choose one.*

- **A.** "Owners lose an average of $2,000 a year, most of it because their bookkeeping runs weeks behind"
- **B.** "Owners spot cash shortfalls about three weeks late, and paid an overdraft fee in the past six months"
- **C.** "Owners would save money if they had an AI bookkeeper keeping their books up to date every day"
- **D.** "Owners agree that bookkeeping is one of the most frustrating parts of running a small business"

### Answers

<details>
<summary>Open the answers only after you have answered all ten</summary>

**1. D.** If the couriers refuse, there is no business, and the contracts leave this open. One email answers it in a day, before any interview. (A) could end the idea too, and is usually the first thing to test. But it takes weeks of interviews, and they are wasted if the couriers refuse. (B) can be tested on a few forms at home. An owner can't answer it, and a mistake can be repaired. (C) is answered by the couriers' own number: 100 parcels bring about two losses. *Domain 2, Idea Validation and Customer Discovery (2.3 Problem Hypotheses and Markets).* Re-read: [Key concepts](#key-concepts)

**2. A.** Two claims cost 120 pesos, and one of them succeeds. Its fee is 30 percent of the parcel's value, and 30 percent of 400 is 120. (B) is the cost of two claims. It would be enough only if Ximena kept all the money that comes back. (C) is right if every claim succeeds: 30 percent of 200 is 60. Half of them fail. (D) adds the cost of one claim once more. The two claims were already counted. *Domain 2, Idea Validation and Customer Discovery (2.3 Problem Hypotheses and Markets).* Re-read: [What you will build](#what-you-will-build)

**3. A.** Plaza pays its shops without a claim, so they have no problem left. The shops with their own websites have to claim themselves. (B) lose the most parcels, but many of them may sell on Plaza and be paid already. (C) keeps the first version, although most of these shops get their money back already. (D) are the larger group and easy to find in one place, but Plaza already does this work for them. *Domain 2, Idea Validation and Customer Discovery (2.3 Problem Hypotheses and Markets).* Re-read: [Key concepts](#key-concepts)

**4. A.** The statement speaks of a normal month, and December has four times as many parcels. The list makes October as clear as last week. (B) has the same fault, and leaves out a list that anyone can open. (C) is the freshest month, and usually the best one to ask about. Here it would make the problem look larger than it is. (D) covers every month, but nobody remembers single parcels for so long. *Domain 2, Idea Validation and Customer Discovery (2.3 Problem Hypotheses and Markets).* Re-read: [What you will build](#what-you-will-build)

**5. C.** Six owners left a parcel without a claim, and the limit was five (constraint 2). So the problem stands. The fee is now the weakest point, and it needs a test and a limit of its own. (A) mixes the problem with the price. No limit for the fee was written before the interviews, and another fee may work. (B) counts a friendly opinion, and passes over the eight who wouldn't pay this fee. (D) makes sense when the owners don't fit the statement. These ten fit, and the limit was written for ten. *Domain 2, Idea Validation and Customer Discovery (2.3 Problem Hypotheses and Markets).* Re-read: [Key concepts](#key-concepts)

**6. D.** What people do today, including doing nothing, is the competitor the founder must beat. (A) speed doesn't change who the buyer actually uses today; (B) who it sells to matters, but the competitor that counts is what owners use today: the spreadsheet and the bookkeeper; (C) bookkeepers may be either; the point is to count what buyers use now. *Domain 2, Idea Validation and Customer Discovery (2.3 Problem Hypotheses and Markets).* Re-read: [Key concepts](#key-concepts)

**7. A, D.** Numbers a person can report make the hypothesis testable. Hearing the strongest objection early shows what the interviews must test. (B) benefits describe the solution, not the problem being tested; (C) a wider group makes the hypothesis harder to test and the answers more mixed. *Domain 2, Idea Validation and Customer Discovery (2.3 Problem Hypotheses and Markets).* Re-read: [Key concepts](#key-concepts)

**8. B.** Each assumption needs its threshold and its action decided in advance. (A) the table is about the problem's riskiest beliefs, not features; (C) payment and trust can both be tested in interviews; (D) an estimate doesn't replace a threshold and a planned action. *Domain 2, Idea Validation and Customer Discovery (2.3 Problem Hypotheses and Markets).* Re-read: [Key concepts](#key-concepts)

**9. D.** Write the hypothesis, sharpen it, name its riskiest assumptions with thresholds, then interview. (A) sharpening after the interviews means the interviews tested a vague hypothesis; (B) assumptions come from the hypothesis, so they can't be written first; (C) interviewing before writing the hypothesis gives no way to judge the answers. *Domain 2, Idea Validation and Customer Discovery (2.3 Problem Hypotheses and Markets).* Re-read: [Key concepts](#key-concepts)

**10. B.** It names events an owner can confirm or deny from their own recent past. (A) it has a number, but owners can't confirm an average or its cause from their own past; events they lived through can; (C) a prediction about the founder's solution, not the owner's past; (D) agreement is opinion; it says nothing about loss. *Domain 2, Idea Validation and Customer Discovery (2.3 Problem Hypotheses and Markets).* Re-read: [Key concepts](#key-concepts)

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
