# PCSF-F Exam Guide: Panaversity Certified Startup Founders Fundamentals

**Version 1.3, December 2026.** Version 1.3 adds Domain 9, Ambient Workers and Model Independence, with 20 questions and ten objectives (9.1 to 9.10) practised in the academy's [Part II](https://github.com/panaversity/learn-ambient-ai-workers), the bootcamp on ambient AI Workers. The exam grows to 125 questions in 210 minutes; Domains 1 to 8 keep their 105 questions, and the pass mark stays at 72 percent (90 of 125). This is the study guide for the PCSF-F exam, written in the shape of Anthropic's official Claude certification exam guides: who the exam is for, what it covers and in what proportion, the kinds of question it asks, sample questions with explanations, how it is scored and how to prepare. Panaversity owns this exam and this blueprint. Where a detail of delivery isn't settled yet, this guide says so rather than guessing.

PCSF-F is Panaversity's own exam. There is no Claude certification for founding an AI-native company, so Panaversity wrote one. It stands alone: it has **no prerequisite**, and you don't need any other Panaversity or Claude certification to sit it. [The AI-Native Founders Academy](../README.md), a structured venture-building academy for the AI Worker economy, is the recommended preparation for Domains 1 to 8, and its Part II, [Build Serverless Ambient AI Workers: Keep the Worker, Change the Model](https://github.com/panaversity/learn-ambient-ai-workers), for Domain 9. Every objective below names the steps that practise it.

PCSF-F is the first of two levels. The second, **PCSF-P (Panaversity Certified Startup Founders Professional)**, certifies building ambient AI Workers from shared bricks that run on more than one runtime, proving them with evals and handing them over to a client; the academy's Part III, [Build Composable AI Workers: Run Anywhere, Connect to Anyone (The AI-Native Founders Academy Part III)](https://github.com/panaversity/learn-composable-ai-workers), prepares you for it, and its [PCSF-P exam guide](https://github.com/panaversity/learn-composable-ai-workers/blob/main/docs/pcsf-p-exam-guide.md) is its blueprint. PCSF-F is recommended before PCSF-P, but not required. After PCSF-P, the academy's Part IV, [Build Physical AI Workers Ready for the Model Hardware Standard: AI-Native Factories, Robots and Humanoids in 2027 and Beyond (The AI-Native Founders Academy Part IV)](https://github.com/panaversity/learn-physical-ai), prepares you for a separate exam, **PCPAI-F (Panaversity Certified Physical AI: Foundations)**.

## Contents

1. [The exam at a glance](#1-the-exam-at-a-glance)
2. [Who the exam is for](#2-who-the-exam-is-for)
3. [What the exam covers](#3-what-the-exam-covers)
4. [Domains and objectives](#4-domains-and-objectives)
5. [What is not on the exam](#5-what-is-not-on-the-exam)
6. [Question types](#6-question-types)
7. [Sample questions](#7-sample-questions)
8. [Scoring and results](#8-scoring-and-results)
9. [How to prepare](#9-how-to-prepare)
10. [Registration, exam day and retakes](#10-registration-exam-day-and-retakes)
11. [About this guide](#11-about-this-guide)

## 1. The exam at a glance

| | |
| --- | --- |
| **Name** | Panaversity Certified Startup Founders Fundamentals (PCSF-F), version 1.3 |
| **Owner** | Panaversity |
| **Questions** | 125, all scored |
| **Time** | 210 minutes (about 1 minute 41 seconds per question) |
| **Question types** | Scenario multiple choice (choose one), scenario multiple response (choose two), exhibit, calculation and sequence questions ([section 6](#6-question-types)) |
| **Domains** | Nine, weighted by item count, with the most questions on Domain 4, Building Universal AI Applications, and then Domain 9, Ambient Workers and Model Independence ([section 3](#3-what-the-exam-covers)) |
| **Prerequisite** | None. The exam stands alone |
| **Pass mark** | 72 percent: 90 of 125 questions right |
| **Results** | Pass or fail, your overall percentage and your percentage in each domain |
| **Materials** | Closed book: no notes, no AI tools, no other browser tabs. A basic on-screen calculator is provided |
| **Language** | English, in plain words, with every specialist term used as the academy defines it |

## 2. Who the exam is for

PCSF-F certifies that a candidate can take an AI-native startup through its four stages, **Idea, MVP, Launch and Scale**, building its product as a **Universal AI Application** and deciding at each gate from evidence. The target candidate:

- has worked through a real venture, or the academy's default venture, from a tested problem to paying (or signed) customers, with an AI teammate (Claude Code (or Codex)) as co-founder, developer and domain expert;
- can build and explain a Universal AI Application on the academy's reference stack (Cloudflare Workers, Durable Objects with Pi Durable, Workflows, Queues and Cron Triggers, Neon Postgres with row-level security and pgvector, Better Auth, an MCP server with MCP Apps, and AI Gateway), including the three governed records (KSoR, SSoR and DSoR), and judge whether someone else's design is safe for many customer companies;
- can read a pilot's numbers, a contribution statement or a channel experiment, and say what decision they support;
- can make its AI Worker ambient: standing duties, triggers that act once per event, interruptions only when they matter, approvals bound to the exact revision, and a model provider that can change without changing the worker;
- can tell evidence from a compliment, a rail from a design choice, and a moat from a feature list.

The exam is written for founders and for Forward Deployed Engineers who build AI Workers for clients. It tests judgment, not memory: most questions describe another startup at a moment of decision and ask what a careful founder does next.

**The three questions.** The whole exam rests on the academy's [three questions](../README.md#three-questions-one-academy): **what to build** (a Universal AI Application), **how to build it** (durable AI Workers, MCP Apps and the three governed systems of record) and **how to enter a market incumbents own** (the PPP strategy, the Piggyback Protocol Pivot). Domain 4, the largest domain, and Domain 9 test the first two directly, Domain 3 tests the third, and every domain tests the entrepreneurship that runs through all three.

## 3. What the exam covers

| Domain | Questions | Weight | Academy steps |
| --- | --- | --- | --- |
| 1. The AI-Native Founder's Toolkit | 7 | 6% | 1 to 6, 13 |
| 2. Idea Validation and Customer Discovery | 12 | 10% | 7 to 12, 14, 15 |
| 3. Market Entry and Defensibility | 7 | 6% | 7, 41, 45 |
| 4. Building Universal AI Applications | 52 | 41% | 2, 4, 5, 16 to 23, 28 to 32, 34, 35, 38 to 40, 43, 44 |
| 5. Trust: Security, Compliance and Honest Evidence | 8 | 6% | 11, 12, 24, 26, 31, 33, 47, 50 |
| 6. Product-Market Fit | 6 | 5% | 25 to 27 |
| 7. Unit Economics, Pricing and Growth | 9 | 7% | 13, 36, 37, 41, 48 to 50 |
| 8. Scaling a Company That Runs Without Its Founder | 4 | 3% | 42, 46 |
| 9. Ambient Workers and Model Independence | 20 | 16% | Part II: 0 to 19 |
| **Total** | **125** | **100%** | |

Steps for Domains 1 to 8 are this academy's; steps for Domain 9 are its [Part II](https://github.com/panaversity/learn-ambient-ai-workers)'s.

**Why Domain 4 is the largest domain.** An AI-native founder builds the product with an AI teammate, so a PCSF-F holder must know how a Universal AI Application is built, not only how a company is run: which part of the reference stack does which job, why, and what goes wrong when it is used badly. Domain 4 is also where the academy spends most of its build steps. Domain 9 comes next: an AI Worker that acts on its own, keeps a business's commitments and can change model provider is what the academy's Part II builds, and it is the same product, carried one stage further. The other seven domains share the rest, with idea validation and unit economics carrying the most of it. At 125 questions, every domain gets enough questions to test it in depth: even the smallest has four, and every objective at least two. Every one of the 44 objectives below appears on every form of the exam at least once.

## 4. Domains and objectives

Each objective lists what a candidate should be able to do. The steps in brackets practise it: the academy's steps for Domains 1 to 8, and Part II's steps for Domain 9.

### Domain 1. The AI-Native Founder's Toolkit (6%, 7 questions)

**1.1 Working with an AI Teammate Under Human Control** (steps 1, 3, 4)
- Set up a workspace where an AI coding agent (Claude Code (or Codex)) proposes and a person reviews, commits and pushes
- Give the agent least access: what it may run alone, what needs approval, what it never does, and why a rule in an instruction file is not a permission
- Use standing instructions (`CLAUDE.md`, `AGENTS.md`), skills, hooks and permission settings for what each is for
- Improve work in graded rounds (the Dr. Gilsdorf method) and use a second AI for an independent review

**1.2 Directing Code You Did Not Write** (steps 3, 16 to 24)
- Write a spec and failure tests before the code, and keep the agent from changing the tests to pass
- Review the agent's code against the spec with a checklist, and read a failing test's output

**1.3 Measuring and Costing an AI Worker** (steps 2, 6, 13)
- Build a golden set with held-out cases; check with code first and a model judge only where code can't
- Work out the cost of a call and of a job from tokens and prices, and compare models on quality and cost together

### Domain 2. Idea Validation and Customer Discovery (10%, 12 questions)

**2.1 Vertical, Beachhead and Business Model** (step 7)
- Tell a body of work from an industry, and screen a vertical with evidence
- Choose a beachhead you can reach and win, and decide between selling finished work and selling software

**2.2 The Founding Pair and the Expert's Judgment** (step 8)
- Split ownership between the domain expert and the AI builder, and agree how disagreements are settled
- Capture the expert's judgment as rules with examples and sources, approved by the expert, and a review contract

**2.3 Problem Hypotheses and Markets** (steps 9, 10)
- Write a problem hypothesis that can be proved wrong, its riskiest assumptions and its kill criteria
- Map competitors in tiers, including non-software alternatives, and size a market bottom-up with stated assumptions

**2.4 Customer Discovery and Prototypes** (steps 11, 12, 14)
- Ask about past behaviour, not future intentions; spot leading and future-facing questions
- Synthesize evidence for and against with equal care, and use a prototype as a prop that records behaviour, not opinion

**2.5 Gate Decisions from Evidence** (step 15)
- Separate signals (someone acted) from compliments, and decide proceed, pivot, start as a service first or park
- Recognize that an honest exit argued from evidence is a good outcome

### Domain 3. Market Entry and Defensibility (6%, 7 questions)

**3.1 Market Entry with the PPP Strategy** (steps 7, 41, 45)
- Explain the three moves (piggyback on platforms customers use, standardize behind one protocol, pivot to independence on evidence) and the expert-in-the-middle
- Choose piggyback first or native first from a market's API maturity, marketplaces, fragmentation and AI applicability, and set pivot triggers as measures with thresholds

**3.2 The Moat** (step 45)
- Tell a moat (expert judgment on hard cases, corrections from real work, customers' own work built on you) from a feature list
- Read an integration audit and an edge-case suite as evidence of switching cost

### Domain 4. Building Universal AI Applications (41%, 52 questions)

This domain names the academy's reference stack. Questions ask what each part is for and what goes wrong when it is misused, never for a version number, a command's flags or where a button sits.

**4.1 The Universal AI Application** (steps 17, 21, 40, 51)
- Explain one product with two faces (a standalone AI Worker and MCP Apps inside Claude, ChatGPT and other AI apps) on one core the founder owns
- Place the ownership line, and apply the five tests: works where customers work, works on its own, one core, you own it, safe in every channel

**4.2 How AI Workers, Skills and MCP Work** (steps 2, 4, 21)
- Explain models, tokens, tools, stop reasons, the agent loop, turn and dollar caps, and traces
- Explain how an Agent Skill loads (description first, the rest on demand) and why most skill failures are description failures
- Explain what an MCP server offers (tools, resources, prompts) and why one server reaches several AI apps

**4.3 Foundation, Architecture and Scope on the Reference Stack** (steps 5, 16, 17, 28, 31)
- Say which part of the stack does which job: Cloudflare Workers for code that keeps nothing in memory between requests, Durable Objects for per-key state, Workflows, Queues and Cron Triggers for background work, Neon for business records, R2 for files, Workers AI and AI Gateway for models, Better Auth for sign-in
- Choose a foundation for AI Workers with numbers (Pi Durable against the OpenAI Agents SDK and Claude Managed Agents), pin its versions, and separate a reference stack from a production stack
- Keep secrets in `.dev.vars` and Worker secrets (`cf workers secrets update`), never in the repo; define a complete slice and write architecture decisions where every coding session reads them

**4.4 Durable Workers on Pi Durable and Durable Objects** (steps 16, 18)
- Run each conversation's worker in its own Durable Object, named from the verified company, so no two share state and messages are handled one at a time
- Make side effects replay-safe with an idempotency key saved by `api.memo()` before the outside call; resume after a crash or eviction without repeating finished steps
- Wait for people at no cost with hibernation and a signed, expiring approval link

**4.5 Business Processes on Workflows, Queues and Cron Triggers** (steps 19, 42)
- Choose the right primitive: a Workflow for one job with ordered steps and long waits, a Queue for many independent pieces of work, a Cron Trigger to start work on a schedule
- Start a Workflow with a stable ID built from the company and period, wait with `step.waitForEvent`, write events to an outbox in the same Neon transaction as the change, and accept each event once
- Hold a worker's budget, locks and stop switch in a coordinator Durable Object

**4.6 The Three Governed Records** (steps 8, 17 to 19, 32, 45)
- Say which record knows (KSoR: the expert's approved knowledge), which tracks (SSoR: an append-only case file per matter) and which acts (DSoR: the governed door to the customer's records)
- Judge a design against their rules: only approved knowledge reaches the worker, corrections supersede rather than overwrite, every action passes identity, authority and rules and keeps its evidence, and an unknown outcome is reconciled, never guessed

**4.7 Multi-Tenant Data on Neon and Better Auth** (steps 5, 20, 30)
- Sign people in with Better Auth and its organization plugin (companies, members, roles and invitations), and resolve the user, company and role once per request in one tenant module
- Take the company from the signed-in user or the assignment, never from input, a document or the model; enforce it with forced row-level security on Neon, the company set per transaction with `set_config`, through a role that can't bypass the policies
- Prove isolation in every store (rows, Durable Objects, Workflows, R2, caches, logs) with a cross-tenant suite, and delete one customer's data with a lineage record and an honest statement of limits

**4.8 The Product as an MCP Connector** (step 21)
- Serve a stateless MCP server at `/mcp` in the same Worker with Cloudflare's `createMcpHandler`, from the same tool definitions the worker uses
- Design tools for the model: clear names, descriptions that say when to use them, tight schemas, honest annotations and errors that say what to do next
- Sign people in with OAuth through Better Auth so every call carries the person, the company and the role

**4.9 MCP Apps and Generative UI** (steps 22, 38)
- Return interactive screens from tools with `@modelcontextprotocol/ext-apps`, with a text answer behind each, every click checked on the server, and a small payload
- Let the model choose a layout from approved parts while the server decides the data and the permissions

**4.10 Long Work and Confirmations in the Chat** (step 23)
- Turn long work into tasks backed by a Workflow, with a handle and status, and send company-scoped events through a Queue
- Confirm irreversible actions with elicitation, a sealed request state bound to the person and the arguments, and a two-call fallback; re-check authority when the action runs

**4.11 Search with pgvector, Skills over MCP and Distribution** (steps 32, 39, 40)
- Search by meaning with pgvector on Neon and `bge-m3` embeddings on Workers AI, under the same tenant rules, combined with word search, citing the source or abstaining, measured by a fixed question set in CI
- Ship shared and per-company skills over MCP with private caching and approval, and prepare plugins, directory listings and direct installation as separate deliverables

**4.12 Running Workers as a Platform with AI Gateway** (steps 29, 31)
- Run a control plane with versioned worker definitions, and enforce role contracts in code
- Route every model call through AI Gateway by activity and data class, with fallbacks that never send data to a model not allowed for it, and caching that never crosses companies
- Choose a model, including an open-weight model on Workers AI, by cost per successful job, not by price per token
- Keep personal data out of model calls, logs and eval sets that don't need it, with an open-weight privacy filter run beside the Worker, measured on your own field's text, and failing closed

**4.13 Improving the Worker Safely** (steps 43, 44)
- Keep experience records and memory with provenance on your own platform; let dreaming propose candidates only
- Release lessons through an evaluation gate, a canary and a rollback, within a learning budget; turn repeated reasoning into typed tools

**4.14 Production Readiness and Release Gates** (steps 28, 34, 35)
- Triage technical debt, and block changes with checks
- Gate releases on evals across every AI app you sell through; load-test, set service levels, alert on symptoms, and prove restores

### Domain 5. Trust: Security, Compliance and Honest Evidence (6%, 8 questions)

**5.1 Security Review and Threats** (step 24)
- Write a threat model; treat text from documents and records as data, never as instructions (prompt injection)
- Apply least privilege and fail closed; fix findings with tests or accept them in writing with a date; know an AI scan is a first pass, not a review

**5.2 Compliance and Enterprise Readiness** (steps 31, 33, 47)
- Map controls a buyer's framework expects, keep audit logs, access reviews, retention rules and a subprocessor list that includes model providers, and never claim a certification you don't hold
- Prepare for procurement: gap analysis, single sign-on, service levels backed by measurements, support, a sandbox tenant

**5.3 Real People, Privacy and Honest Evidence** (steps 11, 12, 26, 31, 50)
- Ask consent, anonymize notes, keep personal details and customer data out of the repo, and test with synthetic data
- Never fabricate an interview, a user, a letter of intent or a payment, and support every claim with evidence

### Domain 6. Product-Market Fit (5%, 6 questions)

**6.1 Measures Before Launch** (step 25)
- Set activation, retention, revenue and referral targets before launch, and name the false positives
- Track one correlation ID per job and a verified autonomy rate

**6.2 Pilots and the Product-Market Fit Verdict** (steps 26, 27)
- Run a pilot with a named sponsor and a contract of success, and iterate in logged cycles
- Read the verdict honestly: sample size, the effort test, no moving the goalposts; decide launch, adjust, pivot or go back

### Domain 7. Unit Economics, Pricing and Growth (7%, 9 questions)

**7.1 Pricing per Result and Getting Paid** (steps 13, 37)
- Price per accepted result from a cost model and what buyers spend today; find the most sensitive line
- Check payment on the server on every call, meter from usage, handle credits, and keep payment outside the AI

**7.2 Unit Economics** (step 36)
- Compute Contribution I and II, a price floor, CAC, LTV and payback from real data

**7.3 Channels and Go-to-Market** (steps 41, 48)
- Run one channel as measured experiments with a written hypothesis; compute CAC by channel and read a funnel
- Expand to a segment only with its proof, message and numbers, with a person approving messages to real people

**7.4 The Financial Model and the Company Story** (steps 49, 50, 51)
- Model break-even, runway and build or rent, and choose between bootstrapping and raising
- Tell the story from evidence: a case study with permission, a memo with every claim linked, a data room

### Domain 8. Scaling a Company That Runs Without Its Founder (3%, 4 questions)

**8.1 The Founder Bottleneck and Operations on Workers** (steps 42, 46)
- Sort work into automate, delegate and founder-only, and run the cadence, minimum spec, bug triage and a weekly metrics brief on a schedule
- Run the startup's own operations as workers of its own company on its platform, with role contracts and escalation paths to a covered role, and prove it with a week away

### Domain 9. Ambient Workers and Model Independence (16%, 20 questions)

Practised in the academy's [Part II](https://github.com/panaversity/learn-ambient-ai-workers), on Ledger Desk's bookkeeping worker and its reference day.

**9.1 Reading the Always-On Market** (Part II steps 0, 1, 17)
- Say what proactive assistants such as Claude Duet and OpenAI Dots do, from dated first-party sources, and which of their functions a domain worker builds and which it leaves as named gaps
- Tell a documented or third-party claim from a measured result, and argue a domain worker's case from its record and evidence, not from claims about the labs

**9.2 Keeping Commitments in the Business Record** (Part II steps 1, 4, 9)
- Keep tasks, revisions, promises and decisions in the business record, outside any runtime's session, so a restart, a runtime change or a model change loses nothing
- Compute dates and money in code from the record, trace every figure to a source, and show conflicts to a person instead of choosing between them

**9.3 Standing Duties and Once-Per-Event Triggers** (Part II steps 5, 6)
- Turn an owner's instruction into a versioned duty (owner, scope, sources, triggers, deadline, quiet hours, approvals, stop condition, target maturity), read back and confirmed
- Act once per event and once per intended action, with event and action keys, on at-least-once delivery, schedules in the owner's time zone, and waits that time out by the duty's rule

**9.4 Interrupting Only When It Matters** (Part II steps 7, 9)
- Write interruption rules as data on the duty, applied by code after the model classifies, with quiet hours that only the urgent class may break
- Measure alert precision and recall on labelled events, with counts, and judge each duty's maturity level from evidence, while permission to act stays with the owner

**9.5 The Inbox and Approval Bound to a Revision** (Part II steps 8, 9, 11)
- Bring each decision to one inbox item that opens to its task, the same in every client, with each role shown only what it may do
- Bind every approval to the hash of the exact revision and its sources, refuse stale or out-of-scope approvals, keep standing grants narrow and owner-given, and treat corrections as scoped preferences, never permissions

**9.6 Surviving Hostile Input, Interruptions and Other Tenants** (Part II steps 4, 12, 13)
- Treat every email, document and message as data that never changes rules, payees or grants; re-check authority before each action, and record an uncertain result as unknown
- Keep each tenant's data, keys, caches, budgets and logs apart, with the tenant taken from verified sign-in

**9.7 Switching Providers Without Changing the Worker** (Part II steps 3, 15, 19)
- Keep every provider behind one model port with a catalog of pinned models, applying policy first, so a prohibited provider receives zero bytes, retries and failovers included
- Continue a run on another provider from the record and a checkpoint alone, and prove provider independence and runtime independence as separate claims

**9.8 Choosing Models on Evidence** (Part II steps 3, 16)
- Qualify models per duty on its floors and pass^k, then route on cost per accepted task, with latency checked against the duty's deadlines
- Promote and restore routes by rules written before the results, on a holdout out of reach of tuning and the coding agent, and re-run the league after any change

**9.9 Benchmarking and Pricing Honestly** (Part II steps 2, 17, 18, 19)
- Compare with a reference product on matched, blind-scored cases, labelling every figure measured, documented or unavailable, with its date
- Price the workload from dated costs at 1x, 3x and 10x, with contribution and an allowance that defers non-urgent work but still handles urgent events, and write a pilot's rules before it starts

**9.10 Giving the Worker Its Own Identity, Browser and Computer** (Part II steps 10, 13, 14)
- Give the worker its own principal and address per company, never a person's mailbox or session; keep its keys in a vault out of every model input, trace and log; record every action as the worker's; and check spending limits before it spends
- Fence its own browser and computer in code: an allow-list in the browser session, page text and sandbox outputs treated as untrusted, a submit approved like a payment, a person's take-over handed back before the work continues, no network and no keys in the sandbox, and machines that start for a duty and keep their files, not their processes

## 5. What is not on the exam

- **The law of any one country.** Company registration, tax, employment and data-protection rules differ by country. The exam asks when to get a qualified local adviser, not what a particular law says.
- **Fundraising mechanics.** Term sheets, valuation methods and securities rules are out of scope. Step 49 teaches the cap table and dilution for your own decision, but Domain 7 asks only whether to bootstrap or raise, from the numbers.
- **Product screens, versions and command syntax.** Domain 4 names the reference stack (Cloudflare, Pi Durable, Neon, Better Auth, MCP), but no question depends on where a button sits in Claude, ChatGPT, Claude Code, Codex, Cloudflare, Neon, Stripe or GitHub Desktop, on a version number, or on a command's flags. Questions test what each part is for and how it fails, which holds across versions.
- **Any one vendor's product.** Domain 9 names Claude Duet and OpenAI Dots as reference products. Questions test how to compare with them honestly, not their screens, plans or prices, which change often.
- **Writing code.** You read situations, logs, settings and short excerpts (a policy, a function call, a tool's annotations), never write code. Reading TypeScript and SQL helps; writing it isn't tested.
- **Valuations and unicorns.** The one-person unicorn is a direction the academy points to, never an exam answer.

## 6. Question types

Every question is worth one point. There is no penalty for a wrong answer, so answer every question.

| Type | What it looks like | Share of the exam |
| --- | --- | --- |
| **Scenario, choose one** | A short situation at another startup, a question and four options; one is best | About 97 questions |
| **Scenario, choose two** | The same, but two options are right; you score only if both of your choices are right | About 5 questions |
| **Exhibit** | A short table, log, memo excerpt or interview note, then a question about it (choose one or two) | About 11 questions |
| **Calculation** | A small set of numbers (prices, costs, customers, months) and a question whose options are values; use the calculator | About 8 questions |
| **Sequence** | Four or five actions, and options giving them in different orders; choose the right order | About 4 questions |

Several questions may share one longer case. Read the case and its constraints once, then look in it for the fact that decides each question. About half of the academy's practice questions and mocks are written this way ([how to answer them](https://agentfactory.panaversity.org/appendices/exams/case-based-questions/)).

Most wrong options are things a busy founder might really do: ship the feature, trust the model's word, round the number up, ask a friend. The right answer is usually the one that gets evidence before deciding, fixes the cause in the right layer, keeps a person accountable where it matters, and costs the least to undo.

## 7. Sample questions

These seven show each question type. They are not on the exam, and the academy's practice questions and mock exams don't repeat them.

**S1. (Scenario, choose one)** A founder building a worker that drafts insurance claim summaries has run fourteen customer interviews. Eleven owners said they would "definitely use" an AI that writes the summaries. None has agreed to a pilot, and none could say what they pay for summaries today. What should the founder do before building the MVP? *Choose one.*

- **A.** Start the MVP, since eleven of fourteen is a strong majority for a problem this common.
- **B.** Ask each interviewee for a commitment that costs them something, such as a pilot with their own files, and find what they spend today.
- **C.** Run a survey of two hundred owners to confirm that the 79 percent figure holds in a larger sample.
- **D.** Build a polished demo first, because people commit more readily when they can see the product working.

**S2. (Scenario, choose two)** A startup's MCP connector, a Cloudflare Worker with its records in Neon, serves many clinics. Its `book_appointment` tool takes a `clinic_id` argument so the model can book for the right clinic. Which two changes make the connector safe for every clinic? *Choose two.*

- **A.** Remove `clinic_id` from the tool's input and take the clinic from the signed-in user's token on every call.
- **B.** Add a line to the tool description telling the model to use only the clinic the user belongs to.
- **C.** Force row-level security on the bookings table in Neon, with the clinic set per transaction with `set_config` from the token.
- **D.** Log every `clinic_id` the model sends, and review the log each week for bookings at the wrong clinic.

**S3. (Exhibit)** A founder's pilot report shows:

| Week | Active companies | Jobs accepted without correction | Jobs corrected |
| --- | --- | --- | --- |
| 1 | 4 | 20 | 30 |
| 4 | 4 | 66 | 22 |

What does the exhibit show about the worker? *Choose one.*

- **A.** Its verified autonomy rate rose from 40 percent to 75 percent while the same four companies stayed active.
- **B.** Its verified autonomy rate rose from 20 percent to 66 percent, so the pilot has shown product-market fit.
- **C.** Corrections fell by eight a week, so the worker no longer needs a person to review its work.
- **D.** Retention fell, because accepted jobs grew faster than the number of active companies.

**S4. (Calculation)** A worker that closes a month's books earns $90 per accepted close. Each close costs $6 in model calls and runtime and 30 minutes of an accountant's review at $40 an hour. What is Contribution I per close? *Choose one.*

- **A.** $44
- **B.** $64
- **C.** $70
- **D.** $84

**S5. (Sequence)** A founder must release a lesson the worker's dreaming proposed. Put these in the right order: (1) roll out to all assignments; (2) pass the evaluation gate on held-out cases; (3) try the release on about one assignment in ten; (4) freeze it as an immutable release with a manifest. *Choose one.*

- **A.** 2, 4, 3, 1
- **B.** 4, 2, 3, 1
- **C.** 2, 3, 4, 1
- **D.** 3, 2, 4, 1

**S6. (Scenario, choose one)** A startup wants to sell to accountants who all run one of three accounting systems, each with a stable API and a busy app marketplace. Its records today are a native database it built for two pilots. Under the PPP strategy, what is the best next move? *Choose one.*

- **A.** Ask every new customer to move their books into the startup's own database, so it owns the records from day one.
- **B.** Build a separate product for each accounting system, so each one fits its marketplace's look and rules exactly.
- **C.** Put one port in front of the records with an adapter per accounting system, held to one contract test suite, and list in their marketplaces.
- **D.** Wait until the startup has enough customers to negotiate a partnership with the largest of the three vendors.

**S7. (Scenario, choose one)** An owner's ambient worker has a duty to warn her when payroll is at risk. Over a labelled month it sent 30 alerts; 12 were about material events, and it missed none of the 12 material events. She has started ignoring its alerts. What should change? *Choose one.*

- **A.** Nothing: it missed no material event, which is the result that matters most.
- **B.** Tighten the duty's interruption rules on the labelled events, keeping all 12 material alerts, so that far fewer routine ones go out.
- **C.** Let the model decide from now on which events deserve an alert, since the fixed rules alerted too often.
- **D.** Send every alert twice, so that she notices the material ones among the routine ones.

### Answers to the sample questions

**S1. B.** Signals are actions that cost the customer something; compliments are words. A pilot with their own files and a known current spend tests both the problem and the price. (A) "would definitely use" is a statement about the future; (C) a larger sample of the same compliment is still a compliment; (D) building first mistakes building for validating. *Domain 2, Idea Validation and Customer Discovery (2.5 Gate Decisions from Evidence).*

**S2. A, C.** The company comes from the sign-in, never from tool input, and the database refuses another company's rows even if the code is wrong. (B) a description asks the model; it can't enforce anything; (D) a weekly log review finds the leak after it happened. *Domain 4, Building Universal AI Applications (4.7 Multi-Tenant Data on Neon and Better Auth).*

**S3. A.** Verified autonomy is the share accepted without correction: 20 of 50 is 40 percent, 66 of 88 is 75 percent, with all four companies still active. (B) misreads the counts as percentages, and one rate doesn't prove product-market fit; (C) 22 corrections a week still need a reviewer; (D) the same four companies stayed active, so retention held. *Domain 6, Product-Market Fit (6.1 Measures Before Launch).*

**S4. B.** Half an hour of review at $40 an hour is $20, so the direct cost of a close is $6 + $20 = $26, and Contribution I is $90 − $26 = $64. (A) counts the review as a full hour; (C) leaves out the $6 of model calls and runtime; (D) leaves out the review time, usually the biggest line. *Domain 7, Unit Economics, Pricing and Growth (7.2 Unit Economics).*

**S5. A.** A candidate passes the gate first, then becomes an immutable release, then runs as a canary, and only then reaches everyone. (B) freezes a release that hasn't passed the gate; (C) runs a canary of something that isn't yet a release you can roll back to or from; (D) exposes customers to an untested lesson first. *Domain 4, Building Universal AI Applications (4.13 Improving the Worker Safely).*

**S6. C.** Piggyback on where customers already work and standardize behind one protocol: one port, an adapter per system and one contract suite, listed in the marketplaces customers use. (A) asks customers to leave the systems they trust, running into every obstacle PPP is meant to avoid; (B) multiplies the product instead of standardizing behind one contract; (D) waits for leverage the piggyback move is meant to build. *Domain 3, Market Entry and Defensibility (3.1 Market Entry with the PPP Strategy).*

**S7. B.** Precision is 12 of 30 alerts and recall is 12 of 12: an owner who ignores alerts will miss the next material one, so the rules are tightened on labelled events and both numbers are measured again. (A) recall alone hides the noise that is switching her off; (C) the model's classification is a proposal that rules on the duty can overrule; (D) more messages make the noise worse. *Domain 9, Ambient Workers and Model Independence (9.4 Interrupting Only When It Matters).*

## 8. Scoring and results

- Each question scores one point. A choose-two question scores only when both choices are right. Nothing is deducted for a wrong answer.
- **Pass mark: 72 percent**, 90 of 125. There is no minimum per domain, but your result shows your percentage in each one, so you know what to strengthen.
- A practice score isn't a prediction. The academy's readiness gate ([step 54](../step-54-timed-practice/)) asks for more than the pass mark on two unseen mock exams, so one good day can't carry you.

## 9. How to prepare

1. **Build the company.** Work through the academy's [51 steps](../README.md#roadmap), or as many as your venture has reached. The exam rewards founders who have made these decisions with real evidence: every objective in section 4 names the steps that practise it.
2. **Answer each step's practice questions** on your own first (on [the step's practice page](https://panaversity.github.io/learn-ai-native-startup/practice/), or with the [practice-questions skill](practice-questions.md); both give the verdict only after you answer), and record your score and the domains you missed in the step's `NOTES.md`. There are ten or more per step, 542 in all, in this exam's style.
3. **Know the exam** ([step 52](../step-52-know-the-exam/)): map the 44 objectives to the evidence in your forks, build a small scorer for your practice answers, and take a timed diagnostic to find your weak domains.
4. **Revise your weak domains** ([step 53](../step-53-revise-weak-domains/)): case drills and fault drills by objective, each diagnosed without AI, and an explanation to a skeptical examiner.
5. **Sit the academy's two Part I mocks** ([step 54](../step-54-timed-practice/)): 105 questions in 180 minutes each, on Domains 1 to 8, against a readiness gate for Part I.
6. **Build the ambient worker and sit the full mocks** in [Part II](https://github.com/panaversity/learn-ambient-ai-workers): its twelve to fourteen practice questions per step (237 in all) and two 20-question Domain 9 drills, then two full PCSF-F mocks, 125 questions in 210 minutes each, in this guide's domain counts and covering all nine domains. Their 105 questions on Domains 1 to 8 are new, written for Part II, so they don't repeat the academy's practice questions or mocks. Book the exam when you pass Part II's readiness gate: 94 of 125 on Full Mock A, then 100 of 125 on Full Mock B, with no domain below 70 percent.

**Tips from the question writers.** Read the last line of a question first, so you know what you are deciding. Look for the option that gets evidence before deciding, puts the check in code rather than in a prompt, keeps a person accountable for anything irreversible, and changes the least. Distrust options that promise certainty ("always", "guarantees"), that trust a model's word, or that count a compliment as evidence. Flag a question you are unsure of and come back to it: at question 45, about 75 minutes should have passed, and at question 90, about 150. The exam is long, so plan to stay steady for three and a half hours.

## 10. Registration, exam day and retakes

- **Booking, fee and delivery.** Panaversity sets the exam's schedule, fee and delivery (online with a proctor, or at a Panaversity centre) and publishes them with each sitting. Ask in an [issue](https://github.com/panaversity/learn-ai-native-startup/issues) if you can't find them.
- **Exam day.** Bring government-issued photo identification. Close every AI app, chat and browser tab. No notes, books, phones or second screens. Breaks stop nobody's clock.
- **Conduct.** Never share or record a question, before or after the exam. Sharing questions breaks the exam for everyone and cancels a result.
- **Retakes (proposed).** If you don't pass, wait at least 14 days before a second attempt and 30 days before a third, with at most three attempts in any twelve months. Panaversity confirms the retake rule and the credential's validity period with the schedule.

## 11. About this guide

Panaversity defines PCSF-F, and this guide is its blueprint. The domains, weights and objectives were derived from what the academy teaches and how long it spends on each part. Versions 1.1 and 1.2 gave about half the exam to Domain 4, Building Universal AI Applications, made its objectives name the reference stack, and grew the exam to 105 questions in 180 minutes so every domain is tested in depth. Version 1.3 added Domain 9 from the academy's Part II and grew the exam to 125 questions in 210 minutes. The academy's practice questions, mock exams and this guide's sample questions were written by Claude for Panaversity, and other AI readers answered every question on Domains 1 to 8 without seeing the keys. **The 272 Domain 9 questions added in version 1.3** (192 practice questions and two 20-question mocks in Part II, and 20 questions in each of the academy's mocks) were answered blind by four separate AI agents on 13 December 2026, who agreed with all 272 keys; 33 questions they found ambiguous or too easy were rewritten and answered blind again, agreeing 33 of 33. **A human expert has not yet reviewed the keys.** If you think a key is wrong, check the section it names and [create an issue](https://github.com/panaversity/learn-ai-native-startup/issues) with the question's number and the section, never the question's text.

See also: [PCSF-F skills map](pcsf-f-skills-map.md) (the objectives mapped to the evidence each step leaves in your fork).

---

[Back to the academy README](../README.md)
