# PCSF-F Part I Mock B, Version 2: Questions

> ⏱️ **Sit it at the real exam's pace.** 105 questions, 180 minutes, closed book: no notes, no AI tools, no other tabs, a basic calculator only. Write your answers on paper or in `work/sittings.md` as you go (for example `1. B`, `2. A, C`), and don't open [answers.md](answers.md) until the 180 minutes are up. Each question says how many answers to choose; a choose-two question scores only if both choices are right. You can also sit it on [its own page](https://panaversity.github.io/learn-ai-native-startup/practice/mock-b.html), which keeps the time and shows no answer before the end.

> 📝 **About this mock.** It covers **Part I of PCSF-F**: Domains 1 to 8 of the [exam guide](../../docs/pcsf-f-exam-guide.md), in its domain counts, and all 34 of their objectives, with half its questions on Domain 4, Building Universal AI Applications. About half of the questions are on twelve cases, three to five on each, and the others stand alone. A case holds for the questions under it, down to the next heading, and it often decides between two options that are both good practice: look for the fact or the constraint that settles it. It shares no question with Mock A or with any step's practice questions, so your scores on the two mocks can be compared. The full 125-question mocks, with Domain 9, are in [Part II](https://github.com/panaversity/learn-ambient-ai-workers). Claude wrote the questions for this academy; they are not taken from the exam, and a human expert has not yet checked the answer key.

> **Version 2, 27 December 2026.** All of the questions are new, and 52 of the 105 are on twelve cases. If you sat the first version, don't compare the two scores.

#### Case 1: Beds along the trail

> Prakriti's startup in Pokhara, Dhuri Beds, finds beds in 60 mountain lodges. Guides ask for them in Claude or ChatGPT, for days in the Nepali or the international calendar. When models changed a date to the other calendar, one in eight was wrong.
>
> The worker holds the beds for two days and sends the lodge owner a signed link. The hold and the link end together. When a hold ends, half of the guides go to another village, and the others wait for news.
>
> Many guides write from the trail, with a weak signal. One in five never sees a question that comes back, and the holds run out.
>
> The lodges have told Dhuri Beds in confidence how good rooms, food and their lowest prices are. An expert's method weighs all this for each group.
>
> One page of the park's site shows which of the eight trails are open. After a rockfall, a trail closes within minutes. Guides ask about 300 times a day.
>
> **Constraints**
>
> 1. A guide can cancel each booking free of charge, up to two weeks before the tour.
> 2. If one night of a tour has no bed, the whole tour is given up.
> 3. The park's site allows Dhuri Beds 1,000 reads a day.

**1.** Guides ask Claude which lodge fits their group best. Where should this choice be made? *Choose one.*

- **A.** In a prompt that guides pick, with the method inside
- **B.** In the AI app, with a tool that returns all lodge facts
- **C.** In the AI app, with a skill that teaches the method
- **D.** In a tool on the server, which returns three lodges

**2.** A lodge owner opens the link on the third day and wants to say yes. What should the worker do? *Choose one.*

- **A.** Ask the guide if the beds are still needed
- **B.** Record that the link has ended, and stop there
- **C.** Send the owner a new link for the same beds
- **D.** Book the beds, as the owner has now agreed

**3.** Twelve owners have said yes to a guide's holds for a tour in three months. The guide writes: "Book them all." What should the connector do? *Choose one.*

- **A.** Ask once, with all the lodges and the total sum
- **B.** Book all twelve, and say until when they can be cancelled
- **C.** Ask twelve times, once before each lodge is booked
- **D.** Ask once, with only the name of the tour and its dates

**4.** How should `find_beds` take the day of arrival? *Choose one.*

- **A.** As a date, with the calendar that the guide used
- **B.** As a number, with the days from today to arrival
- **C.** As a date, always in the international calendar
- **D.** As a text, exactly as the guide has written it

**5.** Guides ask all day which trails are open. How should the server get the answer from the park's site? *Choose one.*

- **A.** One read every morning, for each guide
- **B.** One read every morning, for all the guides
- **C.** One read for each question, never kept
- **D.** One read for each guide, kept for that chat

#### Single questions

**6.** A pilot with ten dentists ends. Before it began, the founder wrote: "We launch for a group when 80 percent of its drafts are accepted unchanged."

| Practices | Accepted unchanged | Use it each week |
| --- | --- | --- |
| One dentist (6) | 88% | 6 of 6 |
| Several dentists (4) | 45% | 1 of 4 |

The repair for the larger practices takes four months.

Which verdict fits? *Choose one.*

- **A.** Adjust for four months, and launch for both groups together
- **B.** Launch for all, because seven of ten use it each week
- **C.** Launch for practices with one dentist, and repair the rest
- **D.** Go back to the Idea stage, because the average is only 71 percent

**7.** A bookkeeper is a member of two companies on a startup's platform, a bakery and a hotel. They are signed in for the bakery, and write to the worker: "Record this invoice for the hotel." The invoice shows the hotel's name. What should the worker do? *Choose one.*

- **A.** Record it for the hotel, because the bookkeeper is a member there
- **B.** Record it for the bakery, because the bookkeeper is signed in there
- **C.** Record nothing, and ask them to sign in for the hotel first
- **D.** Record it for the company that the model reads on the invoice

**8.** A startup sells planning software to theatres. Of the nine offers this year, three were signed. The other six say that they like it, and that their board has to agree. Boards meet four times a year.

| Stage | Theatres | Days in this stage |
| --- | --- | --- |
| First talk | 30 | 5 |
| Trial | 12 | 10 |
| Offer | 9 | 70 |

What should the founder change first? *Choose one.*

- **A.** Ask in the first talk when they can decide, and plan for it
- **B.** Hold more first talks, so that more theatres get an offer
- **C.** Lower the price in the offer, for those who sign in a week
- **D.** Make the trial longer, so that the theatres are surer

**9.** A gym's staff use a connector in Claude. One tool, `manage_booking`, shows, changes and cancels bookings, and it is marked as destructive. So the AI app asks for a yes on every call. Staff look at bookings 60 times a day and cancel two. Yesterday someone clicked yes without reading, and a course was cancelled. What should the startup change? *Choose one.*

- **A.** Mark the tool as read-only, so that the questions stop
- **B.** Make one tool for looking, and others for changes
- **C.** Ask twice before each call, with the name of the course
- **D.** Tell staff to allow this tool once for the whole day

#### Case 2: Trucks at the mill gate

> Ndeye, in Kaolack, plans an AI Worker that prepares the delivery form for each truck of crops. If a form is wrong, the mill refuses the load. Today dealers pay a clerk 8,000 CFA for each form.
>
> The state register lists 140 crop dealers, and 50 have their own staff for the forms. The other 90 send about 20 trucks a month each. From July to September there is no harvest, and nothing is sent.
>
> The mill gave Ndeye its list of refused loads. She has interviewed the first ten dealers on it. In eight of their last ten refusals the weight was wrong. The crops dry on the road, so the driver weighs again at the mill.
>
> The dealers' association asked its members to sign letters of intent for all startups in a local programme. Nine signed Ndeye's. One dealer also lent her a clerk for two mornings, to try her forms.
>
> **Constraints**
>
> 1. If fewer than 4 in 10 dealers had a refused load in the last three months, Ndeye changes the problem.
> 2. Forms differ by crop, so Ndeye counts her findings for each crop. At least 15 small companies send each one.

**10.** Ndeye has time for ten more conversations. How should she use them? *Choose one.*

- **A.** Hold them with the clerks who prepare the forms now
- **B.** Ask the same ten dealers to pay a deposit for a pilot
- **C.** Hold them with dealers picked from the state register
- **D.** Hold them with the dealers who had the most refusals

**11.** Ndeye sizes the market she can serve from the price of a clerk. Dealers with their own staff are not buyers for now. Which yearly figure can she defend? *Choose one.*

- **A.** 14.4 million CFA
- **B.** 201.6 million CFA
- **C.** 172.8 million CFA
- **D.** 129.6 million CFA

**12.** Ndeye can build one interaction as a prop, and watch five people use it. Which one should it be? *Choose one.*

- **A.** A clerk sees all of tomorrow's loads, and which forms are missing
- **B.** A driver photographs a weight ticket, and gets a corrected form
- **C.** A dealer reads the draft form on the evening before the trip
- **D.** A mill clerk scans a code, and sees that the form is complete

**13.** At the Idea gate, Ndeye has to show that dealers want her solution enough to act. What is her strongest evidence? *Choose one.*

- **A.** The two mornings of a clerk's time
- **B.** The ten reports of a refused load
- **C.** The nine signed letters of intent
- **D.** The 8,000 CFA paid to a clerk

**14.** Ndeye writes up a talk with a small company that sends peanuts. How should this note in the repo begin? *Choose one.*

- **A.** "Dealer in peanuts, licence no. 0417, 14 May"
- **B.** "Dealer in crops, under 10 staff, 14 May"
- **C.** "Dealer in peanuts, under 10 staff, 14 May"
- **D.** "Dealer in peanuts, owner's name M. D., 14 May"

#### Single questions

**15.** It is June. Two founders in Almaty can work without income for five months. They want to learn from at least 30 finished and paid jobs in this time. They can choose one group.

| Group | Buyers they can reach | How often the work comes | Price of one job | Time until the first order |
| --- | --- | --- | --- | --- |
| Lift firms | 40 | Each week | $30 | Two weeks |
| Hotels | 400 | Once a year, in May | $900 | One month |
| Hospitals | 6 | Each day | $50 | One year, by tender |

Which group should come first? *Choose one.*

- **A.** Hotels, as there are the most of them, and each one pays the most
- **B.** Hospitals, as the work comes daily, and few buyers are enough
- **C.** Lift firms, as the work comes weekly, and they order soon
- **D.** Lift firms and hotels, as the second group pays for the first

**16.** A startup's workers run on one platform, which counts the cost of each worker. By the 9th, the reminder worker has used 80 percent of the month's model budget, because it writes the same reminders again and again. The invoice worker costs as much as always, and must finish for 30 customers by the 10th. What should the founder do first? *Choose one.*

- **A.** Raise the budget for this month, and look for the cause later
- **B.** Move both workers to a cheaper model until the month ends
- **C.** Stop the reminder worker, and let the invoice worker finish
- **D.** Stop all workers, until the cause of the cost is known

**17.** A founder's coding agent runs the tests without a question, and asks before all other commands. `CLAUDE.md` says that it must never deploy. Yesterday, at the end of a long session, it asked to deploy, and the founder said yes by mistake. The founder deploys once a week, and can do it by hand. How should the permissions change? *Choose one.*

- **A.** Deploys ask twice, and the founder reads each question slowly
- **B.** All commands run alone, and the founder reads the diff at night
- **C.** All stays as it is, and `CLAUDE.md` repeats the rule in capitals
- **D.** Deploys are blocked for the agent, and other commands still ask

**18.** A user asks a connector at 9:00 to check the May wages. This takes 40 minutes and costs $30. The user closes the chat. At 9:10, a colleague with the same role in the company asks for the same check in another AI app. No data has changed since. What should the tool return to the colleague? *Choose one.*

- **A.** A second job with its own handle, which starts at once
- **B.** An error, which says that this job has already been started
- **C.** The result itself, after the call has waited for 30 minutes
- **D.** The handle and the status of the job that is running

#### Case 3: Medicine on forty farms

> Cathal's startup in Kilkenny, Byre Book, keeps the medicine records of 40 dairy farms. The farmer sends a photo of the cow's ear tag and one of the bottle, and the worker makes the entry in Byre Book's own tables on Neon.
>
> Before this, the farms wrote in HerdLedger, the system of their co-operative. Nobody types there now. It gets a copy of the entries on the first of each month, because the milk buyers look there.
>
> The numbers on the farms' ear tags end in two check digits. In a test with 5,000 photos, code found every number that was read wrongly.
>
> Inspectors come without notice. They open the farm's page in the AI app on the farmer's tablet. If it isn't there within two minutes, the farm's records count as missing.
>
> Two farms still send paper sheets. The paper import is switched off for good in five weeks.
>
> **Constraints**
>
> 1. The inspection office decides what the page shows, in which order and in which colours.
> 2. No farm changes its own entries. A vet asks for a correction, and the worker makes it.

**19.** A cow gets a second dose. Where should the worker look up the first one before it writes? *Choose one.*

- **A.** In the case file of that farm's month
- **B.** In HerdLedger, read live each time
- **C.** In Byre Book's own tables on Neon
- **D.** In the worker's memory of the farm

**20.** Cathal measured who reads ear tag photos best.

```text
Reader     Cost of one photo   Right numbers in 100
Model A    $0.002              85
Model B    $0.030              99
A person   $0.500              100
```

Which route costs least, and lets no wrong number into the records unseen? *Choose one.*

- **A.** Model B on every photo, and a person on its failures
- **B.** Model A on every photo, and model B on its failures
- **C.** Model B on every photo, and nothing more after it
- **D.** Model A on every photo, and a person on its failures

**21.** On some farmers' tablets, the AI app runs in a dark theme. What should the inspectors' page do there? *Choose one.*

- **A.** Show the text answer, which has no colours at all
- **B.** Follow the theme of the AI app in all its parts
- **C.** Offer both looks, with a button to change them
- **D.** Keep the same colours, on its own light background

**22.** An audit has found four problems. Which two should be fixed first? *Choose two.*

- **A.** A photo that is sent twice can make two entries for one dose
- **B.** The paper import reads each sheet twice, and so it costs double
- **C.** The monthly copy to HerdLedger has to be started by hand
- **D.** The inspectors' page needs three minutes for the largest farms

#### Single questions

**23.** An expert signed a review contract for a worker that orders steel parts. The reviewer checks the totals, the names and the dates. After 200 orders, the reviewer has found 14 mistakes. All of them were wrong units, such as inches for centimetres, and the reviewer saw them by chance. Only a person who knows the part can tell. What should the pair change? *Choose one.*

- **A.** The builder adds a check in code for the unit of each part
- **B.** The expert adds the unit to a new version of the contract
- **C.** The reviewer checks every field of each order from now on
- **D.** The reviewer stops checking names, which have been right so far

**24.** A bicycle maker in Pune pays for repairs under warranty. A startup has four weeks for a first version that the maker's staff will use on real claims.

| Claims | A month | What they need |
| --- | --- | --- |
| On paper | 200 | A reader for handwriting, about 5 weeks |
| By web form | 70 | A check and an approval, about 3 weeks |
| From abroad | 40 | An answer from customs, in 2 months |

What should the first version do? *Choose one.*

- **A.** Claims by web form, from the form to the payment
- **B.** Claims on paper, as most of the work is there
- **C.** All three kinds, from the first check up to the approval
- **D.** The approval for all three kinds, with the claims typed in

**25.** A pilot runs for six weeks. In its contract of success, a customer's operations director is the sponsor. In week 3 this director leaves. The new one starts in week 5 and will decide on purchases. The office manager uses the product each day, and offers to sign the results. The users want to go on. What should the founder do? *Choose one.*

- **A.** Accept the offer, as the office manager knows the product best
- **B.** Stop the work, and start the six weeks again with the new director
- **C.** Go on, and show the new director the results at the end of week 6
- **D.** Go on, and agree the contract with the new director in week 5

**26.** A startup tests the search in its customers' documents with 40 questions that the documents answer, and 10 that they don't. Before the test, the founder wrote two targets: at least 85 percent found, and at least 75 percent of the others refused.

| Threshold | Found | Rightly refused |
| --- | --- | --- |
| Low | 38 of 40 | 3 of 10 |
| Middle | 35 of 40 | 8 of 10 |
| High | 26 of 40 | 10 of 10 |

Which threshold should the startup use, and why? *Choose one.*

- **A.** Low, as it finds 95 percent of the answers
- **B.** Middle, as 86 percent of all 50 are right
- **C.** Middle, as it meets both of the targets
- **D.** High, as it refuses all 10 of the others

**27.** A startup in Tbilisi tests a prototype for car rental desks. It has planned five sessions. In the first three, each person stopped at the same button, because they didn't know the word on it. Then they gave up, so nobody has seen the second half. Two sessions are left, both tomorrow. What should the founder do? *Choose one.*

- **A.** Keep the prototype as it is, so that all five can be compared
- **B.** Change the word tonight, and show the new version tomorrow
- **C.** Explain the word tomorrow, before each of the sessions starts
- **D.** Show only the second half tomorrow, and drop the first one

#### Case 4: Estimates for damaged cars

> Carlos, a builder, and Maribel, a certified estimator, are founding a startup in Quito. When a car is damaged, the workshop sends the insurer an estimate of the repair. Their AI Worker would draft it from photos, for 60 dollars a month per workshop. A customer costs them 45 dollars a month.
>
> They have visited ten workshops. In each one, cars waited about four days for an estimate. Eight owners have paid 60 dollars in advance for their first month. Every workshop works for the same three insurers. The insurers take estimates only through Tallerix, the system that all the workshops use.
>
> A workshop can connect any app to its own Tallerix account. Carlos has sent five test estimates in this way. The Tallerix marketplace is separate. It reviews an app for four months, and keeps 10 percent of each sale. Outside the marketplace, an app may bill its customers itself.
>
> **Constraints**
>
> 1. No insurer takes an estimate without the signature of the workshop's own estimator.
> 2. Owners show their prices to no person from outside. A program may use them.
> 3. Owners want one way of working for all three insurers, or no change at all.

**28.** What should the pair sell to the workshops? *Choose one.*

- **A.** Software that each workshop's estimator works with
- **B.** Finished estimates, checked and signed by Maribel
- **C.** Days of Maribel's own work, with AI behind the scenes
- **D.** A course in which estimators learn to use AI

**29.** The pair can test one more assumption before the Idea gate. Which one should it be? *Choose one.*

- **A.** Owners will spend 60 dollars a month on software
- **B.** Estimates take long enough to be a real problem
- **C.** An app can send an estimate through Tallerix
- **D.** Insurers accept a signed estimate that AI has drafted

**30.** At the Idea gate all other evidence is good. But one insurer plans to leave Tallerix, and in five weeks it will say whether apps can connect to its new system. What should the pair decide? *Choose one.*

- **A.** Proceed, with estimates for the two other insurers
- **B.** Pivot to a problem where no insurer is involved
- **C.** Start as a service first, for that insurer's cars
- **D.** Hold the gate open until that insurer has answered

**31.** All three insurers stay with Tallerix. Three workshops want to start a pilot in six weeks. How should the product reach their estimates? *Choose one.*

- **A.** Through a browser tool that reads the screens
- **B.** Through records of its own, filled from exports
- **C.** Through the workshops' own Tallerix accounts
- **D.** Through the marketplace, after its review

**32.** A year later, most customers have bought through the marketplace. Its share will rise from 10 to 30 percent of each sale. What should the pair do? *Choose one.*

- **A.** Stay inside Tallerix, but sell and bill directly
- **B.** Stay in the marketplace, and review the fee each month
- **C.** Build their own system, and leave Tallerix for good
- **D.** Move their sales to the marketplace of another system

#### Single questions

**33.** A worker answers staff questions from each hotel's own documents. One hotel's handbook allows no taxis. A memo from last week, signed by the manager, allows them until June. The first page of the handbook says: "A signed memo changes this handbook." It is May, and a cook asks if a taxi is paid. What should the worker answer? *Choose one.*

- **A.** Nothing yet, and send both texts to a reviewer
- **B.** No, and quote the handbook as the main document
- **C.** Yes, and give no source, so that the answer stays short
- **D.** Yes until June, and quote the memo and the first page

**34.** A startup in Penang checks translations. A founder's rule says: at least half of each price must be left after the costs. A new customer offers $3.50 for each job, for 1,000 jobs a month. With so many of the same kind, the review costs only $1.00.

| Cost of one job today | Amount |
| --- | --- |
| Model calls | $0.40 |
| Runtime | $0.10 |
| Review | $1.50 |

What should the founder do? *Choose one.*

- **A.** Refuse, as the lowest price is $4.00
- **B.** Accept, as the lowest price is $2.00
- **C.** Accept, as the lowest price is $2.25
- **D.** Accept, as the lowest price is $3.00

**35.** A startup in Lima plans 3,000 jobs a month. An hour of the founder's time is worth $40, and a lost job costs $20.

| Foundation | Runtime per 1,000 jobs | Lost jobs per 1,000 | Hours a month to operate |
| --- | --- | --- | --- |
| Plain loop | $4 | 5 | 2 |
| Open durable runtime | $6 | 0 | 6 |
| Hosted agents | $15 | 0 | 1 |

Which foundation costs least in all, and how much is it? *Choose one.*

- **A.** The plain loop, for $92 a month
- **B.** The hosted agents, for $85 a month
- **C.** The open runtime, for $18 a month
- **D.** The open runtime, for $258 a month

**36.** A founder tests two models on 40 cases of reading supplier invoices. Each one gets 36 right. All four mistakes of model A are totals that don't add up, and code already checks each sum. All four mistakes of model B are wrong supplier names, and nothing in the product checks them. Model A costs 3 cents more for each invoice. A customer sends 500 a month. Which model fits? *Choose one.*

- **A.** Model B, because it has the same score and costs less
- **B.** Model A, because its mistakes are found before a payment
- **C.** Neither, until one of them gets all 40 cases right
- **D.** Either one, because 36 of 40 is the same quality

#### Case 5: Papers for the ship

> Skander's startup in Sfax, Zitouna Papers, prepares export papers for sellers of olive oil. A Workflow handles one shipment. It needs up to 12 certificates. When all are there, it drafts the papers, waits for a signature and sends everything to customs. One state portal gives out the certificates. It takes a single request for each shipment, and sends all of them or none. Often it answers only at the third try.
>
> A normal job has at most 15 model turns. It costs from $0.30 to $9, because some contracts are very long.
>
> Each product gets one of eight customs codes. They are the same for all sellers, and haven't changed for ten years. In tests, the model always chose a code that exists. But it often gave oil in cans the code for oil in bottles.
>
> **Constraints**
>
> 1. Papers that are signed after noon on the day before loading miss the ship.
> 2. Every seller has named two people who may sign. One signature is enough. A link works only for the person that it names.
> 3. For each part of a shipment, the price on its day of loading counts. A shipment may be loaded on several days.

**37.** How should the product collect the certificates for a shipment? *Choose one.*

- **A.** As a Cron Trigger that asks for them every hour
- **B.** As one step of the Workflow, which is tried again
- **C.** As steps of the Workflow, one for each certificate
- **D.** As messages on a Queue, one for each certificate

**38.** It is 9 a.m. on the day before loading. The Workflow's wait has run out, and the first signer hasn't answered. What should the process do? *Choose one.*

- **A.** Send the second signer a link of their own
- **B.** End with a clear state, and tell the seller
- **C.** Send the first signer's link to the second one
- **D.** Wait one more day, and remind the first signer

**39.** The case file of one shipment holds these entries.

```text
3 June   claim   price is 4.10 euro a litre        from: signed contract
4 June   event   8,000 litres loaded
9 June   event   new contract signed: 4.25 euro a litre
```

It is 10 June. How should the case file get the price of 4.25 euro? *Choose one.*

- **A.** With a new entry that supersedes the one of 3 June
- **B.** With a new entry marked as inferred, for a person to check
- **C.** With a change to the entry of 3 June, and the reason
- **D.** With a new entry, true from 9 June, beside the old one

**40.** The tool `add_item` puts a product on the papers. Which two choices are right for its product code? *Choose two.*

- **A.** The schema holds the codes that may be used, as an enum
- **B.** The description says when to use each of the codes
- **C.** The server checks a free text against the seller's own list
- **D.** An unknown code gets an error that names the closest ones

**41.** This job never found the clause it looked for, and a person stopped it by hand.

```text
turn   tool             input tokens   cost
1      read_contract    30,000         $0.12
2      find_clause      30,800         $0.12
...
40     find_clause      60,000         $0.24
job stopped: 40 turns, $7.20
```

Which limit would have stopped it early, and leaves normal jobs alone? *Choose one.*

- **A.** A token cap for each reply
- **B.** A dollar cap for each job
- **C.** A turn cap for each job
- **D.** A dollar cap for each month

#### Single questions

**42.** A worker books couriers. It saves a key before each outside call. During one booking it crashed, and no result was saved. The courier firm's API takes no keys. But it can list today's bookings, with the reference that the worker sends along. What should the worker do after the restart? *Choose one.*

- **A.** Send the booking again, with the key that was saved
- **B.** Send the booking again, and cancel one if two couriers come
- **C.** Let a person phone the courier firm, and wait for the answer
- **D.** Look for its reference, and book only if it isn't there

**43.** A founder has one free week to hand over one task. A trained reviewer has 30 free hours a month.

| Task | Hours a month | What it needs |
| --- | --- | --- |
| Compare invoices with orders | 6 | Two numbers must be equal |
| Check the worker's replies | 25 | Judgment, by a written rule |
| Call customers who leave | 10 | The founder's own questions, which still change |

What should the founder do in this week? *Choose one.*

- **A.** Let code compare the invoices, as it makes no mistakes
- **B.** Let the worker check its own replies by the written rule
- **C.** Give the calls to the reviewer, with a list of questions
- **D.** Give the replies to the reviewer, and read a few each week

**44.** A startup's app in Claude and ChatGPT plans deliveries when a planner asks. A plan takes four minutes. A new customer's drivers leave at six in the morning, and its first planner starts at seven. The customer wants the plan on the drivers' phones before they leave, by the same rules. What should the startup build? *Choose one.*

- **A.** A worker that starts at five and uses the same tools
- **B.** A faster planning tool, which needs seconds and not minutes
- **C.** An event at five, which tells the planner's AI app to start
- **D.** A second product for night work, with its own rules

**45.** A startup sells through its adapter to vendor X's system, which has its own data format. Of the next customers, 40 percent run vendor Y or vendor Z. X now offers two free years at the top of its marketplace, if the startup uses X's format in its core. X will list the startup in any case. What should the founder do? *Choose one.*

- **A.** Accept, and change the core back after the two free years
- **B.** Decline, and keep X's format inside the adapter for X
- **C.** Accept, and build a second core for customers of Y and Z
- **D.** Decline, and take the product out of X's marketplace

**46.** In a worker for wedding rooms, each conversation has its own Durable Object. While a chat runs, the object holds three things in memory: the 12 wishes that the customer has named so far, the price list, and the hall's opening hours. The last two are read from Neon in 40 milliseconds. After a pause, the object is sometimes removed from memory. What must be saved in its storage? *Choose one.*

- **A.** All three, so that the object can go on at once
- **B.** The price list and the hours, because each answer needs them
- **C.** The wishes, because they can't be read from anywhere else
- **D.** Nothing, as long as the customer writes every few minutes

#### Case 6: Labels for forty bakeries

> Ilinca, a food technologist, and Radu, a builder, run a startup in Timisoara. Its AI Worker drafts the labels for 40 small bakeries. Ilinca reads each label for three minutes before it goes out, and so far she has found every mistake. A correction takes her one more minute. Her time costs 120 lei an hour.
>
> Bakers correct their recipes on an old phone beside the oven, often with gloves on. The founders saw this on their visits, but they have never written it down.
>
> A coding agent builds the product. Its instructions file says what the company does, that no recipe may stand in a file, that the agent never commits, and that labels follow Ilinca's rules.
>
> **Constraints**
>
> 1. A label lists the ingredients by weight, the heaviest first. Those under 2 percent stand at the end, in the order of the alphabet.
> 2. Each rule has a version number. The build stops if the code names a version that Ilinca has not approved.
> 3. By contract, a food technologist reads each label before it is used.

**47.** Radu gives the agent this brief in a new session.

```text
Build the page where a baker corrects the weight of an ingredient.
The baker sees the new label at once.
Use the colours and buttons of our other pages.
Show me a plan before you write code.
```

Which line should Radu add? *Choose one.*

- **A.** "The new label must follow the rules that Ilinca wrote."
- **B.** "Bakers use it on an old phone, often with gloves on."
- **C.** "Never put a baker's real recipe into a file or a test."
- **D.** "Don't commit anything. A founder reads the diff first."

**48.** In the evening, the agent has changed three code files and the text of one rule, now version 8. The code names version 8. Radu has read the whole diff, and Ilinca is free tomorrow morning. What should Radu commit tonight? *Choose one.*

- **A.** All four files, with a note that asks Ilinca to read them
- **B.** The three code files, and the rule after her approval
- **C.** Nothing, and all four files after Ilinca's approval
- **D.** All four files, if a second AI finds no fault in the rule

**49.** Radu wrote a test before the agent wrote the code. The test fails.

```text
FAIL  label.test.ts > order of ingredients
  recipe:   flour 61%, water 36%, salt 1.8%, malt 1.2%
  expected: flour, water, salt, malt
  received: flour, water, malt, salt
```

What should Radu do? *Choose one.*

- **A.** Let the test accept both of the orders
- **B.** Ask Ilinca for a new version of the rule
- **C.** Correct the expected order in the test
- **D.** Have the agent correct the code

**50.** Radu runs the same 40 cases on two models. In each wrong label, only the order of the ingredients was wrong. Nothing was missing.

```text
Model      Labels right   Model cost per label
Frontier   38 of 40       0.80 lei
Economy    34 of 40       0.20 lei
```

Leave out the time that is the same for both. Which model should the worker use, and why? *Choose one.*

- **A.** Economy, as a label costs 0.50 lei and not 0.90
- **B.** Frontier, as 38 labels are right and not only 34
- **C.** Frontier, as a label costs 1.20 lei and not 1.40
- **D.** Economy, as a label costs 0.20 lei and not 0.80

#### Single questions

**51.** A security review finds that a reporting tool can read every table, and it needs only two. One of the others holds customers' bank details. The pilot starts on Monday. A database account with fewer rights takes until Thursday. The pilot customer wants the first report in the second week. Which TWO steps fit? *Choose two.*

- **A.** Accept the finding in writing, with a date after the pilot
- **B.** Switch the tool off until it has the new account
- **C.** Tell the model in its instructions to use only two tables
- **D.** Write a test that fails if the tool reads a third table

**52.** A startup's skill explains how to approve travel costs. All twelve customers follow the same steps. Only one number differs: the sum from which a manager must sign. It lies between 100 and 900 euros, and customers change it a few times a year. How should the startup serve this? *Choose one.*

- **A.** As twelve skills, one for each customer, with its own sum
- **B.** As one skill that lists the sums of all twelve customers
- **C.** As one skill, which reads the sum from the customer's settings
- **D.** As one skill, in which staff type the sum at the start of a chat

**53.** A startup's worker helps a security firm in Bogota with its shift reports. Before the pilot, the founder wrote: "Staff will need half as much time for one report."

| | Before | First month |
| --- | --- | --- |
| Reports | 400 | 150 |
| Hours of staff | 200 | 60 |

What should the founder write about this target? *Choose one.*

- **A.** Met, as 60 hours are less than half of 200
- **B.** Partly met, as one report now takes a fifth less time
- **C.** Still open, until a month has 400 reports again
- **D.** Missed, as one report takes 24 minutes, and not 15

**54.** A dashboard for courier firms is built by the model from five approved parts. A manager asks for "today's late parcels on a map". There is no map among the parts. The list part can show the parcels with their districts. It is the first time that a customer has asked for a map. What should the manager get now? *Choose one.*

- **A.** A map that the model writes in code, for this one answer
- **B.** The list with districts, and a note that there is no map
- **C.** A message that this isn't possible, and a form for requests
- **D.** The chart of late parcels by week, which is the nearest picture

#### Case 7: Quotes from Higashi-Osaka

> Naoko and Ren's startup, Tsugite Quotes, works for 14 small machine shops in Higashi-Osaka. From a drawing, the worker drafts a price quote. The shop's owner reads every draft and corrects it before it goes out. A shop sends about 25 quotes a month.
>
> All 14 shops use Claude, because their association chose it. A quote that has gone out binds the shop for 30 days.
>
> While drafting, the worker searches the shop's rules, such as extra time for hard steel. Each owner writes these rules, and the search shows one only when it is close enough. Older rules may still stand in a paper binder that only the owner can read.
>
> **Constraints**
>
> 1. The release gate was set in spring. It stops a release when the score falls by more than 3 points in an AI app that a paying customer uses.
> 2. Each shop learns only from its own quotes and corrections.

**55.** For one drawing, the search finds no rule that is close enough. What should the worker do with this quote? *Choose one.*

- **A.** Finish the draft, with the rule of a shop with similar work
- **B.** Finish the draft, with the rule that is common in the trade
- **C.** Stop the draft, and wait for the owner's answer
- **D.** Finish the draft, and say that no rule was found

**56.** Next to a correction, an owner writes: "For walls under 2 mm, always add 20 minutes." What should happen to this sentence? *Choose one.*

- **A.** It waits in the experience records for the next dream
- **B.** It joins the memory of all shops with thin parts
- **C.** It goes to the expert, as a draft for the KSoR
- **D.** It joins the shop's rules, once the owner confirms it

**57.** Another shop tries a release on some of its quotes, and it does worse than the old one. It is rolled back in the second week. Nine of its quotes have already gone out. What should happen to those nine? *Choose one.*

- **A.** They stay as they are, with their release on record
- **B.** They are taken out of the experience records
- **C.** They are drafted again and sent with an apology
- **D.** They are drafted again, to compare the old prices

**58.** A new tool description has gone through the connector evals.

```text
AI app     Last release   This release
Claude     92             95
ChatGPT    91             80
```

What should happen to this release? *Choose one.*

- **A.** Release it, and take ChatGPT out of the evals for now
- **B.** Block it until the ChatGPT score is back where it was
- **C.** Release it, and note the ChatGPT result in the matrix
- **D.** Release it, and lower the bar for ChatGPT to 80 points

#### Single questions

**59.** A plan includes 100 checked contracts a month. The order form doesn't say what happens after that. On the 28th, a law firm has used 96, and sends ten more. They belong to one sale, and are useful only together. The deadline is tomorrow. The firm's owner answers mails within an hour. What should the product do? *Choose one.*

- **A.** Check four, and hold the others until the first of the month
- **B.** Ask the owner to accept a price for six more, then do all
- **C.** Check all ten, and add six to the bill at the usual price
- **D.** Check all ten for free, as the form says nothing about it

**60.** An insurer's AI Worker has 45 tools. Their descriptions fill 18,000 tokens in every call, and in one job of twelve, the model picks a wrong tool. There are three kinds of job, and code knows the kind before the job starts. Each kind needs five or six of the tools. What should the founder try first? *Choose one.*

- **A.** One large tool, which takes the task as a free text
- **B.** A stronger model, which makes fewer mistakes in its choice
- **C.** Shorter descriptions, with one line for each of the tools
- **D.** A separate set of five or six tools for each kind of job

**61.** In a founding pair, the expert reads the worker's quotes for roof repairs. In 6 of 40 drafts, the expert raised the price and said only, "It looks too low." They can't name a reason. The builder wants to give the worker a rule for this. What should the pair do next? *Choose one.*

- **A.** Put the six drafts beside six accepted ones, and ask what differs
- **B.** Let a model find the pattern in the 40 drafts, and use it as the rule
- **C.** Ask the expert to write down all the rules for quotes from memory
- **D.** Raise each quote by the average of the expert's six corrections

**62.** A worker learns from its work. Put these steps in order, so that no lesson is used before it has been tested.
1. Dreaming reviews experience records and proposes a candidate lesson
2. Each job writes an experience record with its provenance
3. The candidate goes through the evaluation gate
4. Reviewers correct some results, and the corrections are recorded

Which order is right? *Choose one.*

- **A.** 2, 4, 1, 3
- **B.** 2, 4, 3, 1
- **C.** 2, 1, 4, 3
- **D.** 1, 2, 4, 3

#### Case 8: Dinner for four hundred

> Kamran's startup in Baku has an AI Worker that writes the food order for a wedding. The hall's manager accepts the order, and the server sends it to the suppliers. The number of guests often changes. Then the worker writes a new order, and the manager accepts again. Each hall shares its calendar of weddings with the startup.
>
> Four halls have used it in a pilot since June. A hall has about 12 weddings a month from June to October, and none from November to May.
>
> Suppliers often don't answer an order. They know Kamran and talk only to him, so he phones them himself, twice for each wedding. It was so in June, and it is still so in September.
>
> A hall pays 90 manat for a wedding. Each wedding costs the startup 30 manat in all.
>
> **Constraints**
>
> 1. The price is for one wedding, however often its order changes.
> 2. If a wedding is cancelled after the manager has accepted an order, the 90 manat are still due.
> 3. Two targets were written before the pilot. Three of the four halls pay the full price, and 80 percent of the orders are accepted without correction.

**63.** The pilot is over. All four halls pay in full, and 90 percent of the orders needed no correction. Forty more halls are waiting. Which verdict should Kamran write? *Choose one.*

- **A.** Adjust, and work on the suppliers' answers in new cycles
- **B.** Adjust, and set higher targets for a second pilot first
- **C.** Pivot, and sell to the suppliers, who cause the extra work
- **D.** Launch, because the pilot has beaten both of its targets

**64.** New halls will join in every month of the year. Before launch, Kamran writes down how he will measure retention. Which measure should he choose? *Choose one.*

- **A.** The share of a hall's weddings with an accepted order
- **B.** The share of halls that have not ended their contract
- **C.** The share of halls whose manager signs in during a week
- **D.** The share of halls with an accepted order around Day 30

**65.** Which event should start a charge of 90 manat? *Choose one.*

- **A.** The first order that the worker sends to a manager
- **B.** Each order that a manager accepts
- **C.** The day on which a wedding takes place
- **D.** The first accepted order of a wedding

**66.** Winning one more hall cost 1,440 manat. It uses the worker for each of its weddings from 1 October. When has the startup earned this money back? *Choose one.*

- **A.** At the end of November
- **B.** At the end of June
- **C.** At the end of February
- **D.** In the second week of June

#### Single questions

**67.** A startup works inside vendor V's system for 50 small wholesalers. It has now built records of its own as well. In writing, 14 customers asked for them. The other 36 want to stay in V's system. The adapter to V costs $300 a month to keep, and each customer brings $40 a month. What should the founder do? *Choose one.*

- **A.** Move all 50 by a fixed date, and then end the adapter
- **B.** Move the 14, and keep the adapter for the other 36
- **C.** Move nobody, until most of the customers have asked
- **D.** Move the 36 first, as they depend most on vendor V

**68.** A connector's tool makes a stock report. It runs for 25 minutes and costs four dollars. A manager started it on Friday, then closed the chat. On Monday they ask Claude, "Is my report ready?" It has been ready since Friday. Since then, 40 deliveries have come in. What should the tool return? *Choose one.*

- **A.** Friday's report with its date, and the offer of a new run
- **B.** A new run, and a message to come back in 25 minutes
- **C.** Friday's report, with the 40 deliveries added by the model
- **D.** A message that the report is too old, with no numbers

**69.** A startup in Hanoi writes to investors. Its monthly revenue rose from $10,000 to $14,000 in one month. One new customer brings $3,500 of this. Its contract is a trial for three months. An investor asks how fast the company grows. What should the memo say? *Choose one.*

- **A.** 40 percent in a month, as the invoices show
- **B.** 40 percent, and 5 percent without one trial customer
- **C.** 5 percent in a month, as the trial may end
- **D.** That it is too early to name a number for the growth

**70.** A startup's Workflow makes one report for each club and month. Its ID is built from both, such as `club-12:2026-05`. The May report is finished. Now the club has corrected its list of members, and wants the May report again. A second start with the same ID only finds the finished run. What should the startup do? *Choose one.*

- **A.** Give each run a random ID, so that it can always start
- **B.** Delete the first run, and start again with the same ID
- **C.** Start a run with a second ID, and keep the first one
- **D.** Let the worker change the finished report by hand

#### Case 9: The part that fits

> Purja Point is a startup in Lalitpur for shops that sell motorbike parts. A seller at the counter asks its page on a tablet, for example, which brake cable fits a bike from 2014. Sometimes the seller adds a photo of the old part. The worker looks in the shop's tables and answers in about six seconds.
>
> The page stays open from morning to evening, and all sellers of a shop use it. About 70 customers come in a day, each with another bike. Few of them ask more than two questions.
>
> The next customer is a chain with nine shops. It wants the answers inside its own till software. This can send web requests, but it can't use MCP, and its maker plans no change. All tills send their requests through one server in the chain's head office. The chain's stock changes all day.
>
> **Constraints**
>
> 1. Once the seller has the answer, nobody looks at the photo again.
> 2. The chain loses a till to thieves about twice a year. The head office then locks it out of its server within minutes.

**71.** Where should the photo of the old part be stored? *Choose one.*

- **A.** Nowhere, it lives only in the request
- **B.** In R2, under a key with the shop's ID
- **C.** In Neon, in the row with the question
- **D.** In a Durable Object for each tablet

**72.** In the evening, one answer costs eight times as much as in the morning. What should change? *Choose one.*

- **A.** Replace the older turns with a short summary
- **B.** Lower the turn cap for each of the questions
- **C.** Start a new conversation for each customer
- **D.** Move to a cheaper model in the afternoon

**73.** How should the chain's tills get their answers? *Choose one.*

- **A.** From HTTP endpoints on the worker's tools
- **B.** From an MCP server, with the till as client
- **C.** From a file with all answers, sent each night
- **D.** From the tablet page, opened on the till

**74.** How should Purja Point give the chain access? *Choose one.*

- **A.** With the network address of each of the shops
- **B.** With each seller's own sign-in on each till
- **C.** With one key for the chain, which it keeps itself
- **D.** With one key for each till, all for the chain

#### Single questions

**75.** A founder has written a summary of ten interviews. It says, "Seven of ten lose money on late deliveries." The consent script promised: "You can withdraw at any time, and I delete what you told me." Interviewee 7, who loses money, now withdraws. Their notes carry only a number and no name. What should the founder do? *Choose one.*

- **A.** Keep the notes, because they carry no name
- **B.** Delete the notes, and keep the summary as it is
- **C.** Delete the notes, and write six of nine in the summary
- **D.** Delete the notes, and use number 7 for a new interview

**76.** Two hotels are customers of the same startup, as two companies. A group has bought both. Each hotel keeps its own staff, books and settings. The group's manager wants to see the bookings of both hotels, and has been approved by both owners. How should the startup make this possible? *Choose one.*

- **A.** Move the rows of the second hotel into the first company
- **B.** Let the report tool take a list of company IDs as input
- **C.** Turn off row-level security for this one report
- **D.** Make the manager a member of both, with one report for each

**77.** A startup wants to know how often its worker's drafts need no correction. This is the log of one month. The reviewer left some drafts unopened by chance, and not because of what was in them.

| What the reviewer did | Drafts |
| --- | --- |
| Read it, and accepted it unchanged | 500 |
| Accepted it without opening it | 300 |
| Read it, and corrected it | 150 |
| Read it, and rejected it | 50 |

Which number is the best estimate? *Choose one.*

- **A.** 71 percent: 500 of the 700 that were read
- **B.** 80 percent: 800 of all 1,000 drafts
- **C.** 84 percent: 800 of the 950 that were accepted in the end
- **D.** 50 percent: 500 of all 1,000 drafts

**78.** A release went out at ten. Since then, one in ten imports fails. All other jobs run well. The release has also renamed a column in the database, and the old version can't read the table any more. Each kind of job has its own switch, and jobs that are held back wait without loss. A repair takes two hours. What should the founder do first? *Choose one.*

- **A.** Go back to the old release, and repair the new one after that
- **B.** Restore last night's backup, and then go back to the old release
- **C.** Leave everything running, and send the repair as soon as it is ready
- **D.** Switch off the imports, and repair the new release in the meantime

**79.** A worker sends a director a signed link to approve payments. The link names the director, works once and ends after two days. The director travels, and often answers on the second day. In a pilot, the director's emails go to a mailbox that five people read, and one of them clicked the link by mistake. What closes this gap? *Choose one.*

- **A.** The page works only after the director has signed in
- **B.** The link ends after one hour, and no longer after two days
- **C.** The email says that only the director may open the link
- **D.** The page asks for the director's name before the approval

#### Case 10: Machines that must not stop

> Bogdan's startup in Iasi plans service visits for laboratory machines in ten hospitals. Technicians report in a web form that takes only text, never a file. An AI Worker reads the report and books the next visit. Nobody checks the booking. If a visit comes too late, the laboratory has to stop.
>
> The worker passes 68 of 70 hard cases from real work. A plain assistant passes 12. On a second model, the worker passes 41. Nine of the ten hospitals build their yearly budget on the startup's export.
>
> A group of 22 hospitals will decide on 30 November. Three of its staff would sign in. Its form asks for single sign-on, service levels, a restore test and a yearly outside audit.
>
> **Constraints**
>
> 1. At this group, up to nine users of a supplier's product may sign in with a password and a code.
> 2. For service levels and audits, the group accepts a plan with dates. Everything else must be in place when it decides.
> 3. The contracts with the ten hospitals ask for 30 days' notice before another company gets personal data. Any other new company goes on the subprocessor list on the day it starts.

**80.** Bogdan has none of the four things on the group's form. He can finish one before 30 November. Which one? *Choose one.*

- **A.** A test that restores the data from a backup
- **B.** Single sign-on with the group's own accounts
- **C.** An outside audit, booked for this autumn
- **D.** Service levels, measured over two months

**81.** A travel-time service would make the plans better. It gets the addresses of two hospitals and an hour of the day, and keeps them for a week. What should Bogdan do? *Choose one.*

- **A.** Use it from today, and add it to the subprocessor list today
- **B.** Give the hospitals notice, and use it after 30 days
- **C.** Use it from today, and leave the list of subprocessors as it is
- **D.** Use it from today, and name it in the next yearly report

**82.** A security review has four findings. One can be fixed this week. Which one should it be? *Choose one.*

- **A.** A hidden line in a report can change the date of a visit
- **B.** A planner can see private phone numbers of planners in the same hospital
- **C.** A library for PDF files lets a harmful file run its own code
- **D.** The technicians' names stand in logs that both founders read

**83.** Bogdan has one quarter to raise the startup's weakest moat. What should the team work on? *Choose one.*

- **A.** Seventy more hard cases from real work
- **B.** Better results on the second model
- **C.** A list of features that rivals lack
- **D.** An export that customers can build on

#### Single questions

**84.** Customers of a billing startup number their own bills, and by law no number may be left out. Company B creates bill 1001 and gets an error.

```text
table bills   (forced row-level security: on)
  org_id      text
  number      integer   UNIQUE

error for company B: number 1001 already exists
```

Company B has no bill 1001. Company A has one.

What should the startup change? *Choose one.*

- **A.** Let each number be used once in each company
- **B.** Take the rule away, so that a number can be used again
- **C.** Let the startup give the next free number to each new bill
- **D.** Give each company its own database, with a table of its own

**85.** The spec of a new export says: only the signed-in company's rows, at most 10,000 rows, and a clear error above that. The agent wrote 12 tests, and all pass. Each test uses the same made-up company with 50 rows. Tomorrow the first two customers start, and the larger one has 800 rows. There is time for one more test today. Which one? *Choose one.*

- **A.** One company with 10,001 rows, which must get the error
- **B.** One company with no rows, which must get an empty file
- **C.** Two companies with rows, and a user of only one of them
- **D.** One company with 800 rows, and a limit on the time

**86.** A worker's trace shows the model returned a stop reason of "tool use" on its last turn, and then the job ended with no answer. No tool call follows in the trace.
What most likely went wrong? *Choose one.*

- **A.** The loop stopped instead of running the tool and returning its result
- **B.** The model ran out of output tokens, so its answer was cut off midway
- **C.** The model finished its answer normally, but the answer was empty
- **D.** The tool returned an error, which the model couldn't read

**87.** A startup in Porto writes the minutes of owners' meetings for building managers. It then sends each task to a craftsman, follows the dates and reports to the insurer. Next month, two AI apps will write minutes for free. In tests, their minutes are as good as the startup's. Where should the founder put the next three months? *Choose one.*

- **A.** Into better minutes, shown by a public test
- **B.** Into a lower price, until the free ones lose interest
- **C.** Into a second language for the minutes, before others do it
- **D.** Into the tasks after it, with craftsmen and insurers

**88.** A car is returned to a rental firm with a new scratch. The worker has four steps left.

1. Take the cost of the repair from the deposit
2. Ask the manager to approve the cost
3. Write the photos and the cost into the case file
4. Pay back the rest of the deposit

The manager decides only from the case file. Once a deposit has been paid back, nothing can be taken from it. Which order is right? *Choose one.*

- **A.** 2, 3, 1, 4
- **B.** 3, 2, 4, 1
- **C.** 3, 2, 1, 4
- **D.** 2, 3, 4, 1

#### Case 11: Reports for the funder

> Aoife's startup in Galway, Fairlead Reports, checks the spending reports that small charities owe to a funder. The worker compares about 60 lines with their receipts, and waits for receipts that are missing. This takes between an hour and four days.
>
> Then an officer of the charity marks each line as right or wrong, on a review screen in Claude or ChatGPT. After that, no line can change.
>
> At the end the chair signs through a link. The chair answers for the total and for the points still open, and doesn't look at single lines. The chair of the first charity works on a fishing boat and has a signal only at weekends.
>
> Fairlead builds a feature when three charities ask for it in writing, or when the pilot can't pass without it. The pilot passes when the funder accepts three reports. The funder takes a report only in its own spreadsheet.
>
> **Constraints**
>
> 1. The officer starts within one day after the lines are ready.
> 2. The officers' AI apps don't support Events yet.
> 3. The funder closes its books on a fixed day. A report that is signed later isn't read.

**89.** It is Monday, and the funder closes its books in twelve days. How long should the chair's link stay valid? *Choose one.*

- **A.** Until Friday, when the working week ends
- **B.** With no end, until the chair has used it
- **C.** For one day, with a new link on request
- **D.** Until the day on which the books close

**90.** How should an officer learn that the lines are ready? *Choose one.*

- **A.** By a status tool that can be asked
- **B.** By an event to the officer's AI app
- **C.** By an email with a link to the review
- **D.** By the reply to the call that started it

**91.** Before signing, the chair asks in Claude how the report stands. What should the tool return? *Choose one.*

- **A.** A file with the whole report, behind a signed link
- **B.** A dashboard of approved parts that the model picks
- **C.** A short text with the total and the open points
- **D.** The officer's review screen, with buttons removed

**92.** One charity writes that it needs the finished report in the funder's own spreadsheet. No other charity has asked. What should Aoife do? *Choose one.*

- **A.** Offer it to this charity as paid extra work
- **B.** Note it, and wait for two more charities
- **C.** Build a general export that fits any funder
- **D.** Build it now, before the other requests

#### Single questions

**93.** A startup in Zagreb sends each customer a monthly list of its users. The contract says: "The customer decides who has access." This is the list of one clinic.

| User | Role | Last sign-in |
| --- | --- | --- |
| User 1 | Owner, head of the clinic | Today |
| User 2 | Reviewer | 94 days ago |
| User 3 | Owner, from an outside tax firm | Yesterday |

What should the startup do with this list? *Choose one.*

- **A.** Ask user 1 to confirm the role of each person
- **B.** Remove user 2, who hasn't signed in for three months
- **C.** Make user 3 a viewer, as an outside person needs less
- **D.** Send the list as always, and act if the clinic writes back

**94.** An approved rule said that credits over $500 need a second approver. Last week the expert approved version 2, with a new limit of $1,000. Two weeks ago, a worker had drafted a credit of $900. Today it asks the governed door to issue it, for a person who may issue credits. What should the door do? *Choose one.*

- **A.** Hold it for a second approver, as the draft is older than version 2
- **B.** Issue it, and record version 1, which the draft was based on
- **C.** Issue it, and record version 2 with the evidence
- **D.** Hold it, and ask the expert to decide on this credit

**95.** A founder can spend $6,000 on winning new customers for one group. The money must be back within eight months. Within this limit, the founder wants the most from it in the end.

| Group | Cost to win one | Contribution a month | Months they stay |
| --- | --- | --- | --- |
| Cafes | $300 | $50 | 8 |
| Schools | $1,200 | $100 | 48 |
| Hotels | $400 | $80 | 20 |

Which group should the founder choose? *Choose one.*

- **A.** Schools, as one of them brings $4,800 in all
- **B.** Hotels, as one is paid back after five months and stays 20
- **C.** Cafes, as the money wins the largest number of them
- **D.** Schools, as they stay longest and bring the most each month

**96.** A startup's worker reads documents for 31 companies. Its model provider allows 100 calls a minute. At half past eight this morning, one company sent in 20,000 documents, which it needs in two days. Each document needs one call. The other 30 companies' small jobs then waited until almost noon, and they are usually done in minutes. At almost every minute, day and night, at least one of these 30 has a small job waiting. All jobs are handled in the order in which they arrive. What should the startup change? *Choose one.*

- **A.** Share each minute's calls among the companies with work waiting
- **B.** Send the small jobs to a second model provider at such times
- **C.** Handle the large job only when no other company has work waiting
- **D.** Refuse more than 1,000 documents from one company at a time

**97.** A startup's worker checks loading plans for ports. Its suite of hard cases grows with each customer. The largest port offers 40 percent more money, if nothing that the worker learns from its plans is ever used for others. The expert's own rules come from 20 years of work, and none came from this port. What should the founder answer? *Choose one.*

- **A.** No, because each new case makes the worker better for everyone
- **B.** Yes, and the expert's rules will also serve this port alone
- **C.** Yes, and the port's cases will be used without its name
- **D.** Yes, and the lessons from its plans stay with this port

#### Case 12: Water for sixty-three villages

> Jimena's startup in Loja has an AI Worker that writes the monthly water bills for the water boards of 63 villages. The bills go out from the 1st to the 5th, and almost all questions come in these days. Since May, Rosa signs the bills and Teo answers the boards, while Jimena still looks on.
>
> Each board brings 60 dollars of contribution a month. Fixed costs are 4,500 dollars a month. The startup has 15,000 dollars in the bank.
>
> Boards in the mountains change their supplier only in July and August. Engineers refer boards for 200 dollars each, but two a month at most. The July fair costs 5,000 dollars, and it brings ten boards each year. Adverts cost 900 dollars for each board won.
>
> On the coast, 30 more boards have signed that they will join if Jimena can start by March. They would bring as much as the others. In March all boards there choose a supplier, and keep it for three years. Starting there would cost 30,000 dollars.
>
> **Constraints**
>
> 1. Jimena can spend 6,000 dollars on new mountain boards this summer.
> 2. Under the contracts, only the head of the village's own board may change what a family pays.

**98.** It is 30 June, and Jimena wants to break even in September. Where should the summer money go? *Choose one.*

- **A.** To the July fair, and nothing else
- **B.** To the engineers, and nobody else
- **C.** To the engineers and to adverts
- **D.** To the engineers and to the fair

**99.** In September the startup is just above break-even, and has less than 8,000 dollars. It has two offers from investors, and an adviser has checked both. What should Jimena do about the coast? *Choose one.*

- **A.** Take 80,000 dollars for 25 percent, and sell there now
- **B.** Take no money, and pay for the coast from contribution
- **C.** Take 35,000 dollars for 10 percent, and sell there now
- **D.** Take no money, and sell on the coast from next summer

**100.** Each month about 30 families ask for a lower bill, and Jimena decides each case. Where should these decisions go? *Choose one.*

- **A.** To the worker, for sums under 5 dollars
- **B.** To Rosa, as she signs all the bills
- **C.** To the head of each family's own board
- **D.** To Teo, with a written table of cases

**101.** Jimena wants to know whether the company runs without her. She can be away, and out of reach, for five days this year. When should it be? *Choose one.*

- **A.** On five Fridays in autumn
- **B.** From 24 to 28 December
- **C.** From 1 to 5 October
- **D.** From 12 to 16 October

#### Single questions

**102.** A hotel in Dakar uses a startup's worker to pay its suppliers. Its manager writes: "This month, pay the food suppliers first. The money from the festival comes late." A second worker will take over the month's payments next week. Where should this sentence be kept? *Choose one.*

- **A.** In the case file, as the manager's instruction for this month
- **B.** In the approved rules, as a new version for this hotel
- **C.** In the worker's memory, so that it knows the hotel better
- **D.** In the hotel's supplier records, as a mark on each of them

**103.** A startup in Izmir will check delivery papers for firms that sell abroad. It has read the reviews of the tool that most small firms use today.

| Complaint | Reviews |
| --- | --- |
| Too expensive | 60 |
| Wrong dates in papers for abroad | 35 |
| Old-fashioned screens | 20 |

In ten interviews with firms that sell abroad, eight had corrected a date by hand last month. All ten called the price fair.

What should the startup promise to do better? *Choose one.*

- **A.** The price, as it is named most often in the reviews
- **B.** The dates, as its own buyers correct them by hand
- **C.** The screens, as no rival has worked on them so far
- **D.** All three, so that no reason is left to stay with the old tool

**104.** A connector for gyms answers questions from a fixed list of queries. This month, 12 of 40 gyms asked how many members came fewer than three times. No query on the list answers this, so the tool says so. A gym has up to 90,000 visits a month. What should the startup do? *Choose one.*

- **A.** Add a query for it to the list, with the count done in code
- **B.** Let the model write its own database query for such questions
- **C.** Return the month's visits, and let the model count the members
- **D.** Leave the list as it is, since the tool says what it can't answer

**105.** An AI Worker will sort a startup's support mails. Its role contract says: it answers questions about invoices itself, and passes on every other mail. A mail about lost data must reach the technical founder within one hour. In a test with 50 recorded mails, it answered all 30 invoice questions correctly, and passed on the other 20. Nobody looked at who got them, or when. Which TWO checks are still missing? *Choose two.*

- **A.** That each mail about lost data goes to the technical founder
- **B.** That the worker answers invoice questions correctly
- **C.** That the replies sound like the founder's own older replies
- **D.** That these mails are passed on within the hour

---

Finished, or out of time? Score yourself with [answers.md](answers.md).
