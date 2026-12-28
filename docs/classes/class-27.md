# Class 27: Your moat

**Steps:** [Step 45](../../step-45-your-moat/README.md) · **3 hours** · [week by week](README.md) · [the semester timetable](../semester-edition.md)

**The job.** If a well-funded rival copied your product today, would your users stay? A generic AI bookkeeper can categorize a coffee. Ledger Desk knows that a supplier's credit note in one format reverses last month's invoice, and that one bank's feed duplicates refunds. Two hundred such cases, each from a real close, are what a copycat doesn't have. You build the edge-case suite with your expert, put their knowledge into the product, add one deep integration and your first external adapter behind the governed door, check whether growth compounds, and rehearse what happens if an incumbent platform cuts you off. Then you write where your moat really is, from the evidence, and the triggers that would make you pivot. What you learn to check: anything in a feature list is not a moat.

> This page is your workspace for the class: start here, work down it, and tick the boxes at the end. Every prompt you need today is below, copied from the steps; the step READMEs stay the reference for the reading, the full checklists and anything this page doesn't cover.

**Before class: read in the book** (at home, so class time goes on building). Read the starred lesson at least; the rest are each step's *Learn first* lessons.

⭐ **If you read only one:** [36.6 From reasoning to code](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-self-improvement-platform/from-reasoning-to-code/), because class 27 builds your moat, and turning reasoning into code is one of the things a copycat can't do quickly.

- Step 45: Your Moat: [36.6 From reasoning to code](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-self-improvement-platform/from-reasoning-to-code/); [16.3 Writing a skill with the expert](https://agentfactory.panaversity.org/building-ai-workers/skills-and-plugins/writing-a-skill-with-the-expert/)

**New words:** **moat**, what a well-funded rival can't copy quickly: your expert's judgment on hard cases, the corrections real jobs produced, what customers built on you; **edge-case suite**, real scenarios a generic competitor would get wrong, each a test, growing as new ones appear: a map of your moat; **switching cost**, what a customer would lose or have to redo to leave you; **growth loop**, a way each customer brings the next, measured, not assumed; **platform cut-off test**, what still works if an incumbent platform shuts your access, rehearsed in staging; **pivot trigger**, the evidence that would make you change course, written before you need it.

**By the end of this class, you can:**

- build an edge-case suite from real scenarios your expert has seen, and put the expert's knowledge into the product as skills and approved procedures
- feed accept and reject signals into the learning loop, add one deep integration and your first external DSoR adapter, and audit what customers built on you
- check whether your growth compounds, run the platform cut-off test, and write the moat narrative with your pivot triggers

**Your main decisions:** step 45, where your moat really is, and your pivot triggers (after the evidence). Each is yours: with every AI app closed, write two real options and your choice in `venture/docs/decision-log.md`, commit a decision marked *before the build* before your AI builds on it, and only then let your co-founder argue the other side ([How every class works](../student-guide.md#how-every-class-works)).

**Have open:** Claude Code (or Codex) on your fork, a new session for each step, GitHub Desktop, `venture/docs/decision-log.md`, a terminal for keys and secrets, the Cloudflare and Neon dashboards, your evidence folders (no names, ever) and Stripe's dashboard in test mode.

**What you'll make** (much of it is finished at home): `venture/product/test/edge-cases/` and `docs/edge-cases.md`, expert knowledge in `venture/ksor/` and skills, `venture/docs/integration-audit.md`, the external DSoR adapter (for example QuickBooks) passing the same contract suite, `venture/docs/growth-and-platform-risk.md` with the cut-off rehearsal, and `venture/docs/moat.md` with your pivot triggers, tagged `step-45-done`.

## The plan for the 3 hours

| Start | Do | Where |
| --- | --- | --- |
| 0:00 | Recall of the reading, then a 10-minute concept talk | — |
| 0:15 | Start a new session for this step | Step 45, instruction 1 |
| 0:30 | The edge-case suite | Step 45, instruction 2 |
| 1:15 | Knowledge in the product, and signals | Step 45, instruction 3 |
| 2:00 | Integrations | Step 45, instruction 4 |
| 2:40 | 🔍 Peer check: a classmate checks your work as a skeptic | Below |
| 2:50 | Check each step with the work-checker skill, then commit and push | Done today when |

The times are a plan, not a rule: if a block runs over, finish its checks and move the next block home. A main decision is never moved after your AI: if it runs late, write and commit it at home before you ask your AI anything about it.

## Today, step by step

### Step 45: Your Moat

Today: instructions 1 to 4, in this order. The [step itself](../../step-45-your-moat/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** a generic AI bookkeeper can categorize a coffee. Ledger Desk knows that a supplier's credit note in one format reverses last month's invoice, that a market stall's cash takings need a different close, and that one bank's feed duplicates refunds. Two hundred such cases, each from a real close, are what a copycat doesn't have.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it argues that your moat is weaker than you think. As your **developer**, it builds the edge-case suite and the integrations. As your **domain expert**, it writes the hard edge cases a professional in the field meets, for your expert to confirm. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 45, and write your "Done when" sentence at the top of `step-45-your-moat/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-45-your-moat/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. The edge-case suite.** In sessions with your expert, collect real situations a generic competitor would get wrong. Write rough notes outside the repo.

```text
Here are anonymized notes on edge cases from our expert: [paste]. For each, write a test case in venture/product/test/edge-cases/ with synthetic data shaped like the real situation, the right answer as the expert gives it, and one line on why a generic competitor would get it wrong. Don't invent cases or answers. Then run the suite on our worker and on a plain model with no skills or memory, and show me where each fails.
```

**3. Knowledge in the product, and signals.**

```text
For every edge case the worker failed, propose the smallest addition to our skills or approved procedures that would fix it, with its source from the expert. I and the expert approve each. Then make sure every reviewer correction is recorded with its reason in the experience records, and that the edge-case suite runs in CI.
```

**4. Integrations.**

```text
From usage data and my notes on customer conversations (anonymized), draft venture/docs/integration-audit.md: what each customer segment has built on us, what they depend on, and their switching cost. Then help me spec one integration customers would build on, and build it with tests first: documented, versioned, signed where it sends events, and scoped to the customer's company.
```

Then build your first external adapter:

```text
Read the vendor's developer docs for [QuickBooks Online, or the system most of my customers use] and my port in src/dsor/ and test/contract/. In the vendor's sandbox, build an adapter for the port: OAuth per company (tokens encrypted, refreshed, never logged), its rate limits, a timeout treated as OUTCOME_UNKNOWN and reconciled by looking the entry up by its idempotency key (never retried blindly, and settled by a person if the lookup can't), a declared list of what it can't do, and a re-read before every write. Store each company's tokens under its own key, look them up only from the verified company, check the connected account on every call, and run the cross-tenant suite against this adapter. Write the mirror rule in docs/architecture.md: what we keep in Neon (audit log, search embeddings with source ID and last-synced time, golden-set fixtures), how webhooks and a nightly check refresh it, and when data counts as stale. Run the contract tests against it, and list every test it fails and why. Don't touch any tool. Then switch one made-up company to it in its settings and run a close end to end.
```

### 🔍 Peer check (10 minutes)

Swap seats with a classmate and check their work as a skeptic: read your buddy's edge-case suite and pick one case: did it come from a real close and the expert, or from the AI? Then read their pivot triggers: could each one actually be set off? Tell each other what you found before you commit; it isn't graded.

## Done today when

Tick each box before you leave. A box you can't tick is the first thing you do at home.

- [ ] Step 45: today's work (instructions 1 to 4) is done, or you know exactly what is left
- [ ] No real person's name, contact details or customer data in any file you changed
- [ ] The work-checker skill has checked each step you worked on (`Use the work-checker skill to check my step NN before I commit.`)
- [ ] Today's work committed and pushed in GitHub Desktop

**Commit before you leave.** Ask the work-checker skill, in your step's session, to check each step you worked on; anything it lists that you finish at home is fine. Then read the whole diff in GitHub Desktop, make one commit for today's work, naming the steps in its summary, and push. You tag a step `step-NN-done` when it is finished, usually at home.

## Home work after class 27

Plan about 12 to 14 hours. Short of time? See [what to cut first](../semester-edition.md#your-home-work-budget). Each prompt below is exact: copy it as it is.

**1. Finish the work.** Step 45: instructions 5 to 8, then tag `step-45-done` and push. In short: Step 45: growth loops and the cut-off test, the narrative, your decision on where the moat is and the pivot triggers, the talk-through and the commit, tagged `step-45-done`; the vendor's marketplace review for the adapter started.

**2. Practice questions,** on their own page: [step 45](https://panaversity.github.io/learn-ai-native-startup/practice/step-45.html). Answer each one on your own first, then read the answer and the reasons. At the end, the page gives you the step's `Practice:` and `Missed:` lines for its `NOTES.md` (your score and the domain of each miss), which step 52 gathers. Or practise with the practice-questions skill, in a new session of Claude Code or Codex (or the Claude chat tab with the skill uploaded). It gives you the same lines, and Claude or Codex also answers your questions:

```text
Practice questions for class 27.
```

Want more? The book's own lesson quizzes for the same steps:

```text
Use the practice-questions skill for the book's questions for step 45.
```

**3. Your notes and reflection.** Fill in each step's `NOTES.md` ([the layout](../notes-template.md)): the "Done when" sentence first, your route and your hours, your Dr. Gilsdorf grades, what the step asks for in it, and your reflection last: what you learned, what was hard and how you got past it, and what you will learn next on your own. Each decision goes in the decision log, not in `NOTES.md`.

**4. Check each step before you commit it,** in that step's session. Fix what it lists, then commit, tag the finished step `step-NN-done` and push in GitHub Desktop:

```text
Use the work-checker skill to check my step 45 before I commit.
```

**5. Read for the next class:** the lessons under **Before class** on [class 28](class-28.md)'s page.

**As an FDE:** Your vendor adapter is the FDE's daily work: inside a client's existing systems, with the client's own credentials, keeping their data in their accounts. Note what a client would have to grant you, and what you would refuse to copy.

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex), plus a vendor's sandbox account for the adapter (free for developers at QuickBooks and Xero; check current terms). **Free route:** the same.

---

← [Class 26](class-26.md) · [All classes](README.md) · [Class 28](class-28.md) →
