# Step 10: Market and Competitors

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts your next unfinished step by itself (or type `Teach me step 10` for this one) and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

Every problem worth solving already has someone solving it, even if that someone is a spreadsheet and a tired owner. In this step you map your competitors in four tiers, make the strongest case for why each one would win and you would not, mine their customers' public reviews for complaints, size your market from public data with every assumption stated, find who holds the budget, and check three trends that help or hurt you. Then you work back from the size of company you want to build to the revenue and customers it needs, and judge whether your market can carry it. Every number has a source.

> 🚀 **For your venture:** Ledger Desk competes with bookkeeping software, local bookkeepers and accounting firms, the bank's own tools, and the owner who does it at midnight. Each one wins for some buyers, and you need to know which.

> 🎓 **In a class?** This step is part of **class 6 of 31**, with step 9. Open the [class 6 workspace](../docs/classes/class-06.md) for the day's plan and prompts. In class: instructions 1 to 3. At home: instructions 4 to 8, the practice questions and `NOTES.md`. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

**Time:** about 7 hours.

## Learn first

- [*The Founder's Playbook*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup), the Idea stage: sizing up competitors, market research and trend analysis, and the two challenges it names there, competitor neglect and the loss of objectivity.
- [How AI-native firms change whole industries](https://agentfactory.panaversity.org/from-skills-to-income/how-ai-native-firms-change-industries/). Why the services firms in your vertical, not only the software, are your competitors and your opportunity.

**Research tools:** Claude with web search, in your project. Every claim it brings back needs a link you open yourself.

## Why this step matters

Founders who ignore competitors find out about them from their first lost customer. Founders who overstate their market lose investors' trust in the first meeting. A small, honest market size and a clear view of who wins today tell you where you can win, and where not to try.

## The trap to avoid

Two traps, both named in the playbook. **Competitor neglect**: assuming that because your approach is new, nobody else is in the way. **Loss of objectivity**: using an AI research engine to collect evidence that you are right. A tool that finds anything will find support for anything. Here you ask Claude for the case for each competitor, and the market size is the smallest number you can defend, not the largest.

## What you will learn

- Map competitors in four tiers, including the ones that aren't software
- Make the strongest case for each competitor
- Mine public reviews for what customers already hate
- Size a market bottom-up, with every assumption stated and challenged
- Separate the person who pays from the people who influence the decision
- Mark trends as tailwinds or headwinds
- Work back from a target valuation to the revenue and customers it needs, and judge whether your market, or a path of markets, can get you there

## What you will build

`venture/docs/market.md`:

1. **Competitors in four tiers**: direct (doing the same work for the same buyers), indirect (solving the same problem another way, including doing nothing), possible acquirers, and adjacent players who could move in. For each: who they serve, how they charge, and the strongest case for why they win and you don't. For the incumbent systems your buyers already run, also note their API and their app marketplace: they are the ones you may [piggyback on](../docs/piggyback-protocol-pivot.md) before you compete with them.
2. **What their customers complain about**: the top complaints from public reviews, grouped, each with links. No reviewer's name is copied.
3. **Market size**: TAM, SAM and SOM, built bottom-up (number of buyers times what each spends), every assumption stated, sourced and challenged. The smallest defensible number is the headline.
4. **Who decides**: who holds the budget, who influences, who can block.
5. **Three trends**: one regulatory, one technological, one about the people you serve, each marked tailwind or headwind with a source.
6. **The road to scale**: the size of company you are aiming for, as a target valuation; the yearly revenue it needs at a revenue multiple you choose and label as an assumption (multiples are not a market benchmark: they move with growth, margins, retention and the market of the day); how many customers that revenue needs at your price; and what share of your SAM that is. If one market can't carry it, add an **expansion path**: your beachhead first, then two or three adjacent markets (the same buyer with a new job, the same job for a new buyer, or a new country), each sized bottom-up like the first. End with your verdict in your own words: a venture-scale market, a strong profitable company in a smaller market, or a reason to change market. All three are honest answers, and the evidence decides, not the ambition.

## Key concepts

- **TAM, SAM, SOM**: The total market, the part you can serve, and the part you can realistically win in the next few years.
- **Bottom-up sizing**: Buyers you can count times what each spends, instead of a share of a big number.
- **Indirect competitor**: Anything the buyer uses instead of you, including a person or a spreadsheet.
- **Budget holder**: The person who signs.
- **Work back**: Starting from the size of company you want and calculating the revenue and customers it needs.
- **Expansion path**: The order of adjacent markets you plan to enter after your beachhead, each sized on its own.

## Outline

1. Four tiers of competitors
2. The case for each
3. What their customers complain about
4. A market size you can defend
5. Who decides
6. Three trends
7. The road to scale

## Prerequisites

- [Step 9](../step-09-a-problem-you-can-test/)

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** Check every link Claude gives you yourself, before it goes in the file.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it argues each competitor's case. As your **developer**, it has no code to write yet. As your **domain expert**, it explains how buyers in the field choose, buy and switch today. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 10, and write your "Done when" sentence at the top of `step-10-market-and-competitors/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-10-market-and-competitors/README.md, venture/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Map the competitors.**

```text
Using web search, list competitors for my vertical (venture/docs/vertical-decision.md) and beachhead in four tiers: direct, indirect (including doing nothing or a spreadsheet), possible acquirers and adjacent players. For each, give who they serve, how they charge and a link to a page that shows it; for the systems my buyers already run, also their public API and app marketplace. Mark anything you couldn't confirm from a source. Don't start market.md yet.
```

**3. Argue their case.**

```text
For each of the five most important competitors, make the strongest case for why a buyer in my beachhead chooses them and not me, as their best salesperson would. Then search public reviews of each and group the top complaints, with links, without copying any reviewer's name. Create venture/docs/market.md with sections 1 and 2.
```

**4. Size the market, smallest first.**

```text
Help me size the market bottom-up: how many buyers in my beachhead and in the wider vertical, and what each spends today on the problem, from public sources. State every assumption, link its source, and then challenge each one as a sceptical investor would. Give TAM, SAM and SOM, and make the smallest defensible SOM the headline. Write section 3.
```

**5. Who decides, and the trends.**

```text
From my vertical and what we found, help me write who holds the budget, who influences and who can block a purchase (section 4), and three trends (regulatory, technological, about the people we serve), each marked tailwind or headwind with a source (section 5). Then reread market.md and tell me where I'm being optimistic.
```

**6. The road to scale.** Before you open the prompt, write in `NOTES.md`, on your own: the valuation you are aiming for, the revenue multiple you will assume and why, and your guess at whether your market can carry it. Your AI checks the arithmetic and argues with you; the ambition and the verdict are yours.

```text
Read venture/docs/market.md and my road-to-scale guess in NOTES.md. Work back from my target valuation: the yearly and monthly revenue it needs at my multiple, and the number of customers that needs at my price, showing every calculation. Compare that number with my SAM and tell me what share of it I would need. If it is more than I can defend, help me size two or three adjacent markets bottom-up, the same way as section 3, and order them as an expansion path. Then argue the opposite of my verdict as a sceptical investor would. Write section 6 with my verdict in my words, and don't soften it.
```

**7. Talk it through with your co-founder.** Let the strongest competitor attack you. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
Play the best-funded competitor in my map. Tell me how you would beat my venture in the next year, and what you would never bother to copy. Then step out of the role and tell me what that means for where we should start. Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md.
```

**8. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let Claude improve the work in rounds. Then, in GitHub Desktop, read the whole diff (no secrets, no personal details, no customer data), commit it as `step-10: <what you did>`, tag it `step-10-done` in **History**, and click **Push origin**.

## Testing targets

- Every number and every claim about a competitor has a link that opens and says what the file says
- The market size states every assumption
- The road to scale shows each calculation, labels the multiple as an assumption, and checks the customers it needs against your SAM

## Practice questions

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-10.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Twelve questions written like the exam's, each at another startup's moment of decision. The first six are on two shared cases: read the case, and look for the fact or the constraint that decides each question. The other six stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 10` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: Safety reports for factories

> Nusrat, in Dhaka, plans an AI Worker that writes the monthly safety report of small clothing factories. The foreign brands that buy the clothes ask for it. A registered inspector has to sign each report.
>
> The country has 1,200 small factories that need one. Nusrat can reach 300 of them through an association. Of 30 members that Nusrat called, 12 pay a consultant, and they pay 15,000 taka a month. The other 18 write the report themselves and pay nobody.
>
> Nusrat is not looking for investors. Nusrat wants a company that pays six people well, and that needs 6 million taka a year.
>
> **Constraints**
>
> 1. One inspector works with Nusrat and can sign 50 reports a month. A second one can't be found in the next few years.
> 2. A factory's owner pays for the report. Each brand accepts reports only from the firms on its list, and its office in Dhaka keeps that list.

**1.** The market section should open with what Nusrat can really win in the next three years. Which yearly revenue is that? *Choose one.*

- **A.** 9 million taka
- **B.** 3.6 million taka
- **C.** 21.6 million taka
- **D.** 216 million taka

**2.** Which verdict should end the section on the road to scale? *Choose one.*

- **A.** This market is enough, and no second one is needed
- **B.** This market is enough only if the price goes up a lot
- **C.** This market comes first, and two countries come next
- **D.** This market is too small, and Nusrat should choose another

**3.** The owner of a first factory likes the offer and is ready to pay. What should Nusrat do next? *Choose one.*

- **A.** Ask the accountant to set the money aside for a year
- **B.** Ask the owner to sign for a first year at a fixed fee
- **C.** Ask the safety officer to use one report as a test
- **D.** Ask the brand's office to add the startup to its list

#### Case 2: Service records in Ankara

> Kerem and Ece, in Ankara, plan an AI Worker for the managers of apartment buildings. It collects the technicians' notes on each boiler, and writes the monthly service record for the city. The startup has no technicians, and doesn't want any.
>
> They asked 40 managers. Thirty write the record themselves, in a spreadsheet. Six use Defter, a repair company with technicians, whose app also writes the record. It has just raised a lot of money.
>
> Zirve makes boilers, and 7 of 10 buildings in the city have only Zirve boilers. Their managers already have a service contract with Zirve. From March, Zirve will write the record and send it to the city as part of this contract, at no extra cost. It does this only for its own boilers.
>
> **Constraints**
>
> 1. The city takes one record for each building, with all its boilers in it.
> 2. If the city rejects a record, the building's manager pays a fine.

**4.** The founders argue their competitors' cases. What is the strongest reason why a manager in Ankara would not buy from them next spring? *Choose one.*

- **A.** Zirve gives the finished record with a contract they have
- **B.** The spreadsheet costs nothing, and managers know it
- **C.** Defter has the money to build a better app very soon
- **D.** The city may bring its own form for service records

**5.** Kerem groups the complaints in public reviews of Defter.

```text
Technician arrived too late          48
Boiler was cold for days             31
City rejected the record             19
Yearly price went up                 12
```

On which complaint should the founders build their offer? *Choose one.*

- **A.** City rejected the record
- **B.** Boiler was cold for days
- **C.** Technician arrived too late
- **D.** Yearly price went up

**6.** Which buildings should the founders aim at first? *Choose one.*

- **A.** Buildings whose managers use a spreadsheet
- **B.** Buildings with the largest number of boilers
- **C.** Buildings with boilers from several makers
- **D.** Buildings whose boilers all come from Zirve

#### Single questions

**7.** A startup plans to sell a worker that makes the weekly shift plan for small cafés. Of 25 cafés asked, 14 swap shifts in a group chat, 9 pin a paper plan to the wall, and 2 pay an accountant to do it. A new app has raised a lot of money and is in the news, but no café has heard of it. The founder can study two competitors closely before the first sales talks. Which TWO? *Choose two.*

- **A.** The new app with the most money
- **B.** The paper plan on the wall
- **C.** The accountants who do it for a fee
- **D.** The group chat with the staff

**8.** A startup in Lublin will do the billing for driving schools, and has to write each bill into the school's own system. It wants to start inside one system. The founder's competitor map says this about the systems that the schools use.

```text
System     Schools   API              Marketplace
System 1   55%       read only        yes
System 2   28%       read and write   yes
System 3   5%        read and write   yes
System 4   12%       none             no
```

With which system should the startup begin? *Choose one.*

- **A.** System 1
- **B.** System 2
- **C.** System 3
- **D.** System 4

**9.** A startup in Tartu fills in the yearly tax form for artists. From next year, the state will fill in this form by itself for everyone who earns less than 30,000 euros. Of the artists on the founder's list, 85 percent earn less. What should change in the market section? *Choose one.*

- **A.** Nothing, until the first year shows how many use it
- **B.** The price: a lower one, so that all the artists stay
- **C.** The trend: a tailwind, as digital data makes forms cheaper
- **D.** The SAM: only artists above 30,000 euros

**10.** A startup in Brno writes service plans for lifts, inside the systems that its buyers use. From May, the largest vendor takes 30 percent of each sale in its marketplace, and no longer 5. Its API stays open to everyone, and its rules allow direct sales. Eight of ten buyers came through a recommendation, and pay in the marketplace only because it is easy. What should the founders do? *Choose one.*

- **A.** Stay in this system, and send these buyers an invoice directly
- **B.** Leave this system, and work only in the other ones
- **C.** Keep the marketplace, and raise the price for everyone
- **D.** Build a system for lifts, and ask the buyers to move in

**11.** A startup sells a worker that plans appointments for small clinics, for 80 dollars a month. In one clinic, the nurses love it. The practice manager may spend up to 100 dollars a month without asking anyone. The doctor who owns the clinic signs everything above that, and usually answers after some weeks. To whom should the founder send the offer? *Choose one.*

- **A.** To the doctor, who owns the clinic and signs
- **B.** To the nurses, who will use it every day
- **C.** To the practice manager, who runs the place
- **D.** To all three, so that nobody feels left out

**12.** A founder in Ghent aims for a company worth 40 million euros. With a revenue multiple of 8, marked as an assumption, it needs 5 million a year. At 5,000 euros a customer, that is 1,000 customers. The SAM has 2,500. The strongest competitor has won 12 percent of it in ten years. What should the road to scale say? *Choose one.*

- **A.** This market is enough, because its SAM has 2,500 customers
- **B.** The multiple should be 20, so that 400 customers are enough
- **C.** This market comes first, then the next ones, each counted
- **D.** The goal needs only a small part of all companies in Europe

### Answers

<details>
<summary>Open the answers only after you have answered all twelve</summary>

**1. A.** About 120 members pay today, but signatures stop at 50 factories (constraint 1). 50 x 15,000 x 12 is 9 million. (B) takes 40 percent of the 50 reports. But 120 members pay today, so the inspector can fill the whole month. (C) counts the 120 members who pay today. It is what the association offers, but nobody could sign for 70 of them. (D) counts every small factory in the country. That is the total market, and not what Nusrat can win. *Domain 2, Idea Validation and Customer Discovery (2.3 Problem Hypotheses and Markets).* Re-read: [Key concepts](#key-concepts)

**2. A.** Nusrat works back from 6 million taka a year. That is 34 factories, and the inspector can sign for 50. A good company in a small market is an honest answer. (B) asks for a price that nobody pays today, although the present price already reaches the goal. (C) is right when one market can't carry the goal. Here it would add work that the goal doesn't need. (D) would be true for a company that needs far more customers than one inspector can serve. *Domain 2, Idea Validation and Customer Discovery (2.3 Problem Hypotheses and Markets).* Re-read: [What you will build](#what-you-will-build)

**3. D.** The owner holds the budget, but the brand can block the purchase. A report from a firm that isn't on the list has no value (constraint 2). (A) makes sure of the money, but the owner has already agreed to pay. The brand has not agreed to anything. (B) is a strong step when the owner decides alone. Here the owner would pay for reports that the brand refuses. (C) helps to win someone who influences the choice, but the officer can't get the report accepted. *Domain 2, Idea Validation and Customer Discovery (2.3 Problem Hypotheses and Markets).* Re-read: [What you will build](#what-you-will-build)

**4. A.** From March, the managers of 7 in 10 buildings get the whole job done for nothing, by a company they already use. (B) is why most managers buy nothing today, and usually the strongest case. But a spreadsheet still leaves them the work. (C) may matter later, but only 6 of 40 managers use Defter today. (D) is possible, but nothing here points to it, and somebody would still have to fill in the form. *Domain 2, Idea Validation and Customer Discovery (2.3 Problem Hypotheses and Markets).* Re-read: [What you will build](#what-you-will-build)

**5. A.** The record is the only work in this list that the startup does, and a rejected one costs the manager a fine (constraint 2). (B) is a repair problem too, and a better record doesn't make the boiler warm. (C) is the most frequent complaint, and the best opening for another repair company. The startup sends no technicians. (D) can be answered with a lower price, but Zirve will soon ask nothing for the record. *Domain 2, Idea Validation and Customer Discovery (2.3 Problem Hypotheses and Markets).* Re-read: [What you will build](#what-you-will-build)

**6. C.** The city wants one record for all the boilers in a building (constraint 1), and Zirve covers only its own. So these managers can't use Zirve's record. (A) are the largest group today, but most of them have only Zirve boilers and won't need help from March. (B) pay more for each record, but if all their boilers are Zirve's, they will get it for nothing. (D) are easy to find, but they are the ones whom Zirve will serve at no extra cost. *Domain 2, Idea Validation and Customer Discovery (2.3 Problem Hypotheses and Markets).* Re-read: [Why this step matters](#why-this-step-matters)

**7. B, D.** A competitor is whatever the buyer uses now, and 23 of these 25 cafés use a chat or a sheet of paper. The offer has to beat those two. (A) belongs on the map, and may matter later. In the first talks no owner will compare the offer with it. (C) shows that some owners pay, and that is good to know. But it is what only 2 of 25 do. *Domain 2, Idea Validation and Customer Discovery (2.3 Problem Hypotheses and Markets).* Re-read: [Key concepts](#key-concepts)

**8. B.** The work needs an API that can write, and a marketplace where schools look. System 2 has both, with the most schools among those that do. (A) has the most schools, but its API only lets a worker read, and the bills have to be written. (C) can do the work too, but it reaches one school in twenty. (D) has more schools than System 3, but without an API or a marketplace there is no way in. *Domain 3, Market Entry and Defensibility (3.1 Market Entry with the PPP Strategy).* Re-read: [Key concepts](#key-concepts)

**9. D.** The state will do the same work for nothing, for 85 percent of the buyers. The part that the startup can still serve is the small group above 30,000 euros. (A) waits for a number that is nearly known. The rule, its date and the share of 85 percent are clear today. (B) helps against a dearer rival. Here the rival is free, and no price is lower than that. (C) may be true for the cost of a form, but 85 percent of the buyers won't need one. *Domain 2, Idea Validation and Customer Discovery (2.3 Problem Hypotheses and Markets).* Re-read: [What you will build](#what-you-will-build)

**10. A.** The vendor made the marketplace dearer, not the access. Most buyers don't come from there, so the startup can sell to them directly and still work inside the system. (B) is right when the vendor closes its API. Here the API stays open, so the work can go on as before. (C) fits a startup that finds most buyers there. Here eight of ten would pay more for nothing. (D) is the pivot. It costs far more than the fee, which most buyers can avoid with an invoice. *Domain 3, Market Entry and Defensibility (3.1 Market Entry with the PPP Strategy).* Re-read: [Key concepts](#key-concepts)

**11. C.** The budget holder is the person who can say yes to this price. At 80 dollars, that is the practice manager. (A) is right above 100 dollars. Here it adds weeks to a decision that is already in the manager's hands. (B) can speak for the product, but can't buy it. (D) puts a sum that one person may spend in front of a doctor who needs weeks to answer. *Domain 2, Idea Validation and Customer Discovery (2.3 Problem Hypotheses and Markets).* Re-read: [Key concepts](#key-concepts)

**12. C.** 1,000 of 2,500 is 40 percent, and nobody has come near that. One market can't carry the goal, so the plan has to name and count the next ones. (A) would be fair for a goal of 100 or 200 customers. Here it needs 40 percent, and the strongest company has 12. (B) chooses the assumption that gives the wished answer. Nothing in the market has changed. (D) takes a share of a big number, and doesn't count a single buyer. *Domain 2, Idea Validation and Customer Discovery (2.3 Problem Hypotheses and Markets).* Re-read: [What you will build](#what-you-will-build)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-10-market-and-competitors/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] `market.md` has all six sections, with competitors in four tiers and the strongest case for each
- [ ] The market size is built bottom-up, and its headline is the smallest defensible number, not the largest
- [ ] Section 6, the road to scale: your target worked back to revenue and customers, checked against your SAM, an expansion path if one market isn't enough, and your verdict in your own words
- [ ] Every source is linked, and you opened and checked each one (say so in `NOTES.md`)
- [ ] No reviewer's or other person's name is copied into the repo
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** this step's main decision is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the step's main decision is yours, made before your AI argued the other side
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-10-done` and pushed

## References

- [*The Founder's Playbook*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup)
- [How AI-native firms change whole industries](https://agentfactory.panaversity.org/from-skills-to-income/how-ai-native-firms-change-industries/)

---

← [Step 9: A Problem You Can Test](../step-09-a-problem-you-can-test/) · [Roadmap](../README.md#roadmap) · [Step 11: Plan Customer Discovery](../step-11-plan-customer-discovery/) →
