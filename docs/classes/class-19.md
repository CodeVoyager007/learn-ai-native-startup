# Class 19: Tenant walls, deletion, personal data, and search by meaning

**Steps:** [Step 30](../../step-30-tenant-walls-and-deletion/README.md), [Step 31](../../step-31-keep-personal-data-in-its-place/README.md), [Step 32](../../step-32-search-by-meaning/README.md) · **2 meetings of 3 hours** · [week by week](README.md) · [the semester timetable](../semester-edition.md)

**The job.** Your platform now holds many companies' data in many stores: Postgres, Durable Objects, Workflows, receipts in R2, logs, AI Gateway's logs and the messaging platform. A shop that leaves asks you to delete its data, and you must be able to say what you deleted, from where, and show it, and say plainly what stays. You list every store, prove the wall in each with a suite every later step keeps passing, and build deletion with proof. Next you stop personal data reaching the places that don't need it: the model provider, logs, traces and eval sets. An open-weight privacy filter finds it, you measure the filter on your own field's text before you trust it, and you decide what each flow does with what it finds. Then customers' questions get answers from their own documents: "can I put my phone bill through the business?" is answered from that shop's policy, with the line quoted; when the policy is silent, the search says so and asks the accountant. You set the threshold for abstaining before you see the scores. What you learn to check: a search is measured by its question set, a wall by a test that tries to climb it, and a privacy filter by its recall on your own text, never by its promise.

> This page is your workspace for the class: start here, work down it, and tick the boxes at the end. Every prompt you need today is below, copied from the steps; the step READMEs stay the reference for the reading, the full checklists and anything this page doesn't cover.

**Before class: read in the book** (at home, so class time goes on building). Read the starred lesson at least; the rest are each step's *Learn first* lessons.

⭐ **If you read only one:** [19.10 Where the guarantee stops](https://agentfactory.panaversity.org/building-ai-workers/business-data-and-retrieval/where-the-guarantee-stops/), because class 19 proves each customer's data stays apart in every store, and this lesson names where that guarantee stops.

- Step 30: Tenant Walls and Deletion: [35.7 Tenants, connectors and deletion](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/tenants-connectors-and-deletion/); [Chapter 35 overview](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/overview/); [19.7 Shared tables, or a database per company?](https://agentfactory.panaversity.org/building-ai-workers/business-data-and-retrieval/three-ways-to-keep-data-apart/); [19.9 One company per transaction](https://agentfactory.panaversity.org/building-ai-workers/business-data-and-retrieval/one-company-per-transaction/); [19.10 Where the guarantee stops](https://agentfactory.panaversity.org/building-ai-workers/business-data-and-retrieval/where-the-guarantee-stops/); [19.12 Proving the data stays apart](https://agentfactory.panaversity.org/building-ai-workers/business-data-and-retrieval/proving-the-data-stays-apart/); [18.11 Can one company's answer reach another?](https://agentfactory.panaversity.org/building-ai-workers/securing-connectors/one-order-slip-per-request/); [18.13 Proving companies stay apart](https://agentfactory.panaversity.org/building-ai-workers/securing-connectors/proving-the-sign-in-keeps-companies-apart/)
- Step 31: Keep Personal Data in Its Place: [35.4 Model routing](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/model-routing/); [35.7 Tenants, connectors and deletion](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/tenants-connectors-and-deletion/); [28.3 Layers of defense that keep the agent working](https://agentfactory.panaversity.org/building-ai-workers/guardrails-and-agent-security/layers-of-defense/); [28.6 Fail closed](https://agentfactory.panaversity.org/building-ai-workers/guardrails-and-agent-security/fail-closed/); [25.5 Sanitizing input](https://agentfactory.panaversity.org/building-ai-workers/prompts-and-structured-output/sanitizing-input/)
- Step 32: Search by Meaning: Answers That Cite or Abstain: [19.13 How does a search find a rule by its meaning?](https://agentfactory.panaversity.org/building-ai-workers/business-data-and-retrieval/retrieval-from-zero/); [19.14 Where does a search by meaning go wrong?](https://agentfactory.panaversity.org/building-ai-workers/business-data-and-retrieval/embeddings-and-pgvector-in-depth/); [19.15 What if the policies do not answer the question?](https://agentfactory.panaversity.org/building-ai-workers/business-data-and-retrieval/answers-that-cite-or-abstain/); [19.16 How do you know the search still works?](https://agentfactory.panaversity.org/building-ai-workers/business-data-and-retrieval/measuring-retrieval/); [Field guide F4, Embeddings and vectors from zero](https://agentfactory.panaversity.org/building-ai-workers/business-data-and-retrieval/field-guide-business-data-and-retrieval/#f4-embeddings-and-vectors-from-zero); [19.8 What if a query forgets its company filter?](https://agentfactory.panaversity.org/building-ai-workers/business-data-and-retrieval/row-level-security/)

**New words:** **tenant key**, the company in every key, name and log field (`org:<orgId>:...`), built with the tenant helpers; **cross-tenant suite**, tests that act as one company and try to reach another's data in every store; every later step must keep it passing; **lineage record**, the proof of a deletion: what was removed, from which store, when, and what stays and why; **embedding**, a list of numbers that stands for a passage's meaning, so passages with similar meaning sit close together; **abstain**, the search saying it found nothing good enough and asking a person, instead of guessing; **retrieval question set**, questions with the passage that should answer each, run in CI to show the search still works; **personal data flow**, a path along which customer text leaves your control or is kept, such as a model call, a log or an eval set; **canary value**, a unique made-up personal value planted in a test, so finding it where it shouldn't be proves a leak.

**By the end of this class, you can:**

- list every store your platform keeps data in and prove each customer's data stays apart in all of them with a cross-tenant suite
- give each customer its own sign-in for the connectors your workers use for it, and build deletion with proof, even from append-only records
- keep personal data out of the places that don't need it with OpenAI Privacy Filter run beside your Worker, measured on your own field's text, with an action you chose for each flow and canary tests that prove it
- search customers' documents and your approved KSoR rules by meaning with pgvector under row-level security, citing the line or abstaining, measured in CI

**Your main decisions:** step 30, what deletion removes, and where the guarantee stops (before the build); step 31, what each personal data flow does with what it finds, and the recall each flow needs (before the build); step 32, when the search abstains instead of answering (before the build). Each is yours: with every AI app closed, write two real options and your choice in `venture/docs/decision-log.md`, commit a decision marked *before the build* before your AI builds on it, and only then let your co-founder argue the other side ([How every class works](../student-guide.md#how-every-class-works)).

**Have open:** Claude Code (or Codex) on your fork, a new session for each step, GitHub Desktop, `venture/docs/decision-log.md`, a terminal for keys and secrets, the Cloudflare and Neon dashboards and your evidence folders (no names, ever).

**What you'll make** (much of it is finished at home): `venture/product/docs/stores.md`, `test/cross-tenant/` across every store (Postgres, Durable Objects, Workflows, R2, logs, AI Gateway, the messaging platform), per-company connector sign-ins, `scripts/delete-conversation.ts` and `delete-company.ts` and `docs/deletion.md` with the lineage record and where the guarantee stops, tagged `step-30-done`; `docs/personal-data-flows.md` with your action per flow, the filter in a Container beside the Worker, `docs/privacy-filter-eval.md` and the canary suite in CI, tagged `step-31-done`; pgvector search with `bge-m3` embeddings, citations or abstention, and `evals/retrieval.jsonl` in CI, tested in Claude and ChatGPT, tagged `step-32-done`.

## The plan for the 2 meetings

Plan two meetings. The first covers step 30 and ends with the cross-tenant suite started. The second covers step 31 up to your actions for each personal data flow, written in the room, and starts step 32 with the question set and your abstain threshold written first.

**Meeting 1**

| Start | Do | Where |
| --- | --- | --- |
| 0:00 | Recall of the reading, then a 10-minute concept talk | — |
| 0:15 | Start a new session for this step | Step 30, instruction 1 |
| 0:40 | List every store | Step 30, instruction 2 |
| 1:40 | The cross-tenant suite | Step 30, instruction 3 |
| 2:40 | 🔍 Peer check: a classmate checks your work as a skeptic | Below |
| 2:50 | Check each step with the work-checker skill, then commit and push | Done today when |

**Meeting 2**

| Start | Do | Where |
| --- | --- | --- |
| 0:00 | Status round: what your evidence says since the last meeting | — |
| 0:15 | Start a new session for this step | Step 31, instruction 1 |
| 0:30 | Every flow, and what it needs | Step 31, instruction 2 |
| 1:10 | Start a new session for this step | Step 32, instruction 1 |
| 1:25 | Write the question set first | Step 32, instruction 2 |
| 2:05 | Tests first | Step 32, instruction 3 |
| 2:40 | 🔍 Peer check: a classmate checks your work as a skeptic | Below |
| 2:50 | Check each step with the work-checker skill, then commit and push | Done today when |

The times are a plan, not a rule: if a block runs over, finish its checks and move the next block home. A main decision is never moved after your AI: if it runs late, write and commit it at home before you ask your AI anything about it.

## Today, step by step

### Meeting 1

#### Step 30: Tenant Walls and Deletion

Today: instructions 1 to 3, in this order. The [step itself](../../step-30-tenant-walls-and-deletion/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** a shop that leaves Ledger Desk asks you to delete its data. You must be able to say what you deleted, from where, and show it, and say plainly what stays (for example, records a law requires you to keep).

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

### Meeting 2

#### Step 31: Keep Personal Data in Its Place

Today: instructions 1 and 2, in this order. The [step itself](../../step-31-keep-personal-data-in-its-place/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** an owner sends Ledger Desk a WhatsApp message: "Paid Ayesha Khan 45,000 for October, her account 0123-4567-8901, call her on 555 0142 if the bank asks." The categorizing worker needs to know this is a salary payment. It doesn't need Ayesha's account number, phone number or full name to know that, and none of them should land in a log line or a provider's request log. The close worker, which posts the entry, does need the real payee, and gets it back from your own database, never from the model.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks which copies of your customers' personal data you could defend to a buyer, and argues against one of your flow decisions. As your **developer**, it builds the filter service, the privacy module, the evaluation and the canary tests. As your **domain expert**, it explains which personal data your field's documents usually carry and which of it the work genuinely needs, for your expert to confirm. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 31, and write your "Done when" sentence at the top of `step-31-keep-personal-data-in-its-place/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-31-keep-personal-data-in-its-place/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md, venture/product/docs/stores.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Every flow, and what it needs.**

```text
Read venture/product/ and venture/product/docs/stores.md. List every flow in which customer text goes somewhere: each model call (by worker and activity, with the data classes step 29's router allows for it), every log line and trace that records message or document text, AI Gateway's logs, the messaging webhook, eval sets, and the search index. For each, say what personal data it can carry and what the destination does with it. Write the table into venture/product/docs/personal-data-flows.md with an empty "action" column, and don't fill that column: I will.
```

Now fill the action column yourself, flow by flow: pass, mask, mask and restore, route or refuse, with one line on why. Then decide how long the placeholder mapping is kept: it is personal data itself, so keep it no longer than the flows that restore from it need it, and write that retention under the table. Record the two hardest choices in `venture/docs/decision-log.md`.

#### Step 32: Search by Meaning: Answers That Cite or Abstain

Today: instructions 1 to 3, in this order. The [step itself](../../step-32-search-by-meaning/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** each shop uploads its expense policy and its accountant's past rulings. When the owner asks Claude "can I put my phone bill through the business?", Ledger Desk answers from that shop's policy, quotes the line, and links it. When the policy is silent, it says so and asks the accountant, instead of guessing.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks which questions customers really ask that your tables can't answer. As your **developer**, it builds the passages, the search and the CI check. As your **domain expert**, it drafts realistic questions and the passages that should answer them, including the trick ones. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 32, and write your "Done when" sentence at the top of `step-32-search-by-meaning/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-32-search-by-meaning/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Write the question set first.** With made-up documents for two made-up companies, write `venture/product/evals/retrieval.jsonl` yourself: at least twenty questions, each with the document and line that should answer it, five the documents don't answer, and two that only the other company's documents answer. Then:

```text
Read book lessons 19.13 to 19.16 and my evals/retrieval.jsonl. Which questions are too easy, which are phrased too close to the document, and which real customer questions are missing? Suggest additions as a table; don't edit the file.
```

**3. Tests first.**

```text
Write failing tests in venture/product/test/search/: passages carry org_id and are under forced row-level security; a search by a user of company A never returns company B's passages, even when B's passage is the closest; results below the threshold return the abstain answer; every result cites document and line; re-ingesting the same document creates no duplicates. Use the test embedder from the book's field guide F4 in CI. Show me them failing.
```

### 🔍 Peer check (10 minutes)

Swap seats with a classmate and check their work as a skeptic: run your buddy's cross-tenant suite and add one test for a store it misses; then ask their search a question their documents don't answer, and check it abstains instead of guessing. Tell each other what you found before you commit; it isn't graded.

## Done today when

Tick each box before you leave. A box you can't tick is the first thing you do at home.

- [ ] Step 30: today's work (instructions 1 to 3) is done, or you know exactly what is left
- [ ] Your main decision for step 30 (what deletion removes, and where the guarantee stops) is in the decision log, written with every AI app closed and committed before your AI built on it
- [ ] Step 31: today's work (instructions 1 and 2) is done, or you know exactly what is left
- [ ] Your main decision for step 31 (what each personal data flow does with what it finds, and the recall each flow needs) is in the decision log, written with every AI app closed and committed before your AI built on it
- [ ] Step 32: today's work (instructions 1 to 3) is done, or you know exactly what is left
- [ ] Your main decision for step 32 (when the search abstains instead of answering) is in the decision log, written with every AI app closed and committed before your AI built on it
- [ ] No real person's name, contact details or customer data in any file you changed
- [ ] The work-checker skill has checked each step you worked on (`Use the work-checker skill to check my step NN before I commit.`)
- [ ] Today's work committed and pushed in GitHub Desktop

**Commit before you leave.** Ask the work-checker skill, in your step's session, to check each step you worked on; anything it lists that you finish at home is fine. Then read the whole diff in GitHub Desktop, make one commit for today's work, naming the steps in its summary, and push. You tag a step `step-NN-done` when it is finished, usually at home.

## Home work after class 19

Plan about 28 to 30 hours. This is a heavy class: finish each build first, because the next step builds on it; if you run short, see what to cut first. Short of time? See [what to cut first](../semester-edition.md#your-home-work-budget). Each prompt below is exact: copy it as it is.

**1. Finish the work.** Step 30: instructions 4 to 7, then tag `step-30-done` and push; Step 31: instructions 3 to 8, then tag `step-31-done` and push; Step 32: instructions 4 to 7, then tag `step-32-done` and push. In short: Step 30: per-company connectors, deletion with proof, the talk-through and the commit, tagged; step 31: run the filter beside the Worker, measure it, build the privacy module and the canary tests, the talk-through and the commit, tagged; step 32: build the search, try it in Claude and ChatGPT, the talk-through and the commit, tagged.

**2. Practice questions,** on their own pages: [step 30](https://panaversity.github.io/learn-ai-native-startup/practice/step-30.html) and [step 31](https://panaversity.github.io/learn-ai-native-startup/practice/step-31.html) and [step 32](https://panaversity.github.io/learn-ai-native-startup/practice/step-32.html). Answer each one on your own first, then read the answer and the reasons. At the end, the page gives you the step's `Practice:` and `Missed:` lines for its `NOTES.md` (your score and the domain of each miss), which step 52 gathers. Or practise with the practice-questions skill, in a new session of Claude Code or Codex (or the Claude chat tab with the skill uploaded). It gives you the same lines, and Claude or Codex also answers your questions:

```text
Practice questions for class 19.
```

Want more? The book's own lesson quizzes for the same steps:

```text
Use the practice-questions skill for the book's questions for step 30.
Use the practice-questions skill for the book's questions for step 31.
Use the practice-questions skill for the book's questions for step 32.
```

**3. Your notes and reflection.** Fill in each step's `NOTES.md` ([the layout](../notes-template.md)): the "Done when" sentence first, your route and your hours, your Dr. Gilsdorf grades, what the step asks for in it, and your reflection last: what you learned, what was hard and how you got past it, and what you will learn next on your own. Each decision goes in the decision log, not in `NOTES.md`.

**4. Check each step before you commit it,** in that step's session. Fix what it lists, then commit, tag the finished step `step-NN-done` and push in GitHub Desktop:

```text
Use the work-checker skill to check my step 30 before I commit.
Use the work-checker skill to check my step 31 before I commit.
Use the work-checker skill to check my step 32 before I commit.
```

**5. Read for the next class:** the lessons under **Before class** on [class 20](class-20.md)'s page.

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex). Workers AI embeddings (`bge-m3`) fit the daily free allowance for the build. The privacy filter runs in a Cloudflare Container, which needs the Workers Paid plan. **Free route:** run the filter on your own computer for the evaluation and tests, and write down that production needs the paid plan.

---

← [Class 18](class-18.md) · [All classes](README.md) · [Class 20](class-20.md) →
