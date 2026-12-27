# Class 20: Compliance as product work, and every client, every release

**Steps:** [Step 33](../../step-33-security-and-compliance-as-product/README.md), [Step 34](../../step-34-every-client-every-release/README.md) · **3 hours** · [week by week](README.md) · [the semester timetable](../semester-edition.md)

**The job.** Your next customers will send a security questionnaire before they sign. An accounting practice that resells Ledger Desk asks who can see its clients' books, where the data is stored, which AI providers see it, how long you keep it, and how you'd know if someone looked. You rehearse that conversation with a classmate playing the practice's partner, then build the answers into the product: a framework review, three controls, and documents kept in the repo and updated with each release. Then you face a different risk: your product lives inside other companies' AI apps, which change without asking you. You turn your tool-selection eval into an automated connector eval, write a client matrix, and put a release gate in CI. What you learn to check: an AI can map your code to a framework, but only a qualified person can say you comply.

> This page is your workspace for the class: start here, work down it, and tick the boxes at the end. Every prompt you need today is below, copied from the steps; the step READMEs stay the reference for the reading, the full checklists and anything this page doesn't cover.

**Before class: read in the book** (at home, so class time goes on building). Read the starred lesson at least; the rest are each step's *Learn first* lessons.

⭐ **If you read only one:** [18.16 Who did what, for which company?](https://agentfactory.panaversity.org/building-ai-workers/securing-connectors/watching-who-did-what/), because class 20 makes compliance product work, and the audit log, who did what for which company, is the control buyers ask about first.

- Step 33: Security and Compliance as Product Work: [35.7 Tenants, connectors and deletion](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/tenants-connectors-and-deletion/); [35.4 Model routing](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/model-routing/); [18.16 Who did what, for which company?](https://agentfactory.panaversity.org/building-ai-workers/securing-connectors/watching-who-did-what/); [18.15 Running the sign-in server](https://agentfactory.panaversity.org/building-ai-workers/securing-connectors/the-sign-in-server-you-run/)
- Step 34: Every Client, Every Release: Connector Evals and Cross-Client Tests: [17.6 How do you trust a connector an agent wrote?](https://agentfactory.panaversity.org/building-ai-workers/connectors-and-mcp/specify-generate-verify/); [MCP Apps field guide F1, Testing a page](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/field-guide-mcp-apps/#f1-testing-a-page); [F2, The interactive-connector checklist](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/field-guide-mcp-apps/#f2-the-interactive-connector-checklist); [20.16 How do today's products do this?, "How to show your connector's screen in your app"](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/how-todays-tools-realize-it/#how-to-show-your-connectors-screen-in-your-app); [20.15 How do the pieces fit together?](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/how-the-pieces-fit/)

**New words:** **control**, a safeguard a framework asks for, such as an audit log or an access review, built into the product and kept current; **subprocessor**, a company that handles your customers' data for you, your model providers included; **security questionnaire**, the standard list of questions a buyer sends before signing, answered from the repo; **client matrix**, what each AI app (Claude on the web, Claude Desktop, ChatGPT) supports today, and how your product behaves in each; **release gate**, a CI check that runs the connector eval and blocks a release that breaks a tool, a screen or a confirmation; **scheduled eval**, the eval set run on a schedule, so a model or client update that breaks you is caught before customers notice.

**By the end of this class, you can:**

- review your code against the framework your buyers expect, sequence the gaps, and build audit logging, access reviews and data retention
- write a security page, a subprocessor list and questionnaire answers from the repo, and keep them current with each release
- run connector evals through the Claude API's MCP connector, write a client matrix for Claude and ChatGPT, and gate every release in CI

**Your main decisions:** step 33, which framework your buyers expect, and the three controls you build first (before the build); step 34, what blocks a release (before the build). Each is yours: with every AI app closed, write two real options and your choice in `venture/docs/decision-log.md`, commit a decision marked *before the build* before your AI builds on it, and only then let your co-founder argue the other side ([How every class works](../student-guide.md#how-every-class-works)).

**Have open:** Claude Code (or Codex) on your fork, a new session for each step, GitHub Desktop, `venture/docs/decision-log.md`, a terminal for keys and secrets, the Cloudflare and Neon dashboards and your evidence folders (no names, ever).

**What you'll make** (much of it is finished at home): `venture/docs/security/` with `framework-review.md`, `security-page.md`, `subprocessors.md` and `questionnaire.md`, and the three controls in `venture/product/`, tagged `step-33-done`; `evals/connector.jsonl` and `evals/connector/promptfooconfig.yaml` against your deployed connector, `docs/client-matrix.md`, the release gate in CI on a schedule, and screenshots from Claude, Claude Desktop and ChatGPT, tagged `step-34-done`.

## The plan for the 3 hours

| Start | Do | Where |
| --- | --- | --- |
| 0:00 | Recall of the reading, then a 10-minute concept talk | — |
| 0:15 | 🎭 Client role-play, just before the decision it informs | Below |
| 0:25 | Start a new session for this step | Step 33, instruction 1 |
| 0:40 | Choose the framework and map to it | Step 33, instruction 2 |
| 1:15 | Start a new session for this step | Step 34, instruction 1 |
| 1:30 | Write the client matrix | Step 34, instruction 2 |
| 2:05 | Write the eval set | Step 34, instruction 3 |
| 2:40 | 🔍 Peer check: a classmate checks your work as a skeptic | Below |
| 2:50 | Check each step with the work-checker skill, then commit and push | Done today when |

The times are a plan, not a rule: if a block runs over, finish its checks and move the next block home. A main decision is never moved after your AI: if it runs late, write and commit it at home before you ask your AI anything about it.

## Today, step by step

### Step 33: Security and Compliance as Product Work

Today: instructions 1 and 2, in this order. The [step itself](../../step-33-security-and-compliance-as-product/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** an accounting practice that resells Ledger Desk to its clients asks who can see their clients' books, where the data is stored, which AI providers see it, how long you keep it, and how you'd know if someone looked. You answer from the repo, the same day.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks which control a buyer will ask about first. As your **developer**, it builds the controls and the documents. As your **domain expert**, it explains the rules your field's buyers must follow, for a qualified professional to confirm. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 33, and write your "Done when" sentence at the top of `step-33-security-and-compliance-as-product/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-33-security-and-compliance-as-product/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Choose the framework and map to it.**

```text
From my interviews and pilots, help me decide which framework my target buyers will ask about (for example SOC 2, GDPR, HIPAA, or my country's data-protection law), and why. Then map venture/product/ to its relevant controls: for each control, where the product meets it (file and line, or a document), or the gap. Write venture/docs/security/framework-review.md with a remediation sequence for the gaps. Say clearly that this is preparation, not a certification or a legal opinion.
```

### Step 34: Every Client, Every Release: Connector Evals and Cross-Client Tests

Today: instructions 1 to 3, in this order. The [step itself](../../step-34-every-client-every-release/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** every Monday, and before every release, Ledger Desk's eval set asks forty realistic questions through the connector ("what's open for October?", "approve the close", "can I expense my phone?") and checks the right tool, the right screen and the right confirmation. When a model update made the review screen appear for a simple status question, the eval caught it before any shop did.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks which failure in which client would cost you a customer. As your **developer**, it builds the eval runner, the CI gate and the scheduled run. As your **domain expert**, it writes requests the way a busy professional in your field would really type them. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 34, and write your "Done when" sentence at the top of `step-34-every-client-every-release/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-34-every-client-every-release/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Write the client matrix.**

```text
Read the MCP extensions client support matrix, book lesson 20.16 and my MCP server. Draft venture/product/docs/client-matrix.md: for Claude on the web, Claude Desktop and ChatGPT, what each supports today for screens, Tasks, Events, elicitation and skills, which fallback my server uses where support is missing, and a short manual test for each. Mark anything you couldn't confirm from the docs as unconfirmed. I'll check it against the apps.
```

**3. Write the eval set.** Grow your step 21 `evals/tool-selection.jsonl` into `evals/connector.jsonl` yourself: at least forty requests with the expected tool, screen and confirmation. Then:

```text
Read my evals/connector.jsonl and my tool and screen descriptions. Which requests are too easy, which expected outcomes would you argue with, and which kinds of customer request are missing (no tool needed, ambiguous, an approval without confirmation, a question about another company)? Suggest additions as a table; don't edit the file.
```

### 🎭 Client role-play (10 minutes)

Your buddy plays a partner at an accounting practice that wants to resell your product to its clients, with a card from the instructor; you ask what their clients and their own regulators will need, without promising any control you haven't built, before you choose the framework and the first three controls. Then swap roles with a different card. Write three lines in `NOTES.md` under **Client role-play**: what the client said, what you learned, what you changed.

### 🔍 Peer check (10 minutes)

Swap seats with a classmate and check their work as a skeptic: ask your buddy three questions from a security questionnaire and check each answer against the code; then break one tool description in their connector and see if the release gate blocks it. Tell each other what you found before you commit; it isn't graded.

## Done today when

Tick each box before you leave. A box you can't tick is the first thing you do at home.

- [ ] Step 33: today's work (instructions 1 and 2) is done, or you know exactly what is left
- [ ] Your main decision for step 33 (which framework your buyers expect, and the three controls you build first) is in the decision log, written with every AI app closed and committed before your AI built on it
- [ ] Step 34: today's work (instructions 1 to 3) is done, or you know exactly what is left
- [ ] Your main decision for step 34 (what blocks a release) is in the decision log, written with every AI app closed and committed before your AI built on it
- [ ] Three role-play lines are in `NOTES.md`
- [ ] No real person's name, contact details or customer data in any file you changed
- [ ] The work-checker skill has checked each step you worked on (`Use the work-checker skill to check my step NN before I commit.`)
- [ ] Today's work committed and pushed in GitHub Desktop

**Commit before you leave.** Ask the work-checker skill, in your step's session, to check each step you worked on; anything it lists that you finish at home is fine. Then read the whole diff in GitHub Desktop, make one commit for today's work, naming the steps in its summary, and push. You tag a step `step-NN-done` when it is finished, usually at home.

## Home work after class 20

Plan about 15 to 17 hours. Short of time? See [what to cut first](../semester-edition.md#your-home-work-budget). Each prompt below is exact: copy it as it is.

**1. Finish the work.** Step 33: instructions 3 to 7, then tag `step-33-done` and push; Step 34: instructions 4 to 8, then tag `step-34-done` and push. In short: Step 33: build the three controls, write the customer-facing documents, keep them current, the talk-through and the commit, tagged; step 34: build the runner and the gate, the manual pass in three clients, the four-level verification and `VERIFICATION.md`, the talk-through and the commit, tagged.

**2. Practice questions,** on their own pages: [step 33](https://panaversity.github.io/learn-ai-native-startup/practice/step-33.html) and [step 34](https://panaversity.github.io/learn-ai-native-startup/practice/step-34.html). Answer each one on your own first, then read the answer and the reasons. At the end, the page gives you the step's `Practice:` and `Missed:` lines for its `NOTES.md` (your score and the domain of each miss), which step 52 gathers. Or practise with the practice-questions skill, in a new session of Claude Code or Codex (or the Claude chat tab with the skill uploaded). It gives you the same lines, and Claude or Codex also answers your questions:

```text
Practice questions for class 20.
```

Want more? The book's own lesson quizzes for the same steps:

```text
Use the practice-questions skill for the book's questions for step 33.
Use the practice-questions skill for the book's questions for step 34.
```

**3. Your notes and reflection.** Fill in each step's `NOTES.md` ([the layout](../notes-template.md)): the "Done when" sentence first, your route and your hours, your Dr. Gilsdorf grades, what the step asks for in it, and your reflection last: what you learned, what was hard and how you got past it, and what you will learn next on your own. Each decision goes in the decision log, not in `NOTES.md`.

**4. Check each step before you commit it,** in that step's session. Fix what it lists, then commit, tag the finished step `step-NN-done` and push in GitHub Desktop:

```text
Use the work-checker skill to check my step 33 before I commit.
Use the work-checker skill to check my step 34 before I commit.
```

**5. Read for the next class:** the lessons under **Before class** on [class 21](class-21.md)'s page.

**As an FDE:** The role-play partner is the reviewer an FDE meets on every regulated engagement: a client's compliance or IT lead. The controls you build first are the ones that unblock a client's procurement.

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex), plus model credit for connector eval runs through the Claude API (cents to a few dollars a run; estimate first). **Free route:** run the eval on a free model through AI Gateway between releases, and run it through the Claude API under a small spending limit before a release you announce; say so in the client matrix.

---

← [Class 19](class-19.md) · [All classes](README.md) · [Class 21](class-21.md) →
