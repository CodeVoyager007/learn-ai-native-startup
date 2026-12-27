# Class 11: Build the durable worker

**Steps:** [Step 18](../../step-18-build-the-durable-worker/README.md) · **3 hours** · [week by week](README.md) · [the semester timetable](../semester-edition.md)

**The job.** Now you build your product's AI Worker, Part IV's way. For Ledger Desk it categorizes a shop's transactions, asks the owner about the unclear ones, and prepares the entries for the accountant's approval; the owner can also just say "paid 4,250 to Metro Flour today" with a photo of the receipt, and the worker records it. It runs on Pi Durable, one Durable Object per conversation, so each conversation keeps its own state and survives a crash, and every action goes through one governed door. Before the build you decide which actions wait for a person. Then come the hard tests: a crash right after posting an entry must never post it twice. What you learn to check: a worker is proved by the tests that break it, and by the fifty-job cost report, not by a demo that went well.

> This page is your workspace for the class: start here, work down it, and tick the boxes at the end. Every prompt you need today is below, copied from the steps; the step READMEs stay the reference for the reading, the full checklists and anything this page doesn't cover.

**Before class: read in the book** (at home, so class time goes on building). Read the starred lesson at least; the rest are each step's *Learn first* lessons.

⭐ **If you read only one:** [33.4 One object per conversation](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/building-a-durable-ai-worker/one-object-per-conversation/), because class 11 builds the worker, and one object per conversation is the idea everything else in it rests on.

- Step 18: Build the Durable Worker: [Chapter 33. Building a Durable AI Worker on Cloudflare with Claude Code](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/building-a-durable-ai-worker/overview/); [33.1 The ideas first](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/building-a-durable-ai-worker/the-ideas-first/); [33.3 Build it step by step](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/building-a-durable-ai-worker/build-it-step-by-step/); [33.4 One object per conversation](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/building-a-durable-ai-worker/one-object-per-conversation/); [33.5 Waiting for a person](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/building-a-durable-ai-worker/waiting-for-a-person/); [33.6 Test it the hard way](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/building-a-durable-ai-worker/test-it-the-hard-way/); [33.8 When Claude Code gets it wrong](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/building-a-durable-ai-worker/when-claude-code-gets-it-wrong/); [25.1 A prompt is code](https://agentfactory.panaversity.org/building-ai-workers/prompts-and-structured-output/a-prompt-is-code/); [25.7 Structured outputs](https://agentfactory.panaversity.org/building-ai-workers/prompts-and-structured-output/structured-outputs/); [25.9 Validate before use](https://agentfactory.panaversity.org/building-ai-workers/prompts-and-structured-output/validate-before-use/); [30.3 Images, documents and files](https://agentfactory.panaversity.org/building-ai-workers/shipping-claude-applications/images-documents-and-files/)

**New words:** **one object per conversation**, each customer conversation gets its own Durable Object, with its own state, which survives a crash; **replay-safe**, safe to run again after a crash: a side effect that already happened is never done twice; **idempotency key**, a key saved with `api.memo()` before an outside call, so a retry finds the first result instead of acting again; **signed link**, an approval link that only the named reviewer can use, with an expiry, sent outside the chat; **hibernation**, a Durable Object sleeping while it waits for a person, so waiting costs nothing; **governed door (DSoR)**, the one port every action goes through, with authority checked in code, so the model never acts on its own say-so.

**By the end of this class, you can:**

- build your product's worker on Pi Durable, tests first: one object per conversation, the spec's tools, a record of its work, every action through the governed door
- record an expense from a message and a receipt photo, ask when the receipt can't be read, and wait days for a named reviewer's signed approval at no cost
- prove it the hard way, with a crash right after a side effect, two messages at once, a rejection and a deadline, then run fifty jobs and compare their cost with your step 13 model

**Your main decisions:** step 18, which actions wait for a person's approval (before the build). Each is yours: with every AI app closed, write two real options and your choice in `venture/docs/decision-log.md`, commit a decision marked *before the build* before your AI builds on it, and only then let your co-founder argue the other side ([How every class works](../student-guide.md#how-every-class-works)).

**Have open:** Claude Code (or Codex) on your fork, a new session for each step, GitHub Desktop, `venture/docs/decision-log.md`, a terminal for keys and secrets, the Cloudflare and Neon dashboards and your evidence folders (no names, ever).

**What you'll make** (much of it is finished at home): `venture/product/` with the worker on Pi Durable, `src/tools/`, `src/dsor/` (the governed door and its adapter for your own store), receipts in R2 under the company's key, the approval by signed link, `test/contract/` and the hard tests passing from recorded answers, and `docs/cost-report.md` (fifty jobs against step 13's model); your approval decision in the decision log, tagged `step-18-done`.

## The plan for the 3 hours

| Start | Do | Where |
| --- | --- | --- |
| 0:00 | Recall of the reading, then a 10-minute concept talk | — |
| 0:15 | Start a new session for this step | Step 18, instruction 1 |
| 0:30 | Tests first | Step 18, instruction 2 |
| 1:15 | Build in steps | Step 18, instruction 3 |
| 2:00 | Build the approval | Step 18, instruction 4 |
| 2:40 | 🔍 Peer check: a classmate checks your work as a skeptic | Below |
| 2:50 | Check each step with the work-checker skill, then commit and push | Done today when |

The times are a plan, not a rule: if a block runs over, finish its checks and move the next block home. A main decision is never moved after your AI: if it runs late, write and commit it at home before you ask your AI anything about it.

## Today, step by step

### Step 18: Build the Durable Worker

Today: instructions 1 to 4, in this order. The [step itself](../../step-18-build-the-durable-worker/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** for Ledger Desk, the worker categorizes a shop's transactions, asks the owner about the unclear ones, and prepares the entries for the accountant's approval. The owner can also just tell it: "paid 4,250 to Metro Flour today", with a photo of the receipt, and the worker records it. If it crashes after posting an entry, it must never post it twice.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks what happens when the worker is wrong. As your **developer**, it builds the durable worker tests first, breaks it and prices it. As your **domain expert**, it writes the cases the approval must catch, for your expert to confirm. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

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

### 🔍 Peer check (10 minutes)

Swap seats with a classmate and check their work as a skeptic: pick one side effect in your buddy's worker and find where its idempotency key is saved; then run their crash test and check the entry exists exactly once. Try to approve with a link meant for someone else. Tell each other what you found before you commit; it isn't graded.

## Done today when

Tick each box before you leave. A box you can't tick is the first thing you do at home.

- [ ] Step 18: today's work (instructions 1 to 4) is done, or you know exactly what is left
- [ ] Your main decision for step 18 (which actions wait for a person's approval) is in the decision log, written with every AI app closed and committed before your AI built on it
- [ ] No real person's name, contact details or customer data in any file you changed
- [ ] The work-checker skill has checked each step you worked on (`Use the work-checker skill to check my step NN before I commit.`)
- [ ] Today's work committed and pushed in GitHub Desktop

**Commit before you leave.** Ask the work-checker skill, in your step's session, to check each step you worked on; anything it lists that you finish at home is fine. Then read the whole diff in GitHub Desktop, make one commit for today's work, naming the steps in its summary, and push. You tag a step `step-NN-done` when it is finished, usually at home.

## Home work after class 11

Plan about 14 to 16 hours. Short of time? See [what to cut first](../semester-edition.md#your-home-work-budget). Each prompt below is exact: copy it as it is.

**1. Finish the work.** Step 18: instructions 5 to 8, then tag `step-18-done` and push. In short: Step 18 instruction 5: break it (the crash, two at once, the rejection, the deadline), then fifty jobs and the cost report; your own review with the chapter's checklist; the talk-through and the commit, tagged `step-18-done`.

**2. Practice questions,** on their own page: [step 18](https://panaversity.github.io/learn-ai-native-startup/practice/step-18.html). Answer each one on your own first, then read the answer and the reasons. At the end, the page gives you the step's `Practice:` and `Missed:` lines for its `NOTES.md` (your score and the domain of each miss), which step 52 gathers. Or practise with the practice-questions skill, in a new session of Claude Code or Codex (or the Claude chat tab with the skill uploaded). It gives you the same lines, and Claude or Codex also answers your questions:

```text
Practice questions for class 11.
```

Want more? The book's own lesson quizzes for the same steps:

```text
Use the practice-questions skill for the book's questions for step 18.
```

**3. Your notes and reflection.** Fill in each step's `NOTES.md` ([the layout](../notes-template.md)): the "Done when" sentence first, your route and your hours, your Dr. Gilsdorf grades, what the step asks for in it, and your reflection last: what you learned, what was hard and how you got past it, and what you will learn next on your own. Each decision goes in the decision log, not in `NOTES.md`.

**4. Check each step before you commit it,** in that step's session. Fix what it lists, then commit, tag the finished step `step-NN-done` and push in GitHub Desktop:

```text
Use the work-checker skill to check my step 18 before I commit.
```

**5. Read for the next class:** the lessons under **Before class** on [class 12](class-12.md)'s page.

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex), plus model API credit for the fifty-job run (a few dollars). R2 and Durable Objects on Cloudflare's free allowance. **Free route:** run the fifty jobs on a free model through AI Gateway, and price the paid model from its price page; tests run from recorded answers either way.

---

← [Class 10](class-10.md) · [All classes](README.md) · [Class 12](class-12.md) →
