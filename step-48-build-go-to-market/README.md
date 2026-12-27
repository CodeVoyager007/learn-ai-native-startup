# Step 48: Build Go-to-Market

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

**6.** Which TWO belong in a go-to-market function? *Choose two.*

- **A.** Segments, each with its problem, buyer and proof
- **B.** A rule that the founder personally closes every deal
- **C.** A repeatable sales playbook and a pipeline that runs on schedule
- **D.** A discount for each new segment until ten customers have signed

**7.** The coding agent drafts outreach for a new segment on a schedule. What must happen before messages reach real people? *Choose one.*

- **A.** The agent sends them once a sample of ten has been approved
- **B.** A person approves every message to a real person
- **C.** The agent checks them against the brand voice guide and sends them if they pass
- **D.** The messages are sent to a small test group of real people without review first

**8.** A founder expands into a new segment. Which go-to-market choice also deepens the moat? *Choose one.*

- **A.** Copying the previous segment's message word for word to save time
- **B.** Adding a feature the new segment asked for that every rival already has
- **C.** Offering the new segment a lower price than any rival can match
- **D.** Building the segment's own edge cases into the suite as deals come in

**9.** A startup's worker compares hotels' room prices with the market. It reads the prices from one hotel system, through an adapter, and writes nothing. Thirty hotels on a second system, Belo, now ask for the product. Belo's API accepts no idempotency key, and it can't say what happened to an earlier call. What should the founder do? *Choose one.*

- **A.** Add an adapter for Belo behind the same port, for reading only
- **B.** Wait until Belo's API accepts a key with each call
- **C.** Add a full adapter for Belo, and let a person settle unknown writes
- **D.** Build a separate product for the hotels that use Belo

**10.** Put these in order: (1) build the pipeline on a schedule; (2) define segments with proof; (3) write messages per audience and the sales playbook; (4) measure against the step 41 baseline. *Choose one.*

- **A.** 3, 2, 1, 4
- **B.** 2, 1, 4, 3
- **C.** 2, 3, 1, 4
- **D.** 1, 2, 3, 4

**11.** A founder's coding agent drafts content for three segments, and the messages read like three different companies. What fixes this? *Choose one.*

- **A.** One message for every segment, so all audiences hear exactly the same words
- **B.** A written brand voice with examples, which the agent and new people both follow
- **C.** The founder rewriting every draft by hand before it goes out to anyone
- **D.** A different AI tool for each segment, chosen for the tone that suits it

### Answers

<details>
<summary>Open the answers only after you have answered all eleven</summary>

**1. C.** The same airlines pay herb exporters under the same rules, so the farms' result matters to them. The sentence says plainly whose result it is. (A) is right when a result can't be carried over to a new segment. Here it hides proof that fits. (B) promises a result that no herb exporter has had yet. (D) claims a result for herbs, and there is none. *Domain 7, Unit Economics, Pricing and Growth (7.3 Channels and Go-to-Market).* Re-read: [What you will build](#what-you-will-build)

**2. B.** The airline loses money when two companies claim for one box, and Reclamo Claro already prevents this. The line answers the airline's problem, and not the farm's. (A) is the strongest line for a farm owner. For an airline, it only means paying sooner. (C) shows that others use the service, but it doesn't say what the claims team gains. (D) would help a team that has to ask for missing photos. The airlines' own form has already solved this. *Domain 7, Unit Economics, Pricing and Growth (7.3 Channels and Go-to-Market).* Re-read: [Key concepts](#key-concepts)

**3. D.** All six deals with this sign were won, and all four without it stalled. The owner is also the one who signs (constraint 1). (A) happened in all ten deals, so it can't separate the good ones from the rest. (B) asks the farm for some real work, which is often a good sign. The four stalled farms had done it too. (C) sounds like a decision, but this person can't sign. *Domain 7, Unit Economics, Pricing and Growth (7.3 Channels and Go-to-Market).* Re-read: [What you will build](#what-you-will-build)

**4. C.** With Germán's time, a customer costs ($1,800 + $400) / 5 = $440 by message, and ($1,000 + $1,200) / 4 = $550 through the partner. Only the messages beat $500. (A) would be right if only the money spent counted. Then both would be below $500. (B) looks cheapest at $250 for each customer, but only if 60 hours of Germán's time cost nothing. (D) is wrong for the messages, which cost $60 less for each customer than the referrals. *Domain 7, Unit Economics, Pricing and Growth (7.3 Channels and Go-to-Market).* Re-read: [The trap to avoid](#the-trap-to-avoid)

**5. B.** The farms read nothing in these weeks (constraint 3), but nothing keeps the herb exporters from reading. The work goes where somebody can answer. (A) fits the season well, as many flowers travel then. But no farm would read it before the season is over. (C) helps with readers who have little time. These have none. (D) keeps the pipeline steady, which is good in most months. Half of it would be wasted now. *Domain 7, Unit Economics, Pricing and Growth (7.3 Channels and Go-to-Market).* Re-read: [Key concepts](#key-concepts)

**6. A, C.** Segments define who to sell to and why. The way of selling is written down and keeps running. (B) it makes the founder the bottleneck; (D) a discount can start a segment, but it says nothing about who buys, why, or how the next deal is won. *Domain 7, Unit Economics, Pricing and Growth (7.3 Channels and Go-to-Market).* Re-read: [Key concepts](#key-concepts)

**7. B.** Automation makes mistakes faster; a person approves. (A) approving a sample lets the rest go unchecked; each message to a real person is approved; (C) a style check isn't a person's approval; (D) a test group is still real people. *Domain 7, Unit Economics, Pricing and Growth (7.3 Channels and Go-to-Market).* Re-read: [Key concepts](#key-concepts)

**8. D.** Each segment's hard cases add judgment a rival lacks. (A) it weakens the go-to-market and adds nothing to the moat; (B) a feature rivals already have isn't a moat; (C) price can be matched; judgment can't. *Domain 3, Market Entry and Defensibility (3.2 The Moat).* Re-read: [Key concepts](#key-concepts)

**9. A.** The product only reads prices, and a failed read can simply be made again. So the missing key does no harm, and the adapter declares that it can't write. (B) would be a reason to wait if the product sent payments and nobody could check them. (C) is right for a product that changes records in Belo. This one never does, so the extra work brings nothing. (D) gives the founder two products to look after, although the job is the same in both systems. *Domain 3, Market Entry and Defensibility (3.1 Market Entry with the PPP Strategy).* Re-read: [Key concepts](#key-concepts)

**10. C.** Segments, messages, pipeline, measure. (A) messages need their segment first; (B) messages come before the pipeline runs; (D) a pipeline without segments has nothing to track. *Domain 7, Unit Economics, Pricing and Growth (7.3 Channels and Go-to-Market).* Re-read: [Key concepts](#key-concepts)

**11. B.** A brand voice written down, with examples, keeps drafts consistent while messages still differ by audience. (A) audiences need different messages, in one voice; (C) that makes the founder the bottleneck again; (D) more tools make the voice less consistent. *Domain 7, Unit Economics, Pricing and Growth (7.3 Channels and Go-to-Market).* Re-read: [What you will build](#what-you-will-build)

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
