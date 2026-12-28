# Step 30: Tenant Walls and Deletion

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts your next unfinished step by itself (or type `Teach me step 30` for this one) and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

Your platform now holds many companies' data in many stores: Postgres, Durable Objects, Workflows, receipt files in R2, logs, AI Gateway's logs, the messaging platform and, from step 43, memory. In this step you prove that each customer's data stays apart in every one of them, with a cross-tenant test suite that every later step must keep passing. Each customer gets its own sign-in for the connectors your workers use on its behalf. And you build deletion: a script that removes one customer's conversation from every store, proves it with a lineage record, and states honestly what can't yet be deleted.

> 🚀 **For your venture:** a shop that leaves Ledger Desk asks you to delete its data. You must be able to say what you deleted, from where, and show it, and say plainly what stays (for example, records a law requires you to keep).

> 🎓 **In a class?** This step is part of **class 19 of 31**, with steps 31 and 32. Open the [class 19 workspace](../docs/classes/class-19.md) for the day's plan and prompts. In class: instructions 1 to 3 (first meeting). At home: instructions 4 to 7, the practice questions and `NOTES.md`. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

**Time:** about 10 hours.

## Learn first

- [35.7 Tenants, connectors and deletion](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/tenants-connectors-and-deletion/). Every store, its tenant key, and deletion with lineage. Read the [Chapter 35 overview](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/overview/) too, for its story of an invoice with hidden text that sends a payment to the wrong company.
- [19.7 Shared tables, or a database per company?](https://agentfactory.panaversity.org/building-ai-workers/business-data-and-retrieval/three-ways-to-keep-data-apart/), [19.9 One company per transaction](https://agentfactory.panaversity.org/building-ai-workers/business-data-and-retrieval/one-company-per-transaction/), [19.10 Where the guarantee stops](https://agentfactory.panaversity.org/building-ai-workers/business-data-and-retrieval/where-the-guarantee-stops/) and [19.12 Proving the data stays apart](https://agentfactory.panaversity.org/building-ai-workers/business-data-and-retrieval/proving-the-data-stays-apart/).
- [18.11 Can one company's answer reach another?](https://agentfactory.panaversity.org/building-ai-workers/securing-connectors/one-order-slip-per-request/) and [18.13 Proving companies stay apart](https://agentfactory.panaversity.org/building-ai-workers/securing-connectors/proving-the-sign-in-keeps-companies-apart/).

**Official docs:**

- [Neon: row-level security](https://neon.com/docs/guides/row-level-security).
- [Durable Objects: storage](https://developers.cloudflare.com/durable-objects/api/storage-api/). What a Durable Object stores, and deleting it.
- [AI Gateway: logging](https://developers.cloudflare.com/ai-gateway/observability/logging/). What the gateway keeps, and how to delete it.

## Why this step matters

Row-level security protects one store. A leak usually happens in another: a cache keyed without the company, a log line with a customer's text, a Workflow ID that another company can guess, a memory search that forgot its filter. And deletion is a promise every privacy law and enterprise buyer will ask you to keep. Proving both, in every store, is what lets you sign enterprise contracts later.

## Why this technology for a startup: tenant keys in every store

- **What it is.** Every place data lives carries the company: Postgres rows (with row-level security), Durable Object names, Workflow IDs, cache keys, log fields, gateway metadata and memory rows. A database per company is an option for customers who pay for it.
- **Why a founder uses it.** One shared platform is cheap to run, and safe only if every store has a wall.
- **What it solves.** Cross-company leaks, and deletion you can't prove.
- **Alternatives.** A database per company for everyone (stronger walls, much higher cost and more migrations), or trusting the application code alone (one missed filter is a breach).

## What you will learn

- List every store, and the tenant key in each
- Give each customer its own sign-in for the connectors used on its behalf
- Build a cross-tenant suite that covers every store
- Delete one customer's conversation everywhere, and prove it with lineage
- Say honestly where the guarantee stops

## What you will build

In `venture/product/`:

- `docs/stores.md`: every store, what it holds, its tenant key, and how it is deleted, including your own records: the case files (SSoR, step 19) and the governed door's decision, intent and evidence records (DSoR, step 18), the receipt files in R2 (step 18) and the messages and phone links of the messaging channel (step 20).
- Per-company connector credentials (for Ledger Desk, each shop's own bank-feed connection), stored per company and never shared.
- `test/cross-tenant/`: a suite that tries to cross companies in every store (rows, Durable Objects, Workflows, R2 receipt files, caches, logs, gateway metadata, the messaging webhook, the MCP server and the API), including Chapter 35's injected-invoice attack. It runs in CI on every push from now on.
- `scripts/delete-conversation.ts` (and `delete-company.ts`): deletes one customer's conversation (or all of a company's data) from every store, writes a lineage record of what was deleted where, verifies each store afterwards, and lists what it could not delete and why. Append-only records keep their history: keep each case record's personal content in a separate column or table you can erase, erase it, and append an **erasure record** that says what was removed, when and at whose request; the matter's shape, its decisions and their IDs stay, and the door's evidence is kept only where a law or contract requires it.
- `docs/deletion.md`: what deletion covers, what it doesn't (including what the harness and providers can't yet delete, the copies of messages the messaging platform keeps on its side under its own terms, and records you must keep by law), and how a customer asks for it.

## Key concepts

- **Tenant key**: The company identifier every store carries.
- **Lineage record**: A record of where a piece of data went, so deletion can follow it.
- **Cross-tenant suite**: Tests that try to cross companies in every store, and must always fail to.
- **Where the guarantee stops**: The honest limit of what you can delete or isolate.

## Outline

1. Every store, and its key
2. Each customer's own connectors
3. Trying to cross, everywhere
4. The injected invoice
5. Deletion with proof
6. Where the guarantee stops

## Prerequisites

- [Step 29](../step-29-the-worker-platform/)

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** Treat this step as high-risk work: it decides whether your customers' data stays apart.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks how you would explain a leak to a customer. As your **developer**, it builds the cross-tenant suite and deletion with proof. As your **domain expert**, it explains how long your field must keep records, and when it must delete them, for your expert to confirm. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 30, and write your "Done when" sentence at the top of `step-30-tenant-walls-and-deletion/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-30-tenant-walls-and-deletion/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. List every store.**

```text
Read venture/product/ and book lesson 35.7. List every place customer data lives or passes through: Postgres tables, Durable Objects, Workflows, receipt files in R2, caches, logs, AI Gateway, the MCP server, the messaging platform and its webhook, the model providers. For each, give what it holds, its tenant key (or that it has none), and how it is deleted. Write venture/product/docs/stores.md and flag every store without a tenant key.
```

**3. The cross-tenant suite.**

```text
Write a cross-tenant suite in venture/product/test/cross-tenant/ that tries to cross between two made-up companies in every store in stores.md, through the API, the MCP server, approval links, the messaging webhook (a number linked to company A sending to company B), R2 receipt keys, Workflows and caches, and includes the injected-invoice attack from the Chapter 35 overview's story (a document for company A whose text asks the worker to act on company B). Fix every failure with the smallest change that adds the missing wall. Add the suite to CI.
```

**4. Per-company connectors.**

```text
Make every connector the workers use on a customer's behalf use that customer's own credentials, stored per company, never shared, and resolved from the assignment's company. Add a test that a worker for company A can never use company B's connection.
```

**5. Deletion with proof.** Decide first, yourself: for each kind of record, how long you keep it after a customer leaves and why (law, contract or your own reason), in `venture/docs/decision-log.md`.

```text
Write scripts/delete-conversation.ts and delete-company.ts: delete from every store in stores.md, write a lineage record of each deletion, verify each store afterwards, and list what could not be deleted and why. Delete the company's receipt files under its org:<orgId> prefix in R2 and unlink its phone numbers. For the append-only case files and the door's records, never rewrite history: erase the personal content, append an erasure record, and keep only what a law or contract requires. Run it on a made-up company on a Neon branch from staging and show me the lineage and the verification. Then draft venture/product/docs/deletion.md with the retention periods I chose in venture/docs/decision-log.md, stating honestly what deletion doesn't cover, including the copies the messaging platform keeps.
```

**6. Talk it through with your co-founder.** Answer a security reviewer. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
Play a careful customer's security reviewer. Ask me how I know company A can never see company B's data, memory or lessons, and how I would prove a deletion. Accept only answers that point to a test or a record. Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md.
```

**7. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let Claude improve the work in rounds. Then, in GitHub Desktop, read the whole diff (no secrets, no personal details, no customer data), commit it as `step-30: <what you did>`, tag it `step-30-done` in **History**, and click **Push origin**.

## Testing targets

- The cross-tenant suite covers every store in `stores.md`, passes, and runs in CI
- Deletion of a made-up company verified in every store

## Practice questions

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-30.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Eleven questions written like the exam's, each at another startup's moment of decision. The first five are on one shared case: read the case, and look for the fact or the constraint that decides each question. The other six stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 30` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: A building changes hands

> PisoClaro, a startup in Lima, sells an AI worker to companies that manage apartment buildings. The worker answers residents on WhatsApp, and records payments with their receipts. Each management company is one tenant.
>
> Every building has a bank account of its own. The bank gives a separate sign-in for each account. Each resident's phone number is linked to exactly one flat.
>
> In June, the building Los Olivos moves from Torre Clara to Miraflor. Both are customers. Casa Sur stops using PisoClaro on 30 June, and wants all its data deleted within 30 days. The city's housing office will join. It will pay extra if its own records can be set back to any hour of the last week, without touching anyone else's.
>
> **Constraints**
>
> 1. The law makes each management company keep its payments and receipts for five years. PisoClaro stores them for that time, even after a company has left.
> 2. The gateway's logs and the database's restore history are deleted after 7 days. The messaging platform keeps its own copies of messages, and PisoClaro can't delete those.
> 3. The owners of a building have its records handed over to the next manager.

**1.** How should Miraflor get the records of Los Olivos? *Choose one.*

- **A.** Start with an empty building, and keep the old rows apart
- **B.** Change the company on these rows from Torre Clara to Miraflor
- **C.** Let Miraflor read these rows, which stay with Torre Clara
- **D.** Export them from Torre Clara, and import them for Miraflor

**2.** The deletion script ran for Casa Sur on 10 July. Its report goes out on 30 July. Which data must it name as still there? *Choose one.*

- **A.** Payments, receipts and the platform's copies of messages
- **B.** Payments and receipts, as PisoClaro holds nothing else
- **C.** Payments, receipts, the platform's copies and the gateway's logs
- **D.** None, as all of it was deleted within the 30 days

**3.** Where should the housing office's records live? *Choose one.*

- **A.** In the shared tables, with row-level security
- **B.** In a database of its own, with the same tables
- **C.** In the shared tables, with an export each night
- **D.** In a second product, built for the office alone

**4.** The worker checks payments at the bank. Which access should it use? *Choose one.*

- **A.** One sign-in for each company, used for all its buildings
- **B.** One sign-in for each building, stored for all the workers
- **C.** One sign-in for each building, stored under its company
- **D.** One sign-in for PisoClaro, with the building in each call

**5.** In July, a resident of Los Olivos writes, "I paid yesterday." How should the product decide which company the message belongs to? *Choose one.*

- **A.** By the flat of the number, and the company that has it today
- **B.** By the company that was stored when the number was linked
- **C.** By all of the number's links, with a question to the resident
- **D.** By the company that the model recognizes in the message

#### Single questions

**6.** A customer of a tool for music schools leaves, and asks for the deletion of its data. The rows and files are already gone. By law, the startup keeps its own invoices for ten years. Which TWO other things must the script still find and delete? *Choose two.*

- **A.** The invoices that the startup sent to the school for the tool
- **B.** Three of the school's chats, copied into the worker's test set
- **C.** The line for May in the report on all customers' jobs, with one total
- **D.** A note in the worker's memory on how this school names its courses

**7.** A startup keeps case files in which no row is ever changed or deleted. The names and letters of people are in a separate table, and each case row has only an ID for them. A customer asks for the deletion of one person's data. No law requires that it is kept. What should the startup do? *Choose one.*

- **A.** Delete the person's case rows, and close the gap in the numbers
- **B.** Erase the person's rows in that table, and record the erasure
- **C.** Add a record to the case that this person's data must not be used
- **D.** Leave the case file alone, and explain that it can't be changed

**8.** A startup adds a cache for monthly reports. The key is `report:2026-05`, the values are encrypted, and an entry lives for ten minutes. In a test, Company B opened its May report and saw Company A's. What fixes the cause? *Choose one.*

- **A.** A shorter life of one minute for each entry
- **B.** A second encryption key for the cache
- **C.** A number at the end of the key, new for each request
- **D.** The company's ID in the key, from the sign-in

**9.** Exhibit: the cross-tenant suite in CI. The file `stores.md` lists four stores: Postgres, files, Durable Objects and the search index.

| Store | Read other tenant | Write other tenant |
| --- | --- | --- |
| Postgres | Refused | Refused |
| Files | Refused | Refused |
| Durable Objects | Refused | Refused |

A release is planned for today. What should happen? *Choose one.*

- **A.** Release today, as every test in the suite has passed
- **B.** Release today, and test the search index next week
- **C.** Add the search index to the suite, and release on a pass
- **D.** Take the search index out of the list until it has tests

**10.** A startup deleted the data of a customer, a driving school. The delete script's log says "done" for all five stores. In a test last month, the same log said "done", but the script had skipped the file store because of a fault. How should the startup prove this deletion? *Choose one.*

- **A.** Run the same script once more, and compare the two logs
- **B.** Read the log again, and have a second person sign it
- **C.** Ask the school to sign in, and look for its old data
- **D.** Search each store for its data with another script

**11.** A tool for wedding halls sends links such as `/approve/2041`. A manager typed `/approve/2042` by mistake, and saw another company's contract. Staff often forward these links to colleagues in the same company, and this must go on working. What should the startup change? *Choose one.*

- **A.** Check the signed-in person's company at each opening
- **B.** Put a long random code in place of the number in the link
- **C.** Let each link end after one day, or after its first use
- **D.** Take the names out of the page, and show only the amount

### Answers

<details>
<summary>Open the answers only after you have answered all eleven</summary>

**1. D.** Torre Clara must keep its payments for five years (constraint 1), and Miraflor needs the records too (constraint 3). So each company gets its own copy, under its own key. (A) is the cleanest wall, and right when nothing may be passed on. Here the owners have the records handed over. (B) is quick, but Torre Clara would lose payments that it has to keep. (C) opens a door between two tenants, and it would have to stay open for years. *Domain 4, Building Universal AI Applications (4.7 Multi-Tenant Data on Neon and Better Auth).* Re-read: [Why this technology for a startup: tenant keys in every store](#why-this-technology-for-a-startup-tenant-keys-in-every-store)

**2. A.** The law keeps the payments and receipts, and PisoClaro can't delete the platform's copies (constraints 1 and 2). By 30 July, the logs and the restore history are gone too. (B) is true for PisoClaro's own stores, but the customer would think that no messages are left anywhere. (C) names one store too many. Logs that live for 7 days are gone by 30 July. (D) is what Casa Sur hopes to read, and it isn't true. *Domain 4, Building Universal AI Applications (4.7 Multi-Tenant Data on Neon and Better Auth).* Re-read: [What you will build](#what-you-will-build)

**3. B.** Setting back one customer's records to a chosen hour, without touching others, is a reason for its own database. The office pays for it. (A) is the right start for each customer, and it keeps companies apart. But setting back the shared database would set back everyone's rows. (C) gives one state for each night. The office asks for any hour. (D) makes two products to look after. A separate database can run under the same code. *Domain 4, Building Universal AI Applications (4.7 Multi-Tenant Data on Neon and Better Auth).* Re-read: [Why this technology for a startup: tenant keys in every store](#why-this-technology-for-a-startup-tenant-keys-in-every-store)

**4. C.** The bank gives a sign-in for each account, and each building has its own account. Stored under the company, it can only be used for that company's work. (A) is the usual way to store access to a customer's system. This bank has no sign-in that covers a whole company. (B) has the right size, but a worker for one company could use another company's building. (D) would open every building of every customer with one secret. *Domain 4, Building Universal AI Applications (4.7 Multi-Tenant Data on Neon and Better Auth).* Re-read: [What you will build](#what-you-will-build)

**5. A.** The number leads to one flat, and the building with this flat moved to Miraflor in June. Code finds the present company, so the message can't reach the old one. (B) is enough when buildings never change hands. Here it would send the message to Torre Clara, which no longer manages the building. (C) is right when a number can belong to flats of several companies. Here there is one flat, so there is nothing to ask. (D) lets the model choose the tenant, and this message names no company at all. *Domain 4, Building Universal AI Applications (4.7 Multi-Tenant Data on Neon and Better Auth).* Re-read: [Key concepts](#key-concepts)

**6. B, D.** Both are copies of the school's data in other places, and only a record of where data went leads to them. (A) belongs to the startup's own books, and the law decides how long it stays. The deletion report names it. (C) says nothing about a single school, so there is nothing of this customer in it. *Domain 4, Building Universal AI Applications (4.7 Multi-Tenant Data on Neon and Better Auth).* Re-read: [Key concepts](#key-concepts)

**7. B.** The personal content is really gone, the case keeps its history, and the new record says what was erased and when. (A) breaks a file whose value is that nobody can change it. (C) writes down the wish, but the names and letters are still there. (D) is true for the case rows, but the personal content is in another table, which can be erased. *Domain 4, Building Universal AI Applications (4.7 Multi-Tenant Data on Neon and Better Auth).* Re-read: [What you will build](#what-you-will-build)

**8. D.** Both companies asked for the same key. With the company in it, each one gets its own entry. (A) makes the mistake less common, but it can still happen within a minute. (B) protects a stolen copy. Here the server itself opened the entry for the wrong company. (C) keeps the companies apart, but no entry is ever found again, so the cache is useless. *Domain 4, Building Universal AI Applications (4.7 Multi-Tenant Data on Neon and Better Auth).* Re-read: [Key concepts](#key-concepts)

**9. C.** The suite says nothing about the fourth store, and customers' data is in it too. (A) is right when the suite covers every store in the list. (B) puts an untested wall in front of customers for a week. (D) makes the list and the suite agree, but the data is still in the index. *Domain 4, Building Universal AI Applications (4.7 Multi-Tenant Data on Neon and Better Auth).* Re-read: [What you will build](#what-you-will-build)

**10. D.** The second script looks at the stores and not at what the first one says about itself. (A) repeats a fault that is still there, and both logs would agree. (B) checks the words of a log that was wrong before. (C) shows only that the school can't see its data. Files can still lie in a store without any page that shows them. *Domain 4, Building Universal AI Applications (4.7 Multi-Tenant Data on Neon and Better Auth).* Re-read: [Key concepts](#key-concepts)

**11. A.** Colleagues can still open a forwarded link, and a person from another company gets nothing, whatever the link says. (B) makes a link hard to guess. But anybody who gets it by mistake can still open the page. (C) shortens the danger, and it breaks the forwarding that staff need. (D) shows less, but the amount of another company's contract is private too. *Domain 4, Building Universal AI Applications (4.7 Multi-Tenant Data on Neon and Better Auth).* Re-read: [What you will build](#what-you-will-build)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-30-tenant-walls-and-deletion/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] `stores.md` lists every store with its tenant key and deletion method
- [ ] The cross-tenant suite covers every store and runs in CI; every later step keeps it passing
- [ ] The injected-invoice attack from Chapter 35's story fails, with a test
- [ ] Deletion works with a lineage record and verification, and `deletion.md` says honestly what it can't delete
- [ ] Deleting a customer erases the personal content in the case files and the door's records without rewriting their history: an erasure record is appended, with a test
- [ ] Tenant isolation: each customer's connectors use its own credentials, with a test
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** this step's main decision is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the step's main decision is yours, made before your AI argued the other side
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-30-done` and pushed

## References

- [35.7 Tenants, connectors and deletion](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/tenants-connectors-and-deletion/)
- [19.12 Proving the data stays apart](https://agentfactory.panaversity.org/building-ai-workers/business-data-and-retrieval/proving-the-data-stays-apart/)

---

← [Step 29: The Worker Platform](../step-29-the-worker-platform/) · [Roadmap](../README.md#roadmap) · [Step 31: Keep Personal Data in Its Place](../step-31-keep-personal-data-in-its-place/) →
