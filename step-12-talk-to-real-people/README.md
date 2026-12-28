# Step 12: Talk to Real People

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts your next unfinished step by itself (or type `Teach me step 12` for this one) and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

This is the step that separates founders from people with ideas. You hold at least ten real interviews with people from your target profile, keep anonymized notes, and debrief each one the same day: what confirmed your hypothesis, what challenged it, what surprised you. After every five, you write a synthesis with two lists, the evidence for and the evidence against, and ask Claude whether any imbalance reflects the data or your hopes.

> 🚀 **For your venture:** ten shop owners and bookkeepers, each telling you about the last month they closed. Some will tell you the problem is real and painful. Some will tell you they solved it years ago. Both are worth hearing.

> 🎓 **In a class?** This step is part of **class 7 of 31**, with step 11. Open the [class 7 workspace](../docs/classes/class-07.md) for the day's plan and prompts. In class: instruction 4 (second meeting). At home: instructions 1 to 3 (the interviews, between the two meetings), then instructions 5 to 7, the practice questions and `NOTES.md`. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

**Time:** about 15 hours of work, spread over two to six weeks of waiting for people's calendars.

## Learn first

- [*The Founder's Playbook*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup), the Idea stage: post-interview analysis, and keeping both lists honest.
- [docs/privacy-and-evidence.md](../docs/privacy-and-evidence.md). What you may keep, where, and for how long.

## Why this step matters

Everything you decide at the Idea gate (step 15) rests on these conversations. Real interviews are the evidence a grader, a partner and an investor will trust, and the evidence that will most often surprise you. A founder who has heard ten people describe the problem in their own words writes a better product, a better price and a better pitch than one who hasn't.

## The trap to avoid

Hearing what you hope. It is easy to remember the owner who said "I'd pay for that tomorrow" and forget the three who shrugged. Write the evidence against with the same care as the evidence for, and let Claude check the balance. And never invent an interview: a fabricated interview fails the step outright, and the academy grades the honesty of your evidence, not whether your idea worked.

## What you will learn

- Hold an interview that gets stories, not opinions
- Take notes that are useful and anonymized
- Debrief the same day, with your step 4 skill
- Synthesize evidence for and against, every five interviews
- Notice when you are hearing what you hope

## What you will build

- At least **ten real interviews** with people from your target profile (five is the floor for a pass, with the reason you couldn't reach ten in `NOTES.md`).
- `venture/evidence/interviews/INT-01.md` to `INT-10.md`: anonymized notes (role, segment, company size band, date; never a name or company name), short quotes, and the debrief from your `interview-debrief` skill.
- `venture/evidence/interviews/synthesis-1.md` and `synthesis-2.md`, after every five: evidence for, evidence against, patterns by segment, and Claude's check on the balance.
- The tracker, updated after each conversation.

Recordings and raw notes with any identifying detail stay **outside the repo**. A grader may ask to see one interview's consent and raw notes privately, on a call.

## Key concepts

- **Debrief**: A short write-up the same day: confirmed, challenged, surprised.
- **Synthesis**: The pattern across interviews, with evidence for and against side by side.
- **Disconfirming evidence**: What your interviewees said that cuts against your hypothesis.
- **Segment**: A group within your target profile that may answer differently.

## Outline

1. Before each interview
2. In the conversation
3. Notes that are useful and anonymous
4. The same-day debrief
5. Every five: evidence for and against
6. Hope or data?

## Prerequisites

- [Step 11](../step-11-plan-customer-discovery/)

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** Claude helps you prepare and analyse. The interviews are yours alone.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks what surprised you after each interview. As your **developer**, it keeps the tracker and the synthesis tidy. As your **domain expert**, it helps you understand the terms and workflows people mention, which you then check with them. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 12, and write your "Done when" sentence at the top of `step-12-talk-to-real-people/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-12-talk-to-real-people/README.md, venture/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Prepare.** Send your outreach and book the conversations. Before each one, read your guide and consent script. While you wait for replies, you may start step 13 or 14, but you may not pass step 15 until your interviews are in.

**3. Debrief each interview the same day.** Write your raw notes outside the repo. Then:

```text
Here are my notes from today's interview, already anonymized (role, segment, size band, date, no names or company names): [paste]. Check them again for anything that could identify the person or their company and flag it. Then use the interview-debrief skill to write venture/evidence/interviews/INT-NN.md, and update the row in venture/evidence/discovery-tracker.csv. Quote only short phrases, exactly as I wrote them. Don't add anything I didn't write.
```

**4. Synthesize every five.**

```text
Read INT-01 to INT-05 in venture/evidence/interviews/ and venture/docs/problem.md. Write synthesis-1.md with two lists, evidence for and evidence against each of my three riskiest assumptions, each point linked to the interviews it comes from, and any pattern by segment. Then check the balance: if one list is much longer, say whether that reflects what people said or what I chose to write down, citing the notes. Tell me what to ask differently in the next five.
```

**5. After ten, update the problem.**

```text
Read both syntheses. Tell me, with links to the evidence, which parts of venture/docs/problem.md the interviews support, which they contradict, and what I didn't expect. Suggest a version of the problem statement that fits the evidence, and add it to problem.md as a new version only if I agree.
```

**6. Talk it through with your co-founder.** Debrief with someone who wasn't in the room. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
Debrief this batch of interviews with me as a co-founder who wasn't there, from the anonymized notes only. Ask me what surprised me, what I'm tempted to ignore, and what I would need to hear to change my mind. Point out anywhere I'm quoting my hopes rather than what was said. Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md.
```

**7. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let Claude improve the work in rounds. Then, in GitHub Desktop, read the whole diff (no secrets, no personal details, no customer data), commit it as `step-12: <what you did>`, tag it `step-12-done` in **History**, and click **Push origin**.

## Testing targets

- At least ten anonymized interviews (five is the floor, with a reason), each with a same-day debrief
- Two syntheses, each with evidence for and against linked to the interviews

## Practice questions

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-12.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Ten questions written like the exam's, each at another startup's moment of decision. The first five are on one shared case: read the case, and look for the fact or the constraint that decides each question. The other five stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 12` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: Late payments at the cold stores

> Tahmina and Rafi plan an AI Worker for cold stores that keep farmers' potatoes. It calls the farmers about unpaid fees. They have three riskiest assumptions. First, at least one fee in ten comes a month late. Second, the calls to farmers take a store six hours a month. Third, farmers pay soon after a call.
>
> Tahmina held the first five interviews, and asked how last season's fees came in. In all five stories, more than one fee in ten was over a month late, and the calls took more than six hours a month. Nobody spoke about what the farmers did after a call. INT-02 is the owner of a store, and INT-04 is the accountant of the same store.
>
> Rafi then held five more. To save time, Rafi asked, "Are late payments a problem for you?" Four said, "No, all is fine," and Rafi went on to the next question. In Bogura, owners don't like to talk about money problems.
>
> **Constraints**
>
> 1. All the stores have 100 to 200 farmers and work in the same way.
> 2. The message to each owner said, "We are not selling anything."
> 3. The consent script says, "You can take back what you told us within seven days."

**1.** After the first five interviews, Claude is asked which question the guide needs most for the next five. Which one is it? *Choose one.*

- **A.** "What happened after your last call to a farmer?"
- **B.** "How much do you pay for help with the fees today?"
- **C.** "How many of last month's fees came late?"
- **D.** "How many hours did you spend on calls last month?"

**2.** How should the first synthesis report the evidence for the first assumption? *Choose one.*

- **A.** Four stores support it, and one of them was heard twice
- **B.** Five stores support it, and there is nothing against it
- **C.** Three stores support it, and two interviews don't count
- **D.** Five interviews support it, and no more are needed for it

**3.** Tahmina compares the two halves. What should they do about the first assumption? *Choose one.*

- **A.** Treat Rafi's five as a segment without this problem
- **B.** Report it as mixed, with six for it and four against it
- **C.** Ask Rafi's five again, for the story of last season's fees
- **D.** Leave out Rafi's five, and report Tahmina's five only

**4.** At the end of INT-09, the owner put 5,000 taka on the table and asked to be the first customer. Rafi left the money there, and wrote the offer down. How should the second synthesis use it? *Choose one.*

- **A.** As a sign that the four polite owners do have late payments
- **B.** As a new point, which supports none of the three assumptions
- **C.** As a compliment, which belongs in the notes and in no list
- **D.** As strong evidence for the first assumption, since money was offered

**5.** Five days after INT-03, the person writes, "Please don't use what I said about our fees." Tahmina takes the answer out of the notes. What should the first synthesis now say about the first assumption? *Choose one.*

- **A.** Four stores support it, and one answer was withdrawn
- **B.** Three stores support it, and one answer was withdrawn
- **C.** Three stores support it, and four were interviewed
- **D.** Four stores support it, and INT-03 names no person

#### Single questions

**6.** A founder tests this assumption: "Laundry owners count the hotels' towels themselves, and it costs them three hours a week." After an interview, the founder writes the debrief. Which TWO lines belong under "challenged"? *Choose two.*

- **A.** The owner lost 300 towels last year, worth about $900
- **B.** Most of the towels are counted by the hotels' night porters
- **C.** The owner thinks that hotels would never pay for this
- **D.** The laundry's own count takes ten minutes a week, with a scanner

**7.** A founder's synthesis has 14 points for the idea and 2 against it. The agent compared it with the anonymized notes and found no mistake. But the founder remembers that two shoemakers said they had solved the problem years ago. The notes don't mention it. The raw notes, with names, are in a private folder. What should the founder do? *Choose one.*

- **A.** Read the raw notes again, and add what was left out
- **B.** Keep the synthesis, as every point is in the notes
- **C.** Give the agent the raw notes, for a second check
- **D.** Call the two shoemakers, and ask them once more

**8.** Exhibit: five interviews on the claim "Small places to stay spend hours a week on lists for the laundry".

| Interview | Place | Bed linen | Hours a week |
| --- | --- | --- | --- |
| INT-01 | hotel | own | 8 |
| INT-02 | hotel | rented | 1 |
| INT-03 | hostel | own | 6 |
| INT-04 | hotel | own | 7 |
| INT-05 | hostel | rented | 1 |

What should the next five interviews find out? *Choose one.*

- **A.** If hostels have the problem less often than hotels do
- **B.** If more places come to about five hours on average
- **C.** If places that rent their linen ever have the problem
- **D.** If INT-02 and INT-05 give the same number again

**9.** A founder tests this assumption: "Small hotels lose bookings because they answer emails too late." After an interview, there is time to write down only one line before the next one starts. Which line is most useful? *Choose one.*

- **A.** "The owner spends three hours a week on emails, mostly on Sundays"
- **B.** "Two guests booked elsewhere last week, after waiting a day for a reply"
- **C.** "The owner paid $900 for a booking system, and stopped using it in May"
- **D.** "The owner says that fast replies are the most important thing in a hotel"

**10.** An investor asks a founder for proof that ten interviews took place. The consent script said, "My raw notes stay with me. Others see only short notes, without your name or your firm." The investor offers to keep everything secret. What should the founder do? *Choose one.*

- **A.** Show the raw notes on a call, and send no copy of them
- **B.** Send the raw notes, with all the names blacked out
- **C.** Show the anonymized notes, and ask two people to confirm
- **D.** Show only the number of interviews, and explain that all the rest is private

### Answers

<details>
<summary>Open the answers only after you have answered all ten</summary>

**1. A.** The first two assumptions have support from everyone so far. The third has none, because nobody has spoken about what farmers do after a call. (B) shows how much the problem matters to a buyer, but it doesn't test any of the three assumptions. (C) tests the first assumption once more, and leaves the third without any evidence. (D) is a good question about the past, but five people have already counted these hours. *Domain 2, Idea Validation and Customer Discovery (2.4 Customer Discovery and Prototypes).* Re-read: [Step 11, Testing targets](../step-11-plan-customer-discovery/#testing-targets)

**2. A.** The assumption is about the fees of a store. INT-02 and INT-04 describe the same fees, so they are one store with two voices. (B) counts one store twice, and makes the support look wider than it is. (C) throws away a store with a true story. Two people from one store still make one good source. (D) is true about the number of talks, but it hides the double store, and five talks are too few to stop. *Domain 2, Idea Validation and Customer Discovery (2.4 Customer Discovery and Prototypes).* Re-read: [Key concepts](#key-concepts)

**3. C.** Rafi's question invited a polite no, and nobody was asked about a real fee. So the four answers don't show if fees came late or not. (A) is worth a look when the groups differ. These stores have the same size and work in the same way (constraint 1). (B) gives both lists the same weight, and that is right when both halves were asked in the same way. (D) hides four answers that don't fit, and the reader of the synthesis would never know. *Domain 2, Idea Validation and Customer Discovery (2.4 Customer Discovery and Prototypes).* Re-read: [What you will learn](#what-you-will-learn)

**4. B.** The three assumptions are about late fees, hours of calls, and what farmers do after a call. The offer is a real act, but it says something about paying for help, which none of them covers. (A) reads one owner's wish into four other stores. Only their own fees can show that. (C) is right for kind words. This owner offered money, although the message promised that nothing would be sold (constraint 2). (D) is right when the assumption is that stores would pay for this. Here the first one is about the fees of farmers. *Domain 2, Idea Validation and Customer Discovery (2.4 Customer Discovery and Prototypes).* Re-read: [Key concepts](#key-concepts)

**5. B.** The first five talks covered four stores, because INT-02 and INT-04 are from the same one. The person may take the answer back (constraint 3), so three stores are left, and the reader should know why. (A) takes one from five talks. But the talks covered only four stores. (C) leaves the reader to think that the fourth store spoke against the assumption. (D) still counts the answer. Leaving out the name is not the same as taking it back. *Domain 5, Trust: Security, Compliance and Honest Evidence (5.3 Real People, Privacy and Honest Evidence).* Re-read: [Step 11, What you will build](../step-11-plan-customer-discovery/#what-you-will-build)

**6. B, D.** Both lines are facts, and they show that this owner spends hardly any time on counting. (A) is a real loss, and worth a line. But it speaks for a problem with towels, and says nothing against the assumption. (C) is a guess about other people. It belongs in the notes as an opinion. *Domain 2, Idea Validation and Customer Discovery (2.4 Customer Discovery and Prototypes).* Re-read: [Key concepts](#key-concepts)

**7. A.** The fault is a step earlier: the founder's own notes left something out. Only the founder may open the raw notes, so the founder has to compare. (B) is right when the notes are complete. These aren't. (C) would find the gap too, but raw notes with names never go to the AI. (D) is needed when nothing was written down. Here the words are in the folder. *Domain 2, Idea Validation and Customer Discovery (2.4 Customer Discovery and Prototypes).* Re-read: [The trap to avoid](#the-trap-to-avoid)

**8. C.** The two low numbers have one thing in common, the rented linen. So this may be a segment without the problem. (A) looks at the wrong column, because there is a high and a low number in both kinds of place. (B) mixes two groups into a number that is true for neither. (D) helps when a number looks like a mistake. These two explain each other. *Domain 2, Idea Validation and Customer Discovery (2.4 Customer Discovery and Prototypes).* Re-read: [Key concepts](#key-concepts)

**9. B.** It is a real event that links late replies to lost bookings, and that is what the assumption says. (A) is a fact too, and it helps when the assumption is about the owner's time. (C) shows what the owner has tried and paid, which matters for a price. It says nothing about lost bookings. (D) is an opinion that fits the assumption, but nothing happened in it. *Domain 2, Idea Validation and Customer Discovery (2.4 Customer Discovery and Prototypes).* Re-read: [Key concepts](#key-concepts)

**10. C.** The anonymized notes are what the people agreed to, and two of them can choose to confirm that the talks were real. (A) is right when the script said that a reviewer may see the notes. Here the founder promised that they stay with them. (B) breaks the same promise, and other details in raw notes can still show who spoke. (D) protects more than anyone asked for, and gives the investor no evidence. *Domain 5, Trust: Security, Compliance and Honest Evidence (5.3 Real People, Privacy and Honest Evidence).* Re-read: [What you will build](#what-you-will-build)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-12-talk-to-real-people/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] At least ten interview files, each anonymized, with a debrief; or at least five, with the reason in `NOTES.md`
- [ ] Two syntheses, each with evidence for and against, and Claude's check on the balance
- [ ] The tracker matches the interview files, and holds no personal details
- [ ] Every interview is real: you can show a grader one interview's consent and raw notes privately if asked (invented interviews fail the step)
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** this step's main decision is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the step's main decision is yours, made before your AI argued the other side
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-12-done` and pushed

## References

- [*The Founder's Playbook*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup)
- [docs/privacy-and-evidence.md](../docs/privacy-and-evidence.md)

---

← [Step 11: Plan Customer Discovery](../step-11-plan-customer-discovery/) · [Roadmap](../README.md#roadmap) · [Step 13: Price It Before You Build](../step-13-price-it-before-you-build/) →
