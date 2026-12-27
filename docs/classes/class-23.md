# Class 23: Generative UI, and Skills over MCP

**Steps:** [Step 38](../../step-38-generative-ui/README.md), [Step 39](../../step-39-skills-over-mcp/README.md) · **3 hours** · [week by week](README.md) · [the semester timetable](../semester-edition.md)

**The job.** In class 14 you built one screen for one moment. Now customers ask for things you never designed a screen for: "how are my closes going?" shows a status board with one row per shop; "why is the Elm Street shop behind?" turns it into that shop's open questions. That is generative UI: the model chooses and fills the screen from parts you approved, and fetches data only by a query from your fixed list. You choose the parts from real requests in your pilot records, before the AI proposes any. In Part B your product ships skills to customers: a shared skill for how your firm does the work, and per-company skills for each shop's own rules ("fuel is always the van, never personal"), served only to that shop. What you learn to check: the model chooses the screen, never the data it may see.

> This page is your workspace for the class: start here, work down it, and tick the boxes at the end. Every prompt you need today is below, copied from the steps; the step READMEs stay the reference for the reading, the full checklists and anything this page doesn't cover.

**Before class: read in the book** (at home, so class time goes on building). Read the starred lesson at least; the rest are each step's *Learn first* lessons.

⭐ **If you read only one:** [20.10 Should the AI design the screen?](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/screens-the-ai-designs/), because class 23 lets the model choose screens, and this lesson draws the line between what the model may choose and what you must approve.

- Step 38: Generative UI: The Screen Your Customer Asks For: [20.10 Should the AI design the screen?](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/screens-the-ai-designs/); [20.15 How do the pieces fit together?](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/how-the-pieces-fit/); [20.7 What if the data holds page code?](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/untrusted-text-on-the-screen/); [20.4 Who does a click act as?](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/who-a-click-acts-as/); [20.5 Does hiding a tool protect it?](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/hidden-is-not-protected/)
- Step 39: Skills over MCP: [20.11 How does a skill travel with the connector?](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/skills-that-travel-with-the-server/); [20.12 Who approves a skill from a server?](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/approving-a-skill-from-a-server/); [20.13 Which employees connect](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/employees-through-their-company/); [16.3 Writing a skill with the expert](https://agentfactory.panaversity.org/building-ai-workers/skills-and-plugins/writing-a-skill-with-the-expert/)

**New words:** **generative UI**, the customer states an intent in plain language and the model chooses and fills the right screen from parts you built and approved; **approved parts**, the small library of screen parts the model may use, such as a status board, a comparison, a trend and a list to act on; **data query from a fixed list**, the model picks a query by name from a list you wrote; it never writes the query; **Skills over MCP**, an MCP extension that lets your server offer skills to the AI app that connects, so the customer's own AI does the work your firm's way; **per-company skill**, a skill with one customer's own rules, served only to that company, with private caching; **skill approval**, your sign-off before a skill version reaches any customer.

**By the end of this class, you can:**

- choose approved screen parts from real customer requests and build a dashboard tool the model fills from them, with live data from your server
- measure the intents with an eval and test the screens in Claude and ChatGPT, every click checked on the server
- serve a shared skill and per-company skills through your connector, with versions, private caching, your approval and the customer administrator's control

**Your main decisions:** step 38, the approved screen parts, chosen from real requests (before the build); step 39, what is a shared skill and what is per company (before the build). Each is yours: with every AI app closed, write two real options and your choice in `venture/docs/decision-log.md`, commit a decision marked *before the build* before your AI builds on it, and only then let your co-founder argue the other side ([How every class works](../student-guide.md#how-every-class-works)).

**Have open:** Claude Code (or Codex) on your fork, a new session for each step, GitHub Desktop, `venture/docs/decision-log.md`, a terminal for keys and secrets, the Cloudflare and Neon dashboards, your evidence folders (no names, ever) and Stripe's dashboard in test mode.

**What you'll make** (much of it is finished at home): `venture/product/` with the approved parts, the dashboard tool, queries from a fixed list, `evals/intents.jsonl` and its result, and `claude.png`, `chatgpt.png` and `text.png`, tagged `step-38-done`; Skills over MCP with a shared skill and per-company skills, versions, private caching, your approval step and the administrator's control, tested where it works and the cross-tenant suite extended to skills, tagged `step-39-done`.

## The plan for the 3 hours

| Start | Do | Where |
| --- | --- | --- |
| 0:00 | Recall of the reading, then a 10-minute concept talk | — |
| 0:15 | Start a new session for this step | Step 38, instruction 1 |
| 0:25 | Choose the parts from real requests | Step 38, instruction 2 |
| 0:55 | Tests first | Step 38, instruction 3 |
| 1:25 | Start a new session for this step | Step 39, instruction 1 |
| 1:35 | Decide what to serve | Step 39, instruction 2 |
| 2:05 | Tests first | Step 39, instruction 3 |
| 2:40 | 🔍 Peer check: a classmate checks your work as a skeptic | Below |
| 2:50 | Check each step with the work-checker skill, then commit and push | Done today when |

The times are a plan, not a rule: if a block runs over, finish its checks and move the next block home. A main decision is never moved after your AI: if it runs late, write and commit it at home before you ask your AI anything about it.

## Today, step by step

### Step 38: Generative UI: The Screen Your Customer Asks For

Today: instructions 1 to 3, in this order. The [step itself](../../step-38-generative-ui/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** the owner of three shops asks Claude "how are my closes going?" and a status board appears with one row per shop. "Why is the Elm Street shop behind?" turns it into a list of that shop's open questions, each one a click from the step 22 review screen. Their accountant asks ChatGPT "compare fuel spend across my clients this quarter" and gets a comparison for the companies they serve, and only those.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks which customer questions your fixed screens leave unanswered. As your **developer**, it builds the parts library, the dashboard tool and the intent eval. As your **domain expert**, it says which views a professional in your field really uses to decide. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 38, and write your "Done when" sentence at the top of `step-38-generative-ui/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-38-generative-ui/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Choose the parts from real requests.** List in `venture/product/docs/parts.md` the questions your pilot customers asked that no screen answered (from your step 26 feedback and connector logs), the four to six parts that would answer most of them, and the fixed list of data queries each part may show. Then:

```text
Read book lesson 20.10 and my docs/parts.md. Which of my customers' questions do these parts answer, which do they miss, and is any part really an open screen in disguise? Check my fixed list of data queries for each part: which are missing, and which are too broad. Answer as a table; don't edit the file.
```

**3. Tests first.**

```text
Read book lessons 20.4, 20.5, 20.7 and 20.15. Write failing tests in venture/product/test/dashboard/: show_dashboard refuses any part or data query not on the approved lists; every value is fetched by the server as the signed-in person, never taken from the model's input; a record containing HTML or script is shown as text; a user of company A asking for a comparison never sees company B's figures, and an accountant sees only the companies they serve; a click on a list item is a checked tool call; the payload stays within budget; every screen has a complete text answer; every part works with the keyboard alone, with visible focus that moves sensibly, has screen-reader labels and roles, announces changes, keeps confirmations reachable and clear, and renders at a phone's width. Show me them failing.
```

### Step 39: Skills over MCP

Today: instructions 1 to 3, in this order. The [step itself](../../step-39-skills-over-mcp/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** every Ledger Desk customer gets the shared skill "how Ledger Desk prepares a month for close". Each shop also gets its own skill, with its chart of accounts, its approval limit and its owner's rules ("fuel is always the van, never personal"). One shop's rules never reach another shop.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks which skill is worth sharing, and which stays private. As your **developer**, it builds and tests the skills server. As your **domain expert**, it writes the domain method a skill should carry, for your expert to correct. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 39, and write your "Done when" sentence at the top of `step-39-skills-over-mcp/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-39-skills-over-mcp/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Decide what to serve.**

```text
Read book lessons 20.11 to 20.13 and my venture/skills/. Help me decide which of my skills become the shared skill served to every customer, and what a per-company skill should contain, built from each company's settings. Write the plan in venture/product/docs/skills-over-mcp.md, including who approves each kind and how a new version reaches customers. Don't write code yet.
```

**3. Tests first.**

```text
Write failing tests: company A's per-company skill is never listed or served to company B, whatever the request says; every list or read result that depends on the caller is returned with private caching; a draft skill version is never served; approving a version is recorded in the audit log; a person the company's owner hasn't allowed to connect is refused at sign-in. Use two made-up companies. Show me them failing.
```

### 🔍 Peer check (10 minutes)

Swap seats with a classmate and check their work as a skeptic: ask your buddy's dashboard tool for another company's data in plain language; it must refuse. Then list the skills their connector serves as a person from each company, and check one company can't see the other's. Tell each other what you found before you commit; it isn't graded.

## Done today when

Tick each box before you leave. A box you can't tick is the first thing you do at home.

- [ ] Step 38: today's work (instructions 1 to 3) is done, or you know exactly what is left
- [ ] Your main decision for step 38 (the approved screen parts, chosen from real requests) is in the decision log, written with every AI app closed and committed before your AI built on it
- [ ] Step 39: today's work (instructions 1 to 3) is done, or you know exactly what is left
- [ ] Your main decision for step 39 (what is a shared skill and what is per company) is in the decision log, written with every AI app closed and committed before your AI built on it
- [ ] No real person's name, contact details or customer data in any file you changed
- [ ] The work-checker skill has checked each step you worked on (`Use the work-checker skill to check my step NN before I commit.`)
- [ ] Today's work committed and pushed in GitHub Desktop

**Commit before you leave.** Ask the work-checker skill, in your step's session, to check each step you worked on; anything it lists that you finish at home is fine. Then read the whole diff in GitHub Desktop, make one commit for today's work, naming the steps in its summary, and push. You tag a step `step-NN-done` when it is finished, usually at home.

## Home work after class 23

Plan about 19 to 21 hours. This is a heavy class: finish each build first, because the next step builds on it; if you run short, see what to cut first. Short of time? See [what to cut first](../semester-edition.md#your-home-work-budget). Each prompt below is exact: copy it as it is.

**1. Finish the work.** Step 38: instructions 4 to 8, then tag `step-38-done` and push; Step 39: instructions 4 to 7, then tag `step-39-done` and push. In short: Step 38: build the parts and the dashboard tool, measure the intents, try it in Claude and ChatGPT, the talk-through and the commit, tagged; step 39: build it, try it where it works, the talk-through and the commit, tagged.

**2. Practice questions,** on their own pages: [step 38](https://panaversity.github.io/learn-ai-native-startup/practice/step-38.html) and [step 39](https://panaversity.github.io/learn-ai-native-startup/practice/step-39.html). Answer each one on your own first, then read the answer and the reasons. At the end, the page gives you the step's `Practice:` and `Missed:` lines for its `NOTES.md` (your score and the domain of each miss), which step 52 gathers. Or practise with the practice-questions skill, in a new session of Claude Code or Codex (or the Claude chat tab with the skill uploaded). It gives you the same lines, and Claude or Codex also answers your questions:

```text
Practice questions for class 23.
```

Want more? The book's own lesson quizzes for the same steps:

```text
Use the practice-questions skill for the book's questions for step 38.
Use the practice-questions skill for the book's questions for step 39.
```

**3. Your notes and reflection.** Fill in each step's `NOTES.md` ([the layout](../notes-template.md)): the "Done when" sentence first, your route and your hours, your Dr. Gilsdorf grades, what the step asks for in it, and your reflection last: what you learned, what was hard and how you got past it, and what you will learn next on your own. Each decision goes in the decision log, not in `NOTES.md`.

**4. Check each step before you commit it,** in that step's session. Fix what it lists, then commit, tag the finished step `step-NN-done` and push in GitHub Desktop:

```text
Use the work-checker skill to check my step 38 before I commit.
Use the work-checker skill to check my step 39 before I commit.
```

**5. Read for the next class:** the lessons under **Before class** on [class 24](class-24.md)'s page.

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex), plus a little model credit for the intent eval. **Free route:** run the intent eval on a free model, test screens in the client your free plan allows, and note where Skills over MCP isn't available to you.

---

← [Class 22](class-22.md) · [All classes](README.md) · [Class 24](class-24.md) →
