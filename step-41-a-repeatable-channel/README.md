# Step 41: A Repeatable Channel

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts your next unfinished step by itself (or type `Teach me step 41` for this one) and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

The Launch stage's exit test asks for growth that is repeatable and comes through a channel. In this step you choose one acquisition channel, from what your interviews and pilots told you about where your buyers are, and run it as at least three measured experiments. Claude runs the outreach and follow-ups on a schedule from your tracker. You work out the cost of winning a customer through that channel, and build a funnel from first contact to paying customer.

> 🚀 **For your venture:** for Ledger Desk, the strongest channel might be accountants who refer their small clients, or a local retailers' association, or the directory listing, or a listing in the QuickBooks or Xero app store once step 45's adapter passes the vendor's review (the piggyback move of the [Piggyback Protocol Pivot](../docs/piggyback-protocol-pivot.md)). Pick one, run it properly for a month, and know what each new shop cost you.

> 🎓 **In a class?** This step is part of **class 24 of 31**, with step 40. Open the [class 24 workspace](../docs/classes/class-24.md) for the day's plan and prompts. In class: instructions 1 to 3 (first meeting); instruction 5 (second meeting). At home: instructions 4, 6 and 7, the practice questions and `NOTES.md`. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

**Time:** about 8 hours of work, over four to six weeks.

## Learn first

- [*The Founder's Playbook*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup), the Launch stage: growth that is repeatable and channel-driven, and its warning against expanding before you are ready.
- [34.3 How work arrives: web events and schedules](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/workers-delegate-workflows-execute/how-work-arrives/). The schedule your outreach runs on.
- [docs/privacy-and-evidence.md](../docs/privacy-and-evidence.md). Outreach lists with real names stay outside Git; follow your country's rules on unsolicited messages.

## Why this step matters

Many startups grow their first customers through the founder's own network and then stall, because nothing they did can be repeated. One channel you understand (what it costs, how long it takes, what converts) is worth more than five you tried once. It is also what lets you tell an investor how money becomes customers.

## The trap to avoid

Expanding before you are ready, as the playbook warns: five channels at once, new segments, new countries, before one channel works. Each looks like growth, and together they hide whether anything is working. One channel, measured, first.

## What you will learn

- Choose a channel from evidence, not fashion
- Run it as experiments, each with a hypothesis and a measure
- Run outreach and follow-ups on a schedule, with Claude, from an anonymized tracker
- Work out CAC by channel
- Build a funnel from first contact to paying customer

## What you will build

- `venture/docs/channel.md`: the channel you chose and why (with evidence from your interviews and pilots), and the ones you didn't.
- `venture/evidence/channel/experiment-NN.md`: at least three experiments, each with a hypothesis ("accountants who already serve retailers will refer at least two shops each"), what you did, the numbers, and what you learned.
- Outreach on a schedule: messages and follow-ups drafted by Claude from your templates and sent on a schedule (a Cron Trigger in your product, or a scheduled Claude task), from a tracker that holds no personal details in Git. You approve each batch before it goes.
- `venture/docs/funnel.md`: each stage from first contact to paying customer, with numbers and conversion rates, and CAC for the channel (what you spent, including your own time at a stated rate, divided by customers won).

## Key concepts

- **Channel**: A repeatable way buyers find you: referrals, outbound, a directory, an incumbent's marketplace, a community, content.
- **Experiment**: A small, measured test of a channel, with a hypothesis written first.
- **Funnel**: The stages from first contact to paying customer, with the numbers at each.
- **CAC by channel**: What it costs to win one customer through one channel.

## Outline

1. Choose one channel
2. Three experiments
3. Outreach on a schedule
4. The funnel
5. CAC by channel

## Prerequisites

- [Step 40](../step-40-plugins-and-the-directories/)

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** Every message to a real person is approved by you before it is sent.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it argues against the channel you prefer. As your **developer**, it builds the funnel and the outreach schedule. As your **domain expert**, it explains where professionals in the field look for tools and who they trust. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 41, and write your "Done when" sentence at the top of `step-41-a-repeatable-channel/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-41-a-repeatable-channel/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Choose the channel.** Decide first, yourself: write in `venture/docs/decision-log.md` the channel you would bet on and why, from your interviews and pilots, and commit it before you ask your AI.

```text
Read my interview syntheses, my pilot iteration log and venture/docs/unit-economics.md. List the channels my buyers could be reached through, with the evidence for each from my own files, what each would cost, and how fast it would show results. Don't recommend one: compare them with the choice I logged in venture/docs/decision-log.md, tell me where the evidence argues against it, and ask me one question at a time. I decide, and write my choice in venture/docs/channel.md.
```

**3. Plan three experiments.**

```text
Help me design three experiments for my channel, each with a hypothesis, what I will do, the number that would confirm or refute it, and the time it takes. Write experiment-01.md to -03.md in venture/evidence/channel/ with the plan sections only.
```

**4. Outreach on a schedule.**

```text
Set up outreach for the channel: message templates, a follow-up cadence of at most two follow-ups, and a schedule (a Cron Trigger in venture/product/ or a scheduled Claude task, whichever I choose) that drafts each batch from my tracker and waits for my approval before anything is sent. The tracker in Git holds IDs, segments and status only; contact details stay outside the repo. Follow the rules on unsolicited messages in my country; tell me where I must check them.
```

**5. The funnel and CAC.** After the experiments:

```text
Fill in the results of each experiment from my tracker and usage data, then write venture/docs/funnel.md: each stage from first contact to paying customer with its numbers and conversion rate, and CAC for this channel, counting my own time at the rate I give you. Tell me honestly whether the channel looks repeatable, and what would make it so.
```

**6. Talk it through with your co-founder.** Keep the channel honest. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
Before each experiment, ask me for my hypothesis and the number that would prove it wrong, and write them in this step's NOTES.md. After it, compare the result with the prediction, and tell me honestly whether to stop, double down or change the channel. Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md.
```

**7. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let Claude improve the work in rounds. Then, in GitHub Desktop, read the whole diff (no secrets, no personal details, no customer data), commit it as `step-41: <what you did>`, tag it `step-41-done` in **History**, and click **Push origin**.

## Testing targets

- Three experiments, each with a hypothesis written before it ran
- CAC for the channel, with its calculation

## Practice questions

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-41.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Ten questions written like the exam's, each at another startup's moment of decision. The first five are on one shared case: read the case, and look for the fact or the constraint that decides each question. The other five stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 41` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: Bicycle shops around Daejeon

> Seo-yeon runs Baram Desk in Daejeon, alone. Its AI Worker prepares warranty claims for bicycle repair shops. In twelve interviews, eight owners said that they hear about new tools from their parts wholesaler. Three hear about them in an online group for repair shops, and one found a tool by a web search.
>
> Four shops took part in the pilot. All four are members of the online group. Two of them will start to pay on 1 September, whatever the experiments bring.
>
> It is the middle of July 2026. By the end of September, Seo-yeon wants three finished experiments on one channel. Each one runs from a Monday to a Sunday. Seo-yeon counts their own work at 20,000 won an hour.
>
> **Constraints**
>
> 1. The wholesaler takes on new partners once a year, in January.
> 2. Most repair shops close for the first full week of August.
> 3. The online group allows a seller one post or reply a week. A seller may write privately only to members who asked for it.
> 4. Seo-yeon has eight hours a week for calls with shops. One call takes an hour.

**1.** What should Seo-yeon do about the wholesaler this summer? *Choose one.*

- **A.** Leave it for now, and come back to it before January
- **B.** Drop it for good, and stay with the online group
- **C.** Make its visits to shops the channel of the experiments
- **D.** Run one of the three experiments with it, as a comparison

**2.** The hypothesis of the first experiment was six requests for a call. It ran from 3 to 9 August 2026 and brought two. What should Seo-yeon do next? *Choose one.*

- **A.** Record a miss, and test a new text for the post
- **B.** Record a miss, and leave the channel for a better one
- **C.** Record a miss, and repeat it unchanged in another week
- **D.** Record a success, because the week was a hard one

**3.** By the end of September, the experiments are done, and Seo-yeon adds up the numbers.

```text
All three experiments together

| Item | Amount |
| --- | --- |
| Fee for sellers in the group | 300,000 won |
| A short film for the posts | 150,000 won |
| Seo-yeon's own work | 30 hours |
| Shops in the group that now pay | 5 |
```

What is the CAC of this channel? *Choose one.*

- **A.** 90,000 won
- **B.** 350,000 won
- **C.** 210,000 won
- **D.** 150,000 won

**4.** A scheduled AI task will draft messages, and Seo-yeon approves every batch before it goes out. Which two jobs should the task get? *Choose two.*

- **A.** A reply under each question about warranty claims
- **B.** A follow-up to a member who asked for details
- **C.** The post for the group, one each week
- **D.** A short greeting to each new member of the group

**5.** In October, Seo-yeon plans one more experiment and looks at an ordinary week.

```text
One week in the online group

| Stage | Number |
| --- | --- |
| Members who saw the post | 620 |
| Asked for a call | 21 |
| Had a call | 8 |
| Started a trial | 5 |
| Became a paying customer | 3 |
```

What should the experiment change? *Choose one.*

- **A.** The trial, so that more of the shops pay at the end
- **B.** The channel, so that a second group sees the post
- **C.** The post, so that more of the members ask for a call
- **D.** The call, so that several shops join at a time

#### Single questions

**6.** A startup in Porto writes allergen lists for hotels. It has tried two channels, and both cost 3,000 euros. A hotel needs about ten weeks from the first call to a signature. The fair took place in week 1, and the newsletter began in week 8. It is now week 13.

| | Fair | Newsletter |
| --- | --- | --- |
| Calls | 40 | 40 |
| Signed | 6 | 2 |
| Still open | 0 | 25 |

What should the founder do? *Choose one.*

- **A.** Put the money into the fair, at 500 euros a customer
- **B.** Count the open deals too, at 111 euros a customer
- **C.** Compare the two channels when the open deals have ended
- **D.** Change the newsletter, as only 2 of its 40 calls signed

**7.** A startup has built an adapter to an accounting system's public API, and planned to sell through that vendor's marketplace. The vendor now closes the marketplace to new sellers for a year. The API stays open to every customer who signs in. All of the startup's 200 target firms use this system and belong to one trade association. What should the founder do first? *Choose one.*

- **A.** Wait for a year, and improve the adapter until the marketplace opens again
- **B.** Build an adapter for a second accounting system, and sell in its marketplace
- **C.** Rebuild the product so that it no longer needs the accounting system
- **D.** Keep the adapter, and test the trade association as the channel

**8.** A startup in Utrecht sells a worker to plant nurseries for 100 euros a month. Serving one customer costs 20 euros a month. In a vendor's marketplace, the startup also pays a fee of 30 euros a month, and winning a customer costs 300 euros. On its own site there is no fee, but winning a customer costs 700 euros. Customers stay 20 months in both cases. Which channel leaves more for each customer, over the whole time? *Choose one.*

- **A.** Its own site, by 600 euros
- **B.** The marketplace, by 370 euros
- **C.** The marketplace, by 400 euros
- **D.** Its own site, by 200 euros

**9.** A startup in Nairobi writes daily reports for laundries. After three experiments in one channel, winning a customer costs $800. Of this, $500 is the founder's visit to each laundry. A customer is worth $400 over its whole time. In the last experiment, half of the laundries got a video call instead of a visit, at almost no cost. As many of them signed. What should the founder do next? *Choose one.*

- **A.** Leave the channel, as its CAC is twice the LTV
- **B.** Go on with calls only, and measure the CAC again
- **C.** Spend more on visits, so that each one costs less
- **D.** Raise the price until a customer is worth $800

**10.** A founder in Hue wants to test radio spots for fish farms. The station sells only blocks of four weeks, paid in advance. Any target that the founder sets today would be a guess, but two feed dealers have used the station. Put the steps in order: (1) book and pay for the four weeks; (2) write down how many calls would be a success; (3) ask the two dealers how many calls they got; (4) count the calls, and decide.

Which order fits? *Choose one.*

- **A.** 3, 2, 1, 4
- **B.** 2, 3, 1, 4
- **C.** 3, 1, 2, 4
- **D.** 1, 3, 2, 4

### Answers

<details>
<summary>Open the answers only after you have answered all ten</summary>

**1. A.** Most owners hear about tools from the wholesaler, but it takes no new partner before January (constraint 1). The experiments have to end in September, so they need another channel. (B) gives up the channel that most owners named. It is only closed until January. (C) would be best, as eight of the twelve owners listen to the wholesaler. But no experiment there can end by September. (D) mixes two channels, and the plan is three experiments on one. The wholesaler couldn't start this summer either. *Domain 7, Unit Economics, Pricing and Growth (7.3 Channels and Go-to-Market).* Re-read: [What you will build](#what-you-will-build)

**2. C.** Most shops were closed that week (constraint 2), so the result says little about the post. The miss stays on record, and the same test in a normal week gives a fair answer. (A) is the usual next step after a miss. Here nobody knows yet whether the text was the problem. (B) gives up a channel that has not had one fair week. (D) changes the target after the result. The number was six, and two is a miss. *Domain 7, Unit Economics, Pricing and Growth (7.3 Channels and Go-to-Market).* Re-read: [Key concepts](#key-concepts)

**3. B.** The work costs 30 x 20,000 = 600,000 won. With the fee and the film, that makes 1,050,000 won. Two of the five shops come from the pilot, so the channel won three, at 350,000 won each. (A) leaves out the 30 hours, and also counts the two pilot shops. (C) divides by all five shops. Two of them are pilot shops, which would pay without any post. (D) counts the right three shops, but leaves out Seo-yeon's 30 hours. *Domain 7, Unit Economics, Pricing and Growth (7.3 Channels and Go-to-Market).* Re-read: [What you will build](#what-you-will-build)

**4. B, C.** Both stay within the group's rules (constraint 3). The weekly post is allowed, and the member with the follow-up asked to hear more. (A) looks helpful, but a reply counts like a post. The group allows a seller one a week. (D) reaches people at a good moment, but they haven't asked for a private message. *Domain 7, Unit Economics, Pricing and Growth (7.3 Channels and Go-to-Market).* Re-read: [What you will build](#what-you-will-build)

**5. D.** Seo-yeon can hold only eight calls a week (constraint 4), and 21 shops asked for one. More interest would not bring one customer more until each hour serves more shops. (A) could win two more shops at most, while 13 never get a call. (B) brings more requests as well, and 13 shops a week already get no call. (C) works on the biggest drop in the table, which is often the best place to start. Here it would only make the waiting list longer. *Domain 7, Unit Economics, Pricing and Growth (7.3 Channels and Go-to-Market).* Re-read: [Key concepts](#key-concepts)

**6. C.** A deal takes ten weeks, and the newsletter has run for five. Its 25 open deals can still change the result. (A) compares a finished channel with one that is halfway. With equal time, this would be the right sum. (B) counts 25 hotels that haven't signed. Some of them will say no. (D) repairs a text that may be working well. Most of its calls had no time to end yet. *Domain 7, Unit Economics, Pricing and Growth (7.3 Channels and Go-to-Market).* Re-read: [Key concepts](#key-concepts)

**7. D.** Only the way to the buyers has closed. The adapter still works, and all 200 firms can be reached through the association. (A) is right when no other way to the buyers exists, but here a year would be lost. (B) helps when a vendor closes its API. The target firms don't use the second system. (C) lowers the dependence on one vendor, but the firms keep their books there, and the API is still open. *Domain 3, Market Entry and Defensibility (3.1 Market Entry with the PPP Strategy).* Re-read: [Key concepts](#key-concepts)

**8. D.** The marketplace leaves 50 x 20 - 300 = 700 euros, and the own site leaves 80 x 20 - 700 = 900 euros. The difference is 200 euros. (A) leaves out what it costs to win each customer. (B) compares the two after one month only. The fee comes back every month. (C) compares only the cost of winning a customer, and forgets the fee. *Domain 3, Market Entry and Defensibility (3.1 Market Entry with the PPP Strategy).* Re-read: [Key concepts](#key-concepts)

**9. B.** Without the visits, a customer costs about $300, which is less than the $400 that a customer is worth. One more measured round shows whether this holds. (A) is the usual answer to these two numbers. Here most of the cost has a cause that the founder can take away. (C) would need cheaper visits, but each laundry still takes the founder's time. (D) asks buyers for twice as much, and nothing shows yet that they would pay it. *Domain 7, Unit Economics, Pricing and Growth (7.3 Channels and Go-to-Market).* Re-read: [Key concepts](#key-concepts)

**10. A.** The dealers' numbers make the target a sensible one, and the target must stand before the money is spent. The decision then has something to compare with. (B) puts a number on paper before the founder knows what is usual. Such a guess would be changed as soon as the dealers answer. (C) pays before the founder knows which result would be worth the money. (D) pays first, and learns only then whether the station brings calls at all. *Domain 7, Unit Economics, Pricing and Growth (7.3 Channels and Go-to-Market).* Re-read: [Key concepts](#key-concepts)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-41-a-repeatable-channel/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] `channel.md` explains the choice of one channel from your own evidence
- [ ] At least three experiments, each with a hypothesis, numbers and what you learned
- [ ] Outreach runs on a schedule, and you approve each batch; no contact details in Git
- [ ] `funnel.md` gives each stage's numbers and CAC by channel, with the calculation
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** this step's main decision is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the step's main decision is yours, made before your AI argued the other side
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-41-done` and pushed

## References

- [*The Founder's Playbook*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup)
- [34.3 How work arrives](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/workers-delegate-workflows-execute/how-work-arrives/)

---

← [Step 40: Plugins and the Directories](../step-40-plugins-and-the-directories/) · [Roadmap](../README.md#roadmap) · [Step 42: The Founder Operating System](../step-42-the-founder-operating-system/) →
