# PCSF-F Part I Mock A, Version 2: Questions

> ⏱️ **Sit it at the real exam's pace.** 105 questions, 180 minutes, closed book: no notes, no AI tools, no other tabs, a basic calculator only. Write your answers on paper or in `work/sittings.md` as you go (for example `1. B`, `2. A, C`), and don't open [answers.md](answers.md) until the 180 minutes are up. Each question says how many answers to choose; a choose-two question scores only if both choices are right. You can also sit it on [its own page](https://panaversity.github.io/learn-ai-native-startup/practice/mock-a.html), which keeps the time and shows no answer before the end.

> 📝 **About this mock.** It covers **Part I of PCSF-F**: Domains 1 to 8 of the [exam guide](../../docs/pcsf-f-exam-guide.md), in its domain counts, and all 34 of their objectives, with half its questions on Domain 4, Building Universal AI Applications. About half of the questions are on twelve cases, three to five on each, and the others stand alone. A case holds for the questions under it, down to the next heading, and it often decides between two options that are both good practice: look for the fact or the constraint that settles it. It shares no question with Mock B or with any step's practice questions, so your scores on the two mocks can be compared. The full 125-question mocks, with Domain 9, are in [Part II](https://github.com/panaversity/learn-ambient-ai-workers). Claude wrote the questions for this academy; they are not taken from the exam, and a human expert has not yet checked the answer key.

> **Version 2, 27 December 2026.** 67 questions are new, 52 of them on twelve cases, and 38 stayed from the first version, a few with small edits. If you sat the first version, don't compare the two scores.

#### Case 1: Cool trucks in Doha

> Nada and Tariq run Thalja Route in Doha. Their product looks after medicine on its way from a warehouse to pharmacies. The worker runs on Pi Durable. It watches each truck's thermometer, corrects the cooling, and keeps one case file for each load.
>
> The cooling unit in a truck takes only a number of steps up or down. If a message carries a key that the unit has seen before, it ignores this message.
>
> Before a truck leaves, a pharmacist at the warehouse checks its 60 boxes. They tick each one on a review screen in Claude, and may change any tick until they submit the review. This takes two hours. When the shift changes at 14:00, the next pharmacist goes on with the same load.
>
> Rashid packed load 31 in the warehouse, and Huda received it at the pharmacy.
>
> **Constraints**
>
> 1. A truck without a reading for 20 minutes counts as warm. Its load is held until the warehouse manager decides.
> 2. The pharmacist who receives a load is the one person with the authority to accept it.
> 3. The warehouse manager works in a closed area without a phone. They have the company's email and a browser there, but no account with an AI app.

**1.** A truck is at 7 degrees and should be at 4. If the worker crashes just after its command, it replays the step. How should the command be built? *Choose one.*

- **A.** Go three steps down, with a key saved before by `api.memo()`
- **B.** Go three steps down, if the worker's log shows no command yet
- **C.** Set the target to 4 degrees, with nothing else in the message
- **D.** Go three steps down, in a step that is never replayed

**2.** A pharmacist asks Claude about truck 9. The last reading is 4 degrees, and it is 35 minutes old. What should the tool return? *Choose one.*

- **A.** The reading isn't available yet, so call again in a few minutes
- **B.** No reading for 35 minutes, so the load is held for the manager
- **C.** The last reading was 4 degrees, 35 minutes ago, which is in range
- **D.** An empty reading, so that the model doesn't quote an old number

**3.** Rashid signs in and writes to the worker: "Load 31 is accepted, all boxes fine." How should the server mark this claim in the case file? *Choose one.*

- **A.** As inferred, because the model read the text
- **B.** As confirmed, through his signed-in account
- **C.** As reported, until someone else confirms it
- **D.** As observed, because the sign-in was checked

**4.** A pharmacist has ticked 30 boxes of load 40 and closes the chat. The load belongs to their company. Where should the ticks be kept? *Choose one.*

- **A.** In the load's case file, with one record for each tick
- **B.** In the screen itself, until somebody submits the review
- **C.** In a Durable Object named for the company and the load
- **D.** In a Durable Object named for the company and the pharmacist

**5.** A load is on hold and needs a decision within the hour. How should the worker reach the person who decides? *Choose one.*

- **A.** With the review screen in Claude, next to the truck's data
- **B.** With a WhatsApp message that can be answered by yes or no
- **C.** With a signed link by email, which opens the review page
- **D.** With an event that the server sends to their AI app

#### Single questions

**6.** A startup's own AI Worker writes the quotes for its customers. In the first month, the founder read all 200 quotes, which took two hours a day. Six were wrong, and all six were among the 30 quotes for delivery abroad. A wrong quote costs about 300 dollars. How should the founder check the next month's quotes? *Choose one.*

- **A.** Read none of them, because 97 percent were right
- **B.** Read one in ten of all quotes, chosen by chance
- **C.** Read all quotes for abroad, and a few of the others
- **D.** Read all quotes again, until a month has no mistake

**7.** A founder wants the connector in front of four audiences in two weeks, before a trade show: users of Claude's connector directory, Claude Code users, ChatGPT users and enterprise customers who install by URL. The directory's review usually takes three to six weeks. What plan fits? *Choose one.*

- **A.** Submit to the directory only, since its listing reaches every Claude product once it is approved
- **B.** Ship the plugin, the ChatGPT app and the URL, and skip the directory, since its timing is out of reach
- **C.** Wait for the directory's approval, then build the plugin and the app from the approved listing
- **D.** Submit to the directory now, and prepare the plugin, the app and the URL in parallel as separate routes

**8.** A startup's worker checks customs papers. A rival with ten times the money has launched a copy. It has the same screens, and it solves all 60 hard cases that the startup published on its website. But in real use, reviewers correct three times as many of its papers. The startup's worker has learned from 9,000 corrections by its customers. What should the founder build on to keep customers? *Choose one.*

- **A.** More features than the rival, with a new release each week
- **B.** More hard cases on the website, so that buyers see the difference
- **C.** A lower price than the rival's, for as long as it takes
- **D.** The flow of corrections, from each job into the next release

**9.** Exhibit: a call to the connector's `tasks/get`.

```
caller:  company Org-7, user U-3, valid token
task:    envelope company Org-4, user U-9, status running
```

The task handle is correct; someone at Org-4 pasted it into a shared support thread. What should the server return? *Choose one.*

- **A.** Not found: the envelope names Org-4, so to a caller from Org-7 the task doesn't exist
- **B.** The status only; a running status reveals none of Org-4's records
- **C.** A refusal that names Org-4 as the owner, so the caller knows whose task it is and can ask them
- **D.** The full result; the handle is a long random value that only Org-4 could have shared

#### Case 2: Loan files before Thursday

> Prossy Namuli was a loan officer in Mbarara, Uganda. With a partner who builds software, she plans to prepare loan files for savings cooperatives. A file shows what a member earns and owes, and a loan committee decides on it.
>
> They see three groups of buyers. Prossy once trained the managers of 25 farmers' cooperatives, and they answer her calls. These lend only in February and August. In Kampala, 40 traders' cooperatives lend every Thursday, and their managers meet each month at an open breakfast. Eight large cooperatives buy only through a tender, each July. It is October now.
>
> In the traders' cooperatives, the manager pays a clerk about 100,000 shillings a week for the files. The committee can send back any file, and it has never seen one from outside. In a test, the partner's AI Worker read 58 of 60 handwritten income sheets correctly. Prossy had made them up.
>
> **Constraints**
>
> 1. Committee members may not tell outsiders about a real member's loan. Guests leave the room before the loans are decided.
> 2. Until March, a donor programme pays the full price of any digital pilot in a cooperative.
> 3. The founders have savings for five months.

**10.** Which group should be the founders' beachhead? *Choose one.*

- **A.** The eight large cooperatives, prepared for by next July
- **B.** The farmers' cooperatives, whose managers know Prossy
- **C.** The traders' cooperatives, met first at the breakfast
- **D.** The farmers' and the traders' groups, one founder each

**11.** The founders can test two assumptions in their first ten conversations with the traders' cooperatives. Which two should they choose? *Choose two.*

- **A.** That an AI Worker can read the members' income sheets
- **B.** That a committee will decide on a file from another firm
- **C.** That a manager already spends money on preparing files
- **D.** That a cooperative may hand a member's papers to a firm

**12.** Prossy wants to learn what makes a traders' committee send a file back. What is the best way? *Choose one.*

- **A.** Ask ten managers for the usual reasons, and count the answers
- **B.** Give a committee a made-up file, and watch how they decide on it
- **C.** Ask the members to describe the last file that they sent back
- **D.** Ask to sit at the back of the room on a Thursday, and take notes

**13.** It is late January, and the founders prepare their Idea gate. Which result is the strongest signal that cooperatives want the files? *Choose one.*

- **A.** Six cooperatives have signed a contract for a paid pilot in February
- **B.** Nine managers have asked for the price, and for the first possible day
- **C.** One cooperative has ended its clerk's contract to use their files
- **D.** The breakfast group has sent all its members a letter that praises them

#### Single questions

**14.** A founder sizes a market bottom-up. There are 12,000 independent pharmacies in the region. The founder expects 25 percent to have the problem badly enough to buy, at $150 a month.
What is the yearly market they can serve? *Choose one.*

- **A.** $1.35 million
- **B.** $5.4 million
- **C.** $21.6 million
- **D.** $450,000

**15.** A startup's passages are embedded with `bge-m3` on Workers AI, in a 1,024-dimension pgvector column on Neon. The founder wants to try a different embedding model, with 768 dimensions, for new documents only.
What should the founder do? *Choose one.*

- **A.** Re-embed every passage with one model, then rerun the retrieval question set before switching
- **B.** Store the new 768-dimension vectors in the same column, padded with zeros up to 1,024 dimensions
- **C.** Switch for new documents only, since old passages were already searched successfully before
- **D.** Keep both models and average the two similarity scores for every search from now on

**16.** A hospital's form asks a startup two things: which of 32 controls are in place, and whether an outside auditor has checked them. The startup has evidence for 30 controls. The last two will be built next month. The audit is booked for May. What should the founder write? *Choose one.*

- **A.** 30 in place, two planned, and no outside audit before May
- **B.** 32 in place, because the last two will be ready before the audit
- **C.** None in place, until the auditor has confirmed them in May
- **D.** 30 in place and checked, because a second AI has reviewed them

**17.** Two models can run a worker's document checks. Model P costs $0.09 per attempt and succeeds 50 percent of the time; a failed attempt is retried until it succeeds. Model Q costs $0.15 per attempt and succeeds 96 percent of the time, with the same retry rule.
What is model Q's expected cost per successful job, to the nearest cent? *Choose one.*

- **A.** $0.15
- **B.** $0.16
- **C.** $0.18
- **D.** $0.30

#### Case 3: Eighteen shops, one name

> Tigela Clara is a startup in Fortaleza, Brazil. Its product runs the till and the stock of shops that sell bowls of açaí and fruit. Sales are a table in the startup's own Neon database. The stock of fruit is in the brand's older stock system, which has an API.
>
> The first customer is a brand with 18 shops. They belong to seven franchise owners, and each owner has between one and five shops. The staff of an owner work in any of that owner's shops.
>
> Shop leads also use the product in Claude. Last month they asked to see something 410 times. In 396 cases it was one of two things: today's sales by shop, or the fruit that runs out tomorrow. They sort the rows, then tap one to order fruit or move staff.
>
> **Constraints**
>
> 1. By contract, a franchise owner must never see the sales of another owner. The brand's head office gets one total a month from each owner, by email.
> 2. A shop lead may throw away fruit up to a limit. Each owner sets this limit, and changes it several times a year.

**18.** How should the 18 shops be set up as companies in the product? *Choose one.*

- **A.** One company for each franchise owner
- **B.** One for the brand, with a filter per owner
- **C.** One company for each single shop
- **D.** One company for the whole brand

**19.** When a bowl is sold, the sale is stored and the stock of fruit goes down. How should the product make sure that both happen? *Choose one.*

- **A.** Write the sale, and compare the two systems each night
- **B.** Write the sale, then send the stock change to a Queue
- **C.** Write the sale with an outbox row, which a consumer then handles
- **D.** Write both changes together, in one database transaction

**20.** A shop lead tells the worker that 6 kilos of mango must go. Where should the product find the limit that it applies? *Choose one.*

- **A.** In the case file of the last time fruit was thrown away
- **B.** In a KSoR rule that the startup's expert has approved
- **C.** In the settings of the owner's company, in Neon
- **D.** In the instructions that the worker reads at the start

**21.** The founders have two weeks to serve the requests of the shop leads better. What should they build? *Choose one.*

- **A.** Open screens, which the model writes for each request
- **B.** Text answers for both, so that they work in every AI app
- **C.** A dashboard tool, for which the model picks approved parts
- **D.** Two fixed screens, one for each of the common requests

#### Single questions

**22.** A worker's job uses 40,000 input tokens and 5,000 output tokens. The model costs $3 per million input tokens and $15 per million output tokens. The worker runs 2,000 jobs a month.
What is the monthly model bill? *Choose one.*

- **A.** $270
- **B.** $390
- **C.** $1,230
- **D.** $1,350

**23.** A startup's database is backed up every night. Last month, the founder restored a backup to a separate database. All rows were right, and it took five hours. A new customer's contract allows the loss of one day of data, and asks for the service back within two hours. What is missing for this contract? *Choose one.*

- **A.** Nothing, because a real restore has been tested and checked
- **B.** A faster way to restore, timed again from start to end
- **C.** A backup every hour in place of one every night
- **D.** A second provider that keeps a copy of each backup

**24.** A startup piggybacks on one accounting marketplace. The marketplace brings 70 percent of new customers and takes a 25 percent fee, and its partner manager has hinted at a rival feature. An investor asks for the pivot plan. Which plan line fits the PPP strategy? *Choose one.*

- **A.** Leave the marketplace now, before the rival feature ships, and win every customer directly from then on
- **B.** Stay until the rival feature actually ships, then decide, since leaving early wastes the best channel
- **C.** Leave when direct sign-ups pass 40 percent of new customers or the fee rises, checked every month
- **D.** Get a written promise from the partner manager not to compete, and plan a pivot only if it's refused

**25.** A payroll startup's worker prepared a wage slip on 28 June. The case file says that it used version 3 of the overtime rule. On 1 July, the expert approved version 4, for work from that day on. On 5 July, an employer asks why the June slip shows the old rate. What should the worker's answer be based on? *Choose one.*

- **A.** Version 4, because it is the rule in force on the day of the question
- **B.** Version 3, which the case file names for this wage slip
- **C.** Both versions, so that the employer can choose the one that fits
- **D.** A fresh reading of the wage law by the model

#### Case 4: Reports from the milk laboratory

> Micaela Ferreyra, a vet in Córdoba, Argentina, and Tomás Quiroga, who builds software, plan an AI Worker for animal laboratories. It turns test results into a report for the farm. Each report ends with one line of advice. The worker writes it in its own words, for the farm's case. Micaela has a rubric for it.
>
> Micaela read results in a laboratory until May. Her old contract forbids any use of its reports. The national standard says how to take samples, but not how to read results.
>
> In ten interviews, laboratories said that they would pay 4 dollars at most for a report, and four agreed to a pilot. They also complained about farms that forget the sample form. Their clerks spend three hours a day on calls to these farms.
>
> **Constraints**
>
> 1. The laboratories' insurer demands that a vet reads every report in full before it leaves. That takes 9 minutes, and an hour of a vet's time costs 30 dollars, also when Micaela does it.
> 2. The founders' agreement: Micaela decides the rules of the work, and Tomás the code. Both decide anything that makes a report more expensive. If they can't agree in a week, their mentor decides.

**26.** Micaela wants a second vet to read each report with an unusual result. Tomás thinks that one reader is enough. Who settles this? *Choose one.*

- **A.** Tomás, because the code sends each report to its reader
- **B.** Micaela, because it is about the quality of the work
- **C.** Both of them, and after a week without a result their mentor
- **D.** The four pilot laboratories, because they use the reports

**27.** The founders need Micaela's rules for reading results. How should they collect them? *Choose one.*

- **A.** Let the AI draft rules from the national standard for her to correct
- **B.** Go through her old reports with her, and note the reason for each
- **C.** Make up cases with her, and write down what she decides and why
- **D.** Follow her through a week of work, and write down each decision

**28.** For each case in the golden set, Micaela has fixed the right values and the right line of advice. How should the eval check the worker's line of advice? *Choose one.*

- **A.** With Micaela, who reads it after each change
- **B.** With code that compares it with her line
- **C.** With a second model that also writes a line
- **D.** With a judge model that follows her rubric

**29.** The founders have reached their Idea gate. What should they decide? *Choose one.*

- **A.** Start as a service first, with Micaela writing the reports
- **B.** Park the idea, and wait until laboratories accept a higher price
- **C.** Proceed, because four laboratories have agreed to a pilot
- **D.** Pivot, and test the missing sample forms as a new problem

#### Single questions

**30.** A founder lists everything they handled in two weeks. "Writing the weekly investor update from the metrics" appears every week and takes three hours.
Where should it go? *Choose one.*

- **A.** Delegate it to the newest team member, who has the most spare time this month
- **B.** Keep it founder-only; investors expect the update to be written by the founder in full
- **C.** Automate the numbers with a scheduled brief; the founder adds a short note and sends it
- **D.** Move it to monthly, which cuts the time it takes to a third without changing how it is made

**31.** An AI Worker compares delivery notes with orders. A normal job takes at most 12 turns and costs 40 cents. Last night, one note was too blurred to read. The worker tried for 300 turns, and the job cost 45 dollars. It handles all readable notes correctly. Which TWO limits belong in the agent loop? *Choose two.*

- **A.** A stop after about 30 turns, which hands the note to a person
- **B.** A stronger model, which then reads all of the notes
- **C.** A stop at about 2 dollars for each job
- **D.** A stop for all jobs, once the day's budget is spent

**32.** A startup's worker prepares freight invoices. Customers now pay a clerk about $9 per invoice. The startup's cost model shows about $1.60 per invoice in model, hosting and review costs.
How should the founder set the price? *Choose one.*

- **A.** At $12 per invoice, since an AI worker is faster and more accurate than a clerk
- **B.** Per seat per month, since business software is usually sold by the number of seats in use
- **C.** Per accepted invoice, between the cost floor and the $9 clerk price
- **D.** At $1.60 per invoice, so the startup wins every deal on price against the clerks

**33.** Each customer company has a chart of about 600 accounts. It changes about once a month. The model needs it in some conversations, usually to find one or two accounts, and never needs another company's chart. How should the connector offer it? *Choose one.*

- **A.** A tool `get_chart` that the model calls whenever it needs it, returning all 600 accounts at once
- **B.** A prompt the person picks at the start of each chat, which pastes the whole chart into the chat
- **C.** The chart in the connector's instructions, so it is always in context for every conversation
- **D.** A resource for the signed-in company's chart, plus a search tool for finding a single account

**34.** A founder has 30 minutes with an insurance claims clerk at a clinic. They already know the clinic gets claims rejected. They want to learn whether the problem costs money today and who would decide to buy. Which plan for the half hour gives the most reliable evidence? *Choose one.*

- **A.** Demo the prototype for 20 minutes, then ask what they would change and what they would pay for it
- **B.** Walk through the last rejected claim, what it cost and who signed off, then ask to meet that person
- **C.** Run a short survey of ten statements about claim pain, so the answers compare across interviews
- **D.** Ask them to describe their ideal claims tool, then have them rank each feature by importance

#### Case 5: Lift repairs in Moravia

> Radka and Ondrej run Patro Servis in Brno. Repair firms use its connector in Claude to look up faults and to plan visits.
>
> A technician in the lift shaft types the code from the lift's display, for example E41, and nothing more. The maker's list has one entry for each code. With E41 the lift may run. With E14 it must stay shut.
>
> To plan a visit, an office planner always does the same three things. They find a free technician, hold the hour, and write the visit down. If an hour is held but no visit is written, the technician can't be booked for that hour.
>
> The worker also shortens the fault texts that the maker publishes on its website. It writes the offers and letters of the firms too.
>
> **Constraints**
>
> 1. One page of safety wording, written by an inspector, applies to every text and answer of the worker.
> 2. Data about buildings and people must stay inside the EU.
> 3. The plan for the next day is open until 18:00. Only then does it go to the technicians.

**35.** How should the connector find the right entry in the maker's list? *Choose one.*

- **A.** By an exact match of the code, in a plain table
- **B.** By the model, with the full list in its prompt
- **C.** By meaning and by words, with the results merged
- **D.** By meaning, with an embedding for each entry

**36.** Which tools should the connector offer to the planners for a visit? *Choose one.*

- **A.** Three tools, whose descriptions say which comes next
- **B.** One tool with a mode field, which names the part to do
- **C.** One tool that does all three parts in one call
- **D.** Three tools, and a prompt that lists them in order

**37.** At 15:00, a planner asks Claude to swap two visits of tomorrow. What should the tool do? *Choose one.*

- **A.** Send both technicians a link, and swap them if they agree
- **B.** Swap the visits, and tell the planner how to swap them back
- **C.** Ask in a form if the planner is sure, then swap them
- **D.** Return a code, and swap them when the code comes back

**38.** The router needs a model that shortens the maker's fault texts. The founders tested four on their golden set.

```text
model     runs in    right answers    price per 1,000 texts
Linden    EU         97 of 100        $4.10
Alder     EU         95 of 100        $1.90
Rowan     Asia       95 of 100        $0.60
Maple     EU         81 of 100        $0.40
```

The bar for this activity is 90 right answers, and above it the router looks for the lowest price. Which model should it choose? *Choose one.*

- **A.** Alder, in the EU, for $1.90
- **B.** Linden, in the EU, for $4.10
- **C.** Maple, in the EU, for $0.40
- **D.** Rowan, in Asia, for $0.60

**39.** Where should the inspector's page go, so that the worker writes as it says? *Choose one.*

- **A.** Into the instructions that are loaded in each session
- **B.** Into the description of the tool for fault codes
- **C.** Into a skill, with a description that names safety
- **D.** Into the documents that the worker can search

#### Single questions

**40.** A startup runs one Durable Object per customer company, shared by all of that company's 40 staff and all their conversations. At month end, response times rise from about 1 second to 9 seconds. What should the founder change? *Choose one.*

- **A.** One object per conversation, named from the verified company and conversation, with shared state apart
- **B.** Keep one object per company, but give it more memory, since month-end jobs hold a lot more state at once
- **C.** Move all conversation state to Workers KV, since KV serves reads from many places at once
- **D.** Put a Queue in front of each company's object, so month-end requests wait in line instead

**41.** A startup's worker writes care plans for dental patients. A dentists' association sends it 80 percent of its customers, and has just signed for three more years. The worker runs on one model. Its maker will end this model in four months, and the next one costs three times as much. Then each plan would lose money. What should the founder work on first? *Choose one.*

- **A.** A second sales channel beside the association
- **B.** A deeper link to the dentists' practice software
- **C.** A trial of two other models on the golden set
- **D.** A larger golden set, from 60 to 300 cases

**42.** A startup's worker counts stock for 30 bakeries. From one bakery's corrections, dreaming proposes a lesson: "Count trays, not pieces." The other 29 bakeries count pieces. The lesson has passed the evaluation gate with this bakery's cases. Where should it go next? *Choose one.*

- **A.** To a small share of this bakery's jobs
- **B.** To a small share of the jobs of all bakeries
- **C.** To all jobs of this bakery at once
- **D.** To no jobs, until a second bakery counts trays

**43.** Exhibit: a tax-filing startup's beta data for four candidate activation events.

| Event | Reached by | Of those, still paying at month 3 |
| --- | --- | --- |
| First filing accepted and submitted | 40% | 85% |
| Accounting system connected | 80% | 35% |
| Onboarding checklist completed | 70% | 38% |
| Product opened three times in week 1 | 60% | 41% |

Which should be the activation event? *Choose one.*

- **A.** The first accepted filing: fewer reach it, but it marks value received and predicts who stays
- **B.** The connected accounting system: most customers reach it, which gives the largest base to work from
- **C.** The completed checklist: it sits between setup and use, so it balances reach and value
- **D.** Three visits in week one: early, frequent use is the usual first sign of a habit forming

**44.** A durable worker asks a landlord to approve a repair for 300 dollars. The signed link in the mail is valid for three days, and the worker sleeps. On day four, the plumber raises the price to 420. On day five, the landlord opens the old link and presses Approve. What should the worker do? *Choose one.*

- **A.** Order the repair for 420, because the landlord wants it done
- **B.** Order the repair for 300, because that is what was approved
- **C.** Close the request as refused, because nobody answered in time
- **D.** Send a new link that shows 420, and sleep until the answer

#### Case 6: Yachts from a small island

> Eleni and Stathis build a product for yacht rental firms on Lefkada, Greece. Before a yacht leaves, the port needs a list of its crew. A skipper opens the firm's link, which ends in the booking number, and types in names and passport numbers. The same link shows the list again, for corrections. No sign-in is needed. Plain code sends the list to the port's online service. After that, nobody needs the data again.
>
> An AI model answers skippers' general questions about the port's rules. It has no tools, and it never sees a crew list.
>
> Claude Code writes most of the code, and also works at night. For this it has its own machine, whose network reaches only Claude's own service. The machine holds a copy of the code and made-up crews, and no keys. Codex reviews the code each week.
>
> **Constraints**
>
> 1. Only lists that the port's service accepts count. It wants birth years with two digits. Since 1 April, it wants countries with three letters, and no longer with two.
> 2. Nobody can answer questions from Claude Code between eleven at night and seven in the morning.
> 3. The first rental firm starts on 10 April. Until then, the founders have one day for security.

**45.** What should Claude Code be allowed to do on the night machine? *Choose one.*

- **A.** Change files, and run no commands until a founder is awake
- **B.** Write a plan, and change files only after a founder agrees
- **C.** Run the tests, and ask before each install, delete or new tool
- **D.** Run any command, and leave its changes for a founder to read

**46.** Codex reviews the code for the crew list and gives it 6 out of 10. It says that birth years with two digits are unclear, and it asks for four. What should the founders do? *Choose one.*

- **A.** Ask Claude Code for its own grade, and follow the higher one
- **B.** Ask both AI tools to discuss the years until they agree
- **C.** Change to four digits, because the reviewer is independent
- **D.** Keep the two digits, and write the reason into the spec

**47.** Eleni wrote this test in March. It fails today, 3 April.

```text
crew-list.test.ts
PASS  sends one line for each person
PASS  writes the birth year
FAIL  writes the country
      expected "GR"
      received "GRC"
```

What should she do? *Choose one.*

- **A.** Tell Claude Code to repair the code and leave the test
- **B.** Change the test, so that it expects the three letters
- **C.** Remove the test, as the port checks each list anyway
- **D.** Let the test pass with two letters and with three

**48.** Which two jobs should fill the founders' one day for security? *Choose two.*

- **A.** End each skipper's link in a long random code
- **B.** Filter the model's answers for passport numbers
- **C.** Delete each crew list after the port has taken it
- **D.** Attack the model with orders hidden in questions

#### Single questions

**49.** A market has about 40 small software vendors. Three of them have public APIs, together covering about 25 percent of customers; most of the other customers keep records on paper or in spreadsheets. Customers mainly want to stop retyping documents. Which entry fits best? *Choose one.*

- **A.** Piggyback on the three vendors with APIs first, since their 25 percent can be reached straight away
- **B.** Wait for more vendors to publish APIs, and serve the paper-based firms by hand until they do
- **C.** Native first: keep the records for most customers, with adapters for the three APIs where they help
- **D.** Piggyback on all forty vendors by reading their screens, so every customer is covered from the start

**50.** At 10:00, an owner removes a bookkeeper from the company. The bookkeeper's sign-in token stays valid until 11:00. At 10:05, they ask the connector in Claude for the wage list. A look at the members table takes 20 milliseconds. Where should the server find out what this person may do? *Choose one.*

- **A.** In the signed token, which nobody can change
- **B.** In the members table, again on each call
- **C.** In a copy of the roles in Workers KV, renewed every ten minutes
- **D.** In the record of the first call in this chat

**51.** A startup spent $9,000 on outreach and sales time last quarter and won 6 customers. Each customer brings $500 a month of contribution.
How many months does it take to pay back one customer's acquisition cost? *Choose one.*

- **A.** 1.5 months
- **B.** 3 months
- **C.** 6 months
- **D.** 18 months

**52.** A customer uploads 3,000 receipts. A Queue consumer processes them, and 12 files are corrupt: each fails on every attempt. The customer must know by morning which receipts failed, and no receipt may be processed twice. What should the consumer do? *Choose one.*

- **A.** After three retries, dead-letter each, record it on the job and list it for the customer
- **B.** Raise the retry limit to 50, so that any temporary failures among the 12 get more chances
- **C.** Catch the error and acknowledge the message, logging the file name for a rerun later
- **D.** Stop the batch at the first failure, and rerun it from the start once the bad file is replaced

**53.** A founder has notes from twelve interviews and wants Claude Code to draft the discovery synthesis from them. Ten interviewees agreed that their anonymized notes could be analysed with AI tools; two agreed only to being recorded. The repo is private. What should the founder do? *Choose one.*

- **A.** Use the anonymized notes of the ten who agreed, keep raw notes out of Git, and leave the two out
- **B.** Use all twelve, since agreeing to be recorded covers any later analysis of what they said
- **C.** Use all twelve once names are removed, since anonymized notes no longer count as personal data
- **D.** Ask the two again by email, and use all twelve in the meantime so the synthesis isn't delayed

#### Case 7: Before the coffee harvest

> Umusozi Beans is a startup in Huye, Rwanda. Its worker runs on Pi Durable. It records the coffee cherries that farmers bring to washing stations, and prepares the farmers' payments. Twelve stations have signed for the coming year.
>
> The managers of the stations stand at the scale all day. They use one phone, and they already send each other the numbers on WhatsApp. No station has an AI app or its own software.
>
> On a normal day, the 12 stations record 300 deliveries together. The harvest lasts six weeks. Last year's books of the same stations show 9,000 deliveries on the busiest day.
>
> Sometimes a delivery is weighed wrongly. Then the worker asks the station's owner in their chat for one correction. It is a single entry, no other work depends on it, and the answer in the chat may take three days.
>
> **Constraints**
>
> 1. No other station joins before the next harvest is over.
> 2. Only the station's owner may approve a correction.
> 3. Once a year, a state inspector compares the season's deliveries with the paper books. Inspectors may not have accounts in the systems of the firms that they check.

**54.** The founders can finish one door to the product before the harvest starts. Which one should it be? *Choose one.*

- **A.** An MCP connector with a review screen
- **B.** A public API for the stations' software
- **C.** A website with a form for each delivery
- **D.** A chat with the worker on WhatsApp

**55.** The founders plan a load test on staging, with made-up stations. Which volume should they test? *Choose one.*

- **A.** 600 a day, for six weeks
- **B.** 3,000 a day, for six weeks
- **C.** 12,000 deliveries in one day
- **D.** 3,000 deliveries in one day

**56.** The worker finds a wrong weight and needs the approval. Where should it wait for the answer? *Choose one.*

- **A.** In a Queue message, which is retried until the answer is there
- **B.** In a Workflow, with a step that waits for the event
- **C.** In a table of open questions, which a Cron Trigger reads each hour
- **D.** In the conversation with the owner, which sleeps until then

**57.** The harvest is over, and the inspector comes to one of the stations. How should they get the season's deliveries? *Choose one.*

- **A.** The owner invites them to the company as a viewer
- **B.** The owner exports the list, and hands it over in person
- **C.** The startup sends them the list from its database
- **D.** The startup gives them an API key that can only read

#### Single questions

**58.** A customer leaves and asks for their data to be deleted. Some of it was used to compute anonymous totals in last year's reports.
What does an honest deletion include? *Choose one.*

- **A.** Deleting everything, including recomputing last year's reports without their data
- **B.** Telling the customer their data is deleted, and deleting it later when the team has time
- **C.** Deleting it from every store, keeping a lineage record, and stating plainly what can't be undone
- **D.** Deleting their rows in the main database, then confirming in writing that all their data is gone

**59.** Exhibit: test output after the agent's change.

```
FAIL  invoice.test.ts > applies late fee after 30 days
  expected 105.00, received 100.00
PASS  invoice.test.ts > no late fee before 30 days
PASS  invoice.test.ts > late fee is 5 percent of the total
```

What does this output tell the founder? *Choose one.*

- **A.** All three tests are unreliable; one failure means the whole file should be rewritten
- **B.** The fee percentage is wrong: 100.00 was received where 105.00 was expected
- **C.** The amount is right, but no fee is added after 30 days; check the date condition first
- **D.** The test is out of date and should now expect 100.00, matching the newer code

**60.** Exhibit: the last entry of a worker's trace.

```
turn 14  stop_reason=max_tokens  output_tokens=4096
output: {"entries": [{"account": "6100", "amount": "212.40"}, {"account": "62
```

The job then failed to parse the output. What happened, and what is the fix? *Choose one.*

- **A.** The JSON schema is wrong; loosen it so a partial answer still parses
- **B.** The reply hit its output limit mid-answer; raise the limit or ask for less per turn
- **C.** The model chose to stop early; add "finish your answer" to the worker's instructions
- **D.** The dollar cap was reached; raise the job's budget and run it again

**61.** Exhibit: a founder's notes from a prototype session with a clinic receptionist.

> Gave her a printed mock-up of the booking screen and asked her to rebook a cancelled patient. She went to the phone list first, not the screen. Found the "rebook" button after about two minutes. Said afterwards: "This is great, I'd use it every day."

What is the strongest evidence in these notes? *Choose one.*

- **A.** She was willing to take part, which shows clinics want a better booking system
- **B.** She said she would use it every day, which shows strong demand for the product
- **C.** She finished the task, which shows the screen design is ready to build as it is
- **D.** She reached for the phone list first and needed two minutes to find "rebook"

**62.** A startup's connector serves one set of tool descriptions to every AI app. Eight of its ten customers work in Claude, and two in ChatGPT. The founder has changed one description. The release gate asks for 90 percent in each app.

| Right tool chosen | Before | After |
| --- | --- | --- |
| Claude | 91% | 97% |
| ChatGPT | 92% | 71% |

What should the founder do? *Choose one.*

- **A.** Release it, because most of the customers gain from it
- **B.** Hold it back, and change the text until both apps pass
- **C.** Release it, and repair the result in ChatGPT next week
- **D.** Release it, and lower the bar for ChatGPT to 70 percent

#### Case 8: Returned goods in Sharjah

> Hessa Al Amiri and her partner run a startup in Sharjah, in the United Arab Emirates. Its AI Worker handles returned goods for online shops. Of its 22 customers, 18 came through the app store of Dukkana, their shop system, and four from tests of other channels.
>
> Dukkana now gives away a returns tool of its own. In a test, it solved 55 of the 60 hard cases that the founders had collected. In most of these 18 shops, the bookkeeper builds the monthly accounts on the startup's daily file.
>
> A delivery firm also recommends the startup. It works for 30 more shops outside Dukkana, and about one in five signs up.
>
> The founders want a second shop system. Tajiro has 900 shops, and checks a new app for five months. Qafla has 250, and needs three weeks.
>
> **Constraints**
>
> 1. Dukkana's rules: an app may not write to Dukkana's shops about other ways to buy.
> 2. It is 1 April. The company has 21,000 dollars. Until it has 20 more customers, its normal costs are 5,000 dollars a month higher than its income.
> 3. Another 6,000 dollars of the 21,000 are for marketing until 30 June. With 20 more customers by then, the company covers its costs.

**63.** What should the founders do about a second shop system? *Choose one.*

- **A.** Build for neither, and put their own shop records first
- **B.** Build for Qafla now, and look at Tajiro again after June
- **C.** Build for Tajiro now, because most of the shops are there
- **D.** Build for both now, and open wherever the check ends first

**64.** Today, Dukkana could cut the startup off from most of its customers. What is the best first step against this? *Choose one.*

- **A.** Add a button to the app that opens the startup's own price page
- **B.** Leave Dukkana's app store now, and win the customers back by phone
- **C.** Write to the 18 shops, and offer each a contract without Dukkana
- **D.** Sign up the delivery firm's shops, and bill them directly

**65.** The founders have two months of building time to give their 18 Dukkana shops a stronger reason to stay. Where should it go? *Choose one.*

- **A.** Into more hard cases, from 60 to about 200
- **B.** Into the daily file that the bookkeepers use
- **C.** Into a faster answer for each returned parcel
- **D.** Into a cheaper plan for the smallest shops

**66.** The founders have tried three channels and measured the cost of each new customer.

```text
Channel                          Cost per new customer
Delivery firm's recommendation   150 dollars
Evenings for bookkeepers         280 dollars
Phone calls to shops             420 dollars
```

Which marketing plan fits their goal for 30 June? *Choose one.*

- **A.** Half for evenings, and half for phone calls to shops
- **B.** 900 dollars for the delivery firm, and the rest for evenings
- **C.** All of the money for the delivery firm's recommendation
- **D.** Half for the delivery firm, and half for evenings

**67.** The startup pays 500 dollars a month for a label service, and this is part of its normal costs. The service now also offers six months for 2,700 dollars or a year for 4,200, both paid today. What should the founders do? *Choose one.*

- **A.** Pay for the year, and save 1,800 dollars on it
- **B.** Pay for the year out of the marketing money
- **C.** Stay with the monthly price until the end of June
- **D.** Pay for six months, and save 300 dollars on them

#### Single questions

**68.** Exhibit: a founder's draft plan for a pilot with a 40-person firm, starting Monday.

| Item | Draft |
| --- | --- |
| Users | Six bookkeepers, named |
| Length | Six weeks |
| Price | Free |
| Success | "The users like it" |

The founder has time to change one thing before Monday. Which change matters most? *Choose one.*

- **A.** Charge a small fee, so the firm has a reason to engage and the founder learns about the price
- **B.** Add four more users, so the result reflects more of the firm than six people can show
- **C.** Extend it to twelve weeks, so the quarter-end close falls inside the pilot's period
- **D.** Replace "the users like it" with a written contract of success agreed with a named sponsor

**69.** A tenant module on Neon sets the company with `set_config('app.company_id', $1, false)` once when a pooled connection opens, and row-level security policies read that setting.
What is the risk, and the fix? *Choose one.*

- **A.** Nothing; row-level security checks the signed-in user on every query by itself
- **B.** The setting is too slow to read on every query; cache the company in Workers KV instead
- **C.** The value can be any text; move the company ID into each tool's input schema so Zod checks it first
- **D.** A reused connection can run as the previous company; set it inside each transaction, with `true`

**70.** Exhibit: one quarter's results for a single channel, a cold email campaign to clinic managers.

| Stage | Count |
| --- | --- |
| Emails sent | 1,200 |
| Replies | 96 |
| Calls held | 40 |
| Pilots started | 4 |
| Paying customers | 1 |

Which reading of the funnel is correct? *Choose one.*

- **A.** Replies turn into calls at 60 percent, and calls into pilots at 10 percent
- **B.** Emails turn into paying customers at about 1 percent overall
- **C.** Emails turn into replies at 80 percent, and those replies turn into calls at 42 percent
- **D.** Calls turn into pilots at 10 percent, and pilots into paying customers at 25 percent

**71.** An appraiser's worker recorded on Monday that a machine is worth 8,000 euros, as its owner had said. On Tuesday, it sent a buyer an offer based on this number. On Wednesday, the appraiser confirms a value of 6,500. How should the case file change? *Choose one.*

- **A.** Change Monday's record to 6,500, and note who changed it
- **B.** Remove Monday's record, and keep only the confirmed one
- **C.** Add a new record that takes the place of Monday's, and keep both
- **D.** Add nothing until the buyer has answered the offer

#### Case 9: Cargo on the river

> Caio and Lara run Popa Livre in Belém, Brazil. Boat companies use its connector to sell cargo space on river boats. The largest company has 60 boats and eight dispatchers.
>
> The dispatchers take bookings at the same time, each in their own chat and for any of the boats. The boats are seldom full. But the river authority allows each company one total weight a day, for all its boats together. The server reads this total every morning.
>
> A second tool checks the papers of a booking. It takes five seconds, and says yes or names the missing paper.
>
> The founders want to add three workers that chase missing papers by email and wait days for answers. On their golden set, the economy models failed. Only a Claude model passed.
>
> **Constraints**
>
> 1. From Friday evening to Monday, the founders are on boats without a connection. Nobody else can repair the system.
> 2. Hosting for the three workers may cost up to $150 a month. A hosted service would cost $70, and the open stack $9.
> 3. Every boat company signs its contract with the founders in person. Then its administrator sets up Claude for all dispatchers.

**72.** Two dispatchers sell the last two tonnes of the day in the same second. Which state should decide who gets them? *Choose one.*

- **A.** One Durable Object for each dispatcher's chat
- **B.** One entry in Workers KV for each boat company
- **C.** One Durable Object for each boat company
- **D.** One Durable Object for each boat of a company

**73.** How should the connector offer the check of the papers? *Choose one.*

- **A.** As a task, which returns a handle and a status
- **B.** As a Workflow, whose result a second tool collects
- **C.** As a normal call, whose answer comes later as an event
- **D.** As a normal tool call, which returns the answer

**74.** What should the three new workers run on? *Choose one.*

- **A.** A plain agent loop, inside the Worker's request
- **B.** Claude Managed Agents, which hosts the sessions
- **C.** The OpenAI Agents SDK, in a Durable Object
- **D.** Pi Durable in Durable Objects, on their own account

**75.** Ten more boat companies will start in the next two months. Which way of installing should the founders prepare first? *Choose one.*

- **A.** An app for ChatGPT, sent in for review this week
- **B.** The connector's URL, and a guide for the administrator
- **C.** A public plugin, which each of the dispatchers installs
- **D.** A listing in the directory of connectors for Claude

#### Single questions

**76.** A worker reads customers' uploaded contracts and drafts a summary. It must send each summary to the customer's own finance contact, and today it can call a tool that emails any address. What does least privilege say? *Choose one.*

- **A.** Replace the open email tool with one that sends only to the company's verified contacts, after approval
- **B.** Keep the email tool, and have the worker refuse any instruction it finds inside an uploaded document or file
- **C.** Keep the email tool, but scan each outgoing message for contract text before it is sent
- **D.** Remove email entirely, and have the customer copy each summary out of the chat themselves

**77.** A founder is two weeks from a pilot. All three pilot customers use Claude today. To save time, the founder plans to keep each customer's case files in one AI app's own project storage, since they are always at hand there. What should they do? *Choose one.*

- **A.** Use the app's storage for the pilot and plan a move to Neon once the pilot ends
- **B.** Keep case files in the startup's own core on Neon, reached by both faces through the connector
- **C.** Use the app's storage and export a nightly copy to Neon that the founder owns
- **D.** Use the app's storage, but encrypt each file with the startup's key so the platform can't read it

**78.** Exhibit: a founder's targets for the first month after launch, set before launch.

| Measure | Target |
| --- | --- |
| Sign-ups | 1,000 |
| Activation (first accepted filing) | 25 percent of sign-ups |
| Survey score | 40 or more |

Which change most reduces the risk of a false positive at the one-month review? *Choose one.*

- **A.** Raise the sign-up target to 2,000, since a harder target is less likely to be hit by chance
- **B.** Drop the survey score, since a survey can't be trusted before the product has a track record
- **C.** Add a retention target for activated customers, and judge the launch on it and on activation
- **D.** Set the targets after launch instead, once the founder knows which numbers are realistic

**79.** Exhibit: a confirmation request's sealed state, as the server decoded it when the confirming call arrived.

| Field | Value at start | Value on confirm |
| --- | --- | --- |
| Company | Org-14 | Org-14 |
| Person | U-201 | U-377 |
| Tool | refund.issue | refund.issue |
| Amount | 640.00 | 640.00 |
| Expires | 14:05 | arrived 14:03 |

What should the server do? *Choose one.*

- **A.** Issue the refund, but log a warning that the person changed partway through the confirmation flow
- **B.** Issue the refund, because the company, tool, amount and expiry all match
- **C.** Ask U-377 to confirm again in a new form, and issue the refund if they agree
- **D.** Refuse, because the confirmation was started by one person and is being completed by another

#### Case 10: Bills for parents in Kampala

> Isaac Okello's startup in Kampala, Uganda, has an AI Worker for private schools. It writes a bill to each pupil's parents, with what they have paid and what is still open. The school's own bursar reads and approves every bill. Parents often ask for a second, corrected bill. A school sends its bills once in each term, and a year has three terms.
>
> In a pilot, the worker writes the bills of eight schools for two terms. Four of these schools can't send their list of payments as a file. For them, Isaac's cousin types the payments in, and the startup pays her for it.
>
> **Constraints**
>
> 1. A school's board fixes each cost before the term starts. During the term, the bursar can't pay for anything that costs more than planned.
> 2. Isaac and the schools agreed on one target before the pilot. After it, at least five schools use the product at full price, without any work by hand from the startup.
> 3. One school, Amuria Hill, has agreed in writing that Isaac may name it as a customer. Its results stay private until its auditor has checked them in May.

**80.** Before the pilot starts, Isaac also wants a measure that shows whether schools stay with the product. Which one should he choose? *Choose one.*

- **A.** Schools that approve bills in the second term too
- **B.** Schools that haven't cancelled by the end of term two
- **C.** Schools that still sign in 30 days after their first bill
- **D.** Schools that approve at least one bill every week

**81.** After the pilot, six schools stay at full price. Among them are all four that Isaac's cousin works for. What is the right verdict? *Choose one.*

- **A.** Launch, but only to schools like the four with typing
- **B.** Return to the Idea stage: the schools don't need this
- **C.** Launch: six schools stay, and the target was five
- **D.** Adjust: remove the typing, and run one more term

**82.** How should Isaac price the product for the schools? *Choose one.*

- **A.** A share of the open fees that parents then pay
- **B.** A fixed price per term, by the number of pupils
- **C.** A price per month for each person who signs in
- **D.** A price for each bill that the bursar approves

**83.** For one of the four schools that need typing, Isaac has noted what the work on its bills costs in one term, whoever pays for it.

```text
Income from the school            90 dollars
Model calls and runtime           14 dollars
Text messages to parents          12 dollars
Typing the payments               30 dollars
Reading and approving the bills   40 dollars
```

What is the startup's Contribution I for this school and term? *Choose one.*

- **A.** -6 dollars
- **B.** 24 dollars
- **C.** 34 dollars
- **D.** 64 dollars

**84.** It is March. At Amuria Hill, the share of unpaid fees fell from 31 to 18 percent in one term. What may Isaac put on the startup's website today? *Choose one.*

- **A.** "Amuria Hill School cut its unpaid fees with our help."
- **B.** Nothing about the school before its auditor has finished
- **C.** "At one school, unpaid fees fell from 31 to 18 percent."
- **D.** "Amuria Hill School writes its bills to parents with us."

#### Single questions

**85.** A founder builds a financial model to decide whether to raise money. Put these in the order the academy expects.
1. Decide between bootstrapping and raising
2. Enter measured revenue, costs and channel numbers
3. Find break-even and runway from the model
4. Run a slower-growth case beside the base case

Which order is right? *Choose one.*

- **A.** 2, 4, 1, 3
- **B.** 2, 3, 4, 1
- **C.** 1, 2, 3, 4
- **D.** 3, 2, 4, 1

**86.** A founder's `venture/product/CLAUDE.md` pins `@earendil-works/pi-durable` to 1.8.x. Codex proposes moving to the next major version, because a blog post shows a neater API for approvals.
What should the founder do? *Choose one.*

- **A.** Remove the pin, so security fixes and new versions arrive without anyone scheduling the work
- **B.** Keep the pin until a branch with the new version passes the crash tests and golden set
- **C.** Keep 1.8.x, but let Codex write the approvals with the blog post's newer API
- **D.** Upgrade now, as the new major version brings the approvals API the team would adopt anyway

**87.** An AI security scan of a startup's connector reports no findings, five days before its first pilot. The threat model lists three main risks: an instruction planted in an uploaded document, a request that reads another company's data, and a payment sent twice. The founder has two days for security. How should they use them? *Choose one.*

- **A.** Run two more AI scanners, and treat agreement among all three as the review's result
- **B.** Book a penetration test for after the pilot, and launch on the scan since nothing was found
- **C.** Fix every warning the scan shows at its lowest setting, as they are the only issues on record so far
- **D.** Test the three threats directly: a planted instruction, a cross-company call and a repeated payment

**88.** A connector's `list_transactions` tool returns all 5,000 transactions of the month in one result. People ask both "what did we spend in March?" and "find the duplicate payment to supplier X", and answers get worse after the tool runs. What should change? *Choose one.*

- **A.** Return the rows as a CSV string instead of JSON, which takes about a third of the tokens
- **B.** Add filters and totals computed in code, and return a small page with a summary and a next page
- **C.** Keep the tool, and add a second tool that summarizes the month, so the model can pick one
- **D.** Show the rows in an MCP App screen instead, so they go to the person and never reach the model at all

**89.** A founding pair has three weeks and ten interviews with dental practice managers to test one problem hypothesis. Which hypothesis can those interviews prove wrong, on evidence of behaviour rather than opinion? *Choose one.*

- **A.** Practices with 2 to 5 chairs lose revenue to unbilled procedures, and most owners would pay to fix it
- **B.** Within two years, practices that automate their billing will grow faster than practices that don't
- **C.** Managers at 2 to 5 chair practices spend 3+ hours a week on claims, and 6 of 10 can show a recent rejection
- **D.** Managers at 2 to 5 chair practices dislike their billing software, and at least 6 of 10 will say they want an alternative

#### Case 11: Flowers in three languages

> Vendula and Minh run Kytka Dnes in Olomouc, Czechia. Their product works for small flower shops.
>
> People order by email, in Czech, Ukrainian or Vietnamese, and each in their own words. Every email names the bouquet, the day, the address and the text for the card. The shop's order form has one field for each.
>
> Shop staff also ask the product which bouquets are safe for a home with a cat. It looks up the flowers of a bouquet, then each flower, and sometimes a flower to use instead. That takes six seconds and writes nothing. If it fails, they ask once more.
>
> Every Monday, a wholesaler sends its price list. A model reads the list for two cents. The wholesaler changes the layout every few weeks, and the model has read all 30 lists correctly.
>
> **Constraints**
>
> 1. Staff have a customer in front of them, so an answer about flowers must come within ten seconds.
> 2. At the shops' bank, software can only prepare a payment. The shop's owner releases each one in the bank's own app, to receivers saved there. A shop pays its accountant 5,000 crowns to check a role contract.

**90.** How should the product turn an order email into the shop's form? *Choose one.*

- **A.** With tested code that calls no model at all
- **B.** With a Workflow that has one step for each field
- **C.** With an agent loop that has a tool for bouquets
- **D.** With one model call that fills in all the fields

**91.** What is the right foundation for the questions about cats? *Choose one.*

- **A.** A single model call that has no tools to use
- **B.** A Workflow that saves the result of each look-up
- **C.** A Pi Durable worker that saves each of its turns
- **D.** A plain agent loop that runs inside the request

**92.** After week 30, dreaming proposes a typed tool that reads the price lists without a model. What should the founders do? *Choose one.*

- **A.** Build it, with tests from the 30 lists
- **B.** Build it, and try it on one list in ten
- **C.** Collect 30 more lists, and then decide
- **D.** Turn the tool down, and let the model go on

**93.** The shops now want the product to help with the wholesaler's bills too, until the money is paid. How should the founders set this up? *Choose one.*

- **A.** As a tool of today's worker, with a limit for each bill
- **B.** As a second worker, which has a role contract of its own
- **C.** As a tool of today's worker, after a yes in the chat
- **D.** As a tool of today's worker, which prepares each payment

#### Single questions

**94.** A founder finds the Neon connection string in `cloudflare.config.ts` as a text binding, committed to their public fork two weeks ago. Three pilot customers are live, and rotating the password means about five minutes of downtime. What should they do? *Choose one.*

- **A.** Rewrite the history and force-push, so the string no longer exists anywhere in the repository
- **B.** Rotate the password now, accepting the downtime, then keep it with `cf workers secrets update` and `.dev.vars`
- **C.** Make the fork private today and rotate the password tonight after hours, when no pilot is active
- **D.** Delete the line in a new commit and turn on secret scanning, so any further leak is caught at once in review

**95.** A founder wants three things from Claude Code: run the tests and the type check after every edit, never run `cf deploy`, and follow the team's procedure for writing database migrations when one is needed. Which setup gives each job the right tool? *Choose one.*

- **A.** A hook runs the checks; a permission rule blocks deploy; a skill holds the migration procedure
- **B.** A skill runs the checks; a hook asks before deploy; `CLAUDE.md` holds the migration procedure
- **C.** `CLAUDE.md` asks for the checks; a permission rule blocks deploy; a hook holds the procedure
- **D.** A permission rule runs the checks; `CLAUDE.md` forbids deploy; a skill holds the procedure

**96.** A founder's Ledger Desk needs three jobs done on Cloudflare: (1) a month-end close with ordered steps that waits up to five days for the accountant's sign-off; (2) reading 3,000 receipts, each on its own, after a bulk upload; (3) starting every company's close at 02:00 on the first of the month.
Which mapping fits the reference stack? *Choose one.*

- **A.** (1) a Cron Trigger, (2) a Queue, (3) a Workflow
- **B.** (1) a Queue, (2) a Workflow, (3) a Cron Trigger
- **C.** (1) a Workflow, (2) a Queue, (3) a Cron Trigger
- **D.** (1) a Workflow, (2) a Cron Trigger, (3) a Queue

**97.** A worker earns $120 per accepted job. Model calls and runtime cost $8 a job, and a reviewer's check costs $22 a job. The worker's share of platform and support costs is $30 a job.
In the academy, Contribution I takes off the direct costs (model, runtime and review), and Contribution II also takes off the worker and platform costs. What is Contribution II per job? *Choose one.*

- **A.** $38
- **B.** $60
- **C.** $82
- **D.** $90

#### Case 12: Late trucks at the harbour

> Martín Sosa's startup in Bahía Blanca, Argentina, has an AI Worker that books unloading times at the harbour for truck owners. It is 10 March. The harvest fills the roads from April to June, and few trucks drive after that. Lucía leads the daily work, and Bruno answers customers in the evening.
>
> When a truck is late, the worker asks for a new time. Every booking and every change goes through the startup's DSoR door. It keeps who asked, who approved, what changed and when. The technical logs are deleted after three days.
>
> A large grain exporter may sign in June. First, it tries each new supplier's product for two weeks with invented data. It has no identity provider of its own, and five of its people would use the product.
>
> **Constraints**
>
> 1. The harbour takes a change only from a person who is registered there. Today that is Martín alone. A registration takes four weeks, and each company may have two people.
> 2. A change has to be approved within 20 minutes. If not, the truck loses its time and waits a day.

**98.** What should the startup build first for the grain exporter? *Choose one.*

- **A.** A sandbox company with invented trucks and times
- **B.** Single sign-on, linked to the exporter's organization
- **C.** A service level agreement, based on measured numbers
- **D.** A guide for customers, with all roles and permissions

**99.** The exporter wants to be able to check, a year later, who changed a truck's time. How should the startup meet this wish? *Choose one.*

- **A.** Build an audit log that also stores each change of a time
- **B.** Keep the technical logs for a year, and search them on request
- **C.** Show each company its own records from the DSoR door
- **D.** List it as a gap for now, and plan a solution after the harvest

**100.** Martín approves about 15 changed times a day, also during dinner. How should this job move away from him? *Choose one.*

- **A.** Collect the changes, and approve them twice each day
- **B.** Register Lucía, and let her approve changes as well
- **C.** Let Bruno approve the evening changes from tomorrow
- **D.** Let the worker approve changes within a written limit

**101.** Martín will be away for one week, to test whether the company runs without him. When should this week be? *Choose one.*

- **A.** Next week, with his phone switched off all week
- **B.** In May, with his phone switched off all week
- **C.** In May, with his phone on for changed times only
- **D.** In August, with his phone switched off all week

#### Single questions

**102.** A startup's MCP App shows unpaid bills to office staff in two AI apps. One of these apps shows screens, and the other shows only text. The first version sends the 25 oldest bills to the screen. Its Pay button calls the bank's API directly, with a key that the screen holds. Which TWO changes must come before the release? *Choose two.*

- **A.** A text answer with the same bills and the same actions
- **B.** A page with all 3,000 bills, which staff can sort
- **C.** A Pay button that calls a tool on the startup's server
- **D.** A second screen, with a chart of the unpaid bills by month

**103.** A founder with ten years in freight forwarding is choosing a first market. They list "logistics" as the vertical.
What should they do first to make the choice testable? *Choose one.*

- **A.** Narrow it to "logistics in Asia"; a region makes the market specific enough
- **B.** Wait to choose until the first prototype shows which part of logistics customers like most
- **C.** Name one body of work in it, such as customs documents for small importers, and screen that
- **D.** Keep "logistics"; a broad market leaves more customers to win and room to find a niche later

**104.** A new release of a worker ran as a canary for a month. By chance, it got far more handwritten forms than the current release.

| Corrected by reviewers | Canary | Current release |
| --- | --- | --- |
| Typed forms | 24 of 400 (6%) | 1,200 of 10,000 (12%) |
| Handwritten forms | 120 of 400 (30%) | 320 of 800 (40%) |
| All forms | 144 of 800 (18%) | 1,520 of 10,800 (14%) |

What should happen next? *Choose one.*

- **A.** Roll it back, because 18 percent is worse than 14
- **B.** Release it to all jobs, because it does better on each kind
- **C.** Run the canary for another month, with the same mix of forms for both
- **D.** Release it for typed forms, and roll it back for handwritten ones

**105.** Before a pilot, a founder wrote: "At least 6 of 10 firms pay the full price by week 8." In week 8, four firms pay. Nine of ten use the product each week. The six others say that their new budget starts in January, three weeks after the review. What should the founder's verdict say? *Choose one.*

- **A.** Target met, because the six firms gave a good reason
- **B.** Target changed to four, because weekly use is so high
- **C.** Target missed, and a new test of payment in January
- **D.** Target missed, so go back to the Idea stage

---

Finished, or out of time? Score yourself with [answers.md](answers.md).
