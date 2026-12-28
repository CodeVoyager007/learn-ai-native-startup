# PCSF-F Part I Mock A, Version 2: Questions

> ⏱️ **Sit it at the real exam's pace.** 105 questions, 180 minutes, closed book: no notes, no AI tools, no other tabs, a basic calculator only. Write your answers on paper or in `work/sittings.md` as you go (for example `1. B`, `2. A, C`), and don't open [answers.md](answers.md) until the 180 minutes are up. Each question says how many answers to choose; a choose-two question scores only if both choices are right. You can also sit it on [its own page](https://panaversity.github.io/learn-ai-native-startup/practice/mock-a.html), which keeps the time and shows no answer before the end.

> 📝 **About this mock.** It covers **Part I of PCSF-F**: Domains 1 to 8 of the [exam guide](../../docs/pcsf-f-exam-guide.md), in its domain counts, and all 34 of their objectives, with half its questions on Domain 4, Building Universal AI Applications. About half of the questions are on twelve cases, three to five on each, and the others stand alone. A case holds for the questions under it, down to the next heading, and it often decides between two options that are both good practice: look for the fact or the constraint that settles it. It shares no question with Mock B or with any step's practice questions, so your scores on the two mocks can be compared. The full 125-question mocks, with Domain 9, are in [Part II](https://github.com/panaversity/learn-ambient-ai-workers). Claude wrote the questions for this academy; they are not taken from the exam, and a human expert has not yet checked the answer key.

> **Version 2, 27 December 2026.** Nearly all of the questions are new, and 52 of the 105 are on twelve cases. If you sat the first version, don't compare the two scores.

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

**7.** A startup in Tbilisi answers wine importers' questions from customs rules. On a set of 40 questions, the search tool fails too often. The tool gives the model three passages. All right passages in the table are above the threshold.

| Place of the right passage | Questions |
| --- | --- |
| 1 to 3 | 28 |
| 4 to 8 | 9 |
| Not found | 3 |

What should change first? *Choose one.*

- **A.** A lower threshold for a passage to count
- **B.** A different embedding model for all rules
- **C.** Eight passages for the model in place of three
- **D.** Shorter passages, about half as long as today

**8.** A startup's worker checks customs papers. A rival with ten times the money has launched a copy. It has the same screens, and it solves all 60 hard cases that the startup published on its website. But in real use, reviewers correct three times as many of its papers. The startup's worker has learned from 9,000 corrections by its customers. What should the founder build on to keep customers? *Choose one.*

- **A.** More features than the rival, with a new release each week
- **B.** More hard cases on the website, so that buyers see the difference
- **C.** A lower price than the rival's, for as long as it takes
- **D.** The flow of corrections, from each job into the next release

**9.** An importer in Porto has started a task that adds a new product list to its stock. Then a clerk writes: "Stop, that was the wrong file."

```
task import-88    running, 4,800 of 8,000 products added
since the start   12 customer orders for products from this import
```

What should the connector do? *Choose one.*

- **A.** Let the task end, and import the right file over it afterwards
- **B.** Stop, report 4,800 products, and offer to remove those without orders
- **C.** Stop, and remove all 4,800 products before the clerk's next message
- **D.** Go on, and ask the clerk in a form if the file is really wrong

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

**14.** A startup in Vilnius plans a worker that writes shift reports for cleaning firms, for 90 euros a month. There are 2,400 cleaning firms. 60 percent have more than ten staff, and only these write shift reports. Of these larger firms, half use the one staff system that the product can read. Which yearly market can the product serve as it is today? *Choose one.*

- **A.** 2,592,000 euros
- **B.** 1,555,200 euros
- **C.** 64,800 euros
- **D.** 777,600 euros

**15.** A startup in Kisumu helps farm shops with questions about seeds. Its expert writes 80 rules in English, changes some each month, and reads no Swahili. The shops ask in Swahili. In a test, the search found the right rule for 38 of 40 Swahili questions, and for 39 of 40 in English. A seed adviser who speaks both languages read the Swahili answers of the test, and found no mistake. She can't read every new rule. The shops now ask for Swahili rules. What should the startup do? *Choose one.*

- **A.** Let a model translate the rules, and search the translations
- **B.** Translate each question into English before the search
- **C.** Keep the English rules, and answer in Swahili with the rule named
- **D.** Add a second index, with a model made for Swahili only

**16.** A hospital's form asks a startup two things: which of 32 controls are in place, and whether an outside auditor has checked them. The startup has evidence for 30 controls. The last two will be built next month. The audit is booked for May. What should the founder write? *Choose one.*

- **A.** 30 in place, two planned, and no outside audit before May
- **B.** 32 in place, because the last two will be ready before the audit
- **C.** None in place, until the auditor has confirmed them in May
- **D.** 30 in place and checked, because a second AI has reviewed them

**17.** A worker in Rotterdam reads delivery papers. The small model costs 2 cents for each paper, and the large one 20 cents. The large one is right on all papers in the test. Code sees when the small model has failed, and then the large one does the paper again.

| Papers | Small model is right |
| --- | --- |
| Typed | 70% |
| Handwritten | 5% |

Which routing costs least, with all papers right in the end? *Choose one.*

- **A.** The large model for all papers, because it is always right
- **B.** The small model first for typed papers, the large one for handwritten
- **C.** The small model first for all papers, then the large one if it fails
- **D.** The large model first for typed papers, the small one for handwritten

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

**22.** A worker in Lyon compares insurance offers. A job has five model calls. Each call sends the whole conversation again. The first call has 4,000 input tokens, and each later call has 2,000 more than the one before. Every call writes 500 output tokens. The model costs $2 per million input tokens and $10 per million output tokens. What does one job cost? *Choose one.*

- **A.** About 5 cents
- **B.** About 6.5 cents
- **C.** About 10.5 cents
- **D.** About 42.5 cents

**23.** A startup's database is backed up every night. Last month, the founder restored a backup to a separate database. All rows were right, and it took five hours. A new customer's contract allows the loss of one day of data, and asks for the service back within two hours. What is missing for this contract? *Choose one.*

- **A.** Nothing, because a real restore has been tested and checked
- **B.** A faster way to restore, timed again from start to end
- **C.** A backup every hour in place of one every night
- **D.** A second provider that keeps a copy of each backup

**24.** It is December. A startup in Maribor wants to file waste papers for building firms. Nine software vendors serve this market. From 1 March, a law makes all nine accept the same digital form. The largest vendor, with 30 percent of the firms, has an API of its own today, and will close it in June. The first pilots start in April. What should the startup build? *Choose one.*

- **A.** A connection to the common form that the law asks for
- **B.** An adapter to the largest vendor's API, which works today
- **C.** Its own waste records first, with no connection to a vendor
- **D.** Adapters to the three largest vendors, one after the other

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

**30.** Every Monday, a scheduled brief sends the founder of a parcel startup in Malmö the numbers of the week. Three times in two months, a number was wrong. Each time, one source had sent no data, and the brief used the old number again. The founder noticed it days later. What should change? *Choose one.*

- **A.** The founder checks each number by hand before Monday's meeting
- **B.** A second model reads the brief and marks numbers that look odd
- **C.** The brief comes once a month, when all sources are complete
- **D.** The brief dates each number, and names a silent source

**31.** An AI Worker compares delivery notes with orders. A normal job takes at most 12 turns and costs 40 cents. Last night, one note was too blurred to read. The worker tried for 300 turns, and the job cost 45 dollars. It handles all readable notes correctly. Which TWO limits belong in the agent loop? *Choose two.*

- **A.** A stop after about 30 turns, which hands the note to a person
- **B.** A stronger model, which then reads all of the notes
- **C.** A stop at about 2 dollars for each job
- **D.** A stop for all jobs, once the day's budget is spent

**32.** A startup in Colón prepares ship papers for $9 each. A paper costs it $5.50, and $4 of this is the check by the startup's own reviewer. A port agent offers 2,000 papers a month, but only at $6. The agent has trained reviewers with free hours, and its papers go out under its own name. What should the founder answer? *Choose one.*

- **A.** Yes to $6, because 2,000 papers a month are worth a low margin
- **B.** Yes to $6, if the agent's own reviewers check the papers
- **C.** No, because one low price will spread to the other customers
- **D.** Yes to $6 for three months, and $9 from the fourth month

**33.** A paint factory in Izmir uses a connector for its orders. There are 9,000 colour codes. When a code isn't in the list, the order tool returns only "Error 400". The model then sends the same code up to four times. Mixed paint can't be sent back. What should the tool do with an unknown code? *Choose one.*

- **A.** Return the three nearest codes, and let the customer choose
- **B.** Take the nearest code, and name it in the answer to the customer
- **C.** List all codes in its description, so that the model knows them
- **D.** Say that the code is unknown, and ask the model to check it

**34.** A founder wants to learn how a hospital kitchen in Leeds handles special meals. The kitchen's head wrote today's procedure. She offers one hour with all eight cooks at the same table, and wants to join. The founder has no other hour in that week. What should they ask for? *Choose one.*

- **A.** The hour as offered, because eight cooks are more than one
- **B.** A form for all eight cooks, which they fill in without names
- **C.** An hour with the head alone, because she knows the procedure
- **D.** Four cooks for 15 minutes each, alone and without the head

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

**40.** A durable worker in Gdansk orders parts for ship repairs. The supplier's system is often down for some hours, so the worker saves its step and tries again every hour, for up to three days. Today the system answers: "This part is no longer made." An engineer must approve each new type of part. The ship leaves in four days. What should the worker do? *Choose one.*

- **A.** Go on for three days, because the system is often down for hours
- **B.** Order the nearest part that the supplier still has, and report it
- **C.** Ask the engineer now for another part, and remind them tomorrow
- **D.** End the conversation, and note in the log that the part is missing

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

**43.** A startup in Ghent plans delivery tours. Half of its customers are drivers who work alone. The founder wants an activation event that shows in the first two weeks who needs help.

| Event | Usual day | Reached by | Of those, still paying after six months |
| --- | --- | --- | --- |
| Vehicle added | 1 | 85% | 38% |
| First planned tour driven | 4 | 62% | 74% |
| Colleague invited | 9 | 20% | 80% |
| Third bill paid | 75 | 40% | 96% |

Which event should it be? *Choose one.*

- **A.** Vehicle added
- **B.** First planned tour driven
- **C.** Colleague invited
- **D.** Third bill paid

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

**51.** A startup in Tallinn has 30 customers. Each one brings $300 a month of contribution. Each month it wins three new customers and loses one customer in ten. So the number stays at 30. The team can do one project now. All four cost the same and work from the first day. Which one brings the highest monthly contribution twelve months later? *Choose one.*

- **A.** Winning four customers a month in place of three
- **B.** Raising the price by $30 a month, with no customer lost
- **C.** Losing one customer in 20 each month in place of one in ten
- **D.** Cutting the model and review cost by $15 for each customer

**52.** A startup in Tampere shows fuel prices for 400 petrol stations. Every price change goes through a Queue and must show within a minute. Last week, a station changed its price at 10:00 and again at 10:05. The log shows that the consumer handled the second change first. So the old price stayed on the page. What should change? *Choose one.*

- **A.** Each message carries its own time, and older ones are ignored
- **B.** The consumer waits ten minutes, and then takes the newest change
- **C.** The consumer handles one message at a time, for all stations together
- **D.** Each message gets a key, and a key that was seen before is ignored

**53.** A clinic in Tunis writes to a startup's support about a wrong total. It adds a picture of the bill, with a patient's name and treatment. The founder finds out that every bill with two discounts goes wrong. The coding agent will repair it tomorrow. What should happen with the picture? *Choose one.*

- **A.** Keep it in the private bug list, and delete it after the repair
- **B.** Cut the name out, and keep the rest as a test in the repo
- **C.** Build a made-up bill with two discounts, and delete the picture
- **D.** Give it to the coding agent in a session that isn't saved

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

**58.** A startup in Bergen serves 50 fishing firms, each as a company of its own. One firm's owner reports a wrong total that shows only with this firm's own numbers. The owner asks the support person to look at it today. The owner also wants to see later what support has read. The product shows each owner a log of what every member of the company has opened. How should the support person get in? *Choose one.*

- **A.** The owner invites them as a viewer, and removes them after the case
- **B.** They open the database console, and read this firm's rows
- **C.** They become a member of all 50 firms, ready for the next case
- **D.** They copy this firm's rows to staging, and look for the mistake there

**59.** A library in Utrecht rounds fines down to full 10 cents, and the spec says so. The founder asked the coding agent to make the list of fines load faster. The list is now fast, and all tests pass. The diff also has these lines:

```
  fines.ts
-   return Math.floor(cents / 10) * 10
+   return Math.round(cents / 10) * 10
  fines.test.ts
-   expect(fine(247)).toBe(240)
+   expect(fine(247)).toBe(250)
```

What should the founder do? *Choose one.*

- **A.** Accept the diff, because the list is fast and all tests pass
- **B.** Refuse the whole diff, and let a new session do it all again
- **C.** Take the faster list, and set these four lines back
- **D.** Accept the diff, and change the spec to the usual way of rounding

**60.** A worker in Zurich answers a customer on the phone line of a timber shop. The customer waits, and the limit is 8 seconds. No price depends on another one. Prices change every few minutes.

```
turn 1  model 1.0 s   asks price(oak)     tool 4.0 s
turn 2  model 1.0 s   asks price(beech)   tool 4.0 s
turn 3  model 1.0 s   asks price(ash)     tool 4.0 s
turn 4  model 1.0 s   writes the answer
```

Which change brings the answer under 8 seconds? *Choose one.*

- **A.** A model that needs half the time for each turn
- **B.** One turn that asks for all three prices at once
- **C.** A store that keeps each price for one day
- **D.** A shorter answer, with only the lowest price

**61.** A founder in Cork tests this hypothesis: "Letting agents lose working time or money when tenants bring keys back late."

| Interview | What the agent said |
| --- | --- |
| 1 | "It's the worst problem in our trade. Everybody has it." |
| 2 | "Last week a new lock cost 180 euros. The tenant paid it, as always." |
| 3 | "On Tuesday I drove 50 minutes for a key. On Thursday again." |
| 4 | "I'd pay 50 euros a month if this stopped." |

Which one supports the hypothesis best? *Choose one.*

- **A.** Interview 1
- **B.** Interview 2
- **C.** Interview 3
- **D.** Interview 4

**62.** A startup in Strasbourg has a connector for boat rental firms. Its release gate runs 100 requests once, and asks for a score of 90. A release that only corrects a spelling mistake on a screen gets 88 and is stopped. The founder then runs the live version five times, with no change. It scores 87, 93, 91, 94 and 90. One run costs 50 cents. How should the gate work from now on? *Choose one.*

- **A.** The bar goes down to 87, the lowest score of the live version
- **B.** Each release gets five runs, and their average must reach 90
- **C.** A release that fails runs again, and passes with its first 90
- **D.** The requests that failed in one of the runs leave the set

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

**68.** A startup's worker writes letters for an insurance firm in Basel. A pilot starts on Monday. The firm has three other offices, which write 40 such letters a week together.

| Item | Plan |
| --- | --- |
| Users | One office, two people |
| Volume | 3 letters a week |
| Length | Four weeks |
| Success | At most 5 of 100 letters need a correction |
| Sponsor | Head of claims, named |

What should the founder change first? *Choose one.*

- **A.** Bring in the other three offices from the first week
- **B.** Ask for a fee, so that the firm takes the pilot seriously
- **C.** Set a harder target, at most 2 corrections in 100 letters
- **D.** Add a survey, which asks the two people how happy they are

**69.** A startup in Graz makes a product for school kitchens. It shows which children have an allergy. The head cook of a school wants her six colleagues to get in without much work. Cooks, teachers and all pupils have mail addresses that end in the school's name. How should the colleagues join the school's company? *Choose one.*

- **A.** Everybody with such an address joins as a viewer
- **B.** The head cook invites the six addresses, each with a role
- **C.** The head cook shares one join link in the cooks' chat group
- **D.** Everybody signs in with the school's account, and joins at once

**70.** A founder in Zagreb sells route planning to delivery firms, and all her sales hours are used. Of the 40 calls, 22 were with firms that have fewer than ten vans. None of these firms began a trial.

| Last month | Number | Founder's hours |
| --- | --- | --- |
| Emails | 400 | 8 |
| Calls | 40 | 40 |
| Trials | 10 | 60 |
| New customers | 6 | |

What should she change first? *Choose one.*

- **A.** Send twice as many emails, to get to 80 calls
- **B.** Leave out the calls, and offer the trial by email
- **C.** Shorten each trial from six hours to three
- **D.** Ask for the number of vans before each call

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

**76.** A startup's worker in Lisbon reads long PDF files every night, and there are five hours for it. The coding agent wants to replace the present package by a new one. The new one is three weeks old, has one author, and runs a script of its own when it is installed. It needs 20 minutes a night, and the present one needs an hour. What should the founder do? *Choose one.*

- **A.** Install the new one, and pin its exact version
- **B.** Let a second AI read the new code, and install it if nothing is found
- **C.** Copy the new package's code into the repo, and use it from there
- **D.** Keep the present package, and look at the new one again later

**77.** A startup in Seville answers gardeners' questions. In the free trial, 900 people ask in the web chat on its own site, and the startup pays for every model call. This costs more than all paying customers bring in. A survey shows that nearly all of the 900 already use Claude or ChatGPT. The product also has a connector, which few people know. What should the founder do with the trial? *Choose one.*

- **A.** Offer it in Claude and ChatGPT, through the connector
- **B.** Keep it on the site, with at most three questions a day
- **C.** Keep it on the site, with a model that costs half as much
- **D.** End it, and show a video of the product in its place

**78.** A startup in Graz makes timetables for driving schools. Its first pilot starts on Monday, and the school then stops making timetables by hand. Today is Tuesday.

| Measure | Target | Value today |
| --- | --- | --- |
| Hours for one timetable | half of today's | not known |
| Timetables used without a change | 80% | none made yet |

What should the founder do first? *Choose one.*

- **A.** Ask the staff after the pilot how long it took them before
- **B.** Take the hours that a trade magazine names for such schools
- **C.** Replace the target by one for how happy the staff are
- **D.** Time the timetables that the school makes by hand this week

**79.** An assistant at a music school in Leipzig asks for reminders to all parents who haven't paid. The tool asks for a yes with this text: "Send the reminders now?" The server knows these facts:

```
parents on the list             240
paid since the list was made    3
text of the reminder            approved by the head on Monday
cost of sending                 1.20 euros
```

Which line does the question need most? *Choose one.*

- **A.** "The text is the one that the head approved on Monday."
- **B.** "Sending costs 1.20 euros for all of the mails together."
- **C.** "It goes to 237 people. Three others have paid since, and are left out."
- **D.** "Please read your list again before you say yes."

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

**85.** It is 1 March. A startup in Lima has cash until the end of July. Investors need about four months from the first mail to the money, and ask for the documents on the first day. A large customer renews on 15 April. On 10 May, the founder hears if a grant comes.

1. Write to the investors
2. Tell the investors about the renewal
3. Prepare the documents, which takes two weeks
4. Decide how much money to take from investors

Which order fits? *Choose one.*

- **A.** 3, 2, 1, 4
- **B.** 3, 1, 2, 4
- **C.** 1, 3, 2, 4
- **D.** 4, 3, 1, 2

**86.** A startup in Tromsø finds trainers for ski clubs. Clubs ask who was trained by whom, up to three steps back. There are 2,000 trainers, all in Neon. The coding agent suggests a graph database, which is made for such questions. A test query in Neon takes 40 milliseconds. The product's `CLAUDE.md` asks for a measured need before a new service is added. What should the founder do? *Choose one.*

- **A.** Add the graph database now, while it is easy to move 2,000 trainers
- **B.** Copy the trainers to Workers KV, with one entry for each person
- **C.** Answer the question in Neon, and write down when to look again
- **D.** Let the model read the list of trainers and find the chain

**87.** On Friday evening, the log of a startup in Antwerp shows something new. One customer's API key has been used 300 times from another country in an hour. It read only this customer's own orders. The customer uses the key for an export on Monday mornings, and nobody there answers before Monday. What should the founder do now? *Choose one.*

- **A.** Block this key, tell the customer, and help with a new one
- **B.** Limit this key to ten calls an hour, and wait for the customer
- **C.** Leave the key, because it reads only the customer's own data
- **D.** Replace the keys of all customers, and write to all of them

**88.** A connector for a parcel firm in Brno has the tools `search_orders` and `find_shipments`. Both read the same table. One takes an order number, and the other a parcel number. In a test, the model chose the wrong one in 6 of 20 requests, and made no other mistake. The team has already written better descriptions twice, and the result was the same. What should change? *Choose one.*

- **A.** One tool that takes either number, in place of the two
- **B.** A third tool, which tells the model which one to call
- **C.** A larger model, which reads the descriptions with more care
- **D.** A prompt in the menu for each of the two kinds of number

**89.** A founder in Poznan tests this hypothesis: "Small garages lose at least five hours a week with orders for parts." After ten interviews, three garages can show more than five hours. All three repair cars at the customer's home. The other seven work in their own garage, and lose less than one hour. What should the founder do next? *Choose one.*

- **A.** Lower the number to one hour, so that more garages fit
- **B.** Hold ten more interviews with small garages of any kind
- **C.** Write a new hypothesis for mobile garages, and test it on new ones
- **D.** Go on with it, because three real cases are enough to start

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

**95.** A founder in Kaunas has two jobs for coding agents, one for Claude Code and one for Codex. Each takes about 40 minutes. Both change the same 30 lines, which work out the price. One adds a discount, and the other a new tax. Both are due on Friday, and today is Tuesday. How should the founder give out the jobs? *Choose one.*

- **A.** Both at once, each on its own branch, and join the results
- **B.** Both at once in the same folder, so that each sees the other's work
- **C.** Both in one prompt to one agent, so that it plans them together
- **D.** One after the other, with a check and a commit in between

**96.** A startup in Almeria tells greenhouse farmers about storms, best within ten minutes. The weather service sends a webhook for each warning, and about one in 50 never arrives. The startup may also ask the service itself, at most 50 times a day. A warning that comes an hour late is still useful. How should the product get the warnings? *Choose one.*

- **A.** A Cron Trigger that asks the service every ten minutes
- **B.** The webhook, and a Cron Trigger that asks once an hour
- **C.** The webhook alone, with a Queue behind it for retries
- **D.** A Workflow that asks, sleeps for ten minutes, and asks again

**97.** A startup in Cebu checks shipping claims. Each job brings $12 after model and runtime costs. One reviewer with a fixed wage can check 200 jobs a month, and is paid already. The startup has 170 jobs a month. A second reviewer would cost $900 a month. A new customer offers up to 60 jobs a month for the next half year. What should the founder do? *Choose one.*

- **A.** Take all 60 jobs, because each of them brings $12
- **B.** Take 30 jobs a month, up to what one reviewer can check
- **C.** Take all 60 jobs, and ask for $1 more for each of them
- **D.** Take none of them until there is work for two reviewers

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

**103.** A founder in Hamburg knows the freight trade well, and wants to choose the first work for an AI Worker. In the first three months, she must show with a golden set that its results are right.

| Work | Price for one job | When it is known if a job was right |
| --- | --- | --- |
| Customs forms | $15 | The office answers within an hour |
| Advice on yearly routes | $900 | After about a year |
| Claims for lost goods | $200 | After a court decides, often in a year or two |

Which work fits best? *Choose one.*

- **A.** Advice on yearly routes, because one job pays the most
- **B.** Customs forms, because each result can soon be checked
- **C.** Claims for lost goods, because a court's word is the best proof
- **D.** All three, because a full service is easier to sell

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
