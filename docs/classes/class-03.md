# Class 3: Agent Skills and the cloud in an afternoon

**Steps:** [Step 4](../../step-04-agent-skills/README.md), [Step 5](../../step-05-the-cloud-in-an-afternoon/README.md) · **3 hours** · [week by week](README.md) · [the semester timetable](../semester-edition.md)

**The job.** Your expert's judgment is the most valuable thing your company owns, and today it lives in one person's head. A skill is the first place it goes on paper. In the first half you write two Agent Skills: one for founder work you will repeat, and one that captures how your expert decides something real, for Ledger Desk whether a transaction is a business expense or the owner's personal spending. Before you write it, you rehearse the conversation with your expert in a role-play. In the second half you meet the cloud once, on something small: a Worker, a Durable Object and a Neon table that each company can read only its own rows of. It is your first lesson in multi-tenancy, the rule that runs through the whole academy. What you learn to check: a skill is tested on real inputs, and a tenant wall is proved by a query that fails.

> This page is your workspace for the class: start here, work down it, and tick the boxes at the end. Every prompt you need today is below, copied from the steps; the step READMEs stay the reference for the reading, the full checklists and anything this page doesn't cover.

**Before class: read in the book** (at home, so class time goes on building). Read the starred lesson at least; the rest are each step's *Learn first* lessons.

⭐ **If you read only one:** [16.3 Writing a skill with the expert](https://agentfactory.panaversity.org/building-ai-workers/skills-and-plugins/writing-a-skill-with-the-expert/), because class 3's expert skill is written with your expert, and this lesson shows how to get their method out of their head.

- Step 4: Agent Skills: [Chapters 12 to 20](https://agentfactory.panaversity.org/building-ai-workers/overview/); [16.1 From a prompt you repeat to a skill](https://agentfactory.panaversity.org/building-ai-workers/skills-and-plugins/from-a-prompt-to-a-skill/); [16.2 Choosing the right piece](https://agentfactory.panaversity.org/building-ai-workers/skills-and-plugins/choosing-the-right-piece/); [16.3 Writing a skill with the expert](https://agentfactory.panaversity.org/building-ai-workers/skills-and-plugins/writing-a-skill-with-the-expert/); [16.9 Installing is a trust decision](https://agentfactory.panaversity.org/building-ai-workers/skills-and-plugins/installing-is-a-trust-decision/)
- Step 5: The Cloud in an Afternoon: [19.2 Tables, rows and keys](https://agentfactory.panaversity.org/building-ai-workers/business-data-and-retrieval/tables-rows-and-keys-from-zero/); [19.8 Row-level security](https://agentfactory.panaversity.org/building-ai-workers/business-data-and-retrieval/row-level-security/); [19.17 A database behind a stateless server](https://agentfactory.panaversity.org/building-ai-workers/business-data-and-retrieval/a-database-behind-a-stateless-server/)

**New words:** **Agent Skill**, a folder with a `SKILL.md` that tells the AI how to do one kind of task, the same way every time; **progressive disclosure**, the AI reads only each skill's short description until a task needs it, then loads the rest; **expert skill**, a skill that captures a piece of your expert's craft, written from their words, not invented by the AI; **Durable Object**, a small Cloudflare object with its own state, one per key, which survives between requests; **row-level security (RLS)**, a rule in the database that lets each company read only its own rows, even if a query forgets to filter; **tenant**, one customer company on your platform; many tenants share it, and none may see another's data.

**By the end of this class, you can:**

- write two Agent Skills, a founder skill and an expert skill from an hour with your expert, test both and fix the description the AI misuses
- deploy a Cloudflare Worker with a Durable Object and a Neon table under row-level security, with a billing notification set first
- prove the tenant wall: a query as one company that cannot see another's rows, then delete everything you deployed

**Your main decisions:** step 04, what the expert skill covers, and when it should be picked (before the build); step 05, what the tenant wall must prove, and which query must fail (before the build). Each is yours: with every AI app closed, write two real options and your choice in `venture/docs/decision-log.md`, commit a decision marked *before the build* before your AI builds on it, and only then let your co-founder argue the other side ([How every class works](../student-guide.md#how-every-class-works)).

**Have open:** Claude Code (or Codex) on your fork, a new session for each step, GitHub Desktop, `venture/docs/decision-log.md`, a terminal for keys and secrets and the Cloudflare and Neon dashboards.

**What you'll make** (much of it is finished at home): `venture/skills/` with your founder skill and your expert skill (copied to `.claude/skills/` and `.agents/skills/`) and `TESTS.md` with real inputs, tagged `step-04-done`; `venture/toolkit/cloud-afternoon/` with `/hello`, `/count/<company>` and `/rows`, the proof that one company can't read another's rows, and `CLEANUP.md` showing what you deleted, tagged `step-05-done`.

## The plan for the 3 hours

| Start | Do | Where |
| --- | --- | --- |
| 0:00 | Recall of the reading, then a 10-minute concept talk | — |
| 0:15 | 🎭 Client role-play, just before the decision it informs | Below |
| 0:25 | Start a new session for this step | Step 4, instruction 1 |
| 0:35 | Write the founder skill | Step 4, instruction 2 |
| 1:00 | Capture your expert's method | Step 4, instruction 3 |
| 1:25 | Start a new session for this step | Step 5, instruction 1 |
| 1:35 | Set the notification first | Step 5, instruction 2 |
| 2:00 | Deploy a Worker and a Durable Object | Step 5, instruction 3 |
| 2:25 | Add Neon with row-level security | Step 5, instruction 4 |
| 2:40 | 🔍 Peer check: a classmate checks your work as a skeptic | Below |
| 2:50 | Check each step with the work-checker skill, then commit and push | Done today when |

The times are a plan, not a rule: if a block runs over, finish its checks and move the next block home. A main decision is never moved after your AI: if it runs late, write and commit it at home before you ask your AI anything about it.

## Today, step by step

### Step 4: Agent Skills

Today: instructions 1 to 3, in this order. The [step itself](../../step-04-agent-skills/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** your expert's judgment is the most valuable thing your company owns, and today it lives in one person's head. A skill is the first place it goes on paper. For Ledger Desk: how your accountant decides whether a transaction is a business expense or the owner's personal spending.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks which judgment is worth turning into a skill. As your **developer**, it writes and tests both skills. As your **domain expert**, it explains your field's method step by step, so you can capture it with your expert. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 4, and write your "Done when" sentence at the top of `step-04-agent-skills/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-04-agent-skills/README.md, venture/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Write the founder skill.**

```text
Read the Agent Skills overview and best practices. Help me write venture/skills/interview-debrief/SKILL.md: a description that says exactly when to use it (and when not), then instructions that turn anonymized interview notes into three lists (confirmed, challenged, surprised), each point with a short quote and the question that drew it out, and a line on what to ask next time. It must refuse to include any name, company name or contact detail. Keep it under 80 lines. Explain each choice in the description.
```

**3. Capture your expert's method.** Spend an hour with your expert on one decision they make often. Ask for the rules, then for real (anonymized) examples where each rule applied, and for where each rule comes from (a standard, a law, their experience). Write rough notes yourself.

```text
Here are my rough notes from an hour with our expert on [the decision]: [paste]. Turn them into venture/skills/[skill-name]/SKILL.md, with the rules in the expert's words, five worked examples, and a source for each rule. Mark anything you inferred rather than read in my notes, so the expert can check it. Don't invent a rule.
```

Then take the draft back to your expert, and change what they correct. The expert, not Claude, approves every rule.

*No human expert yet?* Interview your AI as the expert instead, then check its rules yourself against primary sources ([the four rules](../../docs/one-person-unicorn.md#no-human-expert-yet-interview-ai-as-your-domain-expert)):

```text
Play an experienced professional in our field, and let me interview you about [the decision]. Walk me through five real-looking cases, one at a time: what you decide, why, and the exact primary source each rule rests on (the law or regulation and its section, the regulator's guidance, the professional standard, or the official documentation). Say plainly when a rule is your judgment rather than a source, or when it differs by country. Then draft venture/skills/[skill-name]/SKILL.md with each rule marked "draft: verify against [source]". Don't mark any rule verified; I will check each source myself.
```

Open each source yourself. For each rule it supports, change the mark to **"AI expert, verified against [source]"**; rewrite or drop each rule it doesn't. Your expert, when you find one, still checks the skill.

### Step 5: The Cloud in an Afternoon

Today: instructions 1 to 4, in this order. The [step itself](../../step-05-the-cloud-in-an-afternoon/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** from your first pilot, you will hold several businesses' books on one platform. One leak between them ends the company. For Ledger Desk: two made-up shops in one table, and a query as one shop that cannot see the other's rows.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks what you would do if a bill surprised you. As your **developer**, it deploys the Worker, the Durable Object and Neon, proves the wall and deletes it all. This step doesn't need its **domain expert** role.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 5, and write your "Done when" sentence at the top of `step-05-the-cloud-in-an-afternoon/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-05-the-cloud-in-an-afternoon/README.md, venture/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Set the notification first.** Ask the agent to turn on a Cloudflare billing notification with cf (`npx cf alerting policies create`, alert type `billing_usage_alert`), and read the command before you approve it. In Neon, note your plan's limits. Write both in `NOTES.md`. Nothing is deployed until these are set.

**3. Deploy a Worker and a Durable Object.**

```text
Read the Cloudflare CLI's first-Worker guide and the Durable Objects docs. In venture/toolkit/cloud-afternoon/, create a TypeScript Worker with cf init (Cloudflare's CLI; if it asks a question you can't answer, stop and ask me) named [venture]-toolkit with a /hello route and a /count/<company> route that increments a Durable Object named "company:<company>". Set compatibilityDate in cloudflare.config.ts to today's date in UTC, and declare the Durable Object there with exports.durableObject({ storage: "sqlite" }). Explain why the object's name decides whose counter it is. Then run it locally with cf dev and show me two companies' counters staying apart. Ask me before you deploy.
```

**4. Add Neon with row-level security.**

```text
Read Neon's row-level security guide. Create a migration for a table notes(company_id text, body text) with row-level security enabled and forced, a policy USING and WITH CHECK on current_setting('app.company_id', true), and a database role for the Worker without BYPASSRLS. Insert two made-up companies' rows. Add a /rows route that, inside one transaction, sets app.company_id with set_config(..., true) from a test header and reads the rows. Keep the connection string in .dev.vars, git-ignored, with a .dev.vars.example placeholder. Explain each line of the policy.
```

### 🎭 Client role-play (10 minutes)

Your buddy plays your expert, an accountant who has never written their method down, with a card from the instructor; you ask about the last few transactions they had to decide on until you can state one rule in their words, before you decide what the expert skill covers. Then swap roles with a different card. Write three lines in `NOTES.md` under **Client role-play**: what the client said, what you learned, what you changed.

### 🔍 Peer check (10 minutes)

Swap seats with a classmate and check their work as a skeptic: try your buddy's expert skill on an input the expert never saw; does the AI pick it, and does it follow the expert's words or its own? Then query their Neon table as one company and try to read the other's rows. Tell each other what you found before you commit; it isn't graded.

## Done today when

Tick each box before you leave. A box you can't tick is the first thing you do at home.

- [ ] Step 4: today's work (instructions 1 to 3) is done, or you know exactly what is left
- [ ] Your main decision for step 4 (what the expert skill covers, and when it should be picked) is in the decision log, written with every AI app closed and committed before your AI built on it
- [ ] Step 5: today's work (instructions 1 to 4) is done, or you know exactly what is left
- [ ] Your main decision for step 5 (what the tenant wall must prove, and which query must fail) is in the decision log, written with every AI app closed and committed before your AI built on it
- [ ] Three role-play lines are in `NOTES.md`
- [ ] No real person's name, contact details or customer data in any file you changed
- [ ] The work-checker skill has checked each step you worked on (`Use the work-checker skill to check my step NN before I commit.`)
- [ ] Today's work committed and pushed in GitHub Desktop

**Commit before you leave.** Ask the work-checker skill, in your step's session, to check each step you worked on; anything it lists that you finish at home is fine. Then read the whole diff in GitHub Desktop, make one commit for today's work, naming the steps in its summary, and push. You tag a step `step-NN-done` when it is finished, usually at home.

## Home work after class 3

Plan about 6 to 8 hours, plus an hour with your expert. Short of time? See [what to cut first](../semester-edition.md#your-home-work-budget). Each prompt below is exact: copy it as it is.

**1. Finish the work.** Step 4: instructions 4 to 7, then tag `step-04-done` and push; Step 5: instructions 5 to 8, then tag `step-05-done` and push. In short: The hour with your expert, then step 04's tests, the description fix, the talk-through and the commit, tagged; step 05: prove the wall, deploy and check, then delete it all and write `CLEANUP.md`, tagged.

**2. Practice questions,** on their own pages: [step 4](https://panaversity.github.io/learn-ai-native-startup/practice/step-04.html) and [step 5](https://panaversity.github.io/learn-ai-native-startup/practice/step-05.html). Answer each one on your own first, then read the answer and the reasons. At the end, the page gives you the step's `Practice:` and `Missed:` lines for its `NOTES.md` (your score and the domain of each miss), which step 52 gathers. Or practise with the practice-questions skill, in a new session of Claude Code or Codex (or the Claude chat tab with the skill uploaded). It gives you the same lines, and Claude or Codex also answers your questions:

```text
Practice questions for class 3.
```

Want more? The book's own lesson quizzes for the same steps:

```text
Use the practice-questions skill for the book's questions for step 4.
Use the practice-questions skill for the book's questions for step 5.
```

**3. Your notes and reflection.** Fill in each step's `NOTES.md` ([the layout](../notes-template.md)): the "Done when" sentence first, your route and your hours, your Dr. Gilsdorf grades, what the step asks for in it, and your reflection last: what you learned, what was hard and how you got past it, and what you will learn next on your own. Each decision goes in the decision log, not in `NOTES.md`.

**4. Check each step before you commit it,** in that step's session. Fix what it lists, then commit, tag the finished step `step-NN-done` and push in GitHub Desktop:

```text
Use the work-checker skill to check my step 4 before I commit.
Use the work-checker skill to check my step 5 before I commit.
```

**5. Read for the next class:** the lessons under **Before class** on [class 4](class-04.md)'s page.

**As an FDE:** Your expert interview is the rehearsal for a client's expert on every engagement: their method becomes rules *they* approve, never rules you invent. Notice which questions got you a rule in their words, and which got you an opinion.

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex). Cloudflare and Neon on their free plans. **Free route:** the same; nothing here needs a paid plan.

---

← [Class 2](class-02.md) · [All classes](README.md) · [Class 4](class-04.md) →
