# Step 35: Production Ready

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts your next unfinished step by itself (or type `Teach me step 35` for this one) and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

The Launch stage's exit test includes a product that can handle production workloads. In this step you prove yours can. You load-test at ten times your pilot's volume, tie traces and logs together with the correlation ID, set service levels for the jobs customers care about and alert on the symptoms they would feel, restore a backup to a Neon branch and check it, and write a runbook and run one incident drill. A status page tells customers what is happening. This step ends the hardening milestone with Defence 5.

> 🚀 **For your venture:** on the first working day of the month, every shop's close starts at once. If Ledger Desk can't handle ten times today's shops on that morning, or can't tell you within minutes that closes are stuck, it isn't ready for growth.

> 🎓 **In a class?** This step is part of **class 21 of 31**. Open the [class 21 workspace](../docs/classes/class-21.md) for the day's plan and prompts. In class: instructions 1 to 3. At home: instructions 4 to 7, the practice questions and `NOTES.md`. Record defence 5 at home, then submit milestone 5. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

**Time:** about 10 hours, plus the defence.

## Learn first

- [Chapter 30. Shipping Claude applications](https://agentfactory.panaversity.org/building-ai-workers/shipping-claude-applications/overview/), above all [30.4 Errors by class](https://agentfactory.panaversity.org/building-ai-workers/shipping-claude-applications/errors-by-class/), [30.6 One change, three environments](https://agentfactory.panaversity.org/building-ai-workers/shipping-claude-applications/one-change-three-environments/) and [30.7 Claude in CI and the release pipeline](https://agentfactory.panaversity.org/building-ai-workers/shipping-claude-applications/claude-in-ci/).
- [33.9 Limits, and how today's tools realize it](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/building-a-durable-ai-worker/limits-and-todays-tools/). The limits of the durable worker under load.
- [*The Founder's Playbook*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup), the Launch stage's exit criteria: a product that handles production workloads.

**Official docs:**

- [Workers observability](https://developers.cloudflare.com/workers/observability/). Logs and traces for Workers.
- [Neon: branching and restore](https://neon.com/docs/introduction/branch-restore). Restoring data to a point in time on a branch.
- [Workers limits](https://developers.cloudflare.com/workers/platform/limits/). What a Worker, a Durable Object and a Workflow can do per request.
- [OpenTelemetry for JavaScript](https://opentelemetry.io/docs/languages/js/). The open format for traces, so you are not tied to one tracing tool.

## Why this step matters

Customers forgive a startup for missing features. They don't forgive losing their data, or learning about an outage from their own customers. A backup you have restored, an alert that fires before customers notice, and a runbook someone else could follow are the difference between an incident and a crisis.

## Why this technology for a startup: observability and service levels

- **What it is.** Traces and logs show what happened to each job, tied by its correlation ID. A service level is a promise about a job customers care about (for example, 99 percent of closes finish by the fifth working day). An alert fires when a symptom threatens that promise.
- **Why a founder uses it.** You can't watch everything, and you shouldn't have to. Alerts on symptoms let you sleep; traces let you fix fast.
- **What it solves.** Outages found by customers; incidents nobody knows how to handle; backups nobody has tested.
- **Alternatives.** Watching dashboards by hand (doesn't scale, and you will be asleep), or alerting on every error (you will learn to ignore the alerts).

## What you will learn

- Load-test at ten times your pilot's volume, and find what breaks first
- Follow one job across the platform from its correlation ID
- Write service levels for what customers care about, and alert on symptoms
- Restore a backup to a branch and check it
- Write a runbook and run an incident drill
- Publish a status page

## What you will build

- `venture/product/test/load/`: a load test at ten times pilot volume on staging, with made-up companies, and `docs/load-report.md`: what held, what broke first, what you changed, and the cost of the run.
- Traces and logs tied by correlation ID across the Worker, Durable Objects, Workflows, the MCP server and AI Gateway, in the OpenTelemetry format so any tracing tool can read them, with no customer content in log lines.
- `venture/product/docs/service-levels.md`: two or three service levels for jobs customers care about, measured from usage rows, and alerts on symptoms (for example, closes running late, approvals failing, cost per job jumping).
- A restore drill: production's backup restored to a Neon branch at a point in time, checked, and recorded in `docs/restore-drill.md`.
- `venture/product/docs/runbook.md`: how to find, stop, fix and communicate the five most likely incidents (including the coordinator's stop switch from step 19), and one drill run with a partner or a friend following it, recorded in `docs/incident-drill.md`.
- A status page customers can check.

## Key concepts

- **Load test**: Running the system at a volume above today's, to find what breaks first.
- **Service level**: A promise about a job customers care about, measured.
- **Symptom alert**: An alert on what a customer would feel, not on every internal error.
- **Restore drill**: Restoring a backup to prove it works.
- **Runbook**: Steps someone else can follow in an incident.

## Outline

1. Ten times the pilot
2. One job, followed everywhere
3. Service levels and symptom alerts
4. A backup you have restored
5. The runbook and a drill
6. A status page
7. Defence 5

## Prerequisites

- [Step 34](../step-34-every-client-every-release/)

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** This is a milestone step: a second AI reviews the code before you commit.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks what would wake you at night. As your **developer**, it load tests, adds traces and alerts, and runs the restore drill. As your **domain expert**, it says which hours and deadlines matter most to customers in your field. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 35, and write your "Done when" sentence at the top of `step-35-production-ready/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-35-production-ready/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Load test.**

```text
Read the Workers limits and book lesson 33.9. Write a load test in venture/product/test/load/ that runs ten times my pilot's monthly volume on staging, with made-up companies, including the busiest moment (for Ledger Desk, every close starting at once). Tell me its expected model cost first and set a budget cap; ask me before running it. After it runs, write docs/load-report.md: what held, what broke first, with traces, and a fix for each break.
```

**3. Traces, service levels and alerts.**

```text
Read the OpenTelemetry JavaScript docs and Workers observability. Tie traces and logs together with the correlation ID, as OpenTelemetry traces, across the Worker, Durable Objects, Workflows, the MCP server and AI Gateway, with no customer content in any log line. Help me write venture/product/docs/service-levels.md: two or three service levels for jobs my customers care about, measured from usage rows, and alerts on symptoms only. Show me one job followed end to end from its correlation ID.
```

**4. Restore and drill.**

```text
Walk me through restoring production's backup to a new Neon branch at a point in time from yesterday, then check that row counts and one company's month match. I run the commands. Record it in docs/restore-drill.md. Then draft venture/product/docs/runbook.md for the five most likely incidents: how to find it, stop it (including the coordinator's stop switch), fix it and tell customers.
```

Run one incident drill with a partner or friend following only the runbook, and record it in `docs/incident-drill.md`. Set up a status page and link it from your security page.

**5. Record Defence 5.** Up to five minutes (see [SUBMITTING.md, section 10](../SUBMITTING.md#10-defend-your-project)): the platform working under load; one assignment followed from its trace across the platform; one tenant-isolation decision and the test that proves it; and one change you made to what Claude wrote. Put the link at the top of `NOTES.md`.

**6. Talk it through with your co-founder.** Run an incident on paper. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
Run a tabletop incident with me: invent a realistic outage at 2 a.m. in a customer's busiest week, and walk me through it minute by minute with our runbooks. Stop me wherever a runbook is missing or wrong, and list the fixes. Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md.
```

**7. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let Claude improve the work in rounds. Then, in GitHub Desktop, read the whole diff (no secrets, no personal details, no customer data), commit it as `step-35: <what you did>`, tag it `step-35-done` in **History**, and click **Push origin**. Make sure the defence link is at the top of `NOTES.md` before you tag.

## Testing targets

- The load test at ten times pilot volume, with its report
- A restore drill and an incident drill, both recorded

## Practice questions

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-35.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Ten questions written like the exam's, each at another startup's moment of decision. The first five are on one shared case: read the case, and look for the fact or the constraint that decides each question. The other five stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 35` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: Lunch by half past nine

> Tabla, in Rabat, sells an AI worker that orders school lunches. In the pilot, twelve schools send their numbers of pupils, all between 8:30 and 8:40. A school sends one number for each of its 20 classes. A Workflow turns them into one order for the school, and sends it to one supplier. On a normal day, the last order is confirmed at 8:50. About one step in fifty fails, and nearly always succeeds on a retry a minute later.
>
> The supplier cooks whatever it is sent. Two orders for one school are both cooked and both billed. It also takes orders by phone, and one call for one school takes two minutes.
>
> School nurses keep the allergy lists in Tabla. Each change adds a row, about 30 a day, and no row is ever changed or deleted. Each nurse prints the list at 8 a.m. At 6 p.m. Tabla sends Salma a report with the number of rows in each table.
>
> **Constraints**
>
> 1. The supplier takes no order after 9:30, by phone or from Tabla.
> 2. From 8 to 10, Idriss is alone in the office. Idriss knows the schools, but doesn't read code. Salma, the founder, can't be reached then.

**1.** Salma plans the load test at ten times the pilot. What should it send? *Choose one.*

- **A.** 2,400 numbers over a whole morning
- **B.** 2,400 numbers within ten minutes
- **C.** 120 numbers within ten minutes
- **D.** 240 numbers within ten minutes

**2.** Which alert should Idriss get? *Choose one.*

- **A.** At 9:20, a list of schools without a confirmed order
- **B.** At 8:45, a list of schools without a confirmed order
- **C.** At any time, each step of the Workflow that has failed
- **D.** At 9:00, a list of schools without a confirmed order

**3.** One morning, four orders hang in the Workflow. What should the runbook tell Idriss to do? *Choose one.*

- **A.** Stop the four in Tabla, then ask the supplier which it has
- **B.** Order the four by phone, and let Tabla finish them later
- **C.** Start the four again, and watch them for a while
- **D.** Follow one order's trace, and look for the cause

**4.** Salma restores yesterday's data, as it was at 6 p.m., to a Neon branch. Which check tells most about the restore? *Choose one.*

- **A.** One school's allergy list, against that morning's print
- **B.** The size of the branch, against that of the day before
- **C.** The product's start on the branch, without any error
- **D.** The number of rows in each table, against yesterday's report

**5.** The load test brings these notes.

```text
load   what happened                              effect
3x     some model calls refused, then retried     last order sent at 9:36
5x     the staff's report page is slow            none on orders
8x     some confirmations are not saved           6 schools ordered twice
10x    database near its limit                    none on orders
```

Tabla adds three or four schools every month. What should Salma repair first? *Choose one.*

- **A.** The report page that becomes slow
- **B.** The model calls that are refused
- **C.** The confirmations that are not saved
- **D.** The database that nears its limit

#### Single questions

**6.** In a drill, a friend followed a startup's runbook. The friend stopped the worker within four minutes. The next line said "check that all is well", and the friend waited an hour for help. Later the friend needed the billing page, and the runbook didn't say who can give access. Which TWO changes help most? *Choose two.*

- **A.** Say which page and which number show that all is well
- **B.** Put the password of the billing page into the runbook
- **C.** Say who gives access to the billing page, and how to reach them
- **D.** Make "call the founder" the first line of each page

**7.** A startup in Izmir makes labels for wine exports. Yesterday one label was wrong. The Worker's log has the job's ID, the Workflow's log has an ID of its own, and AI Gateway shows only the time of each call. In that minute, 20 jobs ran, and six of them were for the same customer. What change lets the founder follow one job next time? *Choose one.*

- **A.** All parts write the job's ID with every line
- **B.** All parts write the time to the millisecond
- **C.** All parts write the customer's name with every line
- **D.** All parts keep their logs for a year

**8.** A startup's status page shows the state of the product for all 60 customers. This morning, one customer's reports were wrong for an hour, because of a setting that only this customer has. The founder found it and corrected the reports. The customer hasn't written. What should the founder do? *Choose one.*

- **A.** Show an incident on the status page, for all 60 customers to see
- **B.** Write to this customer: what was wrong, since when, and what was done
- **C.** Say nothing for now, and explain it if the customer asks
- **D.** Put a note on the status page that names the customer and the setting

**9.** Exhibit: a worker closes the books of small shops. Its only service level is "ready by day 7".

| Last three months | Closes |
| --- | --- |
| Ready by day 7 | 99 of 100 |
| Sent back by the shop with a wrong total | 9 of 100 |
| Server requests answered | 99.9 of 100 |

What should the founder change in the service levels? *Choose one.*

- **A.** Raise the first level to "ready by day 5"
- **B.** Add a level for closes that are accepted as they are
- **C.** Add a level for the requests that the server answers
- **D.** Add a level for the average time of one close

**10.** A founder doesn't know yet how much load the product can take, and wants to promise customers only what it can keep. Put these in order: (1) alert on symptoms; (2) set service levels for the jobs customers care about; (3) run an incident drill with the runbook; (4) load-test at ten times volume. *Choose one.*

- **A.** 4, 2, 1, 3
- **B.** 3, 4, 2, 1
- **C.** 1, 2, 3, 4
- **D.** 1, 4, 2, 3

### Answers

<details>
<summary>Open the answers only after you have answered all ten</summary>

**1. B.** Twelve schools with 20 classes send 240 numbers, all in the same ten minutes. Ten times that is 2,400 numbers in the same time. (A) has the right number, but the schools don't spread their messages. It never reaches the peak. (C) counts one number for each of 120 schools. Each school sends 20, so this is only half of today's load. (D) is today's load, and today's load is known to work. *Domain 4, Building Universal AI Applications (4.14 Production Readiness and Release Gates).* Re-read: [Build it with Claude Code (or Codex)](#build-it-with-claude-code-or-codex)

**2. D.** By 9:00 a normal day is finished, so a missing order is a real problem. Even twelve calls take 24 minutes, and that still fits before 9:30. (A) is sure to be a real problem, but ten minutes are enough for five calls only. (B) comes on many normal days, because the last order is confirmed at 8:50. Idriss would learn to ignore it. (C) is mostly noise. Nearly all of these steps succeed a minute later, and no school notices. *Domain 4, Building Universal AI Applications (4.14 Production Readiness and Release Gates).* Re-read: [Key concepts](#key-concepts)

**3. A.** A hanging order may have reached the supplier or not. Once the four are stopped, nothing more goes out, and Idriss orders by phone only what the supplier doesn't have. (B) gets lunch to the schools. But an order that has arrived, or still goes out, is then cooked and billed twice. (C) may send an order that has already reached the supplier, and it uses up the time before 9:30. (D) is the founder's job after ten. Idriss doesn't read code, and the supplier's time limit doesn't wait. *Domain 4, Building Universal AI Applications (4.14 Production Readiness and Release Gates).* Re-read: [What you will build](#what-you-will-build)

**4. D.** Every change is a row of its own, so a lost change makes the number smaller. The report was made at 6 p.m., the same moment as the restored data. (A) is the better check when rows are changed in place and the print is from the same hour. This print is ten hours older, so it can't show a change that was lost during the day. (B) says little. Without a few rows, the branch has almost the same size. (C) shows that the tables can be read, and not that every change is there. *Domain 4, Building Universal AI Applications (4.14 Production Readiness and Release Gates).* Re-read: [What you will build](#what-you-will-build)

**5. B.** The supplier takes no order after 9:30 (constraint 1), so at three times the pilot some schools already get no lunch. This is the limit that Tabla will meet first. (A) annoys the staff, but no lunch depends on it at that hour. (C) costs money for meals that nobody eats, and it is next. But it starts only at eight times the pilot, and every school gets its lunch. (D) held at ten times the pilot. It is something to watch, not a fault. *Domain 4, Building Universal AI Applications (4.14 Production Readiness and Release Gates).* Re-read: [Key concepts](#key-concepts)

**6. A, C.** These are the two places where the friend got stuck. With both, someone else can go on without the founder. (B) saves time, but a password in a document can be read by everybody who opens it. (D) helps while the founder can be reached. A runbook is for the hour in which nobody can reach them. *Domain 4, Building Universal AI Applications (4.14 Production Readiness and Release Gates).* Re-read: [Key concepts](#key-concepts)

**7. A.** One ID in every part joins the lines of one job. (B) helps when only one job runs at a time. With 20 in a minute, the lines still mix. (C) leaves six jobs of the same customer, and it puts customer details into the logs. (D) helps with a fault that is found late. This one was found after a day, and the lines were there. *Domain 4, Building Universal AI Applications (4.14 Production Readiness and Release Gates).* Re-read: [Key concepts](#key-concepts)

**8. B.** Only this customer is affected, and may have used a wrong report in that hour. A direct message reaches the right person. (A) is right for a fault that many customers can feel. Here 59 of them would look for a problem that they don't have. (C) leaves the customer with a wrong report in their hands. (D) shows one customer's affairs to all the others. *Domain 4, Building Universal AI Applications (4.14 Production Readiness and Release Gates).* Re-read: [Key concepts](#key-concepts)

**9. B.** The shops get their closes on time, but nine in 100 are wrong, and no level shows it. (A) is right when shops wait too long. Here it adds pressure to a number that is already good. (C) measures the server, which is fine while totals are wrong. (D) can fall while more closes come back, because a quick close can be a wrong one. *Domain 4, Building Universal AI Applications (4.14 Production Readiness and Release Gates).* Re-read: [Key concepts](#key-concepts)

**10. A.** Find the limits, set the promises, alert on them, then drill. (B) a drill before anything is set up has little to drill; (C) alerts before service levels don't know what to alert on; (D) it sets the alerts first, when nobody has said yet which symptoms matter. *Domain 4, Building Universal AI Applications (4.14 Production Readiness and Release Gates).* Re-read: [Key concepts](#key-concepts)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-35-production-ready/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] `load-report.md` shows a run at ten times pilot volume, what broke first and what you changed
- [ ] Traces and logs are tied by correlation ID, with no customer content in log lines
- [ ] Service levels with symptom alerts; a backup restored on a Neon branch and checked
- [ ] A runbook, one incident drill recorded, and a status page
- [ ] Tenant isolation: the cross-tenant suite passes, and the load test's made-up companies never saw each other's data
- [ ] Defence 5 recorded and linked at the top of `NOTES.md`; a second AI reviewed the code without Claude's grades
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** this step's main decision is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the step's main decision is yours, made before your AI argued the other side
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-35-done` and pushed

## References

- [Chapter 30. Shipping Claude applications](https://agentfactory.panaversity.org/building-ai-workers/shipping-claude-applications/overview/)
- [Workers observability](https://developers.cloudflare.com/workers/observability/)
- [Neon: branching and restore](https://neon.com/docs/introduction/branch-restore)

---

← [Step 34: Every Client, Every Release: Connector Evals and Cross-Client Tests](../step-34-every-client-every-release/) · [Roadmap](../README.md#roadmap) · [Step 36: Know Your Numbers](../step-36-know-your-numbers/) →
