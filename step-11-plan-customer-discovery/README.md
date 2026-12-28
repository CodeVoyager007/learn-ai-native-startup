# Step 11: Plan Customer Discovery

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts your next unfinished step by itself (or type `Teach me step 11` for this one) and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

Interviews are the Idea stage's most valuable evidence, and the easiest to waste. In this step you plan them: whom to talk to, where to find them, whom to reach first, and what to ask. You write your interview guide by hand first, then have Claude audit it for questions that lead, ask about the future, are too broad or invite a polite answer. You draft outreach and follow-ups, set up an anonymized tracker, and write the consent script and privacy rules you will follow for every conversation.

> 🚀 **For your venture:** "Would you use an AI bookkeeper?" gets a polite yes and tells you nothing. "Tell me about the last time you closed a month. What took longest?" gets a story, and the story is the evidence.

> 🎓 **In a class?** This step is part of **class 7 of 31**, with step 12. Open the [class 7 workspace](../docs/classes/class-07.md) for the day's plan and prompts. In class: instructions 1 to 4 (first meeting). At home: instructions 5 and 6, the practice questions and `NOTES.md`. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

**Time:** about 5 hours.

## Learn first

- [*The Founder's Playbook*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup), the Idea stage: planning and designing customer discovery, and outreach and scheduling.
- [Agree the checks](https://agentfactory.panaversity.org/managing-ai-workers/the-review-contract/agree-the-checks/). The same discipline you use on AI work, used on your own interview guide.
- [docs/privacy-and-evidence.md](../docs/privacy-and-evidence.md). This academy's rules for real people's data: what goes in Git, what never does.

## Why this step matters

Ten interviews with the wrong people, or the right people asked the wrong questions, give you confident evidence for a wrong idea. A careful plan doesn't take long, and it decides whether the next three weeks of conversations teach you anything.

## The trap to avoid

Questions about the future. People are poor at predicting what they will do and kind to whoever is asking. Ask about the past ("the last time", "walk me through", "what did you do then"), about what they already spend, and about what they have tried. Never pitch in a discovery interview.

## What you will learn

- Write a target profile and find where those people can be reached
- Write interview questions about the past, and probes for when people deflect
- Audit a guide for leading, future-facing, broad or socially desirable questions
- Write outreach that gets a reply, and a follow-up cadence
- Keep a tracker with no personal details, and ask for consent properly

## What you will build

In `venture/docs/discovery/`:

- `target-profile.md`: titles, company types and sizes, seniority, where to reach them, and who to reach first and why. One profile per persona if you have more than one (for example, owners and their outside bookkeepers).
- `interview-guide.md`: written by hand first, then audited by Claude, with the audit's findings and what you changed. Questions about the last time, the current alternative, what it costs, and what they have tried; probes for the moments people deflect; no pitch.
- `outreach.md`: message drafts for each channel, and a follow-up cadence.
- `consent.md`: what you say before an interview (who you are, why, how notes are kept, that they can stop at any time, and a request to record only if they agree).

And `venture/evidence/discovery-tracker.csv`: interview ID, role, segment, company size band, channel, status and date. Never a name, an email, a phone number or a company name. Your outreach list with real names stays **outside the repo**, in a place only you can open.

## Key concepts

- **Target profile**: The kind of person whose problem you are testing, described precisely enough to find them.
- **Leading question**: A question that suggests its answer.
- **Probe**: A follow-up that turns a vague answer into a story ("What happened then?").
- **Consent**: Agreement, asked before the conversation, to take notes or record.
- **Anonymized tracker**: A list of interviews with no detail that identifies a person or company.

## Outline

1. Whom to talk to, and where they are
2. A guide written by hand
3. Claude audits it
4. Outreach and follow-ups
5. Consent and privacy
6. An anonymized tracker

## Prerequisites

- [Step 10](../step-10-market-and-competitors/)

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** From this step on, every prompt that touches real people reminds Claude of the privacy rule.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it audits your interview guide for leading questions. As your **developer**, it builds the tracker. As your **domain expert**, it plays an interviewee from your target profile so you can rehearse. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 11, and write your "Done when" sentence at the top of `step-11-plan-customer-discovery/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-11-plan-customer-discovery/README.md, venture/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Write the target profile.**

```text
From venture/docs/vertical-decision.md, problem.md and market.md, help me write venture/docs/discovery/target-profile.md: titles, company types and sizes, seniority, where these people gather (online and in person), and a priority order for whom to reach first with a reason for each. If there is more than one persona, give each its own section. Don't name any real person or company.
```

**3. Audit your guide.** Write `interview-guide.md` yourself first: about ten questions, from your three riskiest assumptions in `problem.md`.

```text
Audit my venture/docs/discovery/interview-guide.md. For each question, say whether it is leading, about the future, too broad, or likely to get a socially desirable answer, and suggest a rewrite about the last time it happened. Add two probes for the moments people deflect. Check that every one of my three riskiest assumptions is tested by at least one question and that nothing in it pitches my idea. Show the findings as a table I can accept or reject; don't rewrite the file until I say which.
```

**4. Outreach, consent and the tracker.**

```text
Draft venture/docs/discovery/outreach.md: a short message for each channel in my target profile, asking for 20 minutes to learn about how they handle [the problem] today, not to sell anything, and a follow-up cadence (when to follow up, at most twice). Draft consent.md from this step's README. Then create venture/evidence/discovery-tracker.csv with the columns in this README and no rows. Remind me that real names and contact details stay outside the repo, and never write any here.
```

**5. Talk it through with your co-founder.** Rehearse an interview before the real ones. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
Rehearse an interview with me. You play a busy person from my target profile who is polite but not very interested. I'll ask my questions; answer as a real person would, vague answers included. Afterwards, tell me which of my questions asked for opinions or the future instead of the past, and how to rephrase each. Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md.
```

**6. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let Claude improve the work in rounds. Then, in GitHub Desktop, read the whole diff (no secrets, no personal details, no customer data), commit it as `step-11: <what you did>`, tag it `step-11-done` in **History**, and click **Push origin**.

## Testing targets

- Every riskiest assumption is tested by at least one question about the past
- The tracker has no column that could hold a name, email, phone or company name

## Practice questions

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-11.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Ten questions written like the exam's, each at another startup's moment of decision. The first five are on one shared case: read the case, and look for the fact or the constraint that decides each question. The other five stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 11` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: Diesel in Kaduna

> Ifeoma believes that office buildings in Kaduna pay for diesel that never reaches their tanks. Ifeoma's riskiest assumption is: "Tankers often deliver less than the bill says."
>
> When a tanker comes, only the building's storekeeper is there. The storekeeper measures the tank before and after, and writes both numbers and the litres on the bill into a book. The book is the storekeeper's own. Nobody compares the numbers later, and a few missing litres can't be seen.
>
> Many owners believe that their storekeepers sell fuel. The storekeepers know this, and are afraid for their jobs. Every Monday, storekeepers from all over the city wait for an hour in the yard behind the fuel depot, with their books, until the office takes their orders. They speak Hausa. Ifeoma doesn't.
>
> **Constraints**
>
> 1. In the yard, phones, recorders and all other devices must be switched off, because of the fuel.
> 2. Musa, the co-founder, speaks Hausa. Until last month, Musa drove a tanker for the city's largest supplier, and most storekeepers know Musa from that job.

**1.** Which question to a storekeeper tests the assumption best? *Choose one.*

- **A.** "When did a tanker last bring you less than was on the bill?"
- **B.** "Could you tell me the whole story of the last delivery?"
- **C.** "How often do you think that a tanker brings too little?"
- **D.** "Could we go through the last ten deliveries in your book?"

**2.** How should Ifeoma find the first ten storekeepers? *Choose one.*

- **A.** Ask the owners to introduce them
- **B.** Visit each building when a tanker comes
- **C.** Go to the fuel depot on Monday
- **D.** Send each one a short, polite email

**3.** Who should hold the talks on Monday? *Choose one.*

- **A.** A paid interviewer, who sends Ifeoma a summary
- **B.** Musa, with Ifeoma beside them to take the notes
- **C.** Ifeoma, with a translation app that speaks Hausa
- **D.** Ifeoma, with a paid interpreter beside them

**4.** How should the answers be kept? *Choose one.*

- **A.** In short notes on paper, completed right after each talk
- **B.** In Ifeoma's memory, with a full write-up in the evening
- **C.** In a form that each storekeeper fills in while waiting
- **D.** In a recording of each talk, if the storekeeper agrees

**5.** The consent script already says who Ifeoma is and what the talk is about. Which sentence do these storekeepers need most in it? *Choose one.*

- **A.** "I will send you a summary of all that I have learned."
- **B.** "I am not selling anything, and this talk is free."
- **C.** "I won't tell anyone at your building what you said."
- **D.** "I will record our talk only if you say yes to it."

#### Single questions

**6.** A founder plans software for driving schools. In an interview, a manager says, "Our invoicing is fine." Ten minutes earlier, the same manager said that the office was open until nine last Thursday, "to get the bills out". What should the founder ask next? *Choose one.*

- **A.** "When was the last time that invoicing wasn't fine?"
- **B.** "Would it help if the bills went out by themselves?"
- **C.** "So does billing cost you a lot of evenings?"
- **D.** "What happened in the office last Thursday?"

**7.** A founder will interview the night nurses of a care home. The home's director has agreed to it, and told the nurses to come. The founder takes notes by hand and records nothing. Short quotes will later stand in a public repo. Which TWO sentences does the consent script need here? *Choose two.*

- **A.** "You can say no, although your director has agreed."
- **B.** "I will record our talk only if you say yes to it."
- **C.** "A short quote may be published, without your name or the home's."
- **D.** "Your director will get a summary, so that things can improve."

**8.** A founder interviews people on an island that has only two ports, a large one and a small one. The tracker is in a public repo. INT-04 was with the harbour master of the small port. The founder wants to compare port staff with boat owners. Which row fits? *Choose one.*

- **A.** INT-04, harbour master, small port, 12 March
- **B.** INT-04, port staff, 12 March
- **C.** INT-04, role in the private list, 12 March
- **D.** INT-04, head of a port, 12 March

**9.** A founder sent a message to 40 clinic managers. It says in five lines who the founder is, why they chose this manager, and that they ask for 20 minutes about one task. After two weeks and two follow-ups, nobody has answered. A nurse in one of the clinics finds all three messages in the spam folder. What should the founder change first? *Choose one.*

- **A.** The text, with three lines and not five
- **B.** The channel, with a call to each
- **C.** The request, with 10 minutes and not 20
- **D.** The number, with 200 managers and not 40

**10.** It is 5 p.m. A founder has a target profile and a first interview guide. In three days, nearly all the buyers meet at a yearly fair, and they fix their meetings there until 6 p.m. today. An audit of the guide takes the evening. There is time for one rehearsal. In which order should the founder work: (1) audit the guide with the agent; (2) rehearse an interview with the agent; (3) ask buyers for a meeting; (4) hold the interviews? *Choose one.*

- **A.** 1, 2, 3, 4
- **B.** 3, 2, 1, 4
- **C.** 1, 3, 2, 4
- **D.** 3, 1, 2, 4

### Answers

<details>
<summary>Open the answers only after you have answered all ten</summary>

**1. D.** A few missing litres can't be seen, so no storekeeper can tell a story about them. The book has the numbers, and the storekeeper may show it. (A) asks about the past, but it needs somebody who noticed. Nobody has compared the numbers. (B) is usually the best question of all. Here the story would be true, and the missing litres would not be in it. (C) asks for a guess, and a guess is no evidence. *Domain 2, Idea Validation and Customer Discovery (2.4 Customer Discovery and Prototypes).* Re-read: [The trap to avoid](#the-trap-to-avoid)

**2. C.** On Monday they are all in one place with time to talk, and no owner stands behind the request. (A) is a good way in most markets, as an introduction builds trust. Here a storekeeper would fear a question that comes from the owner. (B) finds each one at the busiest moment, and nobody has told Ifeoma when a tanker comes. (D) suits people who work at a desk and write emails in the same language. It would also be in a language that they don't speak. *Domain 2, Idea Validation and Customer Discovery (2.4 Customer Discovery and Prototypes).* Re-read: [What you will build](#what-you-will-build)

**3. D.** Storekeepers won't speak openly about short deliveries to someone who drove for the supplier (constraint 2). With an interpreter, Ifeoma still hears each answer and can ask more. (A) knows the language, but Ifeoma would not hear the answers and could not ask a next question. (B) would be the natural choice, because the founders would do it alone and in Hausa. But most storekeepers know Musa as a supplier's driver. (C) is cheap and quick, but phones are off in the yard (constraint 1). *Domain 2, Idea Validation and Customer Discovery (2.4 Customer Discovery and Prototypes).* Re-read: [Key concepts](#key-concepts)

**4. A.** A recording needs a device, and every device must be off in the yard (constraint 1). Short notes, completed at once, keep the words and the numbers. (B) mixes up several talks from the same hour, and loses the numbers from the books. (C) gives short answers with no story, and nobody can ask a next question. (D) keeps every word, and is a fine choice where devices are allowed. *Domain 2, Idea Validation and Customer Discovery (2.4 Customer Discovery and Prototypes).* Re-read: [What you will build](#what-you-will-build)

**5. C.** They fear for their jobs, because owners suspect them. They have to know who will hear their answers before they can agree freely. (A) is kind, but it doesn't say who else will hear what this person said. (B) is good to say to a buyer who fears a sales talk. These storekeepers fear for their jobs. (D) belongs in most consent scripts. But nobody can record in the yard (constraint 1), so it answers no real worry. *Domain 5, Trust: Security, Compliance and Honest Evidence (5.3 Real People, Privacy and Honest Evidence).* Re-read: [What you will build](#what-you-will-build)

**6. D.** The manager has already named one evening. A question about it gets the story, and nobody has to take back the word "fine". (A) is the best probe when there is no such clue yet. Here the easy answer is "never". (B) pitches an idea, and asks for a guess about the future. (C) puts the answer into the manager's mouth. *Domain 2, Idea Validation and Customer Discovery (2.4 Customer Discovery and Prototypes).* Re-read: [Key concepts](#key-concepts)

**7. A, C.** A director can't agree for the nurses, and people who were sent may not feel free. They also have to know where their words may appear. (B) belongs in a script when there is a recording. Here nothing is recorded. (D) may be meant well, but a nurse who hears it will be careful, and the interview doesn't need it. *Domain 5, Trust: Security, Compliance and Honest Evidence (5.3 Real People, Privacy and Honest Evidence).* Re-read: [What you will build](#what-you-will-build)

**8. B.** It keeps the group that the founder wants to compare, and nobody can tell which person it was. (A) is a good row in a country with hundreds of ports. On this island, only one person fits it. (C) protects the person, but the tracker can no longer show port staff beside boat owners. (D) leaves out the size of the port, but the island has only two people in this role. *Domain 5, Trust: Security, Compliance and Honest Evidence (5.3 Real People, Privacy and Honest Evidence).* Re-read: [What you will build](#what-you-will-build)

**9. B.** Nobody has read the message, so the silence says nothing about its words. Another channel reaches the same people. (A) is right for a long message that people open and leave. (C) helps when managers answer that they have no time. (D) helps when a few of the 40 had answered. Here it sends more messages to the same folder. *Domain 2, Idea Validation and Customer Discovery (2.4 Customer Discovery and Prototypes).* Re-read: [What you will build](#what-you-will-build)

**10. D.** Only the meetings can't wait until tomorrow. Then the guide is repaired, and the one rehearsal uses the repaired questions. (A) is the calm order when buyers can be reached at any time. Here all the meetings would be gone. (B) uses the only rehearsal on questions that will still change. (C) starts the audit first, and 6 p.m. passes before it ends. *Domain 2, Idea Validation and Customer Discovery (2.4 Customer Discovery and Prototypes).* Re-read: [What you will build](#what-you-will-build)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-11-plan-customer-discovery/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] `target-profile.md`, `interview-guide.md`, `outreach.md` and `consent.md` are in `venture/docs/discovery/`
- [ ] The guide was written by hand first, and the audit's findings and your changes are recorded
- [ ] `discovery-tracker.csv` is anonymized, and your outreach list with real names is kept outside the repo
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** this step's main decision is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the step's main decision is yours, made before your AI argued the other side
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-11-done` and pushed

## References

- [*The Founder's Playbook*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup)
- [docs/privacy-and-evidence.md](../docs/privacy-and-evidence.md)

---

← [Step 10: Market and Competitors](../step-10-market-and-competitors/) · [Roadmap](../README.md#roadmap) · [Step 12: Talk to Real People](../step-12-talk-to-real-people/) →
