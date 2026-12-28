# Step 5: The Cloud in an Afternoon

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts your next unfinished step by itself (or type `Teach me step 05` for this one) and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

Your product will run on Cloudflare and keep its records in Neon, so in this step you meet both, once, on something small. You set a billing notification before anything else, deploy a Cloudflare Worker, give it one Durable Object that keeps a counter, and connect it to a Neon database with one table that each company can read only its own rows of. Then you delete it all, so you know how to clean up. It is your first lesson in multi-tenancy, the rule that runs through the whole academy: many customer companies on one platform, and no company ever sees another's data.

> 🚀 **For your venture:** from your first pilot, you will hold several businesses' books on one platform. One leak between them ends the company. For Ledger Desk: two made-up shops in one table, and a query as one shop that cannot see the other's rows.

> 🎓 **In a class?** This step is part of **class 3 of 31**, with step 4. Open the [class 3 workspace](../docs/classes/class-03.md) for the day's plan and prompts. In class: instructions 1 to 4. At home: instructions 5 to 8, the practice questions and `NOTES.md`. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

**Time:** about 5 hours.

## Learn first

- [19.2 Tables, rows and keys](https://agentfactory.panaversity.org/building-ai-workers/business-data-and-retrieval/tables-rows-and-keys-from-zero/). A database from zero.
- [19.8 Row-level security](https://agentfactory.panaversity.org/building-ai-workers/business-data-and-retrieval/row-level-security/). How Postgres itself refuses to show one company another's rows.
- [19.17 A database behind a stateless server](https://agentfactory.panaversity.org/building-ai-workers/business-data-and-retrieval/a-database-behind-a-stateless-server/). Why a Worker keeps nothing in memory between requests.

**Official docs:**

- [Cloudflare CLI: deploy your first Worker](https://developers.cloudflare.com/cf/get-started/first-worker/). Your first Worker, with `cf` and a typed `cloudflare.config.ts`.
- [Durable Objects](https://developers.cloudflare.com/durable-objects/). Small, strongly consistent state with a name.
- [Neon: sign up and get started](https://neon.com/docs/get-started/signing-up). A serverless Postgres database.
- [Neon: row-level security](https://neon.com/docs/guides/row-level-security). Policies that filter rows by company.

## Why this step matters

The cloud is where a founder's money leaks first: a forgotten resource, a missing limit, a key in a public repo. Setting a notification first, keeping secrets out of Git and knowing how to delete what you made are founder habits, not engineer habits. And a company that learns tenant isolation on day one never has to bolt it on later.

## Why this technology for a startup: Workers, Durable Objects and Neon

- **What it is.** A Worker is code that runs on Cloudflare's network when a request arrives, and costs nothing when idle. A Durable Object is a small named object that keeps state and handles one request at a time. Neon is Postgres that scales to zero and can branch like Git.
- **Why a founder uses it.** You pay for use, not for servers waiting, which suits a startup with three customers. The same stack carries you to thousands.
- **What it solves.** Running software for many companies without running servers, and keeping each company's records apart with the database's own rules.
- **Alternatives.** A virtual server (you patch it and pay for it idle), a hosted backend such as Supabase (good, but a different stack from the book), or a database per customer from day one (strong isolation, but costly and slow to run at your size).

**In the Agent Factory Stack.** Every later technical step builds on these three pieces. Steps 18 and 19 run your worker in Durable Objects and Workflows; step 20 puts Better Auth in front; step 30 proves the walls between companies in every store.

## What you will learn

- Create a Cloudflare account with a billing notification set first
- Deploy a Worker with the Cloudflare CLI (`cf`), and keep its secrets out of Git
- Use a Durable Object, and see why its name decides whose state it is
- Create a Neon table with row-level security forced on, and set the company once per transaction
- Prove with a test that one company can't read another's rows
- Delete everything you made

## What you will build

`venture/toolkit/cloud-afternoon/`: a Worker named `<your-venture>-toolkit` with three routes: `/hello`; `/count/<company>`, which increments a Durable Object named for that company; and `/rows`, which reads a Neon table `notes (company_id, body)` with row-level security forced on, as one company taken from a test header (only in this toolkit: from step 20 on, the company always comes from the signed-in user). A test proves a query as company A returns none of company B's rows, even when it asks for them. A `CLEANUP.md` lists every resource you made and how you deleted it.

## Key concepts

- **Worker**: Code that runs on Cloudflare per request, with nothing kept in memory between requests.
- **Durable Object**: A named object with its own storage; the name decides whose state it holds.
- **Row-level security (RLS)**: A Postgres rule that filters every query by company, forced on even for the table's owner.
- **Tenant**: One customer company on a shared platform.
- **Secret**: A key or connection string, kept in `.dev.vars` locally and in Worker secrets (`cf workers secrets update`) when deployed, never in Git.

## Outline

1. A billing notification before anything else
2. A Worker, deployed
3. A Durable Object with a name
4. Neon, a table and row-level security
5. One company per transaction
6. The test that proves it
7. Delete it all

## Prerequisites

- [Step 4](../step-04-agent-skills/)
- A Cloudflare account and a Neon account, made for this academy

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** Treat this step as high-risk work: it touches accounts, secrets and company data.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks what you would do if a bill surprised you. As your **developer**, it deploys the Worker, the Durable Object and Neon, proves the wall and deletes it all. This step doesn't need its **domain expert** role.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 5, and write your "Done when" sentence at the top of `step-05-the-cloud-in-an-afternoon/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-05-the-cloud-in-an-afternoon/README.md, venture/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Set the notification first.** Ask the agent to turn on a Cloudflare billing notification with cf (`npx cf alerting policies create`, alert type `billing_usage_alert`), and read the command before you approve it. In Neon, note your plan's limits. Write both in `NOTES.md`. Nothing is deployed until these are set.

**3. Deploy a Worker and a Durable Object.**

```text
Read the Cloudflare CLI's first-Worker guide and the Durable Objects docs. In venture/toolkit/cloud-afternoon/, create a TypeScript Worker with cf init (Cloudflare's CLI; if it asks a question you can't answer, stop and ask me) named [venture]-toolkit with a /hello route and a /count/<company> route that increments a Durable Object named "company:<company>". Set compatibilityDate in cloudflare.config.ts to today's date in UTC, and declare the Durable Object there with exports.durableObject({ storage: "sqlite" }). Explain why the object's name decides whose counter it is. Then run it locally with cf dev and show me two companies' counters staying apart. Ask me before you deploy.
```

**4. Add Neon with row-level security.**

```text
Read Neon's row-level security guide. Create a migration for a table notes(company_id text, body text) with row-level security enabled and forced, a policy USING and WITH CHECK on current_setting('app.company_id', true), and a database role for the Worker without BYPASSRLS. Insert two made-up companies' rows. Add a /rows route that, inside one transaction, sets app.company_id with set_config(..., true) from a test header and reads the rows. Keep the connection string in .dev.vars, git-ignored, with a .dev.vars.example placeholder. Explain each line of the policy.
```

**5. Prove the wall.**

```text
Write tests that prove: a query as company A returns only A's rows; a query as A that filters for company B returns nothing; a query with no company set returns nothing, not everything. Show me each test failing first by temporarily removing FORCE ROW LEVEL SECURITY, then passing.
```

**6. Deploy, check, then delete.** Deploy when Claude asks, call the three routes, and take a screenshot of `/rows` as `cloud.png`.

```text
List every resource we created in Cloudflare and Neon. Write CLEANUP.md with how to delete each one, then walk me through deleting them myself, one at a time, and confirm each is gone. Don't delete anything yourself.
```

**7. Talk it through with your co-founder.** Understand what you deployed. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
Walk me through what we just deployed: where each piece runs, what it would cost at 10 and at 1,000 customers, and what would break first. Then ask me to explain the row-level security policy back to you, and correct me. Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md.
```

**8. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let Claude improve the work in rounds. Then, in GitHub Desktop, read the whole diff (no secrets, no personal details, no customer data), commit it as `step-05: <what you did>`, tag it `step-05-done` in **History**, and click **Push origin**.

## Testing targets

- The three tests pass, and each failed when row-level security was not forced
- Every resource is deleted, as `CLEANUP.md` records

## Practice questions

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-05.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Ten questions written like the exam's, each at another startup's moment of decision. The first five are on one shared case: read the case, and look for the fact or the constraint that decides each question. The other five stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 5` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: Nine schools by the sea

> Marta's startup in Portugal takes bookings for nine surf schools. All bookings are in one Neon database, with the school's ID on every row.
>
> Each morning a job stores a weather company's wave forecasts in a table. Each school pays the company for the beaches it uses, and may not see the forecasts for others.
>
> Marta tried everything first in a trial: a second Worker, and a second database with two made-up schools. The tourist office gives out a leaflet that sends visitors to the trial page, until the end of October. Neither part costs anything while nobody uses it.
>
> In winter a school gets two or three bookings a week by email, and enters them later. The database sleeps when nobody uses it, so the first answer then takes a few seconds.
>
> **Constraints**
>
> 1. The town allows each school at most 20 learners in the water at one time, on all its beaches together.
> 2. The town's own surf school joins in May. Its contract asks for a database that no other customer uses.
> 3. The nine schools pay a low price, and Marta runs everything alone.

**1.** A Durable Object will count the learners in the water, and refuse a group when there is no room. What should decide the object's name? *Choose one.*

- **A.** The clerk, as in `user:42`
- **B.** The beach, as in `beach:north`
- **C.** The school, as in `school:7`
- **D.** Both, as in `school:7:north`

**2.** How should Marta set up the table with the wave forecasts? *Choose one.*

- **A.** Row-level security is forced, with a school ID on each row
- **B.** Each school gets its own copy of the table to read
- **C.** The table goes, and the Worker's memory holds the rows
- **D.** All schools may read every row, and none may write

**3.** In June, Marta tidies up the cloud accounts. What should happen to the trial? *Choose one.*

- **A.** Both parts go now, and `CLEANUP.md` says how it was done
- **B.** The database goes, and the trial page reads the real one
- **C.** Both stay for now, with an end date in `CLEANUP.md`
- **D.** The database goes now, and the Worker stays until October

**4.** Where should the bookings be from May on? *Choose one.*

- **A.** One database for the town's school, shared tables for the nine
- **B.** One database for each of the ten, so that all are alike
- **C.** Shared tables for all ten, with forced row-level security
- **D.** One database for all, with a separate schema for each school

**5.** In January, a clerk says that the booking page is slow at the first try. What should Marta do? *Choose one.*

- **A.** Leave it, and show a line that it is starting
- **B.** Keep the database awake with a query every minute
- **C.** Keep the bookings in the Worker's memory as well
- **D.** Move the bookings to a server that never stops

#### Single questions

**6.** A founder has set a billing notification at 10 dollars. Tonight, while the founder sleeps, the agent will send requests to the new Worker, to see how it behaves under load. The account has no other limit, and nobody else reads the founder's email. What should the founder add before going to bed? *Choose one.*

- **A.** A second notification, at a lower sum of 2 dollars
- **B.** A second person who also gets the notification
- **C.** A fixed number of requests, after which the test stops
- **D.** A note in the brief that the test shouldn't cost much

**7.** A new partner copies the repo of a startup in Galway and starts the Worker on a laptop. It stops with "DATABASE_URL is missing". The live Worker runs well. For work on laptops there is a test database with invented data. Which TWO steps get the partner started? *Choose two.*

- **A.** Send the partner the founder's own file in the team chat
- **B.** Make a `.dev.vars` file on the laptop, from the example file
- **C.** Put the address of the test database into that file
- **D.** Set the secret of the live Worker once more, with `cf`

**8.** A startup in Split keeps the bookings of six harbours in one table. A test signs in as harbour 1 and asks for the bookings of harbour 2. The list is empty, and the test passes. The test database was filled yesterday with 40 bookings, all of harbour 1. What should the founder do? *Choose one.*

- **A.** Add bookings of harbour 2, and run the test again
- **B.** Accept the result, as nothing of harbour 2 came back
- **C.** Run the same test for the other four harbours too
- **D.** Test that harbour 1 gets all of its own 40 bookings

**9.** A startup in Porto Alegre keeps the orders of 30 shops in one database. A coding agent adds a new table nearly every week, and the founder reads each diff. Last week the table `refunds` came without any rule that keeps the shops apart. The founder missed it in the diff. The table is repaired now. What protects the next new table best? *Choose one.*

- **A.** A line in `AGENTS.md` that asks for the rule on each new table
- **B.** A test that fails when any table with a shop ID lacks the rule
- **C.** A second look by the founder at each diff with a new table
- **D.** A filter by shop in each query that the agent writes

**10.** Exhibit: a request handler in a live product.

```
const shop = request.headers.get("x-shop-id");
await db.transaction(async (tx) => {
  await tx.query("select set_config('app.shop', $1, true)", [shop]);
  return tx.query("select * from sales");
});
```

What is wrong with this code? *Choose one.*

- **A.** The setting is local to the transaction, so it should be made global for the whole session to work
- **B.** The shop comes from a header the caller controls; it must come from the verified sign-in
- **C.** The query passes the shop as a raw value, so it is open to SQL injection through the header
- **D.** The shop should be checked against the list of known shops before it is used in the query

### Answers

<details>
<summary>Open the answers only after you have answered all ten</summary>

**1. C.** The limit is for a school, on all its beaches together (constraint 1). One object for each school keeps exactly that count. (A) gives every clerk a separate count. (B) is right when a beach has the limit. Here one school's learners would take the places of another. (D) counts each beach by itself, so a school at three beaches could have 60 learners in the water. *Domain 4, Building Universal AI Applications (4.4 Durable Workers on Pi Durable and Durable Objects).* Re-read: [Key concepts](#key-concepts)

**2. A.** A school may see only what it has paid for. The database then gives each school its own rows, as it does for the bookings. (B) keeps them apart too, but gives one person nine tables to fill and to change. (C) loses them, because a Worker keeps nothing in memory between requests. (D) is right for public forecasts. Here every school would see forecasts that only others have paid for. *Domain 4, Building Universal AI Applications (4.7 Multi-Tenant Data on Neon and Better Auth).* Re-read: [Key concepts](#key-concepts)

**3. C.** The leaflet sends visitors to the trial page until the end of October, and idle parts cost nothing. The date makes sure that they do go later. (A) is the right habit after most trials. Here visitors with the leaflet would find a dead page. (B) would put real schools' bookings behind a page that is open to every visitor. (D) leaves a page that has no schools to show. *Domain 4, Building Universal AI Applications (4.7 Multi-Tenant Data on Neon and Better Auth).* Re-read: [What you will build](#what-you-will-build)

**4. A.** The town's contract asks for a database of its own (constraint 2). The others don't, and shared tables keep their price and Marta's work low. (B) means ten databases to change and check, for one person and nine low prices. (C) keeps the schools apart very well, and suits the nine. It breaks the contract with the town. (D) still puts the town's school into a database with other customers. *Domain 4, Building Universal AI Applications (4.7 Multi-Tenant Data on Neon and Better Auth).* Re-read: [Why this technology for a startup: Workers, Durable Objects and Neon](#why-this-technology-for-a-startup-workers-durable-objects-and-neon)

**5. A.** The clerk enters a few emails a week, and no customer is waiting. A few seconds do no harm, and the line explains them. (B) is worth its price when callers wait on the phone. Here Marta would pay all winter for an almost empty page. (C) doesn't work, because the Worker keeps nothing between requests. (D) is paid for day and night, and Marta would have to look after it alone. *Domain 4, Building Universal AI Applications (4.7 Multi-Tenant Data on Neon and Better Auth).* Re-read: [Why this technology for a startup: Workers, Durable Objects and Neon](#why-this-technology-for-a-startup-workers-durable-objects-and-neon)

**6. C.** A notification tells somebody, but it stops nothing. Tonight nobody reads it, so the test itself has to end. (A) is useful by day, when the founder can act on it. At night it's one more unread email. (B) helps when that person is awake and may stop the test. Here nobody like that is awake. (D) asks the agent to be careful, but nothing in the code holds it to a number. *Domain 1, The AI-Native Founder's Toolkit (1.1 Working with an AI Teammate Under Human Control).* Re-read: [Why this step matters](#why-this-step-matters)

**7. B, C.** On a laptop, the Worker reads its secrets from a file that Git ignores, so a copied repo never has it. The example file shows which names are needed. (A) is quick, but the chat then keeps a secret, and the partner may work on real data. (D) helps when the live Worker has no value. It runs well, and a laptop doesn't read its secrets. *Domain 1, The AI-Native Founder's Toolkit (1.1 Working with an AI Teammate Under Human Control).* Re-read: [Key concepts](#key-concepts)

**8. A.** The list would be empty with no wall at all, because harbour 2 has no rows. A test proves something only if it can fail. (B) is right when harbour 2 has bookings that could come back. Here there were none. (C) repeats a test that can't fail, because those harbours have no bookings either. (D) shows that the page works, but not that one harbour is kept away from another. *Domain 4, Building Universal AI Applications (4.7 Multi-Tenant Data on Neon and Better Auth).* Re-read: [What you will learn](#what-you-will-learn)

**9. B.** The test looks at every table, also the one that nobody has thought of yet, and it doesn't get tired. (A) helps the agent to remember, but nothing happens when it forgets. (C) is the control that has just failed, and new tables come nearly every week. (D) is a good second wall, but one forgotten filter opens the table again. *Domain 4, Building Universal AI Applications (4.7 Multi-Tenant Data on Neon and Better Auth).* Re-read: [Key concepts](#key-concepts)

**10. B.** Setting the tenant per transaction is right, but its value must come from the verified identity, not a header. (A) per-transaction is correct; it stops one request's shop leaking into the next; (C) the query sends the value as a parameter, so injection isn't the flaw; who chose the value is; (D) a check that the shop exists still lets a caller pick any real shop; it must come from the verified sign-in. *Domain 4, Building Universal AI Applications (4.7 Multi-Tenant Data on Neon and Better Auth).* Re-read: [Key concepts](#key-concepts)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-05-the-cloud-in-an-afternoon/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] A billing notification was set before the first deploy, and `NOTES.md` says so
- [ ] The connection string is only in a git-ignored `.dev.vars` and in Worker secrets
- [ ] Tenant isolation: a query as one company can't see the other company's rows, even when it asks for them, and a query with no company set sees nothing; tests prove both
- [ ] `cloud.png` shows the deployed `/rows` route, and `CLEANUP.md` records each resource deleted
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** any decision this step asked of you is in `venture/docs/decision-log.md`, with the options you weighed and who decided it, and the main one is yours
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-05-done` and pushed

## References

- [Cloudflare Workers: get started](https://developers.cloudflare.com/workers/get-started/guide/)
- [Neon: row-level security](https://neon.com/docs/guides/row-level-security)
- [19.8 Row-level security](https://agentfactory.panaversity.org/building-ai-workers/business-data-and-retrieval/row-level-security/)

---

← [Step 4: Agent Skills](../step-04-agent-skills/) · [Roadmap](../README.md#roadmap) · [Step 6: Measure an AI Worker](../step-06-measure-an-ai-worker/) →
