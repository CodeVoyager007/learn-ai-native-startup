# Step 18: Build the Durable Worker

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts your next unfinished step by itself (or type `Teach me step 18` for this one) and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

Now you build your product's AI Worker, Part IV's way. It runs on Pi Durable, with one Durable Object per conversation, so each customer conversation keeps its own state and survives a crash. It has the tools your spec names, a record of its work in Postgres, and an approval that waits days for the named reviewer through a signed link and costs nothing while it waits. You prove it with the hard tests: a crash right after a side effect, two messages at once, a rejection and a deadline. Then you run fifty jobs and compare their cost with your step 13 model.

> 🚀 **For your venture:** for Ledger Desk, the worker categorizes a shop's transactions, asks the owner about the unclear ones, and prepares the entries for the accountant's approval. The owner can also just tell it: "paid 4,250 to Metro Flour today", with a photo of the receipt, and the worker records it. If it crashes after posting an entry, it must never post it twice.

> 🎓 **In a class?** This step is part of **class 11 of 31**. Open the [class 11 workspace](../docs/classes/class-11.md) for the day's plan and prompts. In class: instructions 1 to 4. At home: instructions 5 to 8, the practice questions and `NOTES.md`. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

> ✨ **Your Universal AI Application:** this is the first half of the academy's promise, a standalone AI Worker that does the work for your customers on its own, with its approvals through signed links, whether or not they ever open an AI app. See [where this fits in the architecture](../docs/universal-ai-application.md#the-architecture).

> 🔁 **Chose another foundation in step 16?** Do this step's work on your chosen foundation, and keep every test below: they check behaviour, not the library. See [the reference stack and your stack](../step-16-choose-the-foundation/#why-this-technology-for-a-startup-a-harness-and-a-durable-home-for-it).

**Time:** about 18 hours.

## Learn first

- [Chapter 33. Building a Durable AI Worker on Cloudflare with Claude Code](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/building-a-durable-ai-worker/overview/), all of it: [33.1 The ideas first](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/building-a-durable-ai-worker/the-ideas-first/), [33.3 Build it step by step](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/building-a-durable-ai-worker/build-it-step-by-step/), [33.4 One object per conversation](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/building-a-durable-ai-worker/one-object-per-conversation/), [33.5 Waiting for a person](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/building-a-durable-ai-worker/waiting-for-a-person/), [33.6 Test it the hard way](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/building-a-durable-ai-worker/test-it-the-hard-way/) and [33.8 When Claude Code gets it wrong](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/building-a-durable-ai-worker/when-claude-code-gets-it-wrong/).
- [Lab 33](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/building-a-durable-ai-worker/lab/). The book's version of this step.
- [25.1 A prompt is code](https://agentfactory.panaversity.org/building-ai-workers/prompts-and-structured-output/a-prompt-is-code/), [25.7 Structured outputs](https://agentfactory.panaversity.org/building-ai-workers/prompts-and-structured-output/structured-outputs/) and [25.9 Validate before use](https://agentfactory.panaversity.org/building-ai-workers/prompts-and-structured-output/validate-before-use/). The worker's instructions, and output your code can trust.
- [30.3 Images, documents and files](https://agentfactory.panaversity.org/building-ai-workers/shipping-claude-applications/images-documents-and-files/). Receipts, statements and bills as input.

**Official docs:**

- [Pi harness on Cloudflare](https://developers.cloudflare.com/agents/harnesses/pi/). The harness you build on.
- [Durable Objects](https://developers.cloudflare.com/durable-objects/). One object per conversation.
- [DSoR: start here](https://github.com/panaversity/dsor/blob/main/docs/learn/start-here.md) and [its learning path](https://github.com/panaversity/dsor/blob/main/docs/learn/learning-path.md). Fifteen minutes on what the governed door is for, then the five stages you build part of in this step.
- [DSoR: the command pipeline](https://github.com/panaversity/dsor/blob/main/specs/dsor/03-execution.md#21-command-pipeline). The order every command passes through, and why the decision and the intent are written before anything happens.

**Optional reading (not graded):**

- [How we implemented Claude Managed Agents entirely on Cloudflare Workers using Pi-Durable](https://x.com/Vercantez/status/2128930968190726203), a post by the team behind [camelRun](https://github.com/qaml-ai/run). One company's account of moving its production agents onto Pi Durable, Cloudflare Workers and Durable Objects, the same foundation as this step. Read it for three ideas: a run that crashes picks up where it stopped; the agent is its own service, like a database, so deploying your app doesn't interrupt the work in flight; and Claude Managed Agents is the right choice when you want hosted durability on Anthropic's models and don't need other models or your own copy of the code. It is a company writing about its own product, so treat its production numbers as its own claim. It changes nothing you build or test in this step.

## Why this step matters

This worker is your product. Customers will trust it with their records and, through approvals, with their money. A worker that loses work on a crash, posts an entry twice, or bills you while it waits a week for a reviewer isn't a product. The hard tests are what let you promise a customer it won't happen.

## Why this technology for a startup: a durable worker

- **What it is.** A worker whose every turn and tool result is saved as it goes, in a Durable Object named for one conversation. After a crash, it replays to where it was.
- **Why a founder uses it.** Your customers' work takes days (an owner answers on Thursday, the accountant approves on Monday) and must survive anything in between.
- **What it solves.** Lost work, doubled side effects, and paying for compute while waiting for a person.
- **Alternatives.** A plain agent loop in a request (dies with the request), a queue of jobs with your own state (you build durability yourself), or Claude Managed Agents (hosted durability, at its price).

## What you will learn

- Build a Pi Durable worker from your spec, with tools in a registry
- Keep each conversation in its own Durable Object, named from its company and conversation
- Make every side effect replay-safe with a saved idempotency key
- Wait for a person through a signed link, with nothing running while it waits
- Test crashes, races, rejections and deadlines
- Measure cost per job against your model

## What you will build

In `venture/product/`:

- The worker on Pi Durable, with the tools from `spec.md` (for Ledger Desk: `list_transactions`, `suggest_category`, `ask_owner`, `post_entries` and `request_approval`), its instructions kept as a versioned file, and structured outputs validated before use. Define each tool **once** in `venture/product/src/tools/` (name, description for the model, input schema, read-only or destructive annotation, the role it needs, and its code), so step 21 can expose the very same definitions over MCP without rewriting them.
- The **governed door (DSoR)** from step 17 in `venture/product/src/dsor/`: every operation passes one pipeline (the caller and company from the verified token, the role re-checked, the rules, an approval when a rule demands one, an idempotency key, and an evidence row), behind a port (for Ledger Desk, `LedgerPort`: list accounts, list transactions, post entries with an idempotency key, attach a document, close a period), with two adapters: `native-neon` (your own records in Neon) and `fake` (in memory, for tests). The tools call only the port. A **contract test suite** in `test/contract/` that every adapter must pass, so a later adapter (step 45) can't quietly behave differently. Which adapter a company uses comes from its settings, never from tool input, and every port call carries the tenant context from the verified token, so an adapter can only ever reach the signed-in company's records. The cross-tenant suite runs against every adapter, not just Neon.
- **Recording from a conversation** (for Ledger Desk, `record_expense`): the owner says what happened in a message and attaches the receipt as a photo or PDF. The worker reads it (book lesson 30.3), extracts the supplier, date, amount, currency and tax as exact decimals, proposes the category from the expert's admitted rule, and records the entry through the governed door with the receipt kept in R2 under the company's key as its evidence. It never guesses: an unreadable or missing field becomes a question to the owner, a receipt seen before (the same file hash, or the same supplier, date and amount) is flagged as a possible duplicate, and anything over the approval threshold in the rules waits for the reviewer. The message and the receipt are treated as data, never as instructions.
- One Durable Object per conversation, named `company:<companyId>:conversation:<conversationId>`, with the company taken from the caller (a fixed test company until step 20).
- The expert's rules read only from what `ksor build` admitted in `venture/ksor/`, loaded at build time with each rule's document and version, so the worker never follows a draft and its decisions name the rule they used.
- The worker's record in Neon (dev branch): assignments, steps, approvals and outcomes, with forced row-level security.
- An approval that waits for the named reviewer through a signed, expiring link, with no code running while it waits, and handles approve, reject and expiry.
- The hard tests, from recorded model answers: a crash right after `post_entries`, two messages at once in one conversation, a rejection, a deadline passed.
- `docs/cost-report.md`: fifty made-up jobs run on the dev branch, cost per job by kind of work, compared with step 13.

## Key concepts

- **One object per conversation**: Each customer conversation has its own Durable Object, so no two share state.
- **Replay-safe**: A tool that, when run again after a crash, changes nothing new.
- **Idempotency key**: A key saved with `api.memo()` before an outside call, so a repeated call is recognized.
- **Signed link**: A link that proves who may approve, and expires.
- **Hibernation**: The object sleeps while it waits, and costs nothing.
- **Governed door (DSoR)**: The one path to the customer's records, which checks every action and keeps its evidence.

## Outline

1. Tools in a registry
2. One object per conversation
3. The worker's record
4. Never twice
5. Waiting for a person
6. Test it the hard way
7. Fifty jobs, priced

## Prerequisites

- [Step 17](../step-17-architecture-scope-and-claude-md/)

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** Build in the steps 33.3 shows, and run the tests after each.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks what happens when the worker is wrong. As your **developer**, it builds the durable worker tests first, breaks it and prices it. As your **domain expert**, it writes the cases the approval must catch, for your expert to confirm. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

> 🔁 **Chose piggyback first in step 7?** Build your buyers' main system as your first adapter, against the vendor's sandbox, next to the fake adapter, and keep every door test; the external-adapter rules in [step 45](../step-45-your-moat/#what-you-will-build) (per-company OAuth, the mirror rule, `OUTCOME_UNKNOWN`) apply from now, and the native Neon adapter can wait for your pivot. See [the Piggyback Protocol Pivot](../docs/piggyback-protocol-pivot.md).

> 🔁 **Building with Codex?** This step's book lessons are written for Claude Code. [This table](../docs/panaversity-ai-method.md#if-you-build-with-codex) maps each Claude Code setting they use to its Codex equivalent.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 18, and write your "Done when" sentence at the top of `step-18-build-the-durable-worker/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-18-build-the-durable-worker/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Tests first.** From `spec.md`'s failure cases, write the failing tests with Claude's help, and commit them before any worker code.

```text
Read venture/product/spec.md and book lesson 33.6. Write failing tests in venture/product/test/ for every failure case in the spec, from recorded model answers so no key is needed, including: a crash right after post_entries never posts twice; two messages at once in one conversation are handled one after the other; a rejected approval changes nothing; an expired approval link is refused. Don't write any worker code. Show me every test failing.
```

**3. Build in steps.**

```text
Read book lesson 33.3 and the installed Pi Durable README. Build the worker in the steps the lesson shows, running the tests after each: the worker in a Durable Object named company:<companyId>:conversation:<conversationId>; the tools from spec.md, read-only ones first, each defined once in venture/product/src/tools/ (description, schema, annotation, role and code) so the MCP server can reuse them in step 21; post_entries saving its idempotency key with api.memo() before any outside call; the worker's record in Neon on the dev branch with forced row-level security. Use a fixed test company for now. Never change a test to make it pass; stop and tell me instead.
```

Then put the customer's records behind the governed door:

```text
Read the governed door (DSoR) in venture/product/CLAUDE.md and docs/architecture.md, and section 21 of the DSoR specification (the command pipeline). Create the door in src/dsor/: record the decision before answering, a refusal included; write an intent record before any side effect; report OUTCOME_UNKNOWN, never success or failure, when the outcome can't be known; keep money as exact decimals with a currency; name each door test after the DSoR requirement it checks. Each operation runs identity, authority (re-checked in the database), the rules, an approval when needed, the idempotency key and an evidence row, then calls the port, with its operations and types, a native-neon adapter (forced row-level security, as before) and an in-memory fake adapter. Write the contract tests in test/contract/ once and run them against both adapters. Change every tool so it calls the port only, never Neon directly, and choose the adapter per company from its settings. Every port call takes the tenant context from the verified token, never a company ID from tool input, and the cross-tenant tests run against both adapters. Show me the diff of one tool before and after.
```

**4. Build the approval.**

```text
Read book lesson 33.5. Build request_approval so the worker sends a signed, expiring link to the named reviewer and waits with no code running, then continues on approve, stops cleanly on reject, and records expiry. Show me the object's state while it waits, and run the approval tests.
```

**5. Break it, then price it.**

```text
Run all the hard tests. Then run fifty made-up jobs on the dev branch and write docs/cost-report.md: cost per job by kind of work, the total, and a comparison with venture/toolkit/cost-model/, with each difference explained. Update the cost model's guessed numbers to measured where we now know them.
```

**6. Review with the checklist yourself.** Go through the five mistakes in [33.8](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/building-a-durable-ai-worker/when-claude-code-gets-it-wrong/) on your own code, by hand, and write what you found in `NOTES.md`.

**7. Talk it through with your co-founder.** Argue one design choice, then check you understand what was built. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
I'll name the design choice in this worker I'm least sure of (for example how conversations map to Durable Objects, what needs an approval, or how long an approval link lives) and my reason. Argue for a different choice as well as you can, using our spec, tests and costs, and tell me what would make mine fail with a real customer. I decide whether to keep or change it. Then explain the worker as if to a non-technical co-founder: what happens, step by step, when a customer answers three days later, and when the server crashes right after a posting, and ask me two questions to check I understand it. Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md, with who decided.
```

**8. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let Claude improve the work in rounds. Then, in GitHub Desktop, read the whole diff (no secrets, no personal details, no customer data), commit it as `step-18: <what you did>`, tag it `step-18-done` in **History**, and click **Push origin**.

## Testing targets

- The contract tests pass on both the native-neon and fake adapters, and no tool imports the database directly
- The cross-tenant suite passes against both adapters

- Every failure case in the spec has a passing test, including the crash after a side effect
- Fifty jobs priced and compared with step 13

## Practice questions

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-18.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Eleven questions written like the exam's, each at another startup's moment of decision. The first five are on one shared case: read the case, and look for the fact or the constraint that decides each question. The other six stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 18` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: Spare parts for three harbours

> Rina's startup in Ambon builds a durable worker that orders spare parts for ferry companies. Its first customer has ferries in three harbours. Each harbour's mechanics have their own conversation with the worker.
>
> The worker reads the parts dealer's long lists for about an hour, finds the part and sends an approval link to Hendra, the purchasing manager. After the approval, it places the order at the dealer. Hendra takes about six hours to answer, and the worker just waits.
>
> **Constraints**
>
> 1. The dealer's order service doesn't recognize a repeated call, and makes a new order each time. It can show all orders, each with the reference that the buyer sent with it.
> 2. The company's only mailbox for orders is read by five people. An order can cost more than a mechanic earns in a year, and only the person named in the link may approve it.
> 3. The harbours share one budget for parts, and mechanics also spend it at the dealer's counter. Only the dealer knows what is left, and it refuses any order above that.
> 4. If nobody answers by 4 p.m., a part for a ferry that can't sail goes to Hendra's deputy. Any other request ends, and can be sent again the next day.

**1.** The worker sends an order to the dealer and crashes before it saves the answer. What should happen after the restart? *Choose one.*

- **A.** It reports to the mechanic that the order failed, and waits for a new request
- **B.** It sends the order again, with the idempotency key that it saved before the call
- **C.** It looks for its saved reference at the dealer, and orders only if it's missing
- **D.** It asks Hendra for a new approval, and then sends the same order to the dealer

**2.** How should the worker make sure that an approval really comes from Hendra? *Choose one.*

- **A.** The signed link names Hendra, works once and ends after a day
- **B.** The signed link opens a page where Hendra signs in to approve
- **C.** The signed link shows the part, its price and the harbour
- **D.** The signed link needs clicks from two people in the office

**3.** Hendra has approved an engine pump for one harbour and a radar for another. The money left is enough for one of them, and both orders start in the same second. What should stop the second one? *Choose one.*

- **A.** The dealer, which refuses an order above the money left
- **B.** Hendra's approval, given with the price in view
- **C.** A check in Neon, which reserves the money before each order
- **D.** The conversation's object, which takes orders in turn

**4.** A mechanic has asked for a second anchor light. The ferry sails with the one it has. At 4 p.m., Hendra hasn't answered. What should the approval tool do? *Choose one.*

- **A.** Stop with an error, so that the harness runs the approval tool again
- **B.** Send a new link to the deputy, and sleep until one of the two answers
- **C.** Sleep on until Hendra answers, because a waiting object costs nothing
- **D.** Return "not approved in time", so that the worker can tell the mechanic

**5.** Rina compares the cost model with fifty measured jobs:

```text
Cost of 1,000 orders            model    measured
Model calls                     $210     $230
Object awake, minutes an order  10       60
Object awake, cost              $1       $6
Database                        $4       $4
```

What should Rina do first about the line that is six times the plan? *Choose one.*

- **A.** Put the measured 60 minutes into the cost model
- **B.** Ask Hendra to answer sooner, as each hour is paid for
- **C.** Move the wait for Hendra out of the worker's object
- **D.** Find the code that keeps the object awake while it waits

#### Single questions

**6.** A caterer writes "Order 20 chairs" to a worker, and one second later "No, 10 are enough". In this setup, the second message waits until the first run has ended. An order needs no approval and goes out within the first run. The rental firm accepts changes until the evening. What should the founder's test expect at the end? *Choose one.*

- **A.** One order for 10, as the second message replaced the first
- **B.** An order for 20, as the second message came too late
- **C.** Two orders, one for 20 chairs and one for 10
- **D.** An order for 20, which was then changed to 10

**7.** A worker books vans for people who move house. The rental firm refuses a van that is already taken, and a test covers that. The worker reads a list of free vans, waits until 6 p.m. for the manager's answer by a signed link, and then books one van. Each customer has a conversation of their own. A test already shows that a crash after the booking books no second van. Which TWO tests are still missing? *Choose two.*

- **A.** The process stops while it reads the list of vans
- **B.** The manager says no, and no van is booked
- **C.** Two customers write in the same second
- **D.** Nobody answers by 6 p.m., and the request ends

**8.** Exhibit: a worker's log after a crash. The mail service ignores a call with a key that it has seen before.

| Turn | Tool | Key | Result |
| --- | --- | --- | --- |
| 4 | send_invoice | 7f3a | sent |
| 4, after the restart | send_invoice | c91e | sent |

The customer got the invoice twice. What should the founder change? *Choose one.*

- **A.** Save the key before the call, and use it after a restart
- **B.** Save the result sooner, right after the call has ended
- **C.** Skip in a replay every tool that was already called
- **D.** Ask the mail service to keep its keys for longer

**9.** A founder's worker serves four hotels, and each hotel has several open conversations. In a test, the cook of one hotel gets an answer about wine that the same hotel's bar had asked for. The object behind it is named `company:17`. What should change? *Choose one.*

- **A.** The worker's prompt, to answer only what this person asked
- **B.** The object's name, to `company:17:conversation:204`
- **C.** The object's name, to `conversation:204` alone
- **D.** The role check, so that a cook can't read about wine

**10.** A worker waits for approvals by signed links. In a trial, one manager clicked so fast that the worker found no approval waiting. Another clicked twice, and the worker got two answers. In which order should the four steps run: (1) send the link to the manager; (2) save the approval as waiting; (3) give the answer to the worker; (4) save the answer and mark the link as used, in one transaction? *Choose one.*

- **A.** 1, 2, 4, 3
- **B.** 2, 1, 4, 3
- **C.** 2, 1, 3, 4
- **D.** 1, 2, 3, 4

**11.** A founder's worker and MCP connector each have their own copy of the `record_expense` tool, and a fix lands in only one of them. What should the founder use instead? *Choose one.*

- **A.** A nightly job that compares the two copies and alerts the founder when they differ
- **B.** A shared prompt telling both faces to follow the same rules when they record expenses
- **C.** One tool registry in the product's code, used by the worker and exposed over MCP
- **D.** A rule in `CLAUDE.md` that any change to one copy is made to the other the same day

### Answers

<details>
<summary>Open the answers only after you have answered all eleven</summary>

**1. C.** The outcome is unknown, and the dealer would make a second order from a repeated call (constraint 1). The reference shows if the first one arrived. (A) says something that nobody knows. The order may well be at the dealer, and a new request would double it. (B) is the standard cure, and it works when the other system recognizes the key. This dealer doesn't. (D) asks a person again about something that they have approved, and can still order the part twice. *Domain 4, Building Universal AI Applications (4.4 Durable Workers on Pi Durable and Durable Objects).* Re-read: [Build it with Claude Code (or Codex)](#build-it-with-claude-code-or-codex)

**2. B.** Five people can open the mail, and a link only proves that someone holds it (constraint 2). A sign-in shows that the click is Hendra's. (A) is enough when the mail reaches only the reviewer. Here, whoever clicks first would approve in Hendra's name. (C) helps Hendra to decide, but doesn't show who clicked. (D) brings two clicks, and neither has to be Hendra's. *Domain 5, Trust: Security, Compliance and Honest Evidence (5.1 Security Review and Threats).* Re-read: [Learn first](#learn-first)

**3. A.** The dealer sees every purchase, also those at the counter, and refuses what is too much (constraint 3). The worker reports the refusal to the mechanic. (B) shows that the part is wanted. Hendra saw each price while the money was still there. (C) is the right place when all the money is spent through the worker. Here Neon knows nothing about the counter, so its total is wrong. (D) stops a race inside one conversation. These orders come from two, and each has an object of its own. *Domain 4, Building Universal AI Applications (4.6 The Three Governed Records).* Re-read: [Key concepts](#key-concepts)

**4. D.** The ferry can sail, so the request ends now (constraint 4). A deadline is a normal result, and the worker needs it to tell the mechanic. (A) treats an expected end as a fault, and would start the same wait once more. (B) is the rule for a ferry that can't sail. This one can. (C) is cheap, but the customer's rule ends the request at 4 p.m., and an old approval could then surprise everyone. *Domain 4, Building Universal AI Applications (4.4 Durable Workers on Pi Durable and Durable Objects).* Re-read: [What you will build](#what-you-will-build)

**5. A.** Reading the dealer's lists takes about an hour, and that is all the time that the object was awake. So the 10 minutes were a bad guess, and the measured number replaces it. (B) would save nothing, because the six hours don't appear in the 60 minutes. (C) changes a wait that costs nothing. The object already sleeps while Hendra decides. (D) is right when the object is awake for much longer than its work takes. With the six hours of waiting, it would show about 420 minutes. *Domain 7, Unit Economics, Pricing and Growth (7.2 Unit Economics).* Re-read: [Build it with Claude Code (or Codex)](#build-it-with-claude-code-or-codex)

**6. D.** The first run ends with an order for 20. The second run then sees that order in the conversation, and changes it while the firm still allows it. (A) is right when the order still waits for an approval. Here it has already gone out. (B) is right when the firm accepts no changes. (C) happens when the two messages are handled in two objects, and neither knows about the other. *Domain 4, Building Universal AI Applications (4.4 Durable Workers on Pi Durable and Durable Objects).* Re-read: [Key concepts](#key-concepts)

**7. B, D.** A wait for a person can end in three ways, and so far only the yes is covered. (A) does no harm, because the list is simply read again. (C) is a hard test when both messages belong to one conversation. Two customers have two objects, and the firm decides who gets a van. *Domain 4, Building Universal AI Applications (4.4 Durable Workers on Pi Durable and Durable Objects).* Re-read: [What you will build](#what-you-will-build)

**8. A.** The two calls have two keys, so the service took the second one for a new invoice. A saved key would be the same after the restart. (B) makes the gap smaller, but a crash can still fall into it. (C) loses an invoice when the crash came before the mail service had it. (D) is right when the service has forgotten a key. Here the key was new. *Domain 4, Building Universal AI Applications (4.4 Durable Workers on Pi Durable and Durable Objects).* Re-read: [Key concepts](#key-concepts)

**9. B.** All conversations of this hotel share one object, and so one state. A name with the company and the conversation gives each its own. (A) asks the model to ignore what it still has in front of it. (C) separates the cook from the bar, but nothing in the name ties the conversation to its company any more. (D) is right when some records are secret for a role. Here the two conversations are mixed. *Domain 4, Building Universal AI Applications (4.4 Durable Workers on Pi Durable and Durable Objects).* Re-read: [Key concepts](#key-concepts)

**10. B.** The approval is saved before anyone can click, and the link is used up before the answer goes on. So a fast click and a double click are both safe, and after a crash the saved answer is still there. (A) stops the second answer, but a fast click still finds nothing. (C) saves the approval in time, but two clicks can both reach the worker before the link is marked. (D) has both faults of the trial. *Domain 4, Building Universal AI Applications (4.4 Durable Workers on Pi Durable and Durable Objects).* Re-read: [What you will build](#what-you-will-build)

**11. C.** Step 18 defines the tools once in a registry, and step 21 exposes the same layer over MCP, so one fix reaches both faces. (A) an alert finds drift only after it has happened; (B) a prompt doesn't make two code paths behave the same; (D) a rule people must remember still lets the copies drift. *Domain 4, Building Universal AI Applications (4.4 Durable Workers on Pi Durable and Durable Objects).* Re-read: [What you will build](#what-you-will-build)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-18-build-the-durable-worker/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] The worker runs on Pi Durable with one Durable Object per conversation, named from the company and conversation
- [ ] Every side effect is replay-safe with a saved key, and a test proves a crash after posting never posts twice
- [ ] The approval waits through a signed, expiring link, with tests for approve, reject and expiry
- [ ] You checked the five mistakes of 33.8 yourself, not Claude, and `NOTES.md` records what you found
- [ ] `cost-report.md` prices fifty jobs and compares them with step 13
- [ ] Tools reach the customer's records only through the governed door (DSoR), which records evidence for every action, with native-neon and fake adapters passing one contract test suite
- [ ] The door records every decision before answering (refusals included) and an intent record before every side effect, the audit table can't be updated or deleted by the app, and its tests are named after the DSoR requirements they check
- [ ] An expense told in a message with a receipt is recorded through the door with the receipt as evidence, with tests for an unreadable receipt (it asks), a duplicate (it flags) and an amount over the threshold (it waits for approval)
- [ ] The worker uses only rules `ksor build` admitted, and each decision names the rule document and version it used
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** this step's main decision is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the step's main decision is yours, made before your AI argued the other side
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-18-done` and pushed

## References

- [Chapter 33](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/building-a-durable-ai-worker/overview/)
- [Lab 33](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/building-a-durable-ai-worker/lab/)
- [Pi harness on Cloudflare](https://developers.cloudflare.com/agents/harnesses/pi/)

---

← [Step 17: Architecture, Scope and CLAUDE.md](../step-17-architecture-scope-and-claude-md/) · [Roadmap](../README.md#roadmap) · [Step 19: Workers Delegate, Workflows Execute](../step-19-workers-delegate-workflows-execute/) →
