# Step 00: Are You Ready? Readiness Check

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts this step by itself and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

This academy answers [three questions](../README.md#three-questions-one-academy) every AI-native founder must answer: **What to build** (a Universal AI Application), **how to build it** (durable AI Workers, MCP Apps and the three governed systems of record) and **how to enter a market incumbents own** (the PPP strategy, the Piggyback Protocol Pivot). It is a structured venture-building academy for the AI Worker economy, and its main focus is building a **Universal AI Application**: a company whose product works wherever your customers work with AI, inside AI apps such as Claude and ChatGPT and on its own as an AI Worker, while you keep ownership of its business logic, knowledge, infrastructure and customer relationships. It gives you a structured way of starting your own AI-native startup: you learn the whole company on a guided venture, Ledger Desk, then switch your finished work to your own domain with a [Domain Switch Fork](../docs/domain-switch-fork.md). In it you will spend about a year building a real company, not following an AI course, as one human working with Claude Code (or Codex), which plays your co-founder, developer and domain expert (the idea behind the [one-person unicorn](../docs/one-person-unicorn.md)). Before you start, check two things. First, the founder checks that everyone must pass: the time real conversations need, the accounts, your venture, and your partner or committed expert. Second, seven short tests of the skills the Founder's Toolkit (steps 1 to 6) teaches. Pass all seven and you may skip the toolkit and start at step 7. Fail any, and do the toolkit, which teaches each skill from the start. This is a self-check, not a module, and it isn't graded. You finish with your fork set up and your results in `NOTES.md`.

> 🚀 **For your venture:** a company is built by people who show up every week. Before you spend money on a cloud account or an hour on code, decide what you are building, with whom, and when you will talk to strangers about it.

> 🎓 **In a class?** This step is part of **class 1 of 31**, with step 1. Open the [class 1 workspace](../docs/classes/class-01.md) for the day's plan and prompts. In class: instructions 1 to 3. At home: instruction 4 and `NOTES.md`. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

> ✨ **Your Universal AI Application:** by the end of this academy you build your product and distribute it through MCP connectors and interactive apps inside Claude and ChatGPT, and also as standalone AI Workers that do the work for your customers. These checks make sure you are ready to build both. New to the idea? Read [what a Universal AI Application is](../docs/universal-ai-application.md).

> 📘 **Your strategy guide:** this academy follows Anthropic's [*The Founder's Playbook: Building an AI-Native Startup*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup). Download it now and read it before step 7; every stage, gate and trap in the academy comes from it.

## How it works

1. **Set up.** Fork and clone this repo, and open it in Claude Code (or Codex) ([Build it with Claude Code (or Codex)](#build-it-with-claude-code-or-codex), instructions 1 and 2).
2. **Pass the four founder checks.** Everyone needs these, whatever their background.
3. **Take the seven toolkit tests,** one at a time, if you think you can skip the toolkit. If you have never written code, skip the tests and go straight to step 1.
4. **Save your results** in `NOTES.md`, then commit, tag and push in GitHub Desktop.

| Toolkit test | Taught in | Time if you don't pass |
| --- | --- | --- |
| [1. Direct Claude Code (or Codex) from a spec and failure tests](#1-direct-claude-code-or-codex-from-a-spec-and-failure-tests) | Step 3 | 4 to 6 hours |
| [2. Read a short TypeScript file](#2-read-a-short-typescript-file) | Step 3 | 3 to 5 hours |
| [3. Branch, commit and push in GitHub Desktop](#3-branch-commit-and-push-in-github-desktop) | Step 1 | 2 hours |
| [4. Deploy a Worker that reads a Neon table](#4-deploy-a-worker-that-reads-a-neon-table) | Step 5 | 4 to 6 hours |
| [5. Explain an agent loop, a tool and an MCP server](#5-explain-an-agent-loop-a-tool-and-an-mcp-server) | Step 2 | 4 to 6 hours |
| [6. Write an Agent Skill that Claude picks at the right time](#6-write-an-agent-skill-that-claude-picks-at-the-right-time) | Step 4 | 3 to 4 hours |
| [7. Build a golden set and price a model call](#7-build-a-golden-set-and-price-a-model-call) | Step 6 | 4 to 6 hours |

## The four founder checks

Everyone passes these before step 1 (or step 7, if you test out).

### A. Time for real people

**You're ready if** you can give about ten hours a week for about a year, or twenty for six to eight months (the [README](../README.md#how-long-it-takes) breaks this down by stage), and some of those hours fall when the people you will interview are at work. Steps 11, 12, 14 and 26 need conversations with strangers, and their calendars, not yours, set the pace.

**Check.** Write in `NOTES.md` the hours you will keep each week, and which of them are in your customers' working day.

### B. Accounts and money

**You're ready if** you have a computer you can install software on, a Claude plan that includes Claude Code or a ChatGPT plan that includes Codex, a GitHub account, and a small monthly budget for this company that you have written down. This academy costs some money once real users arrive: a domain, model calls and, at launch, probably a paid Cloudflare plan. [docs/costs.md](../docs/costs.md) gives the usual amounts and the spending limits to set first.

**Check.** Write your monthly budget in `NOTES.md`. You set the spending limits themselves in steps 2 and 5, before anything can spend.

### C. Your venture

**You're ready if** you have chosen what you will build. The recommended path is the default venture, **Ledger Desk**, an AI-native services firm that keeps the accounting books for small businesses and retailers and closes them every month, through all 51 steps and Parts II to IV (or the 51 steps, if you stop at Part I), followed by a [Domain Switch Fork](../docs/domain-switch-fork.md) into your own domain or a client's problem. If you already have an idea you have tested with real people, you may build it instead. Step 7 screens your choice with eight tests, so a rough idea is enough today.

**Check.** Write two sentences in `NOTES.md`: the work your company would do, and for whom.

### D. Your partner or committed expert

**You're ready if** you have named the person who knows the work as a professional, if that isn't you. An AI-native company sells expert work done with AI, so it needs a domain expert who will write down how the work is done and sign the review contract (step 8). If you are the expert, you may still want a builder partner, but the toolkit lets you do the technical steps alone. On Ledger Desk, the expert is a qualified accountant. **Can't find one yet?** You can still start: interview your AI as the domain expert, verify its key claims against primary sources, and keep looking for a person to sign anything high-stakes before a customer relies on it ([the four rules](../docs/one-person-unicorn.md#no-human-expert-yet-interview-ai-as-your-domain-expert)).

**Check.** Write in `NOTES.md` your role (expert, builder or both), your partner's or expert's role (never their personal details), or "AI expert for now, still looking", and whether you work solo or as a founding pair.

## The seven toolkit tests

### 1. Direct Claude Code (or Codex) from a spec and failure tests

**You're ready if** you can write a short spec and the tests that should fail until the code is right, then have Claude Code (or Codex) write the code until they pass, and review what it wrote.

**Test.** Write a ten-line spec for a function `daysOverdue(dueDate, today)` that returns 0 when the bill isn't due yet, and three failing tests for it, by hand. Then ask Claude to write the function until the tests pass, without changing your tests. You pass if the tests pass, you can say in one sentence why each line of the function is there, and Claude didn't edit your tests.

**If not:** do [step 3](../step-03-code-you-can-direct/).

### 2. Read a short TypeScript file

**You're ready if** you can read a forty-line TypeScript file and say what each function takes, what it returns, and which lines wait for something (`await`).

**Test.** Ask Claude: *"Write a 40-line TypeScript module that reads bank lines from a CSV string and totals them by month. Don't explain it."* Without help, write in `NOTES.md` what each function takes and returns, and one way the code could go wrong. Then ask Claude to check you. You pass with all of it right.

**If not:** do [step 3](../step-03-code-you-can-direct/).

### 3. Branch, commit and push in GitHub Desktop

**You're ready if** you can fork, clone, make a branch, read a diff, commit, tag and push in GitHub Desktop.

**Test.** Do build instructions 1 to 4 below. You pass if your fork's page on GitHub shows the `step-00: readiness check` commit and the `step-00-done` tag, and Claude made neither.

**If not:** do [step 1](../step-01-your-founder-workspace/).

### 4. Deploy a Worker that reads a Neon table

**You're ready if** you can deploy a Cloudflare Worker that reads a row from a Neon Postgres table, with the connection string kept out of Git, and then delete both.

**Test.** With Claude, deploy a Worker that returns the row count of a one-table Neon database. You pass if the deployed URL answers, `.dev.vars` is git-ignored, no connection string appears in any committed file, and you can delete the Worker and the database yourself.

**If not:** do [step 5](../step-05-the-cloud-in-an-afternoon/).

### 5. Explain an agent loop, a tool and an MCP server

**You're ready if** you can explain, in your own words, what a model call, a token, a tool, an agent loop, an MCP server and an AI Worker are.

**Test.** Without help, write one or two sentences on each of those six words in `NOTES.md`, then ask Claude to check them against [21.1 What is an agent, in code?](https://agentfactory.panaversity.org/building-ai-workers/agent-loop-by-hand/what-an-agent-is-in-code/) and [17.1 MCP in one picture](https://agentfactory.panaversity.org/building-ai-workers/connectors-and-mcp/mcp-in-one-picture/). You pass if each one is right.

**If not:** do [step 2](../step-02-how-ai-workers-work/).

### 6. Write an Agent Skill that Claude picks at the right time

**You're ready if** you can write a folder with a `SKILL.md` whose description makes Claude load it when, and only when, a task needs it.

**Test.** Write a skill that turns rough interview notes into a debrief (what confirmed, what challenged, what surprised). Give Claude three requests: one that should use the skill, and two that shouldn't. You pass if Claude uses it exactly once, for the right request.

**If not:** do [step 4](../step-04-agent-skills/).

### 7. Build a golden set and price a model call

**You're ready if** you can write a set of test cases with known right answers (a golden set), check a model's answers against it, and work out what one call cost from its token counts.

**Test.** Write five cases for "categorize this bank line" with the right category for each. Run them through a model once, score the answers, and work out the cost of the run from the input and output tokens and the model's published price. You pass if your score and cost match Claude's check.

**If not:** do [step 6](../step-06-measure-an-ai-worker/).

## Why this step matters

A founder's scarcest resource is attention. If you skip the toolkit without the skills, every later step costs you twice. If you take it without needing it, you lose two weeks you could spend talking to customers. And no skill makes up for the four founder checks: a company without time for its customers, a spending limit, a clear idea or an expert doesn't survive the Idea stage.

## What you will build

Your fork, cloned and opened in Claude Code (or Codex), which never commits or pushes, and a `NOTES.md` in this folder with your four founder checks and your result for each toolkit test you took.

## Prerequisites

- A computer you can install software on, a Claude plan that includes Claude Code or a ChatGPT plan that includes Codex, and a GitHub account
- The [main README](../README.md), above all [How we work](../README.md#how-we-work-local-first-human-in-the-loop)

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** This step sets up the environment (its step 2) that every later step uses.

**1. Fork and clone.** The README's [Your first day](../README.md#your-first-day-from-fork-to-your-first-step) shows the whole path, and [The rhythm of every step](../README.md#the-rhythm-of-every-step) the routine you follow from step 1 on. Fork [panaversity/learn-ai-native-startup](https://github.com/panaversity/learn-ai-native-startup), then clone your fork in [GitHub Desktop](https://desktop.github.com/download/) (**File → Clone Repository**), choosing **For my own purposes**. If you have never used GitHub Desktop, [step 1](../step-01-your-founder-workspace/) walks you through it; come back here afterwards.

**2. Open Claude Code, your co-founder.** Install the Claude desktop app, open its **Code** tab, set the environment to **Local**, and choose your local `learn-ai-native-startup` folder; it reads the repo's `CLAUDE.md`, which loads `AGENTS.md`. Codex ([app](https://learn.chatgpt.com/docs/app)) and [OpenCode](https://opencode.ai/docs/) are optional: open the same folder, and they read [`AGENTS.md`](https://learn.chatgpt.com/docs/agent-configuration/agents-md) directly. Follow [Set up once](../docs/your-coding-agent-and-github-desktop.md#set-up-once), including its set-up prompt, which adds a permission rule that refuses `git commit` and `git push`. Either way, `AGENTS.md` tells it never to commit or push (you review, commit and push in GitHub Desktop) and never to put a real person's or customer's details in any file. Throughout the academy, your tool is your AI co-founder, developer and domain expert, and every prompt works in both: you will discuss every decision with it, and you decide. Your fork also brings the academy's two skills, which both tools find on their own (Claude Code in `.claude/skills/`, Codex in `.agents/skills/`): the [work-checker](../docs/work-checker.md), which checks a step before you commit it, and [practice-questions](../docs/practice-questions.md), which asks you a step's practice questions one at a time. Start a new session for Step 00.

```text
Read AGENTS.md and step-00-readiness-check/README.md. Then tell me which permissions you have in this session, and check that you can't run git push. Then run the self-tests of the work-checker and practice-questions skills and tell me whether each passed. Finally, in a few lines, tell me how you will work as my co-founder in this academy, and what you will need from me. Don't change any files yet.
```

**3. Record your results.**

```text
Create step-00-readiness-check/NOTES.md with a heading for each of the four founder checks and each of the seven toolkit tests in this step's README. Ask me the founder checks one at a time and write my answers, without any personal details of anyone. Then, if I say I want to test out of the toolkit, take me through the seven tests one at a time: give me the task, wait for my answer, and only then check it. Write my result for each (pass, or the step I should do) in NOTES.md, and at the end say whether I start at step 1 or step 7. Never commit or push.
```

**4. Commit, tag and push yourself.** In GitHub Desktop, read the diff, commit it as `step-00: readiness check`, tag it `step-00-done` in **History** (right-click the commit, **Create Tag…**), and click **Push origin**.

## Submission checklist

Step 00 isn't graded, but every later step builds on it.

- [ ] Your fork is cloned and opened in Claude Code (or Codex), which never commits or pushes
- [ ] The work-checker and practice-questions skills pass their self-tests in your session
- [ ] `NOTES.md` answers the four founder checks: weekly hours, monthly budget, venture, and partner or expert (roles only, no personal details)
- [ ] `NOTES.md` records each toolkit test you took and says whether you start at step 1 or step 7
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-00-done` and pushed

## References

- [*The Founder's Playbook: Building an AI-Native Startup*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup), Anthropic
- [Part IV. Building Affordable, Self-Improving AI Workers](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/overview/), the part of the book this academy builds on
- [How the Panaversity team works](https://agentfactory.panaversity.org/claude-and-chatgpt-2/new-way-of-working/how-the-panaversity-team-works/)

---

[Roadmap](../README.md#roadmap) · [Step 1: Your Founder Workspace](../step-01-your-founder-workspace/) →
