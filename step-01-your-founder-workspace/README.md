# Step 1: Your Founder Workspace

Every later step happens in the workspace you set up here: your fork of this repo on your computer, Claude Code (or Codex), which plays three roles, your AI co-founder to think and plan with, your developer that develops, tests and deploys, and your domain expert who teaches you the field, and GitHub Desktop to review and commit what Claude did. You also start your company's own folder, `venture/`, with the instructions Claude reads in every session and a log of your decisions. And you practise the way you will work throughout the academy, the Panaversity AI Method, on something small: a one-page founder bio.

> 🚀 **For your venture:** a startup built with AI moves fast, so it needs a record of every change and a person who approves each one. From today, nothing reaches your company's files unless you have read it.

> 🎓 **In a class?** This step is part of **class 1 of 31**, with step 00. Open the [class 1 workspace](../docs/classes/class-01.md) for the day's plan and prompts. In class: instructions 1 to 5. At home: instructions 6 and 7, the practice questions and `NOTES.md`. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

**Time:** about 3 hours.

## Learn first

- [How the Panaversity team works](https://agentfactory.panaversity.org/claude-and-chatgpt-2/new-way-of-working/how-the-panaversity-team-works/). The method you use in every step: define the problem, set up the environment, write a four-part brief, improve in graded rounds, then check and commit yourself.
- [12.2 The workspace](https://agentfactory.panaversity.org/building-ai-workers/agentic-coding/the-workspace/). Where Claude Code works, and what it can see.
- [12.3 Permissions, and plan before you act](https://agentfactory.panaversity.org/building-ai-workers/agentic-coding/permissions-and-plan/). Why Claude asks before it acts, and how to set what it may do alone.
- [12.4 Rules the agent reads](https://agentfactory.panaversity.org/building-ai-workers/agentic-coding/rules-the-agent-reads/). What a `CLAUDE.md` file is, and why it is the most important file in your company.
- [15.1 Git through the agent](https://agentfactory.panaversity.org/building-ai-workers/code-review/git-through-the-agent/). Commits, diffs and branches, from zero.

**Official docs:**

- [Claude Code overview](https://code.claude.com/docs/en/overview). What Claude Code is, and how to install it.
- [Codex app](https://learn.chatgpt.com/docs/app) and [Custom instructions with AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md). What Codex is, how to install it, and how it reads your instructions.
- [GitHub Desktop documentation](https://docs.github.com/en/desktop). Cloning, committing, tagging and pushing without the command line.

## Why this step matters

Claude can write a hundred files in an afternoon. That is the opportunity and the danger. A founder who can't see what changed, or who lets an assistant push to the company's code on its own, soon has a product nobody understands. Your workspace makes every change visible, keeps every version, and leaves the final word with you.

## Why this technology for a startup: Git, and Claude Code (or Codex) as your co-founder

- **What it is.** Git keeps every version of your files. GitHub holds the shared copy. Claude Code (in the **Code** tab of Claude Desktop) and Codex (OpenAI's coding agent, in the Codex app) both work in your local folder with your files and your company's standing instructions (`CLAUDE.md` for Claude Code, `AGENTS.md` for Codex): they discuss, plan, write and build, one session per piece of work, reading, editing and running commands. Pick one as your main tool; the other makes a good independent reviewer.
- **Why a founder uses it.** Your company's documents (decisions, interview notes, gate memos) and its code live in one repo, so a co-founder, an investor or a grader can see what you knew and when.
- **What it solves.** Lost work, unseen changes, and the "who changed this?" question.
- **Alternatives.** Shared folders and documents (no line-by-line history, no tests), or letting an AI commit and push directly (fast, until it breaks something nobody reviewed).

## What you will learn

- Fork and clone a repo, read a diff, commit, tag and push in GitHub Desktop
- Work with Claude Code (or Codex) as your AI co-founder, developer and domain expert: discuss, decide, then build
- Give Claude least access: what it may run alone, what it asks for, and what it never does
- Write a four-part brief and improve a document in Dr. Gilsdorf rounds
- Work as a founding pair on one fork, with branches and reviews

## What you will build

Your workspace, and the skeleton of your company:

```
venture/
├── CLAUDE.md            # what Claude must know about your company, read in every session
├── docs/
│   └── decision-log.md  # one row per decision: date, decision, options considered, who decided, why, evidence, what would change it
├── evidence/            # anonymized evidence, from step 11 on
└── founder-bio.md       # one page on you (and your partner), improved in graded rounds
```

`venture/CLAUDE.md` starts short: the company's working name, what it does in two sentences, the rules every session follows (never commit or push; never write a real person's personal details or a customer's data in a file; keys never go in files), and where things live. It grows all through the academy.

## Key concepts

- **Fork**: Your own copy of this repo on GitHub, where all your work goes.
- **Diff**: Exactly what changed, line by line, shown before you commit.
- **Commit**: A saved version, made by you after reading the diff.
- **Least access**: Claude gets only the permissions the step needs; anything irreversible waits for you.
- **`CLAUDE.md`**: Standing instructions Claude reads at the start of every session in that folder. Codex reads `AGENTS.md`, which here only tells it to read `CLAUDE.md`.
- **Four-part brief**: Outcome, context, format and constraints, in one message.
- **Dr. Gilsdorf round**: Claude grades the work out of 10 with evidence, improves it, and grades again, toward 9.5.

## Outline

1. Install GitHub Desktop and Claude Code (or Codex)
2. Fork, clone and open the folder in Claude Code (or Codex)
3. Least access: what Claude may do alone
4. Your company's folder and its `CLAUDE.md`
5. A four-part brief and three graded rounds
6. Review, commit, tag, push
7. Working as a pair

## Prerequisites

- [Step 00](../step-00-readiness-check/), with the four founder checks done
- The [main README](../README.md)

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** This step sets up its step 2, the environment, and practises the other four on a one-page bio.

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

**6. Review and commit yourself.** In GitHub Desktop, read every line of the diff. Discard any change you don't want (right-click it, **Discard changes**). Commit it as `step-01: founder workspace`. If you work as a founding pair, read [Working as a pair](#working-as-a-pair) below first.

**7. Improve, check and tag.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step), fix what it finds, commit again, then tag the last commit `step-01-done` in **History** (right-click, **Create Tag…**) and click **Push origin**.

### Working as a pair

A founding pair shares one fork, owned by one partner, who adds the other as a collaborator on GitHub. Each partner works on a branch (**Current Branch → New Branch**, named for the work, such as `pair/interview-guide`), pushes it, and opens a pull request **inside the fork** on github.com. The fork's owner reads the diff and merges it. Nobody opens a pull request to the academy repo.

## Testing targets

- A change Claude made, read in GitHub Desktop and committed by you
- Claude Code (or Codex) can't commit or push in this session

## Practice questions

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-01.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Eleven questions written like the exam's, each at another startup's moment of decision. The first five are on one shared case: read the case, and look for the fact or the constraint that decides each question. The other six stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 1` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: Motorcycles out of service

> Akinyi and Kiprop build a service in Kenya that plans repairs for motorcycle fleets. Akinyi works in Claude Code, and Kiprop in Codex. They share one fork.
>
> Every morning a script writes trial repair routes into the `out/` folder. It can write them again in a minute. The tests check the reminders for drivers. The message service has no test mode, so each test run sends a real text message to the 60 drivers of the coming pilot.
>
> The first pilot starts in March, with a fleet company that has one depot in each of its towns. Five of these towns are in western Kenya. In January the founders send a one-page plan to a fund in Nairobi. The page says that the pilot has not started yet.
>
> **Constraints**
>
> 1. The contract with the fleet company names Codex as the only AI tool that may see its repair records.
> 2. The fund's form needs a section on results, and two quotes from depot managers, with the region of each.
> 3. Depot managers may talk about their work, but without a contract they may not show any list or record. They open no files from people they don't know.

**1.** The partners decide what their agents may do without asking. Which setting fits this work? *Choose one.*

- **A.** Ask before both, because both do more than read
- **B.** Do both alone, because both are done every day
- **C.** Clear `out/` alone, and ask before running the tests
- **D.** Run the tests alone, and ask before clearing `out/`

**2.** Kiprop has written this brief for a first contact with depot managers.

```text
Outcome:     the manager shows us one morning's repair list
Context:     20 to 60 motorcycles, repairs planned on paper
Format:      three lines of text, with no file
Constraints: no prices, and no claim we haven't tested
```

Which part has to change before the agent writes? *Choose one.*

- **A.** Outcome: a call of twenty minutes instead
- **B.** Constraints: also a price for each motorcycle
- **C.** Format: one page, with a picture of a route
- **D.** Context: also the number of drivers

**3.** With Codex, Kiprop has written a plan that quotes the repair records. Kiprop keeps it outside the fork, on their own computer. Who should review it? *Choose one.*

- **A.** A new Claude Code session that sees only the plan
- **B.** The same Codex session, with a strict list of checks
- **C.** A new Claude Code session, with plan and records
- **D.** A new Codex session that sees only the plan

**4.** After two graded rounds, the plan for the fund has 8.6 out of 10. All the lost marks are for the section on results. What should the partners do about these marks? *Choose one.*

- **A.** Run another round, toward a grade of 9.5
- **B.** Take the section out, and grade the page again
- **C.** Ask the other AI tool for a grade of its own
- **D.** Accept them, and send the page as it is

**5.** The manager of the depot in Migori gives Kiprop a useful quote. What should the note in `evidence/` say about the speaker? *Choose one.*

- **A.** "A depot manager", without a place
- **B.** "A depot manager in western Kenya"
- **C.** "Manager 4", listed by name in `docs/`
- **D.** "The manager of the depot in Migori"

#### Single questions

**6.** A founder in Durban asked the agent to correct one word in `terms.md`. The diff shows that word and one more change: customers now get 30 days for a refund, and no longer 14. The decision log has a line that the founder wrote last Tuesday: "30 days from now on". Nobody changed `terms.md` that day. What should the founder do with the diff? *Choose one.*

- **A.** Discard the line on refunds, and commit the corrected word
- **B.** Discard both changes, and give the agent the task again
- **C.** Commit both changes, and name both in the message
- **D.** Commit both, and set the log back to 14 days

**7.** In a pair, one founder works in Claude Code and the other in Codex. Their rules are in `CLAUDE.md`, and `AGENTS.md` holds a copy. The rules are the same for both tools, and they change nearly every week. On Monday, Codex still worked by a rule that had changed on Friday. What should the pair do? *Choose one.*

- **A.** Copy each new rule into `AGENTS.md` on the same day
- **B.** Let `AGENTS.md` only tell Codex to read `CLAUDE.md`
- **C.** Paste the newest rules into each Codex session
- **D.** Move the rules into the README, for people and tools

**8.** A founder asks their coding agent to grade a one-page investor update out of ten, improve it and grade it again. After three rounds the grade reached 9.5, but the founder's advisor finds a made-up revenue figure in the final version. Which two habits would have prevented this? *Choose two.*

- **A.** Ask the agent to be stricter when it grades, so that it gives lower scores and improves the draft more each round
- **B.** Give the agent last year's investor update at the start, so it has a good example to work from
- **C.** Ask for the evidence behind each grade, and check every figure against its source before accepting the round
- **D.** Have a second AI from another company compare the final draft with the company's records, without the earlier grades

**9.** A founding pair shares one fork. Both partners have their coding agents edit the main branch directly, and twice this week one partner's change overwrote the other's. What is the better way to work? *Choose one.*

- **A.** Each partner works on a branch and opens a pull request inside the fork, and the fork's owner reviews and merges
- **B.** Both agents are told in the instructions file to check the latest version of each file before saving any change
- **C.** Each partner keeps a separate fork and emails the other the files that changed at the end of every working day
- **D.** Only one partner is allowed to use a coding agent, and the other partner writes all of their changes by hand

**10.** Three weeks ago, a founder's agent wrote the key of a map service into `config.ts`, and it was committed and pushed. The repo is private, but two former helpers still have a full copy on their computers. The founder finds the key today. What should happen first? *Choose one.*

- **A.** Cancel the key at the map service, and make a new one
- **B.** Take the key out of the file, and commit the change
- **C.** Add the file to `.gitignore`, so that Git skips it
- **D.** Remove the two helpers from the list of collaborators

**11.** A founder used to commit after each session. Put these end-of-session actions in the best order: (1) commit with a descriptive message; (2) run the tests and the step's checks; (3) read the diff of every changed file; (4) improve the work in a graded round. *Choose one.*

- **A.** 2, 1, 3, 4
- **B.** 1, 3, 2, 4
- **C.** 4, 2, 3, 1
- **D.** 3, 1, 4, 2

### Answers

<details>
<summary>Open the answers only after you have answered all eleven</summary>

**1. C.** The routes can be written again in a minute, but a message to 60 drivers can't be taken back. What can't be undone waits for a person. A copy of the message service that sends nothing would be the lasting repair. (A) also stops the agent for a folder that a script can rebuild. The founders would soon say yes without reading. (B) sends real messages to drivers whenever an agent wants to test. (D) is the usual setting, because tests are normally harmless and deleted files are not. Here it is the other way round. *Domain 1, The AI-Native Founder's Toolkit (1.1 Working with an AI Teammate Under Human Control).* Re-read: [Key concepts](#key-concepts)

**2. A.** Without a contract, no manager may show a repair list (constraint 3). They may talk about their work, so a call is a result that they can give. (B) opens a talk on money before the managers have shown their problem, and it doesn't make the list easier to get. (C) shows more of the product, but managers open no files from strangers. (D) adds a detail, but the agent can already write for these depots without it. *Domain 1, The AI-Native Founder's Toolkit (1.1 Working with an AI Teammate Under Human Control).* Re-read: [Key concepts](#key-concepts)

**3. D.** The plan quotes the records, and only Codex may see them (constraint 1). A new session at least doesn't know the reasons behind the plan. (A) is normally the better reviewer, because another company's model has other blind spots. Here the contract forbids it. (B) has the same talk in its context, so it tends to agree with its own plan. (C) gives even more of the records to a tool that the contract doesn't name. *Domain 1, The AI-Native Founder's Toolkit (1.1 Working with an AI Teammate Under Human Control).* Re-read: [Why this technology for a startup: Git, and Claude Code (or Codex) as your co-founder](#why-this-technology-for-a-startup-git-and-claude-code-or-codex-as-your-co-founder)

**4. D.** The section already says what is true: the pilot starts in March. No round can add results that don't exist yet. (A) is right while better writing can still help. Here the agent could only win marks with claims that nobody has tested. (B) lifts the grade, but the fund's form needs that section (constraint 2). (C) is a good check for other weak points, but a new grader can't find results either. *Domain 1, The AI-Native Founder's Toolkit (1.1 Working with an AI Teammate Under Human Control).* Re-read: [Key concepts](#key-concepts)

**5. B.** The fund wants the region (constraint 2), and western Kenya has five depot managers. The town would point to one person. (A) protects the person best, but the fund asks for the region of each quote. (C) puts a real person's name in the repo, one folder away. (D) leaves out the name, and that is often enough. Here each town has one depot, so everyone can tell who spoke. *Domain 5, Trust: Security, Compliance and Honest Evidence (5.3 Real People, Privacy and Honest Evidence).* Re-read: [What you will build](#what-you-will-build)

**6. C.** The founder has read both lines, and the second one is the founder's own decision. The file was behind the log, and now they agree. (A) is right for a change that nobody decided. Here it would leave customers with the old terms. (B) makes sense when a diff is too large to read. This one has two lines, and both are right. (D) lets an old file overrule a decision that is newer. *Domain 1, The AI-Native Founder's Toolkit (1.1 Working with an AI Teammate Under Human Control).* Re-read: [Key concepts](#key-concepts)

**7. B.** One file then holds the rules, and both tools read it. No copy can be a week behind. (A) works while rules rarely change. Here one forgotten day brings the same fault back. (C) is useful for a rule that holds for one session only. These rules hold for all of them. (D) is a good place for what people should know, but neither tool takes the README as its standing instructions. *Domain 1, The AI-Native Founder's Toolkit (1.1 Working with an AI Teammate Under Human Control).* Re-read: [Build it with Claude Code (or Codex)](#build-it-with-claude-code-or-codex)

**8. C, D.** A grade is only as good as its evidence; checking figures against sources is the founder's job in every round. A reviewer that didn't write the draft, and has the records beside it, is likely to find a figure that isn't in them. (A) strictness changes the number, not whether anyone checked the figures against the records; (B) an example helps with the style, but last year's page can't show that this year's figure is right. *Domain 1, The AI-Native Founder's Toolkit (1.1 Working with an AI Teammate Under Human Control).* Re-read: [Key concepts](#key-concepts)

**9. A.** Branches keep each partner's work apart, and a reviewed pull request inside their own fork is where changes meet. (B) an instruction can't stop two people editing the same branch at once; branches and reviews do; (C) separate forks with emailed files lose history and review, and conflicts come back worse; (D) the problem is two people on one branch, not the agent; the rule just slows one partner down. *Domain 1, The AI-Native Founder's Toolkit (1.1 Working with an AI Teammate Under Human Control).* Re-read: [Key concepts](#key-concepts)

**10. A.** The key is in copies that the founder can't reach. Only a cancelled key is harmless there. The new one goes into a file that Git ignores. (B) has to happen too, but the old commits still show the key, also in the helpers' copies. (C) stops a file that was never committed. This one is already in the history. (D) is good housekeeping, but the helpers keep the copies that they have. *Domain 1, The AI-Native Founder's Toolkit (1.1 Working with an AI Teammate Under Human Control).* Re-read: [Key concepts](#key-concepts)

**11. C.** Improve the work first, then prove it with the tests, then read exactly what will be committed, and commit last, so the commit holds checked work. (A) reading the diff after committing is too late to keep an unwanted change out; (B) a commit made first holds untested, unreviewed work, and every later step happens after the fact; (D) committing before improving and testing records work that may still fail its checks. *Domain 1, The AI-Native Founder's Toolkit (1.1 Working with an AI Teammate Under Human Control).* Re-read: [Key concepts](#key-concepts)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-01-your-founder-workspace/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] `venture/CLAUDE.md` has the company's working name, two sentences on what it does, and the rules every session follows
- [ ] `venture/docs/decision-log.md` has its first dated decision
- [ ] `venture/founder-bio.md` went through at least one Dr. Gilsdorf round, and `NOTES.md` records the grades and what changed
- [ ] Claude has no permission to commit or push, and `NOTES.md` lists what it may run without asking
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-01-done` and pushed

## References

- [How the Panaversity team works](https://agentfactory.panaversity.org/claude-and-chatgpt-2/new-way-of-working/how-the-panaversity-team-works/)
- [Claude Code overview](https://code.claude.com/docs/en/overview)
- [Codex app](https://learn.chatgpt.com/docs/app)
- [GitHub Desktop documentation](https://docs.github.com/en/desktop)

---

← [Step 00: Are You Ready? Readiness Check](../step-00-readiness-check/) · [Roadmap](../README.md#roadmap) · [Step 2: How AI Workers Work](../step-02-how-ai-workers-work/) →
