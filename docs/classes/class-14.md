# Class 14: Your first MCP App, and long work in the chat

**Steps:** [Step 22](../../step-22-your-first-mcp-app/README.md), [Step 23](../../step-23-long-work-in-the-chat/README.md) · **3 hours** · [week by week](README.md) · [the semester timetable](../semester-edition.md)

**The job.** Your connector can answer in words; now it gets a screen. MCP Apps let a tool return its own interactive screen, which Claude and ChatGPT render in the conversation through one standard API. You build the one screen your first users will touch most, the review screen, where the owner accepts or corrects the worker's suggestions and the accountant approves the month, without leaving their AI app. In Part B, real work gets longer than a chat reply: "start October's close" returns a task handle at once, an event later says six questions are waiting, and "approve the close" asks "Approve October for this shop? This locks the month." before it acts. What you learn to check: hiding a tool doesn't protect it, so every click and every confirmation is checked on your server as the signed-in person.

> This page is your workspace for the class: start here, work down it, and tick the boxes at the end. Every prompt you need today is below, copied from the steps; the step READMEs stay the reference for the reading, the full checklists and anything this page doesn't cover.

**Before class: read in the book** (at home, so class time goes on building). Read the starred lesson at least; the rest are each step's *Learn first* lessons.

⭐ **If you read only one:** [20.4 Who does a click act as?](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/who-a-click-acts-as/), because class 14 puts a screen in the chat, and every click on it must act as the signed-in person, which this lesson explains.

- Step 22: Your First MCP App: Approve in the Chat: [Chapter 20. Interactive connectors](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/overview/); [20.2 When does a screen beat text?](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/when-a-screen-beats-text/); [20.3 How does a tool get a screen?](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/how-an-mcp-app-works/); [20.4 Who does a click act as?](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/who-a-click-acts-as/); [20.5 Does hiding a tool protect it?](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/hidden-is-not-protected/); [20.6 What can the page reach?](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/the-sandbox/); [20.9 What if the AI app shows no screens?](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/a-text-answer-behind-every-screen/); [MCP Apps field guide F1, Testing a page](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/field-guide-mcp-apps/#f1-testing-a-page); [How it works on Claude and on OpenAI](https://agentfactory.panaversity.org/from-skills-to-income/how-it-works-on-claude-and-openai/)
- Step 23: Long Work in the Chat: Tasks, Events and Confirmations: [20.1 What is an MCP extension?](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/what-an-mcp-extension-is/); [20.14 How does a program sign in with no person?, section "What is the Tasks extension?"](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/machines-with-no-person/#what-is-the-tasks-extension); [Field guide: change notifications](https://agentfactory.panaversity.org/building-ai-workers/connectors-and-mcp/field-guide-connectors/#change-notifications); [17.7 What if a record tells the AI what to do?](https://agentfactory.panaversity.org/building-ai-workers/connectors-and-mcp/untrusted-output/)

**New words:** **MCP App**, a tool that returns its own interactive screen, rendered by Claude and ChatGPT inside the conversation through one standard API; **`ui://` resource**, the bundled screen a tool points to, served by your server; **text answer**, the plain answer every screen has behind it, for AI apps that show no screens; **Task**, a handle a customer gets at once for long work, to check its status or collect the result later; **Event**, a message your server sends the customer's AI app when something happens, such as "the close is waiting for you"; **elicitation**, a confirmation the server asks for before an irreversible action, with its state sealed and bound to the person who asked.

**By the end of this class, you can:**

- build the review screen as an MCP App: a text answer behind it, every click a tool call checked on your server, the host's theme, a small payload
- let a customer start long work from the chat as a Task on your Workflow, follow it, and hear about it through Events
- make every irreversible action ask for a confirmation through elicitation, with a sealed request state and a plain two-call fallback

**Your main decisions:** step 22, what the review screen shows and what a click may do (before the build); step 23, which actions need a confirmation before they run (before the build). Each is yours: with every AI app closed, write two real options and your choice in `venture/docs/decision-log.md`, commit a decision marked *before the build* before your AI builds on it, and only then let your co-founder argue the other side ([How every class works](../student-guide.md#how-every-class-works)).

**Have open:** Claude Code (or Codex) on your fork, a new session for each step, GitHub Desktop, `venture/docs/decision-log.md`, a terminal for keys and secrets, the Cloudflare and Neon dashboards and your evidence folders (no names, ever).

**What you'll make** (much of it is finished at home): `venture/product/` with the review screen as a `ui://` resource, its text answer, server-side checks on every click and the accessibility test, and `claude.png`, `chatgpt.png` and `text.png`, tagged `step-22-done`; Tasks on the step 19 Workflow (`tasks/get`), Events such as `close.waiting_for_you` and `close.ready_to_approve`, confirmations with a sealed, bound request state and the two-call fallback, and screenshots from Claude and ChatGPT, tagged `step-23-done`.

## The plan for the 3 hours

| Start | Do | Where |
| --- | --- | --- |
| 0:00 | Recall of the reading, then a 10-minute concept talk | — |
| 0:15 | Start a new session for this step | Step 22, instruction 1 |
| 0:25 | Design the screen | Step 22, instruction 2 |
| 0:55 | Tests first | Step 22, instruction 3 |
| 1:25 | Start a new session for this step | Step 23, instruction 1 |
| 1:35 | List the long work, the moments and the irreversible actions | Step 23, instruction 2 |
| 2:05 | Tests first | Step 23, instruction 3 |
| 2:40 | 🔍 Peer check: a classmate checks your work as a skeptic | Below |
| 2:50 | Check each step with the work-checker skill, then commit and push | Done today when |

The times are a plan, not a rule: if a block runs over, finish its checks and move the next block home. A main decision is never moved after your AI: if it runs late, write and commit it at home before you ask your AI anything about it.

## Today, step by step

### Step 22: Your First MCP App: Approve in the Chat

Today: instructions 1 to 3, in this order. The [step itself](../../step-22-your-first-mcp-app/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** the owner asks Claude "What do you need from me for October?" and a screen appears in the chat with the month's open questions, each with the worker's suggested answer to accept or change. Their accountant opens the same close in ChatGPT and approves it. Neither left their AI app, and neither learned a new website.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks whether a screen is better than text for this moment. As your **developer**, it builds and tests the MCP App screen and its text answer. As your **domain expert**, it checks that the screen shows what a professional needs before they approve. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 22, and write your "Done when" sentence at the top of `step-22-your-first-mcp-app/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-22-your-first-mcp-app/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Design the screen.** Sketch it in `venture/product/docs/screens.md` yourself: what the person sees, what they can do, which tool each action calls, which role it needs, and what the text answer says. Then:

```text
Read book lessons 20.2 and 20.9 and my venture/product/docs/screens.md. Tell me whether this moment really needs a screen or whether text would do, what a reviewer would miss on my design, and whether the text answer lets someone do the same review without the screen. Suggest changes as a table; don't edit the file.
```

**3. Tests first.**

```text
Read book lessons 20.3, 20.4, 20.5 and 20.6 and my docs/screens.md. Write failing tests in venture/product/test/screens/: the screen's tool also returns a complete text answer; an accept or approve click is a tool call checked on the server as the signed-in person; a hidden screen-only tool called directly by a viewer is refused; a customer record containing HTML or script is shown as text, never run; the payload never exceeds my budget; the screen works with the keyboard alone, with visible focus, screen-reader labels and a phone-width layout; a user of company A can't load company B's screen data; a half-finished review is kept in the person's own Durable Object and resumes in another client, and another person can't reach it. Use made-up data. Show me them failing.
```

### Step 23: Long Work in the Chat: Tasks, Events and Confirmations

Today: instructions 1 to 3, in this order. The [step itself](../../step-23-long-work-in-the-chat/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** the owner says to Claude "start October's close". Claude gets a task handle at once and says the worker is on it. An hour later an event says six questions are waiting, and the owner answers them on the step 22 screen. When the accountant says "approve the close" in ChatGPT, the connector asks "Approve October for Sample Hardware? This locks the month." before anything is locked.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks which moments a customer must hear about and which they don't. As your **developer**, it builds the task, the events and the confirmations, with their fallbacks and tests. As your **domain expert**, it names the actions in your field that must never happen without a person's yes. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 23, and write your "Done when" sentence at the top of `step-23-long-work-in-the-chat/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-23-long-work-in-the-chat/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. List the long work, the moments and the irreversible actions.** Write `venture/product/docs/long-work.md` yourself: which tools start long work, which events a customer should get and when, and every action that can't be undone, with the question the person must answer. Then:

```text
Read the MCP Tasks, Events and Elicitation docs, book lesson 20.14's Tasks section and my venture/product/docs/long-work.md. Check my list: is there an irreversible action I missed? Does any event carry customer data it shouldn't? Which apps support each extension today, according to the client support matrix, and what does each fallback look like? Answer as a table; don't edit the file.
```

**3. Tests first.**

```text
Write failing tests in venture/product/test/long-work/: start_close returns a task handle at once and the Workflow runs with the tenant envelope; tasks/get and get_job_status report the same status for the right company only; events go only to subscribers of the same company and carry no record contents; approve_close asks for confirmation and does nothing until it gets one; a sealed requestState replayed by another person, for another company, with changed arguments or after expiry is refused; the two-call fallback works for an app without elicitation; a reviewer demoted mid-run stops the Workflow before the approval, with a clear reason. Use made-up data. Show me them failing.
```

### 🔍 Peer check (10 minutes)

Swap seats with a classmate and check their work as a skeptic: open your buddy's review screen and try a click as a viewer, not a reviewer; it must be refused on the server. Then replay one of their confirmations as another person. Tell each other what you found before you commit; it isn't graded.

## Done today when

Tick each box before you leave. A box you can't tick is the first thing you do at home.

- [ ] Step 22: today's work (instructions 1 to 3) is done, or you know exactly what is left
- [ ] Your main decision for step 22 (what the review screen shows and what a click may do) is in the decision log, written with every AI app closed and committed before your AI built on it
- [ ] Step 23: today's work (instructions 1 to 3) is done, or you know exactly what is left
- [ ] Your main decision for step 23 (which actions need a confirmation before they run) is in the decision log, written with every AI app closed and committed before your AI built on it
- [ ] No real person's name, contact details or customer data in any file you changed
- [ ] The work-checker skill has checked each step you worked on (`Use the work-checker skill to check my step NN before I commit.`)
- [ ] Today's work committed and pushed in GitHub Desktop

**Commit before you leave.** Ask the work-checker skill, in your step's session, to check each step you worked on; anything it lists that you finish at home is fine. Then read the whole diff in GitHub Desktop, make one commit for today's work, naming the steps in its summary, and push. You tag a step `step-NN-done` when it is finished, usually at home.

## Home work after class 14

Plan about 17 to 19 hours. Short of time? See [what to cut first](../semester-edition.md#your-home-work-budget). Each prompt below is exact: copy it as it is.

**1. Finish the work.** Step 22: instructions 4 to 7, then tag `step-22-done` and push; Step 23: instructions 4 to 7, then tag `step-23-done` and push. In short: Step 22: build the screen, try it in Claude and ChatGPT, the talk-through and the commit, tagged; step 23: build it, try it in Claude and ChatGPT, the talk-through and the commit, tagged.

**2. Practice questions,** on their own pages: [step 22](https://panaversity.github.io/learn-ai-native-startup/practice/step-22.html) and [step 23](https://panaversity.github.io/learn-ai-native-startup/practice/step-23.html). Answer each one on your own first, then read the answer and the reasons. At the end, the page gives you the step's `Practice:` and `Missed:` lines for its `NOTES.md` (your score and the domain of each miss), which step 52 gathers. Or practise with the practice-questions skill, in a new session of Claude Code or Codex (or the Claude chat tab with the skill uploaded). It gives you the same lines, and Claude or Codex also answers your questions:

```text
Practice questions for class 14.
```

Want more? The book's own lesson quizzes for the same steps:

```text
Use the practice-questions skill for the book's questions for step 22.
Use the practice-questions skill for the book's questions for step 23.
```

**3. Your notes and reflection.** Fill in each step's `NOTES.md` ([the layout](../notes-template.md)): the "Done when" sentence first, your route and your hours, your Dr. Gilsdorf grades, what the step asks for in it, and your reflection last: what you learned, what was hard and how you got past it, and what you will learn next on your own. Each decision goes in the decision log, not in `NOTES.md`.

**4. Check each step before you commit it,** in that step's session. Fix what it lists, then commit, tag the finished step `step-NN-done` and push in GitHub Desktop:

```text
Use the work-checker skill to check my step 22 before I commit.
Use the work-checker skill to check my step 23 before I commit.
```

**5. Read for the next class:** the lessons under **Before class** on [class 15](class-15.md)'s page.

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex), plus the Claude and ChatGPT plans that render MCP Apps (check each one's current support; Tasks, Events and elicitation are still rolling out in some clients). **Free route:** test in the client your free plan allows, use the text answer and the two-call fallback where it shows no screen, and say so in `NOTES.md`.

---

← [Class 13](class-13.md) · [All classes](README.md) · [Class 15](class-15.md) →
