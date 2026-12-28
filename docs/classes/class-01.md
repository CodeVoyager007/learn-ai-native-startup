# Class 1: Get set up: your founder workspace

**Steps:** [Step 00](../../step-00-readiness-check/README.md), [Step 1](../../step-01-your-founder-workspace/README.md) · **3 hours** · [week by week](README.md) · [the semester timetable](../semester-edition.md)

**The job.** This academy is where you start a company whose work is done by AI Workers, and today you set up the place where all of it happens. In Part A you do Step 00: the four founder checks everyone needs (time for real people, accounts and a written budget, your venture, and your expert), and the seven toolkit tests that let experienced builders skip steps 1 to 6. In Part B you set up your workspace for good: your fork, GitHub Desktop, and Claude Code (or Codex) in its three roles, as your co-founder, your developer and your domain expert. You start `venture/`, the one folder your company grows in from step 1 to step 51, with the instructions your AI reads every session and the decision log you keep to the end. What you learn to check: nothing reaches your company's files until you have read its diff and committed it yourself.

> This page is your workspace for the class: start here, work down it, and tick the boxes at the end. Every prompt you need today is below, copied from the steps; the step READMEs stay the reference for the reading, the full checklists and anything this page doesn't cover.

**Before class: read in the book** (at home, so class time goes on building). Read the starred lesson at least; the rest are each step's *Learn first* lessons.

⭐ **If you read only one:** the README's [Your first day](../../README.md#your-first-day-from-fork-to-your-first-step), so you arrive knowing the path from fork to first step.

- **Step 00:** nothing to read first: its four founder checks and seven toolkit tests tell you what to read if you need it.
- **Step 01:** [How the Panaversity team works](https://agentfactory.panaversity.org/claude-and-chatgpt-2/new-way-of-working/how-the-panaversity-team-works/), [12.2 The workspace](https://agentfactory.panaversity.org/building-ai-workers/agentic-coding/the-workspace/), [12.3 Permissions, and plan before you act](https://agentfactory.panaversity.org/building-ai-workers/agentic-coding/permissions-and-plan/), [12.4 Rules the agent reads](https://agentfactory.panaversity.org/building-ai-workers/agentic-coding/rules-the-agent-reads/), [15.1 Git through the agent](https://agentfactory.panaversity.org/building-ai-workers/code-review/git-through-the-agent/).

**New words:** **fork**, your own copy of the academy on GitHub, where all your company's work lives; **diff**, the exact lines a change adds and removes, which you read in GitHub Desktop before every commit; **least access**, letting your AI run only routine commands on its own, approving anything else by hand, and never letting it commit or push; **`venture/CLAUDE.md`**, your company's instructions, which Claude Code (and, through `venture/AGENTS.md`, Codex) reads at the start of every session; **decision log**, `venture/docs/decision-log.md`: every decision with its date, options, who decided, why, the evidence and what would change it; **Dr. Gilsdorf round**, one round of improvement: the AI grades the work out of 10 with reasons, you improve it, and you repeat until 9.5.

**By the end of this class, you can:**

- pass the four founder checks and decide, from the seven toolkit tests, whether you take the Founder's Toolkit or test out of it
- set up your fork, GitHub Desktop and Claude Code (or Codex) with least access, and start `venture/` with its instructions and its decision log
- work the Panaversity AI Method once, on your founder bio: a four-part brief, Dr. Gilsdorf rounds, and a diff you read and commit yourself

**Your main decisions:** step 01, how your co-founder must work with you, in `venture/CLAUDE.md` (before the build). Each is yours: with every AI app closed, write two real options and your choice in `venture/docs/decision-log.md`, commit a decision marked *before the build* before your AI builds on it, and only then let your co-founder argue the other side ([How every class works](../student-guide.md#how-every-class-works)).

**Have open:** the Claude desktop app (its **Code** tab) or Codex, GitHub Desktop, a terminal, and your accounts at GitHub and Claude (or ChatGPT).

**What you'll make** (much of it is finished at home): Your fork cloned with GitHub Desktop and opened in Claude Code (or Codex); `step-00-readiness-check/NOTES.md` with the four founder checks (your hours, your monthly budget, your venture in two sentences, your role and your expert's role, with no personal details) and your toolkit-test results, tagged `step-00-done`; `venture/` with `CLAUDE.md`, `AGENTS.md`, `docs/decision-log.md` and your founder bio, improved in rounds, tagged `step-01-done`.

**Start now for later:** Find your domain expert (Step 00's fourth check) and ask them for an hour, ready for class 3 (step 4). If you can't find one, you can still go ahead: interview your AI as the expert and verify it against primary sources ([the four rules](../one-person-unicorn.md#no-human-expert-yet-interview-ai-as-your-domain-expert)), and keep looking for a person to sign before customers rely on your rules. Real people need weeks of notice; see [Real people take time](../student-guide.md#real-people-take-time-start-early).

## The plan for the 3 hours

| Start | Do | Where |
| --- | --- | --- |
| 0:00 | Recall of the reading, then a 10-minute concept talk | — |
| 0:15 | Fork and clone | Step 00, instruction 1 |
| 0:35 | Open Claude Code, your co-founder | Step 00, instruction 2 |
| 0:55 | Record your results | Step 00, instruction 3 |
| 1:15 | Install the tools | Step 1, instruction 1 |
| 1:35 | Start a new session for this step, and set least access | Step 1, instruction 2 |
| 1:45 | Start your company's folder | Step 1, instruction 3 |
| 2:05 | Write a brief, then improve in rounds | Step 1, instruction 4 |
| 2:25 | Meet your co-founder | Step 1, instruction 5 |
| 2:40 | 🔍 Peer check: a classmate checks your work as a skeptic | Below |
| 2:50 | Check each step with the work-checker skill, then commit and push | Done today when |

The times are a plan, not a rule: if a block runs over, finish its checks and move the next block home. A main decision is never moved after your AI: if it runs late, write and commit it at home before you ask your AI anything about it.

**Common setup problems.** If something goes wrong, look here first:

| What you see | Likely cause | Fix |
| --- | --- | --- |
| Push fails with a permission error | You cloned `panaversity/learn-ai-native-startup`, not your fork | Clone again, choosing `<your-username>/learn-ai-native-startup` |
| Your AI commits or pushes, or asks to | Its access is too wide, or the folder isn't the repo root | Refuse it; open the repo root so it reads `AGENTS.md`, and approve commands one by one |
| Your AI can't see `AGENTS.md` or `CLAUDE.md` | You opened a step folder, not the repo root | Open `learn-ai-native-startup` itself |
| A real name or phone number is in `NOTES.md` | Founder checks written with personal details | Replace it with a role before you commit; never commit a person's details |
| Your AI wrote the decision for you | You asked before writing your own options | Close the session, write two options and your choice in the decision log, commit, then ask it to argue the other side |
| A founding pair has two forks | Each partner forked | Keep one fork, owned by one partner, and add the other as a collaborator |
| Push is rejected because the fork is behind | The academy was updated since you cloned | **Sync fork** on GitHub, then **Fetch origin** and **Pull origin**, then push |

## Today, step by step

### Step 00: Are You Ready? Readiness Check

Today: instructions 1 to 3, in this order. The [step itself](../../step-00-readiness-check/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** a company is built by people who show up every week. Before you spend money on a cloud account or an hour on code, decide what you are building, with whom, and when you will talk to strangers about it.

**1. Fork and clone.** The README's [Your first day](../../README.md#your-first-day-from-fork-to-your-first-step) shows the whole path, and [The rhythm of every step](../../README.md#the-rhythm-of-every-step) the routine you follow from step 1 on. Fork [panaversity/learn-ai-native-startup](https://github.com/panaversity/learn-ai-native-startup), then clone your fork in [GitHub Desktop](https://desktop.github.com/download/) (**File → Clone Repository**), choosing **For my own purposes**. If you have never used GitHub Desktop, [step 1](../../step-01-your-founder-workspace/README.md) walks you through it; come back here afterwards.

**2. Open Claude Code, your co-founder.** Install the Claude desktop app, open its **Code** tab, set the environment to **Local**, and choose your local `learn-ai-native-startup` folder; it reads the repo's `CLAUDE.md`, which loads `AGENTS.md`. Codex ([app](https://learn.chatgpt.com/docs/app)) and [OpenCode](https://opencode.ai/docs/) are optional: open the same folder, and they read [`AGENTS.md`](https://learn.chatgpt.com/docs/agent-configuration/agents-md) directly. Follow [Set up once](../../docs/your-coding-agent-and-github-desktop.md#set-up-once), including its set-up prompt, which adds a permission rule that refuses `git commit` and `git push`. Either way, `AGENTS.md` tells it never to commit or push (you review, commit and push in GitHub Desktop) and never to put a real person's or customer's details in any file. Throughout the academy, your tool is your AI co-founder, developer and domain expert, and every prompt works in both: you will discuss every decision with it, and you decide. Your fork also brings the academy's two skills, which both tools find on their own (Claude Code in `.claude/skills/`, Codex in `.agents/skills/`): the [work-checker](../../docs/work-checker.md), which checks a step before you commit it, and [practice-questions](../../docs/practice-questions.md), which asks you a step's practice questions one at a time. Start a new session for Step 00.

```text
Read AGENTS.md and step-00-readiness-check/README.md. Then tell me which permissions you have in this session, and check that you can't run git push. Then run the self-tests of the work-checker and practice-questions skills and tell me whether each passed. Finally, in a few lines, tell me how you will work as my co-founder in this academy, and what you will need from me. Don't change any files yet.
```

**3. Record your results.**

```text
Create step-00-readiness-check/NOTES.md with a heading for each of the four founder checks and each of the seven toolkit tests in this step's README. Ask me the founder checks one at a time and write my answers, without any personal details of anyone. Then, if I say I want to test out of the toolkit, take me through the seven tests one at a time: give me the task, wait for my answer, and only then check it. Write my result for each (pass, or the step I should do) in NOTES.md, and at the end say whether I start at step 1 or step 7. Never commit or push.
```

### Step 1: Your Founder Workspace

Today: instructions 1 to 5, in this order. The [step itself](../../step-01-your-founder-workspace/README.md) has the reading, the practice questions, the full submission checklist and everything for home.

> 🚀 **For your venture:** a startup built with AI moves fast, so it needs a record of every change and a person who approves each one. From today, nothing reaches your company's files unless you have read it.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it interviews you about the company you want to build. As your **developer**, it sets up your `venture/` folder and its `CLAUDE.md`. As your **domain expert**, it explains, in plain words, how the work you want to automate is done today. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Install the tools.** Install [GitHub Desktop](https://desktop.github.com/download/) and sign in to GitHub. Then install your main AI tool: the Claude desktop app with its **Code** tab, following the [Claude Code overview](https://code.claude.com/docs/en/overview), or the [Codex app](https://learn.chatgpt.com/docs/app). Install the other one too if you can: it will be your independent reviewer. If you did Step 00's instructions 1 and 2, your fork is already cloned and open; otherwise do them now.

**2. Start a new session for this step, and set least access.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), and start a new session for step 1.

```text
Read AGENTS.md and step-01-your-founder-workspace/README.md. Explain, in plain words for someone who has never used Git, what a fork, a clone, a diff, a commit and a push are, using this repo as the example. Then show me which permissions you have in this session, and help me set them so you can read files, edit files and run tests without asking, but must ask me before deleting anything, installing anything, or deploying, and can never run git commit or git push. Don't change any files yet.
```

**3. Start your company's folder.**

```text
Create the venture/ skeleton described in this step's README: venture/CLAUDE.md, a one-line venture/AGENTS.md that tells Codex to read and follow venture/CLAUDE.md, venture/docs/decision-log.md (a table with the columns date, decision, options considered, who decided, why, evidence, and what would change it; who decided is me, a rail of the academy, an academy default I kept, or your suggestion I accepted) and an empty venture/evidence/ folder with a .gitkeep. Ask me for the company's working name and its two-sentence description first (if I'm on the default venture, use "Ledger Desk (working name)": bookkeeping and monthly close for small businesses and retailers). In CLAUDE.md, write the rules every session follows: never commit or push; never write a real person's name, contact details or a customer's data in any file; keys never go in files; notes for each step go in that step's NOTES.md. Add a short section, 'How you work with me': you play three roles, my AI co-founder, my developer and my domain expert; as co-founder, before a big change you ask questions and propose options with their trade-offs; you challenge my assumptions with evidence and say plainly when you disagree; as developer, you do all the development, testing and deployment, write the tests first, never call a task done until its tests pass, and deploy only when I approve; as domain expert, you explain how the work is done in my field and mark what a qualified professional must confirm; you never invent evidence; and every decision, and every commit, is mine. Keep the file under 50 lines. Add the first line to the decision log: today's date, the venture I chose and why.
```

**4. Write a brief, then improve in rounds.** Write the brief for your founder bio yourself first, with all four parts, then paste it with this:

```text
Here is my four-part brief for a one-page founder bio in venture/founder-bio.md: [paste your brief]. Before writing, tell me which part of my brief is weakest and what you would otherwise have to guess. Then write the bio from what I tell you. Grade it out of 10 in three areas (clear, specific, honest about what I haven't done yet), with evidence for each grade, and improve it for at most three rounds toward 9.5. Never invent an achievement.
```

**5. Meet your co-founder.** From now on you will discuss every important decision with Claude Code (or Codex) before you make it. Start now, on your venture.

```text
You are my AI co-founder for this academy, as venture/CLAUDE.md says. Interview me about the company I want to build: ask me ten questions, one at a time, about the problem, who has it, why me, what I don't know yet and what scares me. Push back where my answer is vague. Then summarize, in five lines, what we agree on and the three biggest unknowns, and add them to venture/docs/decision-log.md after I confirm them.
```

### 🔍 Peer check (10 minutes)

Swap seats with a classmate and check their work as a skeptic: open your buddy's `venture/CLAUDE.md` and decision log: is there a never-commit rule, a first decision with real options, and no personal details anywhere? Then read their last diff in GitHub Desktop with them. Tell each other what you found before you commit; it isn't graded.

## Done today when

Tick each box before you leave. A box you can't tick is the first thing you do at home.

- [ ] Step 00: today's work (instructions 1 to 3) is done, or you know exactly what is left
- [ ] Step 1: today's work (instructions 1 to 5) is done, or you know exactly what is left
- [ ] Your main decision for step 1 (how your co-founder must work with you, in `venture/CLAUDE.md`) is in the decision log, written with every AI app closed and committed before your AI built on it
- [ ] No real person's name, contact details or customer data in any file you changed
- [ ] The work-checker skill has checked each step you worked on (`Use the work-checker skill to check my step NN before I commit.`)
- [ ] Today's work committed and pushed in GitHub Desktop

**Commit before you leave.** Ask the work-checker skill, in your step's session, to check each step you worked on; anything it lists that you finish at home is fine. Then read the whole diff in GitHub Desktop, make one commit for today's work, naming the steps in its summary, and push. You tag a step `step-NN-done` when it is finished, usually at home.

## Home work after class 1

Plan about 2 to 4 hours. Short of time? See [what to cut first](../semester-edition.md#your-home-work-budget). Each prompt below is exact: copy it as it is.

**1. Finish the work.** Step 00: instruction 4, then tag `step-00-done` and push; Step 1: instructions 6 and 7, then tag `step-01-done` and push. In short: The toolkit tests you want to try, and Step 00's `NOTES.md`, tagged `step-00-done`; finish step 01: improve the bio in Dr. Gilsdorf rounds, read the whole diff and commit it, tag `step-01-done` and push.

**2. Practice questions,** on their own page: [step 1](https://panaversity.github.io/learn-ai-native-startup/practice/step-01.html). Answer each one on your own first, then read the answer and the reasons. At the end, the page gives you the step's `Practice:` and `Missed:` lines for its `NOTES.md` (your score and the domain of each miss), which step 52 gathers. Or practise with the practice-questions skill, in a new session of Claude Code or Codex (or the Claude chat tab with the skill uploaded). It gives you the same lines, and Claude or Codex also answers your questions:

```text
Practice questions for class 1.
```

Want more? The book's own lesson quizzes for the same steps:

```text
Use the practice-questions skill for the book's questions for step 1.
```

**3. Your notes and reflection.** Fill in each step's `NOTES.md` ([the layout](../notes-template.md)): the "Done when" sentence first, your route and your hours, your Dr. Gilsdorf grades, what the step asks for in it, and your reflection last: what you learned, what was hard and how you got past it, and what you will learn next on your own. Each decision goes in the decision log, not in `NOTES.md`.

**4. Check each step before you commit it,** in that step's session. Fix what it lists, then commit, tag the finished step `step-NN-done` and push in GitHub Desktop:

```text
Use the work-checker skill to check my step 0 before I commit.
Use the work-checker skill to check my step 1 before I commit.
```

**5. Read for the next class:** the lessons under **Before class** on [class 2](class-02.md)'s page.

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex). No model key is needed yet. **Free route:** Codex on ChatGPT's free plan, as the Quratulain Zero-Cost AI Workflow describes, with the same never-commit rule.

---

[All classes](README.md) · [Class 2](class-02.md) →
