# Step 29: The Worker Platform

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts your next unfinished step by itself (or type `Teach me step 29` for this one) and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

One worker for two pilots is a product. Many workers for many companies is a platform, and it needs three jobs done above the worker. In this step you build them, from Part IV's Chapter 35: a **control plane** (a registry of workers with versioned definitions, their lifecycle, assignments routed to the right worker, and usage charged to each); a **model router** behind Cloudflare AI Gateway (a model registry with prices, limits and allowed data classes, routing by activity and data class, and fallbacks that never send data where it may not go); and **governance** (role contracts checked in code on every tool call and Workflow start). You add a context planner and a routing report. Then you open the platform's third door, a **public API** with a key per company, an OpenAPI description generated from your one tool layer, and signed webhooks, so customers' own software and other agents can use your product too. And you put an **open-weight model** on trial against the frontier model your worker uses today, on the same golden set, to find the cheapest model that does the job inside the rules.

> 🚀 **For your venture:** Ledger Desk now runs a categorizing worker, a close worker and an owner-questions worker, for many shops. Categorizing a coffee purchase can go to an economy model; anything with a bank account number stays on a model your data terms allow; and only the close worker may post entries. A bookkeeping firm's own software pulls each shop's closed month through Ledger Desk's API with its company key, and is told by a signed webhook when a month is ready. An open-weight model on Workers AI turns out to categorize as well as the frontier model for a fraction of the cost, so routine categorizing moves to it.

> 🎓 **In a class?** This step is part of **class 18 of 31**, with step 28. Open the [class 18 workspace](../docs/classes/class-18.md) for the day's plan and prompts. In class: instructions 1 to 3 (second meeting). At home: instructions 4 to 9, the practice questions and `NOTES.md`. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

**Time:** about 16 hours.

## Learn first

- [Chapter 35. The Worker Platform](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/overview/), sections [35.1 Three jobs above the worker](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/three-jobs-above-the-worker/), [35.2 How today's tools realize it](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/how-today-s-tools-realize-it/), [35.3 The control plane](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/the-control-plane/), [35.4 Model routing](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/model-routing/), [35.5 The role contract in code](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/the-role-contract-in-code/) and [35.6 Context on a budget, and seeing the cost](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/context-and-cost/).
- [Lab 35: Two companies, two workers, one platform](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/lab/).
- [29.4 The binding constraint](https://agentfactory.panaversity.org/building-ai-workers/model-selection-and-cost/the-binding-constraint/), [29.7 Caching](https://agentfactory.panaversity.org/building-ai-workers/model-selection-and-cost/caching-by-how-often-content-changes/) and [26.6 Memory per person and company](https://agentfactory.panaversity.org/building-ai-workers/context-engineering/memory-outside-the-window/).

**Official docs:**

- [Cloudflare AI Gateway](https://developers.cloudflare.com/ai-gateway/) and its [providers](https://developers.cloudflare.com/ai-gateway/usage/providers/). One gateway in front of every model provider, with logs, limits and caching.
- [Workers AI models](https://developers.cloudflare.com/workers-ai/models/). Open-weight models (DeepSeek, Qwen, Kimi, Llama and others) that run on Cloudflare, so a trial needs no new data processor.
- [Promptfoo providers](https://www.promptfoo.dev/docs/providers/). Running the same golden set against several models side by side.
- [The OpenAPI Specification](https://spec.openapis.org/oas/latest.html). The standard description of an HTTP API, which developers and agents read to call yours.
- [Web Crypto in Workers](https://developers.cloudflare.com/workers/runtime-apis/web-crypto/). Hashing API keys and signing webhooks.

## Why this step matters

Without a platform, each new worker or customer is a copy of code with its own rules, and each copy drifts. With one, a new worker is a definition, a new model is a registry entry, and a rule written once is enforced everywhere. This is also where your margin is made: the router sends each piece of work to the cheapest model that does it well, inside the rules.

## Why this technology for a startup: a control plane and a model router

- **What it is.** A control plane is the registry and lifecycle of your workers and their assignments. A model router picks a model for each request by what the work is and what data it carries, through AI Gateway, which logs, limits and caches calls to any provider.
- **Why a founder uses it.** You will run more workers, for more companies, on more models, and each must stay inside its rules and its budget.
- **What it solves.** Copies that drift, model bills nobody can explain, and sensitive data sent to a model whose terms don't allow it.
- **Alternatives.** Hard-coding one model per worker (simple, costly, and stuck when prices change), or a hosted agent platform (less to build, less control over routing and data).

## What you will learn

- Register workers as versioned definitions, and create, suspend, resume and retire them
- Route assignments to the right worker, and charge usage to each
- Keep a model registry with prices, limits and allowed data classes
- Route by activity and data class, with fallbacks that respect the rules
- Check a role contract in code on every tool call and Workflow start
- Plan context per assignment, and report on routing and cost
- Open a public API with company keys, an OpenAPI description from the same tool layer, and signed webhooks
- Put an open-weight model on trial against a frontier model, and decide by cost per successful job

## What you will build

In `venture/product/`:

- **Control plane**: a `workers` registry with versioned definitions (instructions, tools, role contract, model policy); create, suspend, resume and retire; an assignment router; usage charged per worker and per company.
- **Model router**: a model registry (provider, model, prices, limits, allowed data classes such as `public`, `customer-financial`, `personal`), routes by activity and data class, all calls through your AI Gateway, and fallbacks that never send data to a model not allowed for its class.
- **Governance**: role contracts per worker in code (which tools, which processes, which data classes), checked on every tool call and every Workflow start, with a test per contract.
- **Context planner**: what each assignment loads (instructions, the company's memory, the case), within a token budget, with one correlation ID per assignment.
- **Routing report**: per week, calls and cost by worker, model, activity and data class, and every fallback taken.
- **Public API**: HTTP endpoints at `/api/v1/` that call the same tool layer as the worker and the MCP server, with the same role and tenant checks; API keys issued per company by its owner in your site, scoped to roles, stored only as hashes, shown once and revocable; a rate limit per key; an `openapi.json` generated from the tools' schemas; and signed, retried webhooks for the events customers ask for (for Ledger Desk, `close.ready`), with a test that a key for company A can never read company B.
- **Open-weight trial** (`venture/docs/model-trial.md`): one open-weight model (on Workers AI, or another provider your policy allows for the data class) run against your current frontier model on the same golden set in Promptfoo, compared on task success, tool calls, rule-following (approvals, roles, data classes), cost per **successful** job and time per job. The decision, and the router entry if you adopt it for some activities.

## Key concepts

- **Control plane**: The registry, lifecycle and routing of workers and assignments.
- **Worker definition**: A versioned description of a worker: instructions, tools, role contract and model policy.
- **Model router**: Code that picks a model per request by activity and data class.
- **Data class**: A label on data that decides which models may see it.
- **Role contract**: What a worker may do, checked in code, never left to the model.
- **Public API**: Your product's HTTP door for customers' software and other agents, described in OpenAPI and calling the same tools as the other faces.
- **API key**: A secret that identifies one company (and a role) to the API, stored only as a hash and revocable.
- **Open-weight model**: A model whose weights are published, which many providers (or you) can host, often at a much lower price.
- **Cost per successful job**: The cost of the work divided by the jobs done right; the number a cheaper model must win on.

## Outline

1. Three jobs above the worker
2. A registry of workers
3. Routing assignments
4. Models by activity and data class
5. Role contracts in code
6. Context on a budget
7. The routing report
8. A public API: the third door
9. An open-weight model on trial

## Prerequisites

- [Step 28](../step-28-pay-down-the-debt/)

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** Write the role contracts and data classes yourself: they are policy, not code.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks which rule a worker must never break. As your **developer**, it builds the platform tests first. As your **domain expert**, it turns the expert's review contract into rules the platform can enforce. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 29, and write your "Done when" sentence at the top of `step-29-the-worker-platform/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-29-the-worker-platform/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Write the policy.** In `venture/product/docs/platform-policy.md`, write yourself: each worker's job, tools and allowed data classes; your data classes; and which models each class may go to, from each provider's data terms, including whether an open-weight model may see it and on which host. Add which API scopes each role may hold, and which events a customer may subscribe to.

**3. Tests first.**

```text
Read Chapter 35 and Lab 35, and my platform-policy.md. Write failing tests: a suspended worker takes no assignments; an assignment for company A never runs on a worker instance or memory of company B; a request carrying customer-financial data never goes to a model not allowed for it, even on fallback; a worker calling a tool outside its role contract is refused in code; every assignment has one correlation ID and charges its usage to one worker and one company; an API key for company A gets nothing from company B, a revoked key is refused at once, and a key without a role's scope can't call that tool; a webhook is signed, and a retried delivery is not acted on twice. Show me them failing.
```

**4. Build the platform.**

```text
Build the control plane, the model router and governance in venture/product/ in the order Chapter 35 builds them, running the tests after each: a workers registry with versioned definitions and lifecycle; an assignment router; a model registry with prices, limits and allowed data classes; routing by activity and data class through my AI Gateway (created with npx cf ai-gateway gateways create if I don't have one yet), with fallbacks inside the policy; role contracts from platform-policy.md checked on every tool call and Workflow start; and a context planner with a token budget per assignment. Keep my existing workers working; migrate them to definitions one at a time.
```

**5. Route and report.**

```text
Add the weekly routing report: calls and cost by worker, model, activity and data class, and every fallback with its reason. Run a week of made-up work on staging and show me the report. Then propose one routing change that would cut cost without lowering quality, with the eval result that supports it. I'll decide.
```

**6. Open the public API.**

```text
Read the OpenAPI Specification and my tool layer in venture/product/src/tools/. Add HTTP endpoints at /api/v1/ that call the same tool definitions as the worker and the MCP server, through the same tenant module and role checks: never a second copy of a rule. Let a company owner create, name, scope and revoke API keys on my site (shown once, stored as a hash), add a rate limit per key, generate openapi.json from the tools' schemas, and send signed, retried webhooks for the events in platform-policy.md. Run the API tests, then show me a call with curl as a made-up company.
```

**7. Put an open-weight model on trial.**

```text
From the Workers AI model list (or another provider my platform-policy.md allows for this data class), propose two open-weight models for my routine activity [for Ledger Desk: categorizing bank lines], with their prices. I'll pick one. Then add it as a second provider in my Promptfoo golden set and run both models side by side: task success, correct tool calls, approvals and data classes respected, cost per successful job and time per job, on the held-out cases too. Draft venture/docs/model-trial.md with the results and a recommendation, but let me decide. If I adopt it, add it to the model registry for that activity only, with a fallback.
```

**8. Talk it through with your co-founder.** Defend your policy, then say what the platform lets you promise. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
Argue against one choice in my platform-policy.md (which model may see which data class, or what a worker may do alone) as well as you can, with our costs and the objection a careful customer would raise. I decide whether to keep or change it. Then explain what the control plane lets us promise a customer: which model sees which data, what a worker may do alone, and who is told when it can't. Ask me to say it back in a customer's words, and correct me. Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md, with who decided.
```

**9. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let Claude improve the work in rounds. Then, in GitHub Desktop, read the whole diff (no secrets, no personal details, no customer data), commit it as `step-29: <what you did>`, tag it `step-29-done` in **History**, and click **Push origin**.

## Testing targets

- The platform tests pass, including the data-class fallback test
- A week's routing report on staging
- The API tests pass, including the cross-company key test, and `openapi.json` matches the tool layer
- The open-weight trial ran on the same golden set as the current model, held-out cases included

## Practice questions

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-29.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Eleven questions written like the exam's, each at another startup's moment of decision. The first five are on one shared case: read the case, and look for the fact or the constraint that decides each question. The other six stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 29` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: Sixty roofing firms

> Dachwart, a startup in Erfurt, runs three AI workers for 60 roofing firms. The mail worker sorts emails from the firms' customers, with their names and addresses. The quote worker drafts a price for a roof. The plan worker sets the crew's days, and one plan runs for up to three weeks.
>
> A new version of the plan worker is ready. It reads the public weather service and stops work on a roof when a storm is forecast. The present version doesn't look at the wind. Forty plans are running on it. The days that are left in a plan can be planned again in minutes.
>
> A roofer takes the finished quote to the customer's home, and both sign it there on paper.
>
> **Constraints**
>
> 1. The contracts allow customers' names and addresses only on models that run in the EU. A model needs a score of 0.90 or more for its task.
> 2. A firm's price list has 900 lines in no order and without headings. Any line may matter for any roof, and one missing fee can cost the firm its profit.
> 3. The firms' planning software runs on a computer in their office. It can call other systems, but nothing from outside can reach it.

**1.** The router needs a model for sorting the storm warnings, and one for the hours when the first is down.

```text
model   runs in   score for sorting   price for 1,000 warnings
A       EU        0.97                $4.00
B       EU        0.93                $1.20
C       US        0.96                $0.90
D       EU        0.86                $0.40
```

What should the router use? *Choose one.*

- **A.** B, and A when B is down
- **B.** C, and B when C is down
- **C.** D, and A when D is down
- **D.** B, and C when B is down

**2.** The team releases the storm rule today. What should happen to the forty plans? *Choose one.*

- **A.** Let them finish, and tell the firms to watch the weather
- **B.** Let them finish on the version that they started with
- **C.** Change the old version, so that they get the new rule too
- **D.** Suspend them, and plan the days left on the new version

**3.** The team writes the quote worker's role contract. What should it allow? *Choose one.*

- **A.** A tool that sends quotes, and an instruction to ask before
- **B.** A tool that sends a quote, after a roofer's yes each time
- **C.** A tool that sends small quotes alone, and asks for large ones
- **D.** A tool that drafts a quote, and no tool that sends one

**4.** The firms want each day's plan in their own planning software, without any typing. How should it get there? *Choose one.*

- **A.** The software asks the API every morning, with its firm's key
- **B.** Dachwart writes each plan into the software's database
- **C.** Dachwart sends a signed webhook each time that a plan changes
- **D.** The software asks the API every morning, with one key for all firms

**5.** With the price list in it, each call of the quote worker goes over its token budget. What should the context planner load? *Choose one.*

- **A.** The full list, on a model with a larger budget
- **B.** A summary of the list, which is made every night
- **C.** The lines that match this roof, in the present budget
- **D.** The 200 lines that the firm's last quotes used most

#### Single questions

**6.** A clinic's policy allows two models to read patients' letters. Both are down for about an hour. A third model is up, scores just as well, and isn't on the clinic's list. Sixty letters wait to be sorted, and the clinic reads them tomorrow morning. What should the router do? *Choose one.*

- **A.** Send the letters to the third model, for this hour only
- **B.** Let a small model remove the names, and use the third model
- **C.** Send only the short letters to the third model
- **D.** Keep the letters in the queue, and report the delay

**7.** A support worker may answer questions, and may not refund. Its role contract is checked on each tool call. On Tuesday the worker started the Workflow `close_ticket` with "refund: yes", and the Workflow paid. No tool was called. What closes this gap? *Choose one.*

- **A.** The same check, also at each start of a Workflow
- **B.** A clear sentence about refunds in the worker's instructions
- **C.** A rule in AI Gateway, which stops calls about refunds
- **D.** A report each night, which lists the refunds of the day

**8.** A fish auction's API key was posted by mistake in a public forum. The key can read prices and enter bids. The auction's own nightly job uses it, but this job only reads prices. The startup stores keys only as hashes. Which TWO steps should come first? *Choose two.*

- **A.** Withdraw the key now, although tonight's job will fail
- **B.** Set a low limit for the key, until the job has been changed
- **C.** Let the auction's owner make a new key, which can only read
- **D.** Look up the key in the table, and send it to the owner again

**9.** Exhibit: open-weight model trial on 100 held-out cases.

| Model | Right | Cost per job | Review per wrong job |
| --- | --- | --- | --- |
| Frontier | 94 | $0.05 | $1.50 |
| Open-weight | 90 | $0.01 | $1.50 |

Which costs less per job, including review of wrong jobs? *Choose one.*

- **A.** The open-weight model: about $0.01 per job against about $0.05 for the frontier model
- **B.** Neither: they cost the same, about $0.15 per job each, once review is counted
- **C.** The frontier model: about $0.14 per job against about $0.16 for the open-weight model
- **D.** The open-weight model: about $0.10 per job against about $0.14 for the frontier model

**10.** A startup sends webhooks to customers' systems. One customer booked the same invoice twice. The log shows that the event was sent at 10:00, that no answer came for 30 seconds, and that it was sent again. Both signatures were valid. What should the startup change? *Choose one.*

- **A.** Send each event once only, and never repeat it
- **B.** Sign the second try with another key than the first
- **C.** Give each event an ID that stays the same each time
- **D.** Wait for five minutes before an event is sent again

**11.** A startup runs a worker that checks tax forms for small firms. Work comes from January to April only. In summer, a few forms still arrive by mistake, and each one costs money. On this platform, a retired worker can't come back. What should the founder do in May? *Choose one.*

- **A.** Let it run, as the few forms cost less than the change
- **B.** Suspend it now, and resume it in the next January
- **C.** Retire it now, and register a new worker in January
- **D.** Give it a budget of a few dollars a month until January

### Answers

<details>
<summary>Open the answers only after you have answered all eleven</summary>

**1. B.** Public warnings hold no names or addresses, so the rule about the EU doesn't cover them (constraint 1). C is the cheapest model with 0.90 or more, and B is the next one. (A) is right for the customers' emails, which must stay on models in the EU. Here it pays more in every hour, and protects nothing. (C) starts with the cheapest model, but D scores below 0.90. (D) uses the two right models in the wrong order. B costs more than C all day. *Domain 4, Building Universal AI Applications (4.12 Running Workers as a Platform with AI Gateway).* Re-read: [What you will build](#what-you-will-build)

**2. D.** The old version would keep crews on a roof in a storm, for up to three weeks. Planning the rest again takes minutes. (A) leaves safety to a message, although the product already has the rule. (B) is the usual rule, because a plan shouldn't change its behaviour halfway. Here the old behaviour is a danger to people. (C) breaks the record. Nobody could say later which rules a plan had followed before today. *Domain 4, Building Universal AI Applications (4.12 Running Workers as a Platform with AI Gateway).* Re-read: [What you will build](#what-you-will-build)

**3. D.** The roofer takes the quote to the customer, and they sign it on paper. The worker's job ends with the draft, so it needs no way to send. (A) puts the limit into words for the model. A role contract is checked in code. (B) is a good design when quotes leave through the product. Here nobody needs this door, and each extra tool can be misused. (C) saves time for small jobs in other trades. No quote is sent here, large or small. *Domain 4, Building Universal AI Applications (4.12 Running Workers as a Platform with AI Gateway).* Re-read: [Key concepts](#key-concepts)

**4. A.** The computer in the office can call out, but nothing can reach it (constraint 3). So the software has to ask, and the key shows which firm is asking. (B) needs a way into the office computer, and there is none. It would also skip the software's own checks. (C) is faster and saves many calls, when the other system can receive it. This one can't. (D) works on the first day, but a key for all firms opens each firm's plans to every other one. *Domain 4, Building Universal AI Applications (4.8 The Product as an MCP Connector).* Re-read: [Key concepts](#key-concepts)

**5. A.** Any line may matter, and nothing in the list says which (constraint 2). What the decision depends on is never cut to save tokens (lesson 35.6). (B) makes the list shorter by dropping exact prices, and a quote needs those. (C) is what a planner usually does. Here no heading or mark tells it which lines match, so it would guess. (D) covers the usual roofs. The fee that is missed is most often a rare one. *Domain 4, Building Universal AI Applications (4.12 Running Workers as a Platform with AI Gateway).* Re-read: [Learn first](#learn-first)

**6. D.** The letters are needed tomorrow, so an hour's wait costs nothing, and the clinic's rule holds. (A) breaks the rule as soon as it is inconvenient. A fallback has to follow it too. (B) could be agreed with the clinic, but no approved model is up to do it, and one missed name is a leak. (C) sends fewer patients' data to the wrong place, but still some. *Domain 4, Building Universal AI Applications (4.12 Running Workers as a Platform with AI Gateway).* Re-read: [Key concepts](#key-concepts)

**7. A.** The worker went through a second door, and the contract wasn't checked there. (B) asks the model, and code has to decide. (C) sees the calls to the models. The Workflow's payment never passes through it. (D) finds the refund when the money is gone. *Domain 4, Building Universal AI Applications (4.12 Running Workers as a Platform with AI Gateway).* Re-read: [Key concepts](#key-concepts)

**8. A, C.** Anybody can enter bids with the old key, so it can't stay valid. The new key gives the job what it needs, and no more. (B) keeps the job running and slows a thief down, but one false bid is enough. (D) can't be done, as the table has only a hash. It would also bring back the key that everybody has seen. *Domain 4, Building Universal AI Applications (4.8 The Product as an MCP Connector).* Re-read: [What you will build](#what-you-will-build)

**9. C.** Frontier: $0.05 + 6/100 × $1.50 = $0.14. Open-weight: $0.01 + 10/100 × $1.50 = $0.16, so the frontier model costs less per job here. (A) it ignores the review cost of the wrong jobs; (B) the totals differ by about two cents a job; (D) it gives the open-weight model the frontier model's error rate. *Domain 4, Building Universal AI Applications (4.12 Running Workers as a Platform with AI Gateway).* Re-read: [Key concepts](#key-concepts)

**10. C.** The receiver can then see that it knows this event, and book it once. (A) stops the double booking, but an event is lost whenever the other system is down. (B) proves again who sent it, and nobody doubted that. (D) makes a repeat less common. An answer that got lost still leads to a second booking. *Domain 4, Building Universal AI Applications (4.8 The Product as an MCP Connector).* Re-read: [What you will build](#what-you-will-build)

**11. B.** A suspended worker takes no new forms, and it comes back with the same definition and history. (A) is right for a worker that may be needed on any day. Here each form is a mistake. (C) is right when the work has ended for good. This work returns each winter. (D) keeps the cost small, but it still pays for work that nobody wants. *Domain 4, Building Universal AI Applications (4.12 Running Workers as a Platform with AI Gateway).* Re-read: [Key concepts](#key-concepts)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-29-the-worker-platform/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] Workers are versioned definitions in a registry with a lifecycle, and assignments are routed and charged
- [ ] A model registry with prices, limits and data classes; all calls through AI Gateway
- [ ] Role contracts are checked in code on every tool call and Workflow start, with a test per contract
- [ ] `NOTES.md` has the routing report and the routing change you made or refused
- [ ] A public API on the same tool layer, with company API keys (hashed, scoped, revocable), an OpenAPI description and signed webhooks
- [ ] `model-trial.md` compares one open-weight model with the current one on the same golden set, by cost per successful job and rule-following, with your decision
- [ ] Tenant isolation: no assignment, context, fallback, API key or webhook crosses companies, and the data-class test proves data never reaches a model its class forbids
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** this step's main decision is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the step's main decision is yours, made before your AI argued the other side
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-29-done` and pushed

## References

- [Chapter 35](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/overview/)
- [Lab 35](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/lab/)
- [Cloudflare AI Gateway](https://developers.cloudflare.com/ai-gateway/)

---

← [Step 28: Pay Down the Debt](../step-28-pay-down-the-debt/) · [Roadmap](../README.md#roadmap) · [Step 30: Tenant Walls and Deletion](../step-30-tenant-walls-and-deletion/) →
