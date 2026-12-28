# Step 17: Architecture, Scope and CLAUDE.md

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts your next unfinished step by itself (or type `Teach me step 17` for this one) and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

Before Claude Code (or Codex) writes your product, you decide what it is. In this step you define the first complete slice: one professional outcome a customer pays for, covered completely, end to end. You write down the architecture decisions (patterns, dependencies to avoid, trade-offs you accept) in `venture/product/CLAUDE.md`, so every session follows them. You write a scope document that says what the MVP does, what it deliberately doesn't, and what user evidence would justify adding something. You write the one-page spec and its failure cases. And you get written permission from your pilot customers for the data the slice will touch.

> 🚀 **For your venture:** Ledger Desk's first slice is one month of books kept and closed for one small shop: transactions in, categorized, matched to the bank, exceptions chased, reports out, signed by the accountant. Not payroll, not tax returns, not a second country. Those wait for evidence.

> 🎓 **In a class?** This step is part of **class 10 of 31**, with step 16. Open the [class 10 workspace](../docs/classes/class-10.md) for the day's plan and prompts. In class: instructions 1 to 3. At home: instructions 4 to 8, the practice questions and `NOTES.md`. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

> ✨ **Your Universal AI Application:** write both channels into your architecture now: the standalone AI Worker that does the work (step 18) and the MCP connector and apps that bring it inside Claude and ChatGPT (steps 21 and 38). One worker, one set of rules, two doors. See [where this fits in the architecture](../docs/universal-ai-application.md#the-architecture).

**Time:** about 7 hours.

## Learn first

- [33.2 Write the spec](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/building-a-durable-ai-worker/write-the-spec/). The one-page spec and its failure cases, as Part IV writes them.
- [32.8 Set up once, and build with Claude Code](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/choosing-the-foundation/set-up-once-with-claude-code/). What goes in `CLAUDE.md`, and why.
- [27.1 Workflow or agent](https://agentfactory.panaversity.org/building-ai-workers/agent-architecture/workflow-or-agent/). Which parts of your slice need a model's judgment, and which are fixed steps.
- [26.1 Why long sessions drift and bloat](https://agentfactory.panaversity.org/building-ai-workers/context-engineering/why-long-sessions-drift-and-bloat/). Why decisions live in files, not in a long chat.
- [*The Founder's Playbook*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup), the MVP stage: defining your architecture before you build, and defining and enforcing your MVP scope.

- [4.1 Six layers, six verbs](https://agentfactory.panaversity.org/ai-worker-paradigm/the-architecture-in-one-picture/five-layers/). The book's architecture of every AI Worker: channels, runtime, memory, and the three governed records you map your product onto. Then [the SSoR tracks](https://agentfactory.panaversity.org/ai-worker-paradigm/the-architecture-in-one-picture/ssor-tracks/) for case files.

**Optional reading (not graded):**

- [The AI-native SDLC playbook](https://claude.com/resources/articles/the-ai-native-sdlc-playbook) (Louis Claxton, Anthropic, August 2026; one vendor's view of its own products, not a study). The Founder's Playbook says what to build first; this one is about how a team builds it with Claude Code as the developer. Its habits carry over if you use Codex. It describes six stages (plan, design, build, test, deploy, maintain), each ending in a file the next stage reads, such as a plan before any code, so people review the plan and the tests rather than every line. Its **Build** section matches this step: keep `CLAUDE.md` short ("When Claude makes a mistake twice, the correction goes into CLAUDE.md"), and treat skills as advice, so a rule that must always hold needs a check that blocks. It is written for teams with an engineering department, so take the habits, not the setup. You still make the design calls and commit by hand. The article doesn't change what you build.

**Official docs:**

- [DSoR, the Data System of Record](https://github.com/panaversity/dsor). The specification for the governed door: one fixed pipeline of identity, authority, rules, approval and evidence for every action. Its reference code is not written yet, so you follow the specification, not a library.
- [Hexagonal architecture (ports and adapters)](https://alistair.cockburn.us/hexagonal-architecture/). Alistair Cockburn's original description of the pattern behind the door's port and adapters.

## Why this step matters

Claude Code (or Codex) builds whatever you ask, as fast as you ask. Without written architecture, each session makes its own choices and the product drifts. Without a written scope, every good idea gets built, and the MVP never ships. A complete slice, held to a scope, is what lets you put a real product in front of real users in weeks, not months.

## The trap to avoid

Two traps, both named in the playbook. **Agentic technical debt**: code written fast, by sessions that each made sensible local choices that don't fit together. **Zero-friction scope creep**: when building costs nothing, everything gets built. Your defence against both is in files: `CLAUDE.md` for the architecture, and a scope document with an evidence rule for anything new.

## What you will learn

- Choose the first complete slice: one outcome, covered completely
- Write architecture decisions that Claude Code (or Codex) follows in every session
- Write a scope with a rule for what gets added, and use it to say no
- Write a one-page spec and its failure cases, Part IV's way
- Get written permission for the data your pilot will touch

## What you will build

In `venture/product/`:

- `CLAUDE.md`, grown from step 16: the slice; the architecture as **one core with two faces** (the shared core: the tenant module, Neon for records, one Workflow per business process, the role contract and replay-safe side effects; the book's **three records**: the KSoR (your expert's approved rules in `venture/ksor/`, from step 8), the SSoR (one case file per matter) and the DSoR, the **governed door**, one interface in the core for the customer's own records (for Ledger Desk, the books: accounts, transactions, entries, documents, periods), so the tools never talk to a database or a vendor API directly and a customer on QuickBooks, Xero or your own ledger is served by the same tools; face 1, the standalone worker with one Durable Object per conversation; face 2, the MCP connector and its apps from step 21, in the same Worker, calling the same core and never duplicating a rule); the company always from the signed-in user; dependencies to avoid; trade-offs accepted; the commands to run; and a "never" list.
- `spec.md`, one page for the slice (for Ledger Desk, the monthly close plus its two conversations: **telling** it, an expense in a message with a receipt that the worker records, and **asking** it, a financial question answered from the books): the job, the inputs, the tools, the approvals (by signed link and on a screen in Claude or ChatGPT), the outputs, and at least eight failure cases (for Ledger Desk: a duplicate bank line, a refund, a missing receipt, a transaction in another currency, an owner who never answers, the accountant rejecting the close, a crash after posting, two messages at once).
- `docs/architecture.md`: your product mapped onto the four layers of the [Universal AI Application architecture](../docs/universal-ai-application.md#the-architecture), with a table that maps it onto the book's [six layers](../docs/universal-ai-application.md#in-the-books-words-six-layers-three-records): which channels your customers use, what each face does, which tools, skills and rules form the core, how trust is checked on every call, and which accounts hold the data. Mark each part "slice" (built in the MVP) or "later", and name the step that builds it. Name the three records: the KSoR (which of the expert's rules the slice uses), the SSoR (what one case file holds) and the DSoR door (its operations, the checks each passes, which adapter serves the slice, your own Neon store, and which customer systems may come later).
- `docs/sessions/template.md` and `docs/sessions/log.md`: what each AI session starts with and records.

In `venture/docs/`:

- `scope.md`: what the MVP does, what it deliberately does not, and the **evidence rule**: what a user must show (for example, three pilot customers asking unprompted) before something is added.
- `data-permission.md`: what data the slice touches, and a redacted copy of each pilot customer's written permission to use it (or the request you sent, if it is pending).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/diagram-two-faces-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="../assets/diagram-two-faces-light.png">
  <img src="../assets/diagram-two-faces-light.png" alt="Customers reach one product from Claude, ChatGPT and other AI apps through MCP connectors and apps (face 2), or through the standalone AI Worker's WhatsApp and other messaging apps, signed links, email and your own site (face 1). Both faces call one shared core the founder owns: the book's three records (KSoR, the expert's approved rules; SSoR, one case file per matter; DSoR, the governed door to the customer's records), one tool layer, sign-in and tenant module, role contract, Neon with row-level security, Durable Objects, skills, search by meaning, evals and the paid check." width="100%">
</picture>

The two faces sit on four layers you own. Your `architecture.md` fills in this diagram for your own product:

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/diagram-universal-ai-app-architecture-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="../assets/diagram-universal-ai-app-architecture-light.png">
  <img src="../assets/diagram-universal-ai-app-architecture-light.png" alt="The architecture of a Universal AI Application in four layers below the channels. At the top are the channels: Claude, ChatGPT, other MCP apps and plugins, which the host AI apps own, and your own channels: WhatsApp and other messaging apps, signed approval links, email, your site and API, and schedules. Below the ownership line everything is yours. Layer 1, the two faces: the MCP server with tools, resources, MCP App screens, long work and skills over MCP (steps 21 to 23 and 38 to 40), and the standalone AI Worker on Pi Durable with Workflows, Queues and schedules (steps 18, 19 and 29). Layer 2, the product core: one tool layer, skills, the role contract and approvals, memory that remembers but never decides, the screens, the paid check and the model router, and the book's three records: KSoR knows, the expert's approved knowledge in a ksor record, searched with citations or abstention; SSoR tracks, one append-only case file per matter in Neon, with an origin on every claim and each decision recorded before acting; and DSoR acts, the governed door with one port and swappable adapters, such as your own store, QuickBooks or Xero, that checks authority, rules and approval, never blindly retries and keeps the evidence. Layer 3, trust: Better Auth sign-in and roles, the tenant module, row-level security, the audit log, the security review and evals. Layer 4, data and infrastructure: Neon Postgres with pgvector, Durable Objects, Workflows and Queues, Cloudflare Workers, AI Gateway to any model, and Stripe, plus the customer's own systems, such as QuickBooks or Xero, reached only through the DSoR door." width="100%">
</picture>

## Key concepts

- **Complete slice**: One outcome a customer pays for, built end to end, rather than many outcomes built halfway.
- **Architecture decision**: A choice about how the product is built, written down with its reason.
- **Evidence rule**: The user evidence required before something is added to the scope.
- **Failure case**: A situation the product must handle correctly, written before the code.
- **KSoR, SSoR and DSoR**: The book's three governed records: the approved knowledge (knows), the case files (tracks) and the governed door (acts).
- **Governed door (DSoR)**: The only way to the customer's own records. Every action passes identity, authority, rules, approval and evidence, through one port with swappable adapters behind it (your own database, QuickBooks, Xero, a CRM; the DSoR specification calls them connectors), chosen per company.
- **Ownership line**: The boundary in the architecture between what the host AI apps own (the chat, the model) and what you own (everything from the faces down).
- **Session log**: A record of each AI session: the goal, what changed, what was decided.

## Outline

1. One outcome, covered completely
2. The architecture, written down
3. Scope, and the evidence rule
4. The spec and its failure cases
5. Sessions that start from files
6. Permission for the data

## Prerequisites

- [Step 16](../step-16-choose-the-foundation/)

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** This step writes the briefs every later build step uses.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks what you are leaving out, and why. As your **developer**, it completes and checks the architecture you sketched, and writes the scope and the session settings. As your **domain expert**, it checks that the slice is one real piece of work a professional would recognize. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

> 🔁 **Building with Codex?** This step's book lessons are written for Claude Code. [This table](../docs/panaversity-ai-method.md#if-you-build-with-codex) maps each Claude Code setting they use to its Codex equivalent.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 17, and write your "Done when" sentence at the top of `step-17-architecture-scope-and-claude-md/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-17-architecture-scope-and-claude-md/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Choose the slice.** Write three candidate slices yourself first in `NOTES.md`: for each, the outcome a customer pays for and what it leaves out.

```text
Read venture/docs/idea-gate.md, solution-concept.md, review-contract.md and the expert's approved rules in venture/ksor/. Read the three candidate slices in my NOTES.md: each should be one outcome a customer pays for, covered end to end. Don't replace them. For each, tell me what it really includes, what it leaves out, and whether a pilot customer would pay for it alone, and name a fourth candidate only if mine all fail that test. I'll choose, and you log it in venture/docs/decision-log.md with who decided. Don't write files yet.
```

**3. Write the architecture.** Be the architect: before your AI writes anything, sketch `venture/product/docs/architecture.md` yourself from the diagram above, in boxes and arrows: your channels, what each face does, the core, where trust is checked and which accounts hold the data. The patterns in the first prompt are the academy's rails and defaults; the sketch is yours.

```text
Grow venture/product/CLAUDE.md with the architecture for the slice I chose: the patterns (one Durable Object per conversation, one Workflow per business process, Neon with forced row-level security for records, the company always from the signed-in user, side effects saved with api.memo before any outside call, and the book's three records: the KSoR in venture/ksor/ as the only source of the expert's rules, an SSoR case file per matter, and a DSoR governed door: one port in src/dsor/ for the customer's own records, with adapters behind it, through which every action passes identity, authority, rules, approval and evidence, so no tool reads or writes that data except through the door), the dependencies to avoid and why, the trade-offs I accept, the commands, and a "never" list. For each decision, give the reason in one line. Keep it under 120 lines; link to longer docs rather than growing it.
```

Then map it onto the four layers and the book's six:

```text
Read docs/universal-ai-application.md. Read my sketch in venture/product/docs/architecture.md. Don't redraw it: complete it, following the guide's four layers, with a table mapping my product onto the book's six layers (channels, runtime, memory, KSoR, SSoR, DSoR): the channels my customers use (which AI apps, which of my own channels), what each face does, the tools, skills and rules in the core, how trust is checked on every call, and which accounts hold the data. Mark each part "slice" or "later" and name the step that builds it. Flag anything that would put a rule only in one face, a rule anywhere but the KSoR, memory deciding anything, or a customer record only inside a chat. Where you would draw something differently, say why and ask me; I decide. Show me the changes before you write them.
```

**4. Write the scope.**

```text
Draft venture/docs/scope.md: what the MVP does, what it deliberately does not (list at least five tempting features and why each waits), and an evidence rule for adding anything. Then apply the rule to a feature idea of mine: [your idea]. Log the decision in venture/docs/decision-log.md.
```

**5. Write the spec yourself.** Write `venture/product/spec.md` for the slice, with at least eight failure cases, by hand, with your expert for the rules. Then ask Claude only to review it:

```text
Review venture/product/spec.md against book lesson 33.2 and the expert's rules in venture/ksor/knowledge/rules/. List failure cases a real [bookkeeper] would meet that I've missed, and any rule in the spec that contradicts an approved rule or relies on a draft. Don't edit the spec.
```

**6. Sessions and permission.**

```text
Create venture/product/docs/sessions/template.md (what each session reads first, its goal, its "done when", the plan it writes for me to approve before it changes any code, and what it records) and an empty log.md. Then draft venture/docs/data-permission.md: what data the slice touches, why, where it is stored, who can see it and how long it is kept, and a short permission request I can send to pilot customers. Leave space for redacted copies of their replies, and never write a customer's name.
```

**7. Talk it through with your co-founder.** Defend the scope. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
Act as the co-founder who wants more features. Propose three tempting additions to the MVP, and let me defend the scope against each with evidence from our interviews. List any addition I couldn't argue out, as a question for the pilot. Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md.
```

**8. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let Claude improve the work in rounds. Then, in GitHub Desktop, read the whole diff (no secrets, no personal details, no customer data), commit it as `step-17: <what you did>`, tag it `step-17-done` in **History**, and click **Push origin**.

## Testing targets

- The spec has at least eight failure cases, checked by your expert
- One feature refused by the evidence rule, logged with the reason

## Practice questions

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-17.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Eleven questions written like the exam's, each at another startup's moment of decision. The first five are on one shared case: read the case, and look for the fact or the constraint that decides each question. The other six stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 17` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: Medicine that goes back

> Tarek and Mona, a pharmacist, are founders in Mansoura. They build an AI Worker for small pharmacies. Pharmacies send medicine back to three distributors before its date runs out, and get credit for it. One person in each pharmacy does all of this in one long evening a month.
>
> The till program writes a file of the stock every night, and the worker reads it. A return is one parcel to one distributor. The distributor's website accepts or refuses the whole parcel, always within a minute. A refused parcel can be disputed, and that takes weeks.
>
> Each distributor has one return period for all pharmacies. Only the pharmacy in Talkha has a deal of its own: 45 days with one distributor, where everyone else has 90.
>
> **Constraints**
>
> 1. All owners said the same in the interviews. If one distributor is left out, the evening's work stays, and they won't pay.
> 2. The four pilot owners signed a permission for their stock files. The founders may use them for returns and to improve the return rules, until 31 December. Then the files are deleted.

**1.** Which slice should the MVP cover? *Choose one.*

- **A.** A list of medicine to send back, for each of the three distributors
- **B.** The month's returns and new orders, for the largest distributor
- **C.** The month's returns to the largest distributor, up to the credit
- **D.** The month's returns to all three distributors, up to the credit

**2.** The worker now prepares a return for the pharmacy in Talkha. Where should it find the 45 days? *Choose one.*

- **A.** In the KSoR, as a return rule that Mona has approved
- **B.** In the memory that the worker keeps for this pharmacy
- **C.** In that pharmacy's settings in Neon, under its company
- **D.** In the case file of the parcel that it is working on now

**3.** The spec has seven failure cases and needs one more. Which one belongs in it? *Choose one.*

- **A.** Two people in one pharmacy prepare the same return
- **B.** A box is sold after the worker has read the stock
- **C.** A distributor needs a week to accept a parcel
- **D.** A distributor accepts only some boxes of a parcel

**4.** Tarek plans the case files. What should one case file hold? *Choose one.*

- **A.** One parcel, from its first box to its credit
- **B.** One pharmacy, with all returns of the year
- **C.** One box, from the shelf until its credit
- **D.** One month, with a pharmacy's three parcels

**5.** In October, Mona wants to read the pilot's stock files on the production system, to find out why parcels get refused and to draft better rules. What has to happen first? *Choose one.*

- **A.** The end of the pilot, when all the files are complete
- **B.** Nothing more, if her draft rules name no pharmacy
- **C.** A new written permission from each of the owners
- **D.** A set of made-up files, for Mona to read instead

#### Single questions

**6.** In a month, a founder's coding sessions have built three ways to read the customer table. Each one passed its tests. One of them forgets to set the company, and the database refused its query yesterday. The founder starts two or three new sessions every day. What should happen first? *Choose one.*

- **A.** Write a test for each of the three ways to read the table
- **B.** Choose one way, and write it in `CLAUDE.md`
- **C.** Give the sessions a larger model, which makes fewer mistakes
- **D.** Repair the way that forgets the company, and keep all three

**7.** A scope document says: "We add something when three pilot customers ask for it without a question from us." This week, one pilot wrote that they need an export for their tax adviser. The founder then asked two others if they would like one, and both said yes. The agent needs an hour for it. What should the founder do? *Choose one.*

- **A.** Build it, as three pilot customers want it now
- **B.** Build it, as an hour of the agent costs very little
- **C.** Log one request, and wait for others to ask
- **D.** Change the rule, so that small things need one request

**8.** A startup checks building permits. Half of its customers will work with it inside Claude and ChatGPT, and half in the startup's own chat channel. A customer often begins in one and goes on in the other. Which TWO decisions fit this product? *Choose two.*

- **A.** Both ways in call the same tools and rules, written once
- **B.** Each AI app gets its own copy of the rules, tuned to its model
- **C.** Each customer's cases are kept in the startup's own database
- **D.** Each case is kept in the chat where the customer began it

**9.** A startup's worker checks shipping papers, in its own web chat and inside ChatGPT. A large customer wants one promise about the ChatGPT side in the contract. Which one can the startup give? *Choose one.*

- **A.** The same rule checks each paper as in the web chat
- **B.** ChatGPT calls our tool for each question about shipping
- **C.** The model that reads the answers stays the same all year
- **D.** The chats of the customer's staff are deleted after 30 days

**10.** A worker for small hotels changes bookings only through its governed door (DSoR). Now it gets a new tool that shows a day's guest list. All the guests are in Neon today. From June, half of the customers will keep theirs in a hotel program. How should the tool read the list? *Choose one.*

- **A.** Straight from Neon, as reading changes nothing
- **B.** From the case file, which names each guest
- **C.** Through the door's port, like the bookings
- **D.** From a copy that a job makes in Neon each night

**11.** Exhibit: one row from the architecture decisions in a founder's `CLAUDE.md`.

| Decision | Reason | Trade-off accepted |
| --- | --- | --- |
| Money is kept as exact decimals | | |

Yesterday a coding session proposed ordinary numbers, because the code would get shorter. It was the third session to do so, and each time the founder had to remember why not. What should the founder add to this row? *Choose one.*

- **A.** The date, and the session in which it was decided
- **B.** The cents that got lost, and the longer code
- **C.** The word "never", in capitals and at the start
- **D.** The files in which the product works with money

### Answers

<details>
<summary>Open the answers only after you have answered all eleven</summary>

**1. D.** Owners pay for an evening without this work, and that needs all three distributors (constraint 1). The slice is complete when the credit arrives. (A) helps with all three, but the owner still does the forms and the parcels. (B) goes further with one distributor, and the evening's work for the other two stays. (C) is how a first slice usually gets small, and it is complete from end to end. But owners have said that they won't pay for it. *Domain 4, Building Universal AI Applications (4.3 Foundation, Architecture and Scope on the Reference Stack).* Re-read: [Key concepts](#key-concepts)

**2. C.** The KSoR is the product's own knowledge, the same for every company. A deal of one pharmacy belongs with that company's settings. (A) is the place for the 90 days, which hold for all. There, the 45 days would be a rule for pharmacies that have no such deal. (B) helps the worker to know where to look, but memory never decides. (D) tells the story of one parcel, and the next parcel needs the number too. *Domain 4, Building Universal AI Applications (4.6 The Three Governed Records).* Re-read: [Key concepts](#key-concepts)

**3. B.** The stock file is written only at night, so by the afternoon it can show a box that is gone. The form would then promise too much. (A) is a classic failure, but in these pharmacies one person does all the returns. (C) needs a distributor that answers by hand. These websites answer within a minute. (D) can't happen here, because a parcel is accepted or refused as a whole. *Domain 1, The AI-Native Founder's Toolkit (1.2 Directing Code You Did Not Write).* Re-read: [Key concepts](#key-concepts)

**4. A.** A case file holds one matter, a piece of work carried to its end. Each parcel is accepted, refused or disputed on its own. (B) never comes to an end, and mixes many returns in one story. (C) splits a parcel that the distributor always judges as a whole. (D) suits work that is closed once for the whole month. Here one parcel may be credited while another is disputed for weeks. *Domain 4, Building Universal AI Applications (4.6 The Three Governed Records).* Re-read: [What you will build](#what-you-will-build)

**5. B.** The signed permission already names this purpose and the founders, and it holds until 31 December (constraint 2). Only general rules leave the files. (A) comes too late, because the files are deleted at the end of December. (C) is right when the data gets a new purpose. This purpose is in the text that the owners signed. (D) is right for tests, but made-up files can't show why real parcels were refused. *Domain 5, Trust: Security, Compliance and Honest Evidence (5.3 Real People, Privacy and Honest Evidence).* Re-read: [What you will build](#what-you-will-build)

**6. B.** Every new session reads the written decision, so there is one way to get right and no fourth one. The other two ways then move to it. (A) would find this fault, but the next session can still add a way of its own. (C) doesn't help, because a new session doesn't know what the earlier ones chose. (D) closes today's hole, and is enough when no more code is coming. Here new sessions start every day. *Domain 4, Building Universal AI Applications (4.3 Foundation, Architecture and Scope on the Reference Stack).* Re-read: [Key concepts](#key-concepts)

**7. C.** Only one customer has asked. The other two answered a question from the founder, and the rule was written for exactly this case. (A) is right when all three had written on their own. (B) forgets that every export has to be tested and kept working. (D) moves the rule because of the first wish that doesn't meet it. *Domain 4, Building Universal AI Applications (4.3 Foundation, Architecture and Scope on the Reference Stack).* Re-read: [Key concepts](#key-concepts)

**8. A, C.** With one set of tools and rules, a permit gets the same answer in both places. With the cases in the startup's own database, a customer can go on anywhere. (B) can make each app a little better, but the copies soon differ, and the same permit gets two answers. (D) is enough for a tool that people use in one place only. Here the second place would know nothing about the case. *Domain 4, Building Universal AI Applications (4.1 The Universal AI Application).* Re-read: [Key concepts](#key-concepts)

**9. A.** The rules run in the startup's own code, whichever way a paper comes in. (B) depends on the model in ChatGPT, which chooses the tools. A good tool description helps, but it is no guarantee. (C) is for the owner of the AI app to decide. (D) can be promised for the startup's own web chat. The chats in ChatGPT belong to the other side of the line. *Domain 4, Building Universal AI Applications (4.1 The Universal AI Application).* Re-read: [Key concepts](#key-concepts)

**10. C.** The port stays the same, and an adapter for each customer finds the guests. The door also checks who may see them. (A) is short and quick, and works until June. Then half of the hotels would see an empty list. (B) tells the story of one matter, and not who sleeps in the hotel today. (D) shows yesterday's list, and guests come and go all day. *Domain 4, Building Universal AI Applications (4.6 The Three Governed Records).* Re-read: [Key concepts](#key-concepts)

**11. B.** The lost cents are the reason, and the longer code is the price that the founder accepted. A session that reads both knows that its argument was already weighed. (A) helps to find the old talk, but the next session still doesn't see why. (C) makes the rule louder. A session with an argument that sounds good would raise it again. (D) helps when somebody changes the code for money, but it gives no reason to keep the rule. *Domain 4, Building Universal AI Applications (4.3 Foundation, Architecture and Scope on the Reference Stack).* Re-read: [Key concepts](#key-concepts)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-17-architecture-scope-and-claude-md/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] `venture/product/CLAUDE.md` records the architecture decisions with their reasons
- [ ] `docs/architecture.md` maps the product onto the four layers and the book's six, with both faces calling one core and each part marked slice or later
- [ ] The architecture names the three records: the KSoR rules the slice uses, what a case file (SSoR) holds, and the DSoR door's operations, checks, adapter for the slice and the customer systems that could replace it later
- [ ] `scope.md` says what the MVP does and doesn't, with an evidence rule
- [ ] One feature idea was refused because the scope's evidence rule was not met, with the reason in the decision log
- [ ] `spec.md` has at least eight failure cases, written before any product code
- [ ] `data-permission.md` lists the data the slice touches, with pilot customers' written permission (redacted) or the pending requests
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** this step's main decision is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the step's main decision is yours, made before your AI argued the other side
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-17-done` and pushed

## References

- [33.2 Write the spec](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/building-a-durable-ai-worker/write-the-spec/)
- [*The Founder's Playbook*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup)

---

← [Step 16: Choose the Foundation](../step-16-choose-the-foundation/) · [Roadmap](../README.md#roadmap) · [Step 18: Build the Durable Worker](../step-18-build-the-durable-worker/) →
