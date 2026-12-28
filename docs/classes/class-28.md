# Class 28: The company runs on workers, and enterprise ready

**Steps:** [Step 46](../../step-46-the-company-runs-on-workers/README.md), [Step 47](../../step-47-enterprise-ready/README.md) · **2 meetings of 3 hours** · [week by week](README.md) · [the semester timetable](../semester-edition.md)

**The job.** The Scale stage's exit test is a company that keeps working without its founder in the loop. You find everything that still runs through you and hand at least two of your own operations to AI Workers on your own platform, for Ledger Desk support triage and renewal tracking, each with a role contract and an escalation path. Then you test it for real: a week away, and a log of what stalled. Your company proves its own product by depending on it. In the second half, larger customers buy differently: an accounting firm with forty clients asks for SSO, a 99.5 percent service level, a named support contact, documentation and a sandbox. You rehearse their procurement call with a classmate, then build what three target accounts would need. What you learn to check: a worker that hands everything back to you isn't running the company.

> This page is your workspace for the class: start here, work down it, and tick the boxes at the end. Every prompt you need today is below, copied from the steps; the step READMEs stay the reference for the reading, the full checklists and anything this page doesn't cover.

**Before class: read in the book** (at home, so class time goes on building). Read the starred lesson at least; the rest are each step's *Learn first* lessons.

⭐ **If you read only one:** [35.5 The role contract in code](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/the-role-contract-in-code/), because class 28 hands your own operations to workers, and each one needs a role contract saying what it may do alone.

- Step 46: The Company Runs on Workers: [35.3 The control plane](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/the-control-plane/); [35.5 The role contract in code](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/the-role-contract-in-code/); [34.6 Approval at two levels](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/workers-delegate-workflows-execute/approval-at-two-levels/)
- Step 47: Enterprise Ready: [18.14 How does a company come in, change and leave?](https://agentfactory.panaversity.org/building-ai-workers/securing-connectors/a-companys-life/); [18.15 Running the sign-in server](https://agentfactory.panaversity.org/building-ai-workers/securing-connectors/the-sign-in-server-you-run/); [19.7 Shared tables, or a database per company?](https://agentfactory.panaversity.org/building-ai-workers/business-data-and-retrieval/three-ways-to-keep-data-apart/)

**New words:** **bottleneck map**, everything that still runs through the founder, with how often and how long it waits; **internal tenant**, your own company as a tenant on your own platform, so your operations run on your product; **escalation path**, who a worker hands a case to when it may not act alone, and how fast; **week away**, five working days with the founder unreachable, with a log of what stalled and the fixes; **procurement**, the buyer's process before a large contract: security, legal and finance reviews; **single sign-on (SSO)**, a customer's staff signing in with their company's own identity provider, through Better Auth's SSO plugin.

**By the end of this class, you can:**

- map what still runs through you, hand at least two of your own operations to AI Workers on your platform with role contracts and escalation paths
- take a week away and log what stalled, then fix it
- find what three target accounts would ask for, and build it: documentation, a support playbook, service levels you can enforce, SSO and a sandbox tenant

**Your main decisions:** step 46, which two operations you hand to workers (after the evidence); step 47, which enterprise gaps you close first (after the evidence). Each is yours: with every AI app closed, write two real options and your choice in `venture/docs/decision-log.md`, commit a decision marked *before the build* before your AI builds on it, and only then let your co-founder argue the other side ([How every class works](../student-guide.md#how-every-class-works)).

**Have open:** Claude Code (or Codex) on your fork, a new session for each step, GitHub Desktop, `venture/docs/decision-log.md`, a terminal for keys and secrets, the Cloudflare and Neon dashboards, your evidence folders (no names, ever) and Stripe's dashboard in test mode.

**What you'll make** (much of it is finished at home): `venture/docs/operations/bottleneck-map.md`, two internal workers on your platform (for example support triage and renewal tracking) with role contracts and escalation paths, and `venture/docs/operations/week-away.md`, tagged `step-46-done` once the week is logged; `venture/docs/enterprise/gap-analysis.md`, product documentation in `venture/docs/product/`, `venture/docs/enterprise/support-playbook.md` and `service-levels.md`, SSO and a sandbox tenant in `venture/product/`, tagged `step-47-done`.

## The plan for the 2 meetings

Plan two meetings. The first covers step 46 up to the bottleneck map and your internal workers, and fixes the dates of the week away with your pilot customers. The second, after the week away, reads your stall log together and starts step 47's enterprise gaps with the procurement role-play.

**Meeting 1**

| Start | Do | Where |
| --- | --- | --- |
| 0:00 | Recall of the reading, then a 10-minute concept talk | — |
| 0:15 | Start a new session for this step | Step 46, instruction 1 |
| 0:40 | Map the bottlenecks | Step 46, instruction 2 |
| 1:40 | Build your own workers | Step 46, instruction 3 |
| 2:40 | 🔍 Peer check: a classmate checks your work as a skeptic | Below |
| 2:50 | Check each step with the work-checker skill, then commit and push | Done today when |

**Meeting 2 (after the week away)**

| Start | Do | Where |
| --- | --- | --- |
| 0:00 | Status round: what your evidence says since the last meeting | — |
| 0:15 | 🎭 Client role-play, just before the decision it informs | Below |
| 0:25 | Start a new session for this step | Step 47, instruction 1 |
| 1:05 | The gap analysis | Step 47, instruction 2 |
| 2:40 | 🔍 Peer check: a classmate checks your work as a skeptic | Below |
| 2:50 | Check each step with the work-checker skill, then commit and push | Done today when |

The times are a plan, not a rule: if a block runs over, finish its checks and move the next block home. A main decision is never moved after your AI: if it runs late, write and commit it at home before you ask your AI anything about it.

## Today, step by step

### Meeting 1

#### Step 46: The Company Runs on Workers

Today: instructions 1 to 3, in this order. The [step itself](../../step-46-the-company-runs-on-workers/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** Ledger Desk's support triage and its renewal tracking run as workers on the Ledger Desk platform. Support questions are answered from the docs or routed to the right person; renewals due next month get their reminders and their contracts of success reviewed. The founders take a week off, and the closes still finish by the fifth.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks which work you still do that a worker could. As your **developer**, it builds your company's own workers. As your **domain expert**, it explains how a firm in your field runs its back office. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 46, and write your "Done when" sentence at the top of `step-46-the-company-runs-on-workers/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-46-the-company-runs-on-workers/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Map the bottlenecks.**

```text
Read venture/docs/operations/founder-audit.md, cadence.md and bug-triage.md, and my decision log. Help me write venture/docs/operations/bottleneck-map.md: every workflow, decision and approval that still routes through me, how often, and what stalls if I'm unreachable for a week. Rank them by what a week's stall would cost. Recommend two operations to hand to workers first.
```

**3. Build your own workers.** Write each worker's role contract yourself in `venture/product/docs/internal-workers.md`: its job, its tools, what it may do alone, what it must escalate, to whom (by role) and how fast.

```text
Read my internal-workers.md. Register my company as an internal tenant on our platform and build the two workers as worker definitions in the control plane, with their role contracts checked in code and escalation through the approval mechanism, tests first from recorded answers. Each escalation must reach the named role within the stated time, and nothing outside the contract may happen without a person. Run the full test suite, including the cross-tenant suite.
```

### Meeting 2 (after the week away)

#### Step 47: Enterprise Ready

Today: instructions 1 and 2, in this order. The [step itself](../../step-47-enterprise-ready/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** an accounting firm with forty small-business clients wants to run all of them on Ledger Desk. It asks for single sign-on for its staff, a 99.5 percent service level on closes, a named support contact, documentation for its team, and a sandbox to try it with made-up clients first.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it plays an enterprise buyer's procurement team. As your **developer**, it builds single sign-on and the sandbox. As your **domain expert**, it explains what larger firms in your field require of a supplier. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 47, and write your "Done when" sentence at the top of `step-47-enterprise-ready/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-47-enterprise-ready/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. The gap analysis.**

```text
From my notes on conversations with larger prospects (anonymized) and public procurement requirements for my vertical, draft venture/docs/enterprise/gap-analysis.md for three target accounts described by segment and size only: what their procurement, security and legal teams will ask for before a multi-year contract, what we already have (with links to venture/docs/security/ and the product), the gaps, and a plan in order of what blocks a sale first.
```

### 🎭 Client role-play (10 minutes)

Your buddy plays the operations lead at an accounting firm with forty small-business clients, running procurement, with a card from the instructor; you find out what their security, legal and finance reviews will ask for before you write the gap analysis. Then swap roles with a different card. Write three lines in `NOTES.md` under **Client role-play**: what the client said, what you learned, what you changed.

### 🔍 Peer check (10 minutes)

Swap seats with a classmate and check their work as a skeptic: read your buddy's week-away log: what stalled, and was it fixed? Then sign in through their SSO as a person from another organization and try to reach the sandbox tenant's data. Tell each other what you found before you commit; it isn't graded.

## Done today when

Tick each box before you leave. A box you can't tick is the first thing you do at home.

- [ ] Step 46: today's work (instructions 1 to 3) is done, or you know exactly what is left
- [ ] Step 47: today's work (instructions 1 and 2) is done, or you know exactly what is left
- [ ] Three role-play lines are in `NOTES.md`
- [ ] No real person's name, contact details or customer data in any file you changed
- [ ] The work-checker skill has checked each step you worked on (`Use the work-checker skill to check my step NN before I commit.`)
- [ ] Today's work committed and pushed in GitHub Desktop

**Commit before you leave.** Ask the work-checker skill, in your step's session, to check each step you worked on; anything it lists that you finish at home is fine. Then read the whole diff in GitHub Desktop, make one commit for today's work, naming the steps in its summary, and push. You tag a step `step-NN-done` when it is finished, usually at home.

## Home work after class 28

Plan about 14 to 16 hours, plus the week away. Short of time? See [what to cut first](../semester-edition.md#your-home-work-budget). Each prompt below is exact: copy it as it is.

**1. Finish the work.** Step 46: instructions 4 to 6, then tag `step-46-done` and push; Step 47: instructions 3 to 6, then tag `step-47-done` and push. In short: Step 46: the week away, the log and the fixes, the talk-through and the commit, tagged; step 47: your decision on which gaps to close first, documentation, support and service levels, SSO and the sandbox, the talk-through and the commit, tagged.

**2. Practice questions,** on their own pages: [step 46](https://panaversity.github.io/learn-ai-native-startup/practice/step-46.html) and [step 47](https://panaversity.github.io/learn-ai-native-startup/practice/step-47.html). Answer each one on your own first, then read the answer and the reasons. At the end, the page gives you the step's `Practice:` and `Missed:` lines for its `NOTES.md` (your score and the domain of each miss), which step 52 gathers. Or practise with the practice-questions skill, in a new session of Claude Code or Codex (or the Claude chat tab with the skill uploaded). It gives you the same lines, and Claude or Codex also answers your questions:

```text
Practice questions for class 28.
```

Want more? The book's own lesson quizzes for the same steps:

```text
Use the practice-questions skill for the book's questions for step 46.
Use the practice-questions skill for the book's questions for step 47.
```

**3. Your notes and reflection.** Fill in each step's `NOTES.md` ([the layout](../notes-template.md)): the "Done when" sentence first, your route and your hours, your Dr. Gilsdorf grades, what the step asks for in it, and your reflection last: what you learned, what was hard and how you got past it, and what you will learn next on your own. Each decision goes in the decision log, not in `NOTES.md`.

**4. Check each step before you commit it,** in that step's session. Fix what it lists, then commit, tag the finished step `step-NN-done` and push in GitHub Desktop:

```text
Use the work-checker skill to check my step 46 before I commit.
Use the work-checker skill to check my step 47 before I commit.
```

**5. Read for the next class:** the lessons under **Before class** on [class 29](class-29.md)'s page.

**As an FDE:** The week away is a handover test: what runs, and who answers, when you leave the engagement. Enterprise readiness is the client's procurement checklist: SSO with their identity provider, where data is stored, a named contact.

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex), plus model credit for the internal workers. Better Auth's SSO plugin is open source. **Free route:** run the internal workers on a free model, and say so in the week-away log.

---

← [Class 27](class-27.md) · [All classes](README.md) · [Class 29](class-29.md) →
