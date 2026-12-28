# Class 24: Plugins and the directories, and a repeatable channel

**Steps:** [Step 40](../../step-40-plugins-and-the-directories/README.md), [Step 41](../../step-41-a-repeatable-channel/README.md) · **2 meetings of 3 hours** · [week by week](README.md) · [the semester timetable](../semester-edition.md)

**The job.** Customers find tools for their AI apps in the apps' own directories. An accountant searching for "month-end close" finds Ledger Desk, adds it, signs in and is asked to pay before their first close: the door is free, the work is paid for on your server. You prepare four related but different deliverables, a plugin, a Claude connector listing, a ChatGPT app submission and direct install by URL, and take one customer through end to end. Then the Launch stage asks for growth that comes through a channel. You rehearse a first sales conversation with a classmate, choose one channel from what your interviews and pilot told you, and run it as experiments over the following weeks, with your AI running the outreach on a schedule. What you learn to check: one channel, measured, before five channels at once.

> This page is your workspace for the class: start here, work down it, and tick the boxes at the end. Every prompt you need today is below, copied from the steps; the step READMEs stay the reference for the reading, the full checklists and anything this page doesn't cover.

**Before class: read in the book** (at home, so class time goes on building). Read the starred lesson at least; the rest are each step's *Learn first* lessons.

⭐ **If you read only one:** [16.5 What a plugin bundles](https://agentfactory.panaversity.org/building-ai-workers/skills-and-plugins/what-a-plugin-bundles/), because class 24 packages your skills, commands and connector as a plugin, and this lesson shows what a plugin bundles.

- Step 40: Plugins and the Directories: [16.5 What a plugin bundles](https://agentfactory.panaversity.org/building-ai-workers/skills-and-plugins/what-a-plugin-bundles/); [16.6 Shipping a version](https://agentfactory.panaversity.org/building-ai-workers/skills-and-plugins/shipping-a-version/); [16.7 One skill, three bundles](https://agentfactory.panaversity.org/building-ai-workers/skills-and-plugins/one-skill-three-bundles/); [17.9 How do you charge for a connector?](https://agentfactory.panaversity.org/building-ai-workers/connectors-and-mcp/charging-for-a-connector/); [From Skills to Income](https://agentfactory.panaversity.org/from-skills-to-income/overview/); [Two ways customers use your product](https://agentfactory.panaversity.org/from-skills-to-income/two-ways-customers-use-your-product/); [Why the value stays on your server](https://agentfactory.panaversity.org/from-skills-to-income/why-the-value-stays-on-your-server/); [How it works on Claude and on OpenAI](https://agentfactory.panaversity.org/from-skills-to-income/how-it-works-on-claude-and-openai/)
- Step 41: A Repeatable Channel: [34.3 How work arrives: web events and schedules](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/workers-delegate-workflows-execute/how-work-arrives/)

**New words:** **plugin**, a versioned bundle of your skills, a few commands and your connector, for AI apps that install plugins; **directory**, the AI app's own listing of connectors and apps, where customers look; approval is the directory's decision, not a gate; **free door, paid work**, installing is free; the work is paid for, on your server, behind the paid check; **channel**, one repeatable way customers find and buy from you, such as accountants who refer their clients; **experiment**, one change to the channel with a prediction, a measure and a date, run and read honestly; **funnel**, the steps from first contact to paying customer, with the count and the drop at each.

**By the end of this class, you can:**

- build a versioned plugin and prepare a Claude connector listing, a ChatGPT app submission and direct install by URL, with the paid check kept on every call
- take one customer end to end through a directory install, sign-in and payment
- choose one channel and run at least three measured experiments, with outreach on a schedule and a known cost per customer

**Your main decisions:** step 40, which directories you submit to, and what stays free (before the build); step 41, the one channel (before the build). Each is yours: with every AI app closed, write two real options and your choice in `venture/docs/decision-log.md`, commit a decision marked *before the build* before your AI builds on it, and only then let your co-founder argue the other side ([How every class works](../student-guide.md#how-every-class-works)).

**Have open:** Claude Code (or Codex) on your fork, a new session for each step, GitHub Desktop, `venture/docs/decision-log.md`, a terminal for keys and secrets, the Cloudflare and Neon dashboards, your evidence folders (no names, ever) and Stripe's dashboard in test mode.

**What you'll make** (much of it is finished at home): `venture/plugin/` with commands such as `/close-status` and `/open-questions`, `venture/docs/distribution.md`, `venture/docs/listing/` (the packages submitted where your customers are) and `venture/docs/customer-setup.md`, with one customer taken end to end, tagged `step-40-done`; `venture/docs/channel.md`, `venture/evidence/channel/experiment-NN.md` for at least three experiments and `venture/docs/funnel.md` with CAC by channel, tagged `step-41-done`.

## The plan for the 2 meetings

Plan two meetings, at least. The first covers step 40 and starts step 41: your channel decision written in the room and the first experiment launched. The second, after two or three weeks of experiments, reads your funnel and the cost of acquiring a customer together and decides what to run next. The experiments finish at home, four to six weeks in all.

**Meeting 1**

| Start | Do | Where |
| --- | --- | --- |
| 0:00 | Recall of the reading, then a 10-minute concept talk | — |
| 0:15 | Start a new session for this step | Step 40, instruction 1 |
| 0:30 | Build the plugin | Step 40, instruction 2 |
| 1:05 | 🎭 Client role-play, just before the decision it informs | Below |
| 1:15 | Start a new session for this step | Step 41, instruction 1 |
| 1:30 | Choose the channel | Step 41, instruction 2 |
| 2:05 | Plan three experiments | Step 41, instruction 3 |
| 2:40 | 🔍 Peer check: a classmate checks your work as a skeptic | Below |
| 2:50 | Check each step with the work-checker skill, then commit and push | Done today when |

**Meeting 2 (after two or three weeks of experiments)**

| Start | Do | Where |
| --- | --- | --- |
| 0:00 | Status round: what your evidence says since the last meeting | — |
| 0:15 | The funnel and CAC | Step 41, instruction 5 |
| 2:40 | 🔍 Peer check: a classmate checks your work as a skeptic | Below |
| 2:50 | Check each step with the work-checker skill, then commit and push | Done today when |

The times are a plan, not a rule: if a block runs over, finish its checks and move the next block home. A main decision is never moved after your AI: if it runs late, write and commit it at home before you ask your AI anything about it.

## Today, step by step

### Meeting 1

#### Step 40: Plugins and the Directories

Today: instructions 1 and 2, in this order. The [step itself](../../step-40-plugins-and-the-directories/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** an accountant searching the directory for "month-end close" finds Ledger Desk, adds it (the plugin in Claude, the app in ChatGPT, or the connector by its URL), signs in, and is asked to pay before their first close. The plugin is free to install; the work is what they pay for, on your server.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks what a stranger needs to trust your listing. As your **developer**, it builds the plugin and the listing packages. As your **domain expert**, it writes listing examples in the words people in the field use. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 40, and write your "Done when" sentence at the top of `step-40-plugins-and-the-directories/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-40-plugins-and-the-directories/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Build the plugin.**

```text
Read the Claude Code plugins docs and book lessons 16.5 to 16.7. Package venture/plugin/ with my shared skill, two or three commands for my customers' most common requests, and my production connector, with a version number and a CHANGELOG. Make sure it carries no paid content: every paid action goes through the connector and its server-side paid check. Show me how to install it locally and test each command against staging with a made-up company.
```

#### Step 41: A Repeatable Channel

Today: instructions 1 to 3, in this order. The [step itself](../../step-41-a-repeatable-channel/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** for Ledger Desk, the strongest channel might be accountants who refer their small clients, or a local retailers' association, or the directory listing, or a listing in the QuickBooks or Xero app store once step 45's adapter passes the vendor's review (the piggyback move of the [Piggyback Protocol Pivot](../../docs/piggyback-protocol-pivot.md)). Pick one, run it properly for a month, and know what each new shop cost you.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it argues against the channel you prefer. As your **developer**, it builds the funnel and the outreach schedule. As your **domain expert**, it explains where professionals in the field look for tools and who they trust. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 41, and write your "Done when" sentence at the top of `step-41-a-repeatable-channel/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-41-a-repeatable-channel/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Choose the channel.** Decide first, yourself: write in `venture/docs/decision-log.md` the channel you would bet on and why, from your interviews and pilots, and commit it before you ask your AI.

```text
Read my interview syntheses, my pilot iteration log and venture/docs/unit-economics.md. List the channels my buyers could be reached through, with the evidence for each from my own files, what each would cost, and how fast it would show results. Don't recommend one: compare them with the choice I logged in venture/docs/decision-log.md, tell me where the evidence argues against it, and ask me one question at a time. I decide, and write my choice in venture/docs/channel.md.
```

**3. Plan three experiments.**

```text
Help me design three experiments for my channel, each with a hypothesis, what I will do, the number that would confirm or refute it, and the time it takes. Write experiment-01.md to -03.md in venture/evidence/channel/ with the plan sections only.
```

### Meeting 2 (after two or three weeks of experiments)

#### Step 41: A Repeatable Channel

Today: instruction 5, in this order. The [step itself](../../step-41-a-repeatable-channel/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** for Ledger Desk, the strongest channel might be accountants who refer their small clients, or a local retailers' association, or the directory listing, or a listing in the QuickBooks or Xero app store once step 45's adapter passes the vendor's review (the piggyback move of the [Piggyback Protocol Pivot](../../docs/piggyback-protocol-pivot.md)). Pick one, run it properly for a month, and know what each new shop cost you.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it argues against the channel you prefer. As your **developer**, it builds the funnel and the outreach schedule. As your **domain expert**, it explains where professionals in the field look for tools and who they trust. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**5. The funnel and CAC.** After the experiments:

```text
Fill in the results of each experiment from my tracker and usage data, then write venture/docs/funnel.md: each stage from first contact to paying customer with its numbers and conversion rate, and CAC for this channel, counting my own time at the rate I give you. Tell me honestly whether the channel looks repeatable, and what would make it so.
```

### 🎭 Client role-play (10 minutes)

Your buddy plays an accountant who might refer their small-business clients to you, with a card from the instructor; you find out what would make them refer (and what would make them stop) by asking, not pitching, before you choose the channel. Then swap roles with a different card. Write three lines in `NOTES.md` under **Client role-play**: what the client said, what you learned, what you changed.

### 🔍 Peer check (10 minutes)

Swap seats with a classmate and check their work as a skeptic: install your buddy's plugin or connector as a new customer and try a paid feature without paying; then read their three experiments: was each prediction written before the result? Tell each other what you found before you commit; it isn't graded.

## Done today when

Tick each box before you leave. A box you can't tick is the first thing you do at home.

- [ ] Step 40: today's work (instructions 1 and 2) is done, or you know exactly what is left
- [ ] Your main decision for step 40 (which directories you submit to, and what stays free) is in the decision log, written with every AI app closed and committed before your AI built on it
- [ ] Step 41: today's work (instructions 1, 2, 3 and 5) is done, or you know exactly what is left
- [ ] Your main decision for step 41 (the one channel) is in the decision log, written with every AI app closed and committed before your AI built on it
- [ ] Three role-play lines are in `NOTES.md`
- [ ] No real person's name, contact details or customer data in any file you changed
- [ ] The work-checker skill has checked each step you worked on (`Use the work-checker skill to check my step NN before I commit.`)
- [ ] Today's work committed and pushed in GitHub Desktop

**Commit before you leave.** Ask the work-checker skill, in your step's session, to check each step you worked on; anything it lists that you finish at home is fine. Then read the whole diff in GitHub Desktop, make one commit for today's work, naming the steps in its summary, and push. You tag a step `step-NN-done` when it is finished, usually at home.

## Home work after class 24

Plan about 12 to 14 hours, over four to six weeks of channel experiments. Short of time? See [what to cut first](../semester-edition.md#your-home-work-budget). Each prompt below is exact: copy it as it is.

**1. Finish the work.** Step 40: instructions 3 to 7, then tag `step-40-done` and push; Step 41: instructions 4, 6 and 7, then tag `step-41-done` and push. In short: Step 40: check the paid path, prepare the listing packages, one customer end to end, the talk-through and the commit, tagged; step 41: outreach on a schedule over four to six weeks, the funnel and CAC, the talk-through and the commit, tagged when the experiments are read.

**2. Practice questions,** on their own pages: [step 40](https://panaversity.github.io/learn-ai-native-startup/practice/step-40.html) and [step 41](https://panaversity.github.io/learn-ai-native-startup/practice/step-41.html). Answer each one on your own first, then read the answer and the reasons. At the end, the page gives you the step's `Practice:` and `Missed:` lines for its `NOTES.md` (your score and the domain of each miss), which step 52 gathers. Or practise with the practice-questions skill, in a new session of Claude Code or Codex (or the Claude chat tab with the skill uploaded). It gives you the same lines, and Claude or Codex also answers your questions:

```text
Practice questions for class 24.
```

Want more? The book's own lesson quizzes for the same steps:

```text
Use the practice-questions skill for the book's questions for step 40.
Use the practice-questions skill for the book's questions for step 41.
```

**3. Your notes and reflection.** Fill in each step's `NOTES.md` ([the layout](../notes-template.md)): the "Done when" sentence first, your route and your hours, your Dr. Gilsdorf grades, what the step asks for in it, and your reflection last: what you learned, what was hard and how you got past it, and what you will learn next on your own. Each decision goes in the decision log, not in `NOTES.md`.

**4. Check each step before you commit it,** in that step's session. Fix what it lists, then commit, tag the finished step `step-NN-done` and push in GitHub Desktop:

```text
Use the work-checker skill to check my step 40 before I commit.
Use the work-checker skill to check my step 41 before I commit.
```

**5. Read for the next class:** the lessons under **Before class** on [class 25](class-25.md)'s page.

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex), plus the AI apps that install plugins and accept submissions (check each one's current terms). **Free route:** build the plugin and the packages, submit where your free plan allows, and say which submission waits for a paid plan.

---

← [Class 23](class-23.md) · [All classes](README.md) · [Class 25](class-25.md) →
