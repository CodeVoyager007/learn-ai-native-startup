# Step 48: Build Go-to-Market

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts your next unfinished step by itself (or type `Teach me step 48` for this one) and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

One working channel got you through the Launch stage. Scaling needs a go-to-market function: knowing your segments, saying the right thing to each audience, selling the same way every time, and a pipeline that keeps running when you are busy. In this step you build it, with Claude doing much of the recurring work on a schedule, measured against the channel from step 41.

> 🚀 **For your venture:** Ledger Desk now sells to three segments (independent retailers, small service businesses, and accounting firms that resell it), each with its own message, its own proof and its own path to a signed order form.

> 🎓 **In a class?** This step is part of **class 29 of 31**, with step 49. Open the [class 29 workspace](../docs/classes/class-29.md) for the day's plan and prompts. In class: instructions 1 to 3. At home: instructions 4 to 6, the practice questions and `NOTES.md`. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

**Time:** about 10 hours.

## Learn first

- [*The Founder's Playbook*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup), the Scale stage: building a real go-to-market function, and why founders find it hard.
- [Two ways customers use your product](https://agentfactory.panaversity.org/from-skills-to-income/two-ways-customers-use-your-product/). Direct customers, and customers who reach you through their AI app.
- [docs/privacy-and-evidence.md](../docs/privacy-and-evidence.md). Prospect lists, contact details and case results stay out of Git, and companies are named only with written permission. Follow the rules on unsolicited messages where you and your prospects live.

## Why this step matters

Founder-led selling works until the founder is the limit. A go-to-market function written down (who you sell to, what you say, how a deal moves, what you measure) is what lets a first salesperson, a partner, or a scheduled worker sell as well as you do. It is also what investors look at when they ask how you will grow.

## The trap to avoid

Expanding before you are ready. A channel that worked for one segment tempts you to open five more at once, with five messages and no proof for any of them. The playbook warns against this at Launch, and it gets more expensive at Scale. Add a segment only when you have its proof, its message and its numbers, and let each new channel beat the step 41 baseline before it gets more money or time. Automation makes the same mistake faster, so every message to a real person is still approved by a person.

## What you will learn

- Define market segments from your own customer data
- Write a message for each audience: buyers, users, partners and investors
- Set a brand voice that Claude and new people can follow
- Write a sales playbook from first contact to signed order form
- Run a content and outbound pipeline on a schedule, and report on it

## What you will build

In `venture/docs/gtm/`:

- `segments.md`: your segments from customer and pipeline data, each with its size, its buyer, its proof (anonymized case results) and its contribution.
- `messages.md`: for buyers, users, partners and investors in each segment, the problem in their words, the result you deliver, the proof and the next step.
- `brand-voice.md`: how the company sounds, with examples of right and wrong, written so Claude can follow it (make it a skill in `venture/skills/`).
- `sales-playbook.md`: each stage from first contact to signed order form, its exit criteria, the materials used, and the objections you hear with your answers.
- A content and outbound pipeline: content drafted by Claude in the brand voice and approved by you, outbound from step 41 extended to each segment, run on a schedule, with every message to a real person approved before it is sent.
- `pipeline-report.md`: a weekly report of the pipeline by segment and stage, and CAC by channel against step 41.

## Key concepts

- **Go-to-market**: How a company finds, wins and keeps customers, written down and repeatable.
- **Segment**: A group of customers with the same problem, buyer and proof.
- **Message**: What you say to one audience in one segment.
- **Brand voice**: How the company sounds, in a form others can follow.
- **Pipeline**: Deals in progress, by stage.

## Outline

1. Segments from your own data
2. A message for each audience
3. A brand voice others can follow
4. The sales playbook
5. A pipeline that runs on schedule
6. Measured against your channel

## Prerequisites

- [Step 47](../step-47-enterprise-ready/)

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** Content and messages go out only after you approve them.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it challenges each message as a sceptical buyer. As your **developer**, it builds the pipeline on a schedule. As your **domain expert**, it writes messages in the words your buyers use, for your expert to check. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 48, and write your "Done when" sentence at the top of `step-48-build-go-to-market/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-48-build-go-to-market/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Segments and messages.**

```text
From my customer and pipeline data (aggregated, no names) and venture/docs/unit-economics.md, help me define two or three segments in venture/docs/gtm/segments.md, each with size, buyer, proof and contribution. Then draft messages.md: for buyers, users, partners and investors in each segment, the problem in their words (quote anonymized interview lines), the result, the proof and the next step. Flag any claim we can't prove.
```

**3. Voice and playbook.**

```text
From my best existing writing (the security page, the case results, my emails, anonymized), draft brand-voice.md with rules and right and wrong examples, and turn it into a skill in venture/skills/brand-voice/. Then draft sales-playbook.md from my pilots and step 41 funnel: each stage, its exit criteria, materials and the objections we hear with our answers.
```

**4. The pipeline on a schedule.**

```text
Extend the step 41 outreach to each segment, and add a content pipeline: each week, Claude drafts content in the brand voice from our real results, and I approve before anything is published or sent. Then build a weekly pipeline report by segment and stage, with CAC by channel compared with step 41. Run it once and show me.
```

**5. Talk it through with your co-founder.** Hand the playbook to a first salesperson. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
Play our first salesperson on their first day, with only our go-to-market documents. Ask me the questions you would need answered to sell well, and tell me which of them the documents should have answered. Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md.
```

**6. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let Claude improve the work in rounds. Then, in GitHub Desktop, read the whole diff (no secrets, no personal details, no customer data), commit it as `step-48: <what you did>`, tag it `step-48-done` in **History**, and click **Push origin**.

## Testing targets

- Every claim in the messages has proof, or is flagged
- The pipeline report runs on schedule

## Practice questions

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-48.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Eleven questions written like the exam's, each at another startup's moment of decision. The first five are on one shared case: read the case, and look for the fact or the constraint that decides each question. The other six stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 48` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: Warm flowers in Miami

> Germán runs Reclamo Claro, near Medellín. When a farm's flowers arrive too warm in Miami, its AI worker files the claim against the airline. For 14 farms, the airlines now pay after 12 days, and no longer after 40. Exporters of fresh herbs come next. They use the same three airlines, under the same claim rules.
>
> The airlines' claims teams could recommend the service too. Their own form already makes every claim complete. They lose money when a farm and its importer both claim for the same box. Reclamo Claro asks the importer about each box before it files.
>
> Ten farms saw a demo and then asked for a price. At six, the owner had seen a finished claim, and all six signed. At the other four, only the quality manager had seen one. They had sent old claims for a test, but never signed.
>
> **Constraints**
>
> 1. Only the owner of a farm or an export firm can sign.
> 2. Germán's channel from step 41, referrals between farms, costs $500 for each customer won. This counts his own time at $20 an hour.
> 3. From 15 January to 14 February, the flower farms pack for Valentine's Day. They read no offers, whatever these are about.

**1.** What should the first message to a herb exporter say about results? *Choose one.*

- **A.** "No herb exporter has used it yet. We offer you a measured trial."
- **B.** "The airlines will pay your claims after 12 days, not 40."
- **C.** "The airlines paid 14 flower farms after 12 days, not 40."
- **D.** "Exporters of flowers and herbs get their money after 12 days."

**2.** Which line should open the message to an airline's claims team? *Choose one.*

- **A.** "Farms that work with us get their money 28 days sooner."
- **B.** "We ask the importer first, so that you don't pay twice."
- **C.** "Our AI worker already files the claims of 14 farms."
- **D.** "Every claim reaches you complete, with photos and codes."

**3.** Germán writes the sales playbook. When does a deal move on from the demo stage to the offer stage? *Choose one.*

- **A.** When the quality manager has asked for a price
- **B.** When the farm has sent old claims for a test
- **C.** When the quality manager has set a starting date
- **D.** When the owner has seen a finished claim

**4.** Germán tried two new channels for a quarter.

```text
Channel                    Money spent   Germán's hours   Customers won
Partner (a box supplier)   $1,000        60               4
Direct messages            $1,800        20               5
```

Which of the two should get more money next quarter? *Choose one.*

- **A.** Both of the channels
- **B.** Only the partner channel
- **C.** Only the direct messages
- **D.** Neither of the channels

**5.** It is 12 January. Germán reads the drafts for the next four weeks of outreach. Which plan should he approve? *Choose one.*

- **A.** Messages to flower farms about claims in the busy weeks
- **B.** Messages to herb exporters, and none to flower farms
- **C.** Messages to both segments, but shorter ones to the farms
- **D.** Messages to both segments, in the usual weekly rhythm

#### Single questions

**6.** A founder in Gaborone has won 18 deals alone. The first salesperson now has the list of segments, a message for each one, and a full calendar of demos. But seven of eight deals ended after the demo. Buyers asked the same three hard questions each time. And the salesperson went on for weeks with firms that would never sign. Which TWO parts does the sales playbook need? *Choose two.*

- **A.** More segments, so that weak deals can be replaced
- **B.** The founder's answers to the usual hard questions
- **C.** A discount that can be offered right after the demo
- **D.** The sign that must be there before a deal moves on

**7.** A founder in Tromso reads and approves every message that goes to a buyer. There are now 40 a day, each written for one firm, and this takes two hours. Nearly all are good, but last week one praised a product that the firm doesn't sell. The co-founder knows the buyers just as well, and has time each morning. What should change? *Choose one.*

- **A.** The co-founder approves half of the messages each day
- **B.** The founder approves four of the 40 as a sample
- **C.** The brand voice skill checks the messages and sends the good ones
- **D.** The startup sends only ten a day, which can be read quickly

**8.** A startup in Udaipur prepares bookings for wedding halls, and can add one segment this year. Hotels are many, and a plain model does their work well by now. Old palaces are few. Each has its own rules on fire and noise, and a plain model fails 31 of 40 such cases. The startup's expert ran a palace for years. Both would bring the same money this year. A large rival will enter both segments next year. Which one should the founder add? *Choose one.*

- **A.** The hotels, as more customers mean more protection
- **B.** The hotels, as the product can serve them without a change
- **C.** The palaces, as few others can get their cases right
- **D.** Neither, as a rival of that size would win both of them

**9.** A startup's worker compares hotels' room prices with the market. It reads the prices from one hotel system, through an adapter, and writes nothing. Thirty hotels on a second system, Belo, now ask for the product. Belo's API accepts no idempotency key, and it can't say what happened to an earlier call. What should the founder do? *Choose one.*

- **A.** Add an adapter for Belo behind the same port, for reading only
- **B.** Wait until Belo's API accepts a key with each call
- **C.** Add a full adapter for Belo, and let a person settle unknown writes
- **D.** Build a separate product for the hotels that use Belo

**10.** A startup in Cebu wants to sell to dive shops, and none has used the product yet. Every message that the startup writes begins with a result from the same segment. Put the steps in order: (1) write the message to the owners; (2) run a pilot with two shops; (3) start the weekly outreach to 100 shops; (4) ask five owners how last season went.

Which order fits? *Choose one.*

- **A.** 4, 1, 2, 3
- **B.** 1, 4, 2, 3
- **C.** 4, 1, 3, 2
- **D.** 4, 2, 1, 3

**11.** Last month, a startup in Tbilisi wrote to 200 winery owners and 200 cellar staff. Each answer costs the founder a call of one hour. Of the staff, 30 answered and none signed. Of the owners, 4 answered and 3 signed. The founder can send 400 messages again next month. Who should get them? *Choose one.*

- **A.** The staff, as more than seven times as many answered
- **B.** The owners, as only their answers led to a contract
- **C.** Half to each group, as before, for one more month
- **D.** The staff, with a new text that asks them to sign

### Answers

<details>
<summary>Open the answers only after you have answered all eleven</summary>

**1. C.** The same airlines pay herb exporters under the same rules, so the farms' result matters to them. The sentence says plainly whose result it is. (A) is right when a result can't be carried over to a new segment. Here it hides proof that fits. (B) promises a result that no herb exporter has had yet. (D) claims a result for herbs, and there is none. *Domain 7, Unit Economics, Pricing and Growth (7.3 Channels and Go-to-Market).* Re-read: [What you will build](#what-you-will-build)

**2. B.** The airline loses money when two companies claim for one box, and Reclamo Claro already prevents this. The line answers the airline's problem, and not the farm's. (A) is the strongest line for a farm owner. For an airline, it only means paying sooner. (C) shows that others use the service, but it doesn't say what the claims team gains. (D) would help a team that has to ask for missing photos. The airlines' own form has already solved this. *Domain 7, Unit Economics, Pricing and Growth (7.3 Channels and Go-to-Market).* Re-read: [Key concepts](#key-concepts)

**3. D.** All six deals with this sign were won, and all four without it stalled. The owner is also the one who signs (constraint 1). (A) happened in all ten deals, so it can't separate the good ones from the rest. (B) asks the farm for some real work, which is often a good sign. The four stalled farms had done it too. (C) sounds like a decision, but this person can't sign. *Domain 7, Unit Economics, Pricing and Growth (7.3 Channels and Go-to-Market).* Re-read: [What you will build](#what-you-will-build)

**4. C.** With Germán's time, a customer costs ($1,800 + $400) / 5 = $440 by message, and ($1,000 + $1,200) / 4 = $550 through the partner. Only the messages beat $500. (A) would be right if only the money spent counted. Then both would be below $500. (B) looks cheapest at $250 for each customer, but only if 60 hours of Germán's time cost nothing. (D) is wrong for the messages, which cost $60 less for each customer than the referrals. *Domain 7, Unit Economics, Pricing and Growth (7.3 Channels and Go-to-Market).* Re-read: [The trap to avoid](#the-trap-to-avoid)

**5. B.** The farms read nothing in these weeks (constraint 3), but nothing keeps the herb exporters from reading. The work goes where somebody can answer. (A) fits the season well, as many flowers travel then. But no farm would read it before the season is over. (C) helps with readers who have little time. These have none. (D) keeps the pipeline steady, which is good in most months. Half of it would be wasted now. *Domain 7, Unit Economics, Pricing and Growth (7.3 Channels and Go-to-Market).* Re-read: [Key concepts](#key-concepts)

**6. B, D.** The founder won 18 deals, and so has answers and knows the signs. The salesperson has neither. So the deals end at the same three questions, and weeks go to firms that will never sign. (A) is right when a segment is too small. New segments would ask the same questions. (C) helps when buyers want the product and stop at the price. These buyers stopped at three questions. *Domain 7, Unit Economics, Pricing and Growth (7.3 Channels and Go-to-Market).* Re-read: [What you will build](#what-you-will-build)

**7. A.** A person has to read each message, but this person needn't be the founder. The co-founder can judge them as well, so nothing gets slower. (B) is a fair way to check texts that are all alike. These are all different, so the wrong ones would be among the 36 others. (C) checks how a text sounds. It can't know what a firm sells. (D) is right when nobody else can approve. Here it would lose 30 good messages a day. *Domain 7, Unit Economics, Pricing and Growth (7.3 Channels and Go-to-Market).* Re-read: [The trap to avoid](#the-trap-to-avoid)

**8. C.** The rules of the palaces are hard, and the expert knows them. Each palace adds cases that a rival would first have to learn. (A) is what many founders hope for. But a rival with a plain model could serve the same hotels tomorrow. (B) is a good reason when speed or cost decides. What is easy for this startup is easy for a rival too. (D) is right about the hotels. In the palaces, a large rival would also have to learn the rules first, and this startup has a year and an expert. *Domain 3, Market Entry and Defensibility (3.2 The Moat).* Re-read: [Key concepts](#key-concepts)

**9. A.** The product only reads prices, and a failed read can simply be made again. So the missing key does no harm, and the adapter declares that it can't write. (B) would be a reason to wait if the product sent payments and nobody could check them. (C) is right for a product that changes records in Belo. This one never does, so the extra work brings nothing. (D) gives the founder two products to look after, although the job is the same in both systems. *Domain 3, Market Entry and Defensibility (3.1 Market Entry with the PPP Strategy).* Re-read: [Key concepts](#key-concepts)

**10. D.** The talks show the problem, and the pilot brings the first result in this segment. Only then can the message be written and sent out. (A) is the usual order when a result from another segment is enough. This startup would have no result with which the message can begin. (B) writes to owners before the founder knows what their problem is. (C) sends 100 messages before one dive shop has shown that the product helps. *Domain 7, Unit Economics, Pricing and Growth (7.3 Channels and Go-to-Market).* Re-read: [What you will build](#what-you-will-build)

**11. B.** Four hours with owners brought three customers, and 30 hours with staff brought none. (A) follows the larger number of answers. That is a good guide before anybody has had the time to sign, but here the calls have been held. (C) is careful, and it is right when the two results are close. Here one more month would pay again for what is known. (D) changes the text, but the staff did read and answer it. After 30 calls, none of them signed. *Domain 7, Unit Economics, Pricing and Growth (7.3 Channels and Go-to-Market).* Re-read: [What you will build](#what-you-will-build)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-48-build-go-to-market/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] Segments, messages for each audience, a brand voice skill and a sales playbook in `venture/docs/gtm/`
- [ ] A content and outbound pipeline on a schedule, with every message to a real person approved by you
- [ ] A weekly pipeline report by segment and stage, with CAC by channel against step 41
- [ ] No prospect's or customer's personal details in Git, no company named without written permission, and outreach follows the unsolicited-message rules where you and your prospects live ([privacy and evidence](../docs/privacy-and-evidence.md))
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** this step's main decision is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the step's main decision is yours, made before your AI argued the other side
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-48-done` and pushed

## References

- [*The Founder's Playbook*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup)
- [Two ways customers use your product](https://agentfactory.panaversity.org/from-skills-to-income/two-ways-customers-use-your-product/)

---

← [Step 47: Enterprise Ready](../step-47-enterprise-ready/) · [Roadmap](../README.md#roadmap) · [Step 49: The Financial Model](../step-49-the-financial-model/) →
