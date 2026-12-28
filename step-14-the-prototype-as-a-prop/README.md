# Step 14: The Prototype as a Prop

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts your next unfinished step by itself (or type `Teach me step 14` for this one) and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

A prototype in the Idea stage is a prop for a conversation, not proof that you have a business. In this step you build only the single interaction your solution depends on, with Claude Code (or Codex) and nothing more: a Claude artifact, a small page, or a script run on sample files. You show it to five people from your target profile and write down what each one did with it, not what they said about it. Then you change your solution concept based on what you saw.

> 🚀 **For your venture:** for Ledger Desk, the core interaction might be "the owner gets three questions about unclear transactions on their phone, answers them in a minute, and sees the month close". Watching five owners answer those questions tells you more than any survey.

> 🎓 **In a class?** This step is part of **class 8 of 31**, with step 13. Open the [class 8 workspace](../docs/classes/class-08.md) for the day's plan and prompts. In class: instructions 1 and 2. At home: instructions 3 to 6, the practice questions and `NOTES.md`. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

**Time:** about 6 hours, plus five sessions.

## Learn first

- [*The Founder's Playbook*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup), the Idea stage: designing the solution concept and building a lightweight prototype, and its warning against scaling before the evidence is in.
- [27.1 Workflow or agent](https://agentfactory.panaversity.org/building-ai-workers/agent-architecture/workflow-or-agent/). Whether the interaction you are showing needs an agent at all, or a fixed sequence of steps.
- [docs/privacy-and-evidence.md](../docs/privacy-and-evidence.md). Consent before every session, and what you may keep about the people you watch.

## Why this step matters

People can't tell you whether they would use something they can't picture. A prop lets them show you, and showing beats telling. It also keeps you honest: if five people can't use the one interaction your solution depends on, no amount of features behind it will help.

## The trap to avoid

Building the product. Claude Code (or Codex) makes it tempting to keep going: sign-in, a database, a second screen. Every hour spent there is an hour not spent learning whether the core interaction works, and code written before the evidence is in becomes debt you carry into the MVP. Build one interaction, with made-up data, and stop.

## What you will learn

- Find the one interaction your solution depends on
- Build it as a prop, in hours, with Claude Code (or Codex)
- Run a session where you watch instead of pitch
- Record behaviour, not opinions
- Change the solution concept from what you saw

## What you will build

- `venture/docs/solution-concept.md`: the solution in a paragraph, the one core interaction, and what the prop leaves out on purpose.
- `venture/prototype/`: the prop, with **synthetic data only**, and a `README.md` saying how to run it. No sign-in, no database, no real customer data.
- `venture/evidence/prototype-sessions.md`: five sessions with people from your target profile (anonymized like your interviews): what you asked them to do, what each one did, where they hesitated or got it wrong, and anything they tried that the prop didn't support.
- A new version of `solution-concept.md` with at least one change that came from watching.

## Key concepts

- **Prop**: A prototype built to provoke behaviour in a conversation, not to run a business.
- **Core interaction**: The one exchange your solution can't work without.
- **Behaviour over opinion**: What someone did with the prop, not what they said about it.
- **Synthetic data**: Made-up data shaped like the real thing.

## Outline

1. The one interaction
2. A prop in an afternoon
3. Watching, not pitching
4. Five sessions
5. What changes

## Prerequisites

- [Step 13](../step-13-price-it-before-you-build/)

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** Keep the prop small: the brief's constraints are part of the work.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks what the prop must prove, and what it must not promise. As your **developer**, it builds the prop. As your **domain expert**, it plays a user from the field so you can rehearse a session before the real five. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 14, and write your "Done when" sentence at the top of `step-14-the-prototype-as-a-prop/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-14-the-prototype-as-a-prop/README.md, venture/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Find the core interaction.**

```text
From venture/docs/problem.md, my interview syntheses and my vertical decision, help me write venture/docs/solution-concept.md: the solution in one paragraph, the single interaction it depends on most, and what a prop should leave out. Challenge me if the interaction I pick isn't the riskiest one. Don't build anything yet.
```

**3. Build the prop.**

```text
Build the core interaction from solution-concept.md as a prop in venture/prototype/, as small as possible: [a single page / a Claude artifact / a script on sample files]. Use synthetic data only, shaped like my venture's real data. No sign-in, no database, no deploy. Add a README with how to run it. Stop when the interaction works; tell me what you left out.
```

**4. Run five sessions.** Show the prop to five people from your target profile. Open each session with your consent script from step 11 (`venture/docs/discovery/consent.md`), and ask before recording the screen or their voice. Give each a task ("You've just got this on your phone. Do what you'd do."), then watch and stay quiet. Write raw notes outside the repo.

```text
Here are my anonymized notes from five prototype sessions: [paste]. Write venture/evidence/prototype-sessions.md, one section per session: the task, what they did, where they hesitated or erred, and what they tried that the prop didn't support. Keep what they said apart from what they did. Then list the patterns, and suggest changes to solution-concept.md that follow from what they did.
```

**5. Talk it through with your co-founder.** Predict, then compare. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
Before my sessions, ask me what I expect each person to do with the prop, and write my predictions in this step's NOTES.md. After the sessions, compare what people did with what I predicted, and tell me what the difference says about my solution concept. Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md.
```

**6. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let Claude improve the work in rounds. Then, in GitHub Desktop, read the whole diff (no secrets, no personal details, no customer data), commit it as `step-14: <what you did>`, tag it `step-14-done` in **History**, and click **Push origin**.

## Testing targets

- Five sessions recorded as behaviour, kept apart from opinions
- The prop runs from its README with synthetic data only

## Practice questions

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-14.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Ten questions written like the exam's, each at another startup's moment of decision. The first five are on one shared case: read the case, and look for the fact or the constraint that decides each question. The other five stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 14` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: Between two lots

> Yanti and Bayu plan an AI Worker for fish traders in Makassar, who buy for small restaurants at the morning auction. After each purchase, the trader speaks a voice note. The worker makes a list from the notes, which is printed at the gate. The market's helpers load the trucks from it at once.
>
> Today a relative types the list from such notes. The AI wrote 58 of 60 test notes correctly, with loud market noise. A new lot is sold every minute, so the founders want to see if a trader can correct a wrong line in that time. Each trader buys only three or four kinds of fish, and knows little about the others. Traders keep their prices and their customers' names secret.
>
> **Constraints**
>
> 1. Traders' hands are wet, so the phone stays in a dark plastic bag. It can play and hear sound, but nobody can see or touch its screen.
> 2. Outsiders may enter the hall only after 7 a.m., when the selling has ended.
> 3. A helper loads for several traders at once, and has no phone.
> 4. Traders pay the fishermen on Saturdays, and write the payment slips only then. The five sessions run from Monday to Wednesday.

**1.** The founders prepare the purchases for the five sessions. What should they use? *Choose one.*

- **A.** Invented purchases of the fish that this trader usually buys
- **B.** The same invented purchases for all five, to compare them well
- **C.** Invented purchases with a mistake in nearly every line
- **D.** This trader's own purchases of the day before, with prices

**2.** What form should the prototype take? *Choose one.*

- **A.** Recorded lines on a phone, with a founder in the app's role
- **B.** A Claude artifact that writes each spoken line on the screen
- **C.** A small page on a phone, with one large button beside each line
- **D.** A script on Bayu's laptop that turns sample recordings into a list

**3.** Where should the sessions take place? *Choose one.*

- **A.** In a video call, so that the founders can watch it all again
- **B.** In the empty hall, while Bayu calls a new lot every minute
- **C.** In the trader's kitchen in the afternoon, with time to think
- **D.** In the hall during the selling, with Yanti beside the trader

**4.** In each session, one spoken line was wrong. A friend stood in as a market helper. The founders noted:

```text
T1  shouted the right number to the helper
T2  shouted the right number to the helper
T3  did not notice, and watched the next lot
T4  shouted the right number to the helper
T5  told the phone the right number
```

Which change to the concept should they make? *Choose one.*

- **A.** The phone in the bag takes the number that a trader shouts
- **B.** The phone waits for a yes or no before it reads the next line
- **C.** The helper types in the number that a trader shouts
- **D.** The phone reads the list once more after the auction

**5.** The concept also promises payment slips. In five sessions, no trader looked for one or asked about it. What should happen to this part? *Choose one.*

- **A.** It goes into the prototype for the next sessions, so that traders see it
- **B.** It stays an open point until traders are watched on a Saturday
- **C.** It stays, as each trader has to pay the fishermen somehow
- **D.** It leaves the concept, as nobody did anything with it

#### Single questions

**6.** Two clinic managers try a prototype that sorts referral letters. The first says that it is brilliant, and asks about the price. The second says nothing, opens the clinic's own mailbox, and is about to paste a patient's letter into the prototype. What should the founder do at this moment? *Choose one.*

- **A.** Let it happen, as real use is the strongest signal
- **B.** Offer a made-up letter, and note what the manager tried to do
- **C.** Stop it, and leave the attempt out of the session's notes
- **D.** Let it happen, if the letter is deleted right after the session

**7.** A founder tests a prototype at the front desk of a dental practice while it is open. They want to measure to the second where the receptionist hesitates, and the receptionist agrees to a video. Patients come to the desk all the time. What should the founder record? *Choose one.*

- **A.** The whole desk with sound, as the receptionist has agreed
- **B.** Nothing, and write the session down from memory afterwards
- **C.** The whole desk, after asking each patient at the desk
- **D.** Only the prototype's screen and the hands, without sound

**8.** A founder plans a bank helper for older people who live alone. In interviews, six of eight had given up their bank's app at the sign-in. The helper shows one bill, and does nothing until the person has decided. Tomorrow there are five sessions. Which TWO parts belong in the prototype? *Choose two.*

- **A.** A sign-in, with a made-up account for the session
- **B.** A database, so that a bill is still there the next day
- **C.** A list of last month's bills, to make the page look real
- **D.** One made-up bill that waits for a yes or a no

**9.** A founder's prototype for bakeries took two afternoons. The code is built around a form with made-up orders. In the five sessions, nobody finished the form, and four bakers spoke their orders to the founder. The MVP starts on Monday. What should happen to the code? *Choose one.*

- **A.** The founder adds tests to it, and builds the MVP on top of it
- **B.** The founder keeps the form, and replaces only the made-up orders
- **C.** The founder leaves it, and builds the MVP from the changed concept
- **D.** The founder ships it now, and rewrites it when bakeries begin to pay

**10.** A founder has five sessions with beekeepers. In the first two, both stopped at the first button, because its label has the wrong word. So nobody has reached the one interaction that the founder wants to test. In which order should the founder go on: (1) correct the label; (2) hold the other three sessions; (3) change the solution concept; (4) write down what the first two did? *Choose one.*

- **A.** 4, 2, 1, 3
- **B.** 1, 2, 4, 3
- **C.** 4, 1, 2, 3
- **D.** 4, 1, 3, 2

### Answers

<details>
<summary>Open the answers only after you have answered all ten</summary>

**1. A.** A trader knows only a few kinds of fish well, and can notice a mistake only there. Made-up data has to look like that trader's real work. (B) makes the five sessions easy to compare. But a trader who never buys a kind of fish can't hear that its line is wrong. (C) shows a product that nobody would use, and hides how a trader reacts to a rare mistake. (D) is as real as it gets, but it shows prices and restaurants that traders keep secret. Made-up purchases of the same fish can be checked just as well. *Domain 2, Idea Validation and Customer Discovery (2.4 Customer Discovery and Prototypes).* Re-read: [Key concepts](#key-concepts)

**2. A.** In the bag, only sound works (constraint 1). Prepared recordings and a person who reacts are enough to see what a trader does. (B) shows a screen that the trader can't see, and tests a part that already works. (C) is the usual prototype for a phone, and quick to build. In the bag, nobody can see the page or press a button. (D) runs on Bayu's desk. The trader has nothing to react to. *Domain 2, Idea Validation and Customer Discovery (2.4 Customer Discovery and Prototypes).* Re-read: [Key concepts](#key-concepts)

**3. B.** Outsiders can't enter while fish is sold (constraint 2). Bayu's calls bring back the thing that makes a correction hard, the next lot. (A) can be watched twice, but it shows a trader at a desk, without wet hands or a next lot. (C) is friendly and calm, but the hurry is what the founders have to test. (D) would show the real work, and it is the first choice when it is allowed. The market doesn't allow it. *Domain 2, Idea Validation and Customer Discovery (2.4 Customer Discovery and Prototypes).* Re-read: [What you will build](#what-you-will-build)

**4. A.** Traders correct a line by shouting, so the product should use that. The phone in the bag can hear it (constraint 1). (B) adds an answer that no trader gave, for every line, in an auction with a lot each minute. (C) follows what traders did, but a real helper has no phone, and loads for several traders at once (constraint 3). (D) comes after the trucks have left. *Domain 2, Idea Validation and Customer Discovery (2.4 Customer Discovery and Prototypes).* Re-read: [Key concepts](#key-concepts)

**5. B.** No session took place on a day when slips are written (constraint 4). So the silence shows nothing about them, for or against. (A) adds a second interaction, and on a Tuesday traders still have no slips to write. (C) shows that slips are needed, but not that traders want them from this product. (D) is the right reading when people could have used something and didn't. These traders had no slips to write. *Domain 2, Idea Validation and Customer Discovery (2.4 Customer Discovery and Prototypes).* Re-read: [Key concepts](#key-concepts)

**6. B.** The attempt is strong evidence, because the manager acted without being asked. But a patient's letter must not go into a prototype, so a made-up one takes its place. (A) is right about the signal, but the patient never agreed to this. (C) protects the patient, and throws away the best evidence of the day. (D) comes too late, because the prototype and its AI have already received the letter. *Domain 2, Idea Validation and Customer Discovery (2.4 Customer Discovery and Prototypes).* Re-read: [Key concepts](#key-concepts)

**7. D.** This shows every second of hesitation. The prototype holds made-up data, so no patient can be seen or heard. (A) is fine in an empty room. Here the receptionist can't agree for the patients. (B) is the safest choice when no exact times are needed. This founder needs seconds. (C) asks people who came for a treatment, and one no would end the recording. *Domain 5, Trust: Security, Compliance and Honest Evidence (5.3 Real People, Privacy and Honest Evidence).* Re-read: [What you will build](#what-you-will-build)

**8. A, D.** These two parts are the core interaction. A sign-in is usually too much for a prototype, but here most people have failed at one before. (B) is needed when a customer comes back. Each of these sessions ends after one visit. (C) makes the page fuller, but the founder learns nothing from it about the sign-in or the yes. *Domain 2, Idea Validation and Customer Discovery (2.4 Customer Discovery and Prototypes).* Re-read: [Key concepts](#key-concepts)

**9. C.** The sessions showed that the form is the wrong interaction, and the code is built around it. What the founder keeps is the lesson, not the code. (A) can be right for a part that worked and that the MVP needs. Here the tests would protect a form that nobody finished. (B) makes the wrong interaction look real. (D) gives bakers what they have already failed to use, and the quick code becomes a debt. *Domain 2, Idea Validation and Customer Discovery (2.4 Customer Discovery and Prototypes).* Re-read: [The trap to avoid](#the-trap-to-avoid)

**10. C.** The notes come first, while the founder remembers. The label is a small fault that hides the test, so it goes before the next session. The concept changes when people have used the interaction. (A) keeps all five sessions alike, which is good when people reach the interaction. Here three more would stop at the button. (B) leaves the notes until the first sessions are forgotten. (D) changes the concept before anyone has tried it. *Domain 2, Idea Validation and Customer Discovery (2.4 Customer Discovery and Prototypes).* Re-read: [What you will build](#what-you-will-build)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-14-the-prototype-as-a-prop/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] `solution-concept.md` names the one core interaction, and has a new version after the sessions
- [ ] `venture/prototype/` runs from its README and uses synthetic data only
- [ ] `prototype-sessions.md` records five real sessions, anonymized, keeping what people did apart from what they said
- [ ] Every session is real and began with consent: you can show a grader one session's consent and raw notes privately if asked (invented sessions fail the step)
- [ ] At least one change to the solution concept came from watching people use the prop
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** this step's main decision is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the step's main decision is yours, made before your AI argued the other side
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-14-done` and pushed

## References

- [*The Founder's Playbook*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup)
- [27.1 Workflow or agent](https://agentfactory.panaversity.org/building-ai-workers/agent-architecture/workflow-or-agent/)

---

← [Step 13: Price It Before You Build](../step-13-price-it-before-you-build/) · [Roadmap](../README.md#roadmap) · [Step 15: The Idea Gate](../step-15-the-idea-gate/) →
