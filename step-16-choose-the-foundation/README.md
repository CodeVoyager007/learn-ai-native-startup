# Step 16: Choose the Foundation

The MVP stage starts with a choice you will live with for years: what your AI Workers run on. Part IV of the book weighs the foundations. Claude Managed Agents rents you a complete hosted harness. The open stack (Pi Durable in Cloudflare Durable Objects, with Workflows and Neon) is cheaper per job and lets you use any model, but you run more of it yourself, and the OpenAI Agents SDK is the fair open alternative. In this step you do Part IV's one-time setup, then build one small worker for your venture with one read-only tool on the two open harnesses (Pi Durable and the OpenAI Agents SDK), price the same job on Claude Managed Agents from its published rates, kill each one mid-run, move one to an economy model and score it, and write a foundation memo priced with your own numbers from step 13.

> 🚀 **For your venture:** a bookkeeping firm closes many small months, so a cent saved per transaction is a real margin. For Ledger Desk the open stack is the book's default, but the memo, not the book, decides: if your numbers say rent, rent.

> 🎓 **In a class?** This step is part of **class 10 of 31**, with step 17. Open the [class 10 workspace](../docs/classes/class-10.md) for the day's plan and prompts. In class: instructions 1 to 4. At home: instructions 5 to 9, the practice questions and `NOTES.md`. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

> ✨ **Your Universal AI Application:** your product reaches customers two ways, as a standalone AI Worker that does the work and as a connector and apps inside Claude and ChatGPT. The foundation you choose here runs both, so price it for both. See [where this fits in the architecture](../docs/universal-ai-application.md#the-architecture).

**Time:** about 8 hours.

## Learn first

- [Chapter 32. Choosing the Foundation](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/choosing-the-foundation/overview/), all of it, above all [32.1 The foundation, not the platform](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/choosing-the-foundation/the-foundation-not-the-platform/), [32.2 Claude Managed Agents first](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/choosing-the-foundation/claude-managed-agents-first/), [32.5 Why this open stack](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/choosing-the-foundation/why-this-open-stack/), [32.6 The fair alternative: the OpenAI Agents SDK](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/choosing-the-foundation/the-fair-alternative/), [32.7 When each foundation fits](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/choosing-the-foundation/when-each-fits/) and [32.8 Set up once, and build with Claude Code](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/choosing-the-foundation/set-up-once-with-claude-code/).
- [Lab 32: One worker, two foundations, one memo](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/choosing-the-foundation/lab/). The book's version of this step, on its AP worker.
- [Chapter 23. Hosted agents](https://agentfactory.panaversity.org/building-ai-workers/hosted-agents/overview/). The Claude Managed Agents side of the comparison, from zero.
- [Chapter 22. Agent SDKs](https://agentfactory.panaversity.org/building-ai-workers/agent-sdks/overview/) and [22.9 What an SDK still leaves to you](https://agentfactory.panaversity.org/building-ai-workers/agent-sdks/what-an-sdk-still-leaves-to-you/). What the OpenAI Agents SDK gives you, and what it doesn't.

**Official docs:**

- [Pi harness on Cloudflare](https://developers.cloudflare.com/agents/harnesses/pi/). Pi Durable in a Durable Object.
- [Claude Managed Agents](https://platform.claude.com/docs/en/managed-agents/overview). The hosted alternative.
- [OpenAI Agents SDK (TypeScript)](https://openai.github.io/openai-agents-js/). The SDK in the fair comparison.
- [Cloudflare: Vitest integration](https://developers.cloudflare.com/workers/testing/vitest-integration/). Tests that run inside the Workers runtime, Durable Objects included.

## Why this step matters

A foundation chosen by habit costs you twice: once in the bill, every month, and again when you move. Building the same small worker twice, crashing both, and pricing both with your own job mix is a day's work that tells you, with numbers, what each choice costs your company.

## Why this technology for a startup: a harness and a durable home for it

- **What it is.** A harness runs the agent loop for you: model calls, tools, context and session state. Pi Durable is an open-source harness whose every turn is saved in a Durable Object, so a worker survives a crash and picks up where it stopped. Claude Managed Agents hosts a harness and its sessions for you.
- **Why a founder uses it.** You need workers that don't lose work when something fails, and that cost as little as possible per job.
- **What it solves.** Crashes mid-job, double side effects, and lock-in to one model's prices.
- **Alternatives.** Claude Managed Agents (least to run, Claude only, priced per session hour and tokens), or the OpenAI Agents SDK in a Durable Object (fair, but you add durability yourself).

**In the Agent Factory Stack.** The open stack is this academy's reference stack from step 18 on.

> 🧭 **The reference stack and your stack.** The academy teaches on one **reference stack** (the open stack: Pi Durable, Cloudflare Workflows and Neon), so every learner gets the same prompts, tests and grading. Your memo chooses your **production stack**. If it chooses Claude Managed Agents or the OpenAI Agents SDK, you may build on that instead: from step 18 on, ask your AI to do each step's work on your chosen foundation, and keep the step's tests (a crash after a side effect, two messages at once, a wait for a person that costs nothing, one company per call). Graders grade the behaviour the tests prove and your reasoning in the memo, never the library, and a well-argued choice of either foundation passes.

## What you will learn

- Do Part IV's one-time setup, with versions pinned and a `CLAUDE.md` that stops Claude Code (or Codex) guessing APIs
- Build one worker on two foundations from one spec
- Kill a worker mid-run and see what each foundation does
- Move a worker to an economy model and score it on golden questions
- Price both foundations with your own job mix

## What you will build

`venture/product/`, the one codebase your company will run, starting with:

- Part IV's setup: Cloudflare (with its billing notification from step 5), the Cloudflare CLI (`cf`), a Neon project for the company with `production` and `dev` branches, Node 24, and `venture/product/CLAUDE.md` pinning `agents` 0.35.x, `@earendil-works/pi-durable` 1.8.x and `@earendil-works/pi-ai` 1.8.x, and telling Claude Code (or Codex) to read the installed Pi Durable docs before using any API.
- `spec.md` for one small worker for your venture with **one read-only tool** (for Ledger Desk: answer "what did this shop spend on supplies last month?" from made-up records), and its failure tests.
- The worker built twice, in Durable Objects: on Pi Durable, and on the OpenAI Agents SDK. Each killed mid-run in a test, with what happened recorded.
- The Pi worker moved to an economy model through its model setting, scored on five golden questions from step 6's method.
- `venture/docs/foundation-memo.md`: cost per job on each foundation with your step 13 job mix (Pi Durable and the OpenAI Agents SDK measured, Claude Managed Agents priced from its published session and token rates), what each crash did, the economy model's score, your choice, and what would change it.

## Key concepts

- **Harness**: The code that runs the agent loop, tools and session for you.
- **Durable**: Saved as it goes, so a crash doesn't lose work.
- **Foundation**: What your workers run on; not yet the platform that manages them (step 29).
- **Economy model**: A cheaper model that may be good enough for some jobs.
- **Version pin**: An exact version range, so an update can't change your worker without your knowing.

## Outline

1. Set up once
2. One spec, one read-only tool
3. On Pi Durable
4. On the OpenAI Agents SDK
5. Kill both
6. An economy model, scored
7. The memo

## Prerequisites

- [Step 15](../step-15-the-idea-gate/), with a decision to proceed or to start as a service first
- Your step 13 cost model and step 6 eval method
- Retake [Step 00](../step-00-readiness-check/)'s tests 1, 2 and 4 (direct Claude Code (or Codex) from a spec, read a short TypeScript file, deploy a Worker that reads Neon). If one fails, repeat that toolkit step first: from here on you must be able to check the code Claude writes

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** From this step on, use Part IV's build method: you write the spec and failure tests, Claude Code (or Codex) writes the code, you review with the chapter's checklist.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it challenges your foundation choice on cost and lock-in. As your **developer**, it builds the slice twice, tests both and writes the comparison. As your **domain expert**, it says which parts of the work need the stronger model. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

> 🔁 **Building with Codex?** This step's book lessons are written for Claude Code. [This table](../docs/panaversity-ai-method.md#if-you-build-with-codex) maps each Claude Code setting they use to its Codex equivalent.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 16, and write your "Done when" sentence at the top of `step-16-choose-the-foundation/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-16-choose-the-foundation/README.md, venture/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Set up once.**

```text
Read book lesson 32.8. Set up venture/product/ as in its setup section: TypeScript strict, Node 24, the Cloudflare CLI (cf 1.0) with a typed cloudflare.config.ts in place of the lesson's wrangler.jsonc (Durable Objects declared with exports.durableObject), Vitest with Cloudflare's Workers pool (so tests run in the Workers runtime), Promptfoo for evals, and these versions: agents 0.35.x, @earendil-works/pi-durable 1.8.x, @earendil-works/pi-ai 1.8.x and @openai/agents 0.23.x. If the lesson still shows older versions (agents 0.34.x with Pi 1.6.x, or @openai/agents 0.22.x), use these: agents 0.35 is the first release that supports Pi 1.8. Write venture/product/CLAUDE.md with those pins and the rules: read node_modules/@earendil-works/pi-durable/README.md before using any Pi API, never guess an API, tools with side effects save their idempotency key with api.memo() first, keys never go in files. Also write a one-line venture/product/AGENTS.md telling Codex to read and follow venture/product/CLAUDE.md. Create a Neon project for my company with production and dev branches, and put the dev connection string in .dev.vars only. Ask me before creating any cloud resource.
```

> 📌 **Versions, checked 7 December 2026.** Pi Durable 1.8.0 (3 December) is the latest, and Cloudflare's `agents` 0.35.0 (4 December) is the first release that supports it; `agents` 0.34.x supports Pi 1.6 only, so move both together. The OpenAI Agents SDK you compare it with is at 0.23.1 (1 December), a release of fixes over 0.22. If you already built on Pi 1.6.x, upgrade on a branch and a dev Durable Object first: Pi 1.8's SQLite storage migrates its stored data to a new schema the first time it opens, and there is no way back. Pi's own docs are the installed `README.md` and the normative spec, [`docs/spec.md`](https://github.com/earendil-works/pi/blob/main/packages/durable/docs/spec.md). Pi names a repeated submission's key `requestId`; Cloudflare's Pi harness calls the same idea `operationId`.

**3. Write the spec and tests yourself.** Write `venture/product/spec.md` for one small worker with one read-only tool, and three failure tests (it answers from the tool, it refuses a question outside its job, it survives being killed mid-run). Commit them before any code.

**4. Build it twice.**

```text
Read venture/product/spec.md and the tests, and Lab 32's tasks. Build the worker on Pi Durable in a Durable Object, in src/pi-worker.ts, until the tests pass. Then, from the same spec, build src/sdk-worker.ts on @openai/agents in a Durable Object, adding no durability of your own. Run the same tests on both, including the kill test, and show me what each did after the kill. Use made-up data only.
```

**5. Try an economy model.**

```text
Move the Pi worker to an economy model through its model setting only. Score both models side by side in Promptfoo on five golden questions written in the style of step 6, with code checks first. Record each one's score and cost per job.
```

**6. Write the memo.**

```text
Help me write venture/docs/foundation-memo.md: the cost per job on Pi Durable, the SDK and Claude Managed Agents, priced with my job mix from venture/toolkit/cost-model/ and today's published prices (with the date); what each crash did; the economy model's score; my choice; and what would change it. Use book lessons 32.3, 32.4 and 32.7. Mark every number as measured or estimated.
```

**7. Review with the checklist.** Read [33.8 When Claude Code gets it wrong](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/building-a-durable-ai-worker/when-claude-code-gets-it-wrong/) and check your code against its review checklist yourself. Write what you found in `NOTES.md`.

**8. Talk it through with your co-founder.** Debate the foundation. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
Argue for the foundation my memo didn't choose, as well as you can, with our own numbers. Then tell me what result in the next three months would make us regret the choice, and suggest it as a line for the memo's 'what would change it'. Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md.
```

**9. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let Claude improve the work in rounds. Then, in GitHub Desktop, read the whole diff (no secrets, no personal details, no customer data), commit it as `step-16: <what you did>`, tag it `step-16-done` in **History**, and click **Push origin**.

## Testing targets

- The same tests pass on both foundations, including the kill test (or record honestly how one failed it)
- The economy model is scored on five golden questions, with cost per job

## Practice questions

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-16.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Eleven questions written like the exam's, each at another startup's moment of decision. The first five are on one shared case: read the case, and look for the fact or the constraint that decides each question. The other six stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 16` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: Safety binders for fishing boats

> Noor is starting a company in Lunenburg, on Canada's east coast. Every fishing boat there needs a safety binder. Noor's AI Worker reads photos of a boat's handwritten logs, finds what is missing, asks the skipper about it, and fills in the binder. The skipper then signs it and sends it to the authority. The worker's questions stand on a page for the skipper, where the same question never appears twice. The worker changes no other system.
>
> Two harbours have agreed to a pilot, with 90 binders a month in all. The worker is busy with a binder for 20 minutes, and waits about two days for the skipper. Nearly all of its tokens go to reading the photos. Plain code compares them with a short list of rules. With other companies' economy models, the whole month would cost $9 less.
>
> **Constraints**
>
> 1. Noor works alone, and is out on the boats four days a week. Nobody else can repair a server or a run that failed.
> 2. In the harbours' contract, Anthropic is the only company whose models may read the logs.
> 3. In Noor's price list, Claude Managed Agents costs $0.08 for each hour in which a session works, plus tokens. Waiting is free.

**1.** Which foundation should Noor's memo choose? *Choose one.*

- **A.** Pi Durable, with another company's economy model
- **B.** Pi Durable, with a Claude model for all work
- **C.** The OpenAI Agents SDK, with own checkpoints
- **D.** Claude Managed Agents, with a Claude model

**2.** The memo needs the price of session runtime on Claude Managed Agents for one month of the pilot. How much is it? *Choose one.*

- **A.** $57.60
- **B.** $348.00
- **C.** $2.40
- **D.** $7.20

**3.** Noor's golden set holds the hardest log photos of the last two years. On it, a smaller Claude model does as well as the large one, and each good binder costs less. When may the smaller model read the harbours' logs? *Choose one.*

- **A.** Once it has passed a second set, with easier photos too
- **B.** Once the harbours have agreed in writing to the change
- **C.** From now on, but only for the binders with few photos
- **D.** From now on, as quality and cost have both been tested

**4.** In the kill test, the version on the OpenAI Agents SDK stopped while it read the photos. It lost the run and began again. How should the memo weigh this? *Choose one.*

- **A.** As a reason to drop it, because no run of a worker may be lost
- **B.** As a small cost, because a second run repeats nothing for anybody outside
- **C.** As a tie, because a stopped run is lost on any other harness too
- **D.** As a danger, until every action carries a key that was saved first

**5.** To compare harnesses, Noor will build one small worker with a single tool, on made-up data. What should this worker do? *Choose one.*

- **A.** Read a boat's log photos, and answer what was logged
- **B.** Read a skipper's name, and send a reminder about a gap
- **C.** Read the list of rules, and answer questions about it
- **D.** Read typed log entries, and say which ones are missing

#### Single questions

**6.** A startup must choose what its AI Workers run on. Its jobs are long, wait days for people, and the founder wants to be free to use any model. Which foundation fits these needs best? *Choose one.*

- **A.** A plain agent loop inside each web request: requests are simple to build and easy to test
- **B.** A queue of jobs on one server, with each job's state held in the server's memory
- **C.** An open harness whose every turn is saved in durable storage, run on the startup's own cloud account
- **D.** A hosted harness tied to one model vendor; it needs the least work from the founder to run

**7.** A founder kills a Pi Durable worker, running in a Cloudflare Durable Object, mid-run during a test. Which result shows the foundation is durable? *Choose one.*

- **A.** After restart, the worker continues from its last saved turn without repeating a side effect it already made
- **B.** After the restart, the worker starts the job again from the beginning and finishes it correctly
- **C.** After restart, the worker continues from its last saved turn and repeats the last tool call to be sure
- **D.** After restart, the logs show exactly where it stopped, so the founder can resume it by hand

**8.** A founder moves one Pi Durable worker to a cheaper "economy" model through its model setting, to save money. Which TWO steps make the move safe? *Choose two.*

- **A.** Switch every worker to the economy model at once, to get all the savings now
- **B.** Score the economy model on the same golden set before switching
- **C.** Compare cost per successful job, not just price per token
- **D.** Compare the economy model's public benchmark score with the bigger model's

**9.** A founder's workers run well on a pinned version of a young harness. A new version starts runs faster. Its notes say that it changes the saved data to a new form when it first opens it, and that there is no way back. Three customers' runs are waiting for approvals. What should the founder do? *Choose one.*

- **A.** Stay on the pinned version, and stop reading the notes
- **B.** Upgrade now, and go back if a customer's run fails
- **C.** Upgrade a test copy first, with runs that wait in it
- **D.** Open the pin, so that every new version comes in at once

**10.** Exhibit: a founder's priced comparison for 1,000 jobs a month.

| Foundation | Model and runtime | Session or hosting fees | Survives a crash |
| --- | --- | --- | --- |
| Open stack | $60 | $5 | Yes |
| Hosted managed agents | $60 | $90 | Yes |
| Plain loop in a request | $60 | $0 | No |

What does the comparison support? *Choose one.*

- **A.** The plain loop for now, adding durability once the startup has paying customers
- **B.** The open stack: it is cheapest and the fees are the only cost that differs
- **C.** The hosted option; higher fees buy a more reliable service in every case that matters
- **D.** The open stack is cheapest of the options that survive a crash; hosted buys less work, at a cost

**11.** A founder builds the same small worker on Pi Durable and on the OpenAI Agents SDK to compare them. Which setup makes the comparison fair? *Choose one.*

- **A.** Each version gets the prompt and tools its framework's examples recommend, to show each at its best
- **B.** The version the founder finishes first is measured, and the other is estimated from its documentation
- **C.** Each runs on the cheapest model its framework supports, so the cost comparison reflects real budgets
- **D.** One spec, one tool and the same cases for both, each crashed and priced the same way

### Answers

<details>
<summary>Open the answers only after you have answered all eleven</summary>

**1. D.** The hosted harness leaves Noor almost nothing to run (constraint 1). With 90 binders a month, the open stack saves too little to pay for an operator. (A) has the lowest bill, and it wins with many workers and a team to run them. Here it saves $9, and the contract forbids those models. (B) keeps to the contract, but Noor would have to run and repair it from a boat. (C) gives the most freedom, and also the most code for Noor to keep working. *Domain 4, Building Universal AI Applications (4.3 Foundation, Architecture and Scope on the Reference Stack).* Re-read: [Why this technology for a startup: a harness and a durable home for it](#why-this-technology-for-a-startup-a-harness-and-a-durable-home-for-it)

**2. C.** 90 binders × 20 minutes = 30 hours of work, and 30 × $0.08 = $2.40. The two days of waiting cost nothing (constraint 3). (A) keeps one session at work day and night, for 720 hours. (B) also pays for the waiting: 90 × 48 hours and 20 minutes = 4,350 hours. (D) counts a full hour for each binder, and not 20 minutes. *Domain 4, Building Universal AI Applications (4.3 Foundation, Architecture and Scope on the Reference Stack).* Re-read: [What you will build](#what-you-will-build)

**3. D.** The set has the hardest photos, and the smaller model did as well on them. It also comes from Anthropic, whose models may read the logs (constraint 2). (A) asks for more proof, but easier photos can't show more than the hardest ones did. (B) is needed for a model from any other company. The contract already covers this one. (C) is careful, but the test shows no weakness that more photos would bring out. *Domain 4, Building Universal AI Applications (4.12 Running Workers as a Platform with AI Gateway).* Re-read: [Key concepts](#key-concepts)

**4. B.** The worker only reads, asks and fills in a binder, and a repeated question appears once. So a new run costs some minutes and tokens. (A) is a good rule for work that acts on other systems. This worker changes none. (C) isn't true. Pi Durable saves each step, so its run goes on from the last one. (D) is the cure for a worker that pays, posts or sends. Here a repeated run leaves no trace outside. *Domain 4, Building Universal AI Applications (4.3 Foundation, Architecture and Scope on the Reference Stack).* Re-read: [Why this technology for a startup: a harness and a durable home for it](#why-this-technology-for-a-startup-a-harness-and-a-durable-home-for-it)

**5. A.** Reading photos uses nearly all of the tokens, so only this worker shows what a real binder costs on each harness. (B) has an effect outside. The first comparison needs a tool that only reads. (C) is the easiest one to build and to check. But in the product plain code uses those rules, so its cost says little. (D) leaves out the photos, and with them nearly the whole bill. *Domain 4, Building Universal AI Applications (4.3 Foundation, Architecture and Scope on the Reference Stack).* Re-read: [What you will build](#what-you-will-build)

**6. C.** Durability, waiting cheaply and any model are what the open stack offers, at the price of running more yourself. (A) a request dies with its connection, so days-long work and crash recovery fail; (B) state in memory is lost when the server restarts, so days-long jobs fail; (D) it saves effort but gives up the free choice of model the founder wants. *Domain 4, Building Universal AI Applications (4.3 Foundation, Architecture and Scope on the Reference Stack).* Re-read: [Key concepts](#key-concepts)

**7. A.** Durable means saved as it goes, so a crash loses no work and repeats nothing. (B) starting over can repeat side effects already made; (C) repeating a call that already ran can repeat its side effect, such as a payment; (D) logs help, but a durable foundation resumes by itself from saved state. *Domain 4, Building Universal AI Applications (4.3 Foundation, Architecture and Scope on the Reference Stack).* Re-read: [Key concepts](#key-concepts)

**8. B, C.** The same set shows whether quality holds on this work. A cheaper model that fails more can cost more per job done right. (A) one worker on trial first limits the damage if quality drops; (D) a public benchmark isn't this company's work; the golden set is. *Domain 4, Building Universal AI Applications (4.12 Running Workers as a Platform with AI Gateway).* Re-read: [Key concepts](#key-concepts)

**9. C.** A test copy shows if waiting runs survive the change, and no customer's run is at risk. (A) is calm for now, but the founder would miss the fixes that they need one day. (B) is a good plan when a version can be undone. This one can't. (D) lets the next change of this kind reach customers without anyone deciding. *Domain 4, Building Universal AI Applications (4.3 Foundation, Architecture and Scope on the Reference Stack).* Re-read: [Build it with Claude Code (or Codex)](#build-it-with-claude-code-or-codex)

**10. D.** The plain loop fails the crash test; between the durable two, the trade is cost against effort. (A) a crash after a side effect can repeat it from the first job; durability is a requirement, not a later upgrade; (B) it is the cheapest durable option, but the founder's operating time is a cost too, and hosted buys less of it; (C) reliability here is equal; the fee buys less operating work. *Domain 4, Building Universal AI Applications (4.3 Foundation, Architecture and Scope on the Reference Stack).* Re-read: [Key concepts](#key-concepts)

**11. D.** The same work, the same failures and the same costing mean the numbers differ only by foundation. (A) different prompts and tools compare the authors, not the foundations; (B) an estimate from documentation isn't a measurement; (C) different models make the cost difference the models', not the foundations'. *Domain 4, Building Universal AI Applications (4.3 Foundation, Architecture and Scope on the Reference Stack).* Re-read: [What you will build](#what-you-will-build)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-16-choose-the-foundation/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] `venture/product/CLAUDE.md` pins the versions and tells your AI to read the installed Pi Durable docs, and `venture/product/AGENTS.md` points Codex to it
- [ ] One spec, its failure tests committed before the code, and the worker built on two foundations
- [ ] Both workers were killed mid-run in a test, and `NOTES.md` records what each did
- [ ] `foundation-memo.md` is priced with your step 13 numbers and says what would change your choice (choosing Claude Managed Agents is allowed if the numbers say so)
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** this step's main decision is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the step's main decision is yours, made before your AI argued the other side
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-16-done` and pushed

## References

- [Chapter 32. Choosing the Foundation](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/choosing-the-foundation/overview/)
- [Lab 32](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/choosing-the-foundation/lab/)
- [Pi harness on Cloudflare](https://developers.cloudflare.com/agents/harnesses/pi/)

---

← [Step 15: The Idea Gate](../step-15-the-idea-gate/) · [Roadmap](../README.md#roadmap) · [Step 17: Architecture, Scope and CLAUDE.md](../step-17-architecture-scope-and-claude-md/) →
