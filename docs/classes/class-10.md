# Class 10: Choose the foundation and draw the first slice

**Steps:** [Step 16](../../step-16-choose-the-foundation/README.md), [Step 17](../../step-17-architecture-scope-and-claude-md/README.md) · **3 hours** · [week by week](README.md) · [the semester timetable](../semester-edition.md)

**The job.** The MVP stage starts with two decisions you will live with for years. First, what your AI Workers run on: rent a complete hosted harness, or run the open stack (Pi Durable in Cloudflare Durable Objects, with Workflows and Neon), cheaper per job and open to any model but more of it yours to run. You build one small worker twice, crash it, price the same job on the hosted option, and write a memo whose numbers decide, not the book. Second, what the product is: the first complete slice, for Ledger Desk one month of books kept and closed for one small shop, end to end. Before your AI writes a line, you sketch the candidates and the architecture yourself, then write the scope, the spec and its failure cases. What you learn to check: decisions live in files every session reads, not in a long chat.

> This page is your workspace for the class: start here, work down it, and tick the boxes at the end. Every prompt you need today is below, copied from the steps; the step READMEs stay the reference for the reading, the full checklists and anything this page doesn't cover.

**Before class: read in the book** (at home, so class time goes on building). Read the starred lesson at least; the rest are each step's *Learn first* lessons.

⭐ **If you read only one:** [32.1 The foundation, not the platform](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/choosing-the-foundation/the-foundation-not-the-platform/), because class 10 chooses what your workers run on, and this lesson frames the choice as a foundation you live with for years.

- Step 16: Choose the Foundation: [Chapter 32. Choosing the Foundation](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/choosing-the-foundation/overview/); [32.1 The foundation, not the platform](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/choosing-the-foundation/the-foundation-not-the-platform/); [32.2 Claude Managed Agents first](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/choosing-the-foundation/claude-managed-agents-first/); [32.5 Why this open stack](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/choosing-the-foundation/why-this-open-stack/); [32.6 The fair alternative: the OpenAI Agents SDK](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/choosing-the-foundation/the-fair-alternative/); [32.7 When each foundation fits](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/choosing-the-foundation/when-each-fits/); [32.8 Set up once, and build with Claude Code](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/choosing-the-foundation/set-up-once-with-claude-code/); [Chapter 23. Hosted agents](https://agentfactory.panaversity.org/building-ai-workers/hosted-agents/overview/); [Chapter 22. Agent SDKs](https://agentfactory.panaversity.org/building-ai-workers/agent-sdks/overview/); [22.9 What an SDK still leaves to you](https://agentfactory.panaversity.org/building-ai-workers/agent-sdks/what-an-sdk-still-leaves-to-you/)
- Step 17: Architecture, Scope and CLAUDE.md: [33.2 Write the spec](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/building-a-durable-ai-worker/write-the-spec/); [32.8 Set up once, and build with Claude Code](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/choosing-the-foundation/set-up-once-with-claude-code/); [27.1 Workflow or agent](https://agentfactory.panaversity.org/building-ai-workers/agent-architecture/workflow-or-agent/); [26.1 Why long sessions drift and bloat](https://agentfactory.panaversity.org/building-ai-workers/context-engineering/why-long-sessions-drift-and-bloat/); [4.1 Six layers, six verbs](https://agentfactory.panaversity.org/ai-worker-paradigm/the-architecture-in-one-picture/five-layers/); [the SSoR tracks](https://agentfactory.panaversity.org/ai-worker-paradigm/the-architecture-in-one-picture/ssor-tracks/)

**New words:** **harness**, the runtime around the model that runs the loop, the tools, the state and the waits; rented (Claude Managed Agents) or yours (Pi Durable); **durable**, able to survive a crash or a restart and carry on from where it stopped; **economy model**, a cheaper model that is good enough for a job, as measured, not hoped; **complete slice**, one professional outcome a customer pays for, covered end to end, as the MVP's first build; **architecture decision**, a choice about how the product is built, written down with its reason in `venture/product/CLAUDE.md`; **KSoR, SSoR and DSoR**, the three records you own: the KSoR knows (approved rules), the SSoR tracks (case files), the DSoR acts (the governed door).

**By the end of this class, you can:**

- build one small worker on two open harnesses, price the same job on a hosted one, try an economy model, and write a priced foundation memo
- choose the first complete slice and write its architecture on the book's six layers and three records, in `CLAUDE.md`, before any code
- hold the scope with an evidence rule, write the spec and its failure cases yourself, and get written data permission from your pilot customers

**Your main decisions:** step 16, rent a hosted harness or build on the open stack (after the evidence); step 17, the first complete slice, and five things the MVP won't do (before the build). Each is yours: with every AI app closed, write two real options and your choice in `venture/docs/decision-log.md`, commit a decision marked *before the build* before your AI builds on it, and only then let your co-founder argue the other side ([How every class works](../student-guide.md#how-every-class-works)).

**Have open:** Claude Code (or Codex) on your fork, a new session for each step, GitHub Desktop, `venture/docs/decision-log.md`, a terminal for keys and secrets, the Cloudflare and Neon dashboards and your evidence folders (no names, ever).

**What you'll make** (much of it is finished at home): `venture/product/` set up once, with the comparison worker on Pi Durable and the OpenAI Agents SDK, and `venture/docs/foundation-memo.md` (two workers, one crash, the hosted price, the economy model, and your decision), tagged `step-16-done`; `venture/product/CLAUDE.md` with the architecture, `docs/architecture.md`, `venture/docs/scope.md` (five things the MVP won't do and the evidence rule), `spec.md` with failure cases, `docs/sessions/` and `venture/docs/data-permission.md`, tagged `step-17-done`.

## The plan for the 3 hours

| Start | Do | Where |
| --- | --- | --- |
| 0:00 | Recall of the reading, then a 10-minute concept talk | — |
| 0:15 | Start a new session for this step | Step 16, instruction 1 |
| 0:25 | Set up once | Step 16, instruction 2 |
| 0:50 | Write the spec and tests yourself | Step 16, instruction 3 |
| 1:15 | Build it twice | Step 16, instruction 4 |
| 1:40 | Start a new session for this step | Step 17, instruction 1 |
| 1:50 | Choose the slice | Step 17, instruction 2 |
| 2:15 | Write the architecture | Step 17, instruction 3 |
| 2:40 | 🔍 Peer check: a classmate checks your work as a skeptic | Below |
| 2:50 | Check each step with the work-checker skill, then commit and push | Done today when |

The times are a plan, not a rule: if a block runs over, finish its checks and move the next block home. A main decision is never moved after your AI: if it runs late, write and commit it at home before you ask your AI anything about it.

## Today, step by step

### Step 16: Choose the Foundation

Today: instructions 1 to 4, in this order. The [step itself](../../step-16-choose-the-foundation/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** a bookkeeping firm closes many small months, so a cent saved per transaction is a real margin. For Ledger Desk the open stack is the book's default, but the memo, not the book, decides: if your numbers say rent, rent.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it challenges your foundation choice on cost and lock-in. As your **developer**, it builds the slice twice, tests both and writes the comparison. As your **domain expert**, it says which parts of the work need the stronger model. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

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

### Step 17: Architecture, Scope and CLAUDE.md

Today: instructions 1 to 3, in this order. The [step itself](../../step-17-architecture-scope-and-claude-md/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** Ledger Desk's first slice is one month of books kept and closed for one small shop: transactions in, categorized, matched to the bank, exceptions chased, reports out, signed by the accountant. Not payroll, not tax returns, not a second country. Those wait for evidence.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks what you are leaving out, and why. As your **developer**, it completes and checks the architecture you sketched, and writes the scope and the session settings. As your **domain expert**, it checks that the slice is one real piece of work a professional would recognize. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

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

### 🔍 Peer check (10 minutes)

Swap seats with a classmate and check their work as a skeptic: read your buddy's foundation memo: are the costs from their own runs, and did the crash test crash mid-job? Then ask them to name the five things their MVP won't do and the evidence rule that would change it. Tell each other what you found before you commit; it isn't graded.

## Done today when

Tick each box before you leave. A box you can't tick is the first thing you do at home.

- [ ] Step 16: today's work (instructions 1 to 4) is done, or you know exactly what is left
- [ ] Step 17: today's work (instructions 1 to 3) is done, or you know exactly what is left
- [ ] Your main decision for step 17 (the first complete slice, and five things the MVP won't do) is in the decision log, written with every AI app closed and committed before your AI built on it
- [ ] No real person's name, contact details or customer data in any file you changed
- [ ] The work-checker skill has checked each step you worked on (`Use the work-checker skill to check my step NN before I commit.`)
- [ ] Today's work committed and pushed in GitHub Desktop

**Commit before you leave.** Ask the work-checker skill, in your step's session, to check each step you worked on; anything it lists that you finish at home is fine. Then read the whole diff in GitHub Desktop, make one commit for today's work, naming the steps in its summary, and push. You tag a step `step-NN-done` when it is finished, usually at home.

## Home work after class 10

Plan about 12 to 14 hours. Short of time? See [what to cut first](../semester-edition.md#your-home-work-budget). Each prompt below is exact: copy it as it is.

**1. Finish the work.** Step 16: instructions 5 to 9, then tag `step-16-done` and push; Step 17: instructions 4 to 8, then tag `step-17-done` and push. In short: Step 16: the economy model, the memo with your decision (written before your co-founder argues for the other foundation), the checklist review, the talk-through and the commit, tagged; step 17: the scope, the spec and its failure cases, session rules and permission, data permission from your pilot customers, the talk-through and the commit, tagged.

**2. Practice questions,** on their own pages: [step 16](https://panaversity.github.io/learn-ai-native-startup/practice/step-16.html) and [step 17](https://panaversity.github.io/learn-ai-native-startup/practice/step-17.html). Answer each one on your own first, then read the answer and the reasons. At the end, the page gives you the step's `Practice:` and `Missed:` lines for its `NOTES.md` (your score and the domain of each miss), which step 52 gathers. Or practise with the practice-questions skill, in a new session of Claude Code or Codex (or the Claude chat tab with the skill uploaded). It gives you the same lines, and Claude or Codex also answers your questions:

```text
Practice questions for class 10.
```

Want more? The book's own lesson quizzes for the same steps:

```text
Use the practice-questions skill for the book's questions for step 16.
Use the practice-questions skill for the book's questions for step 17.
```

**3. Your notes and reflection.** Fill in each step's `NOTES.md` ([the layout](../notes-template.md)): the "Done when" sentence first, your route and your hours, your Dr. Gilsdorf grades, what the step asks for in it, and your reflection last: what you learned, what was hard and how you got past it, and what you will learn next on your own. Each decision goes in the decision log, not in `NOTES.md`.

**4. Check each step before you commit it,** in that step's session. Fix what it lists, then commit, tag the finished step `step-NN-done` and push in GitHub Desktop:

```text
Use the work-checker skill to check my step 16 before I commit.
Use the work-checker skill to check my step 17 before I commit.
```

**5. Read for the next class:** the lessons under **Before class** on [class 11](class-11.md)'s page.

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex), plus model API credit for the two comparison workers (a few dollars). Cloudflare and Neon on their free plans. **Free route:** build both workers on a free model through AI Gateway, and price the hosted harness from its price page; say so in the memo.

---

← [Class 9](class-09.md) · [All classes](README.md) · [Class 11](class-11.md) →
