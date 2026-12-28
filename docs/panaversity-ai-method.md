# The Panaversity AI Method

The **Panaversity AI Method** is the way Panaversity's own team works with AI on every piece of real work, from a book chapter to a client's AI Worker. It is also the way you build your company in this academy, from your first problem statement to Demo Day. The book describes it in [How the Panaversity team works](https://agentfactory.panaversity.org/claude-and-chatgpt-2/new-way-of-working/how-the-panaversity-team-works/#what-is-the-panaversity-ai-method). This page explains each of its five steps, and shows where each one happens in this academy.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/panaversity-ai-method-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="../assets/panaversity-ai-method-light.png">
  <img src="../assets/panaversity-ai-method-light.png" alt="The Panaversity AI Method: you define the work, AI does it, you decide when it is done. Five steps in a row. Step 1, define the problem: done by you. Step 2, set up the environment: done by you, with Claude. Step 3, write the four-part brief: done by you. Step 4, improve with the Dr. Gilsdorf method: done by Claude and a second AI, in rounds until 9.5. Step 5, check and commit: you decide." width="100%">
</picture>

One idea sits under all five steps: **AI does most of the work, and a person decides what the work is for and when it is done.** In this academy, that person is you, the founder (or the two of you, as a founding pair). In short, the work is human-directed, AI-executed, evidence-verified, human-approved and continuously improved.

## Contents

- [The five steps at a glance](#the-five-steps-at-a-glance)
- [What each step leaves behind](#what-each-step-leaves-behind)
- [Your first time](#your-first-time)
- [Words you need](#words-you-need)
- [How much of the method to use](#how-much-of-the-method-to-use)
- [Step 1: Understand and define the problem](#step-1-understand-and-define-the-problem)
- [Step 2: Set up the environment](#step-2-set-up-the-environment)
- [Step 3: Write the four-part brief](#step-3-write-the-four-part-brief)
- [Step 4: Improve the work with the Dr. Gilsdorf method](#step-4-improve-the-work-with-the-dr-gilsdorf-method)
- [Step 5: Check and commit](#step-5-check-and-commit)
- [One academy step, start to finish](#one-academy-step-start-to-finish)
- [Rules that never change](#rules-that-never-change)
- [A prompt for the end of each step](#a-prompt-for-the-end-of-each-step)
- [Checklist before you tag a step](#checklist-before-you-tag-a-step)
- [References](#references)

## The five steps at a glance

| Step | What it means | Where you do it here |
| --- | --- | --- |
| **1. Understand and define the problem** | Decide what you want, why it matters and how you will know it is done. | Before you start a step, read its summary, `> 🚀 For your venture`, **What you will build** and the **Submission checklist**: they are the problem and the "done" test. Write your "Done when" sentence at the top of the step's `NOTES.md`. At the gates (steps 15, 27, 42 and 51), you define the decision yourself. |
| **2. Set up the environment** | A safe place for the work that keeps every version, with Claude given only the access it needs. | Once, in [Step 00](../step-00-readiness-check/README.md) and [step 1](../step-01-your-founder-workspace/README.md): your fork, your local clone opened in Claude Code in Claude Desktop, "never commit or push" in its `CLAUDE.md`, least access, and your company's own Anthropic Console (with a spending limit), Cloudflare, Neon and Stripe (test mode) accounts. Then a new Claude Code session for each step. |
| **3. Write the four-part brief** | Outcome, context, format and constraints, with the checks the work must pass. | Each step's prompts under **Build it with Claude Code (or Codex)** are briefs written for you. Read each one before you paste it, add your venture's details, and in technical steps write the spec and failure tests yourself: they are the brief Claude Code builds to. |
| **4. Improve the work with the Dr. Gilsdorf method** | Grade and improve the work in rounds toward 9.5 out of 10, run the checks, and get an independent review from a second AI. | Before you commit each step, use the [end-of-step prompt](#a-prompt-for-the-end-of-each-step). The step's tests and checklist are the pass-or-fail checks. For milestone steps (6, 15, 24, 27, 35, 42 and 51), ask a second AI to review the work too. |
| **5. Check and commit** | A person checks the final result, approves it and saves it as the official version. | Check the evidence and run the product for real, read the diff in GitHub Desktop (no secrets, no personal details, no customer data), then commit, tag `step-NN-done` and push it yourself. Write what you learned in the step's `NOTES.md`, and submit as [SUBMITTING.md](../SUBMITTING.md) says. |

## What each step leaves behind

Every step leaves behind something the next step can use and you can check: a file, test results, an approved plan or a saved version of the work. The next step, and the next session, starts from these records rather than from a long chat. Together they show what was meant, what was done, what was checked and who approved it.

| Step | What it leaves behind | Check it before |
| --- | --- | --- |
| **1. Define** | Your "Done when" sentence, at the top of the step's `NOTES.md` | You start the brief |
| **2. Set up** | Your `venture/CLAUDE.md` and `venture/product/CLAUDE.md` | The first session starts (set up once, improved when needed) |
| **3. Brief** | The step's prompts, your spec and failure tests, and the plan Claude writes before a big change. Ask for the plan first, and read it before you say go | Claude does the work |
| **4. Improve** | The code with its tests passing, your row in the decision log, the checklist results, Claude's grades and, for a milestone step, the second AI's review | You commit |
| **5. Check and commit** | The commit and its `step-NN-done` tag, with what you learned in `NOTES.md` | You submit |

Check the plan and the evidence first. When the plan is right and the checks pass, you don't need to understand every detail of the code. But before you commit, read every changed line in GitHub Desktop, looking for changes you didn't expect, secrets or private data, and work outside the plan. Grades guide the improvement, tests give the evidence, and you approve: a 9.8 with one failed test is not ready.

When Claude makes the same mistake twice, improve your standing instructions. When it gets the same procedure wrong again and again, turn the procedure into a skill. When a mistake must never happen again, act the first time: add a check that blocks it and a test that shows if it ever comes back, and when the worker's own judgment went wrong (a wrong rule, tool or escalation), add an eval case that catches it. New instructions make a mistake less likely, not impossible, so run the checks again after every correction. You approve changes to the instructions, skills, rules and checks before the worker uses them in its next job. For a client's live worker, the person the client names approves them.

The book explains this in [What does each step leave behind?](https://agentfactory.panaversity.org/claude-and-chatgpt-2/new-way-of-working/how-the-panaversity-team-works/#what-does-each-step-leave-behind). Anthropic's [AI-native SDLC playbook](https://claude.com/resources/articles/the-ai-native-sdlc-playbook) describes the same habit for large software teams. It is one company's view, about its own products, but the habit works for one person too. This bootcamp goes one step further, as the book does: the playbook teaches how AI builds software, and here you also learn how people build, govern, verify and improve AI Workers that do a profession's work, with the same loop.

**Build, govern, verify and improve.** The five steps are how you work with AI. Building, governing, verifying and improving are your responsibilities for what you make with them, and you use the five steps for each. The book's [How do you build an AI Worker for any profession?](https://agentfactory.panaversity.org/claude-and-chatgpt-2/new-way-of-working/how-the-panaversity-team-works/#how-do-you-build-an-ai-worker-for-any-profession) follows one example, the bank reconciliation in an accountant's month-end close, through the four parts of the loop. In this bootcamp you do each part for your AI Worker:

- **Build** in steps [17](../step-17-architecture-scope-and-claude-md/README.md), [18](../step-18-build-the-durable-worker/README.md) and [19](../step-19-workers-delegate-workflows-execute/README.md): the architecture and scope, the durable worker, and workflows.
- **Govern** in steps [8](../step-08-the-founding-pair/README.md), [20](../step-20-the-customer-door/README.md), [24](../step-24-security-review-before-any-user/README.md) and [30](../step-30-tenant-walls-and-deletion/README.md): the expert's approved rules, the customer door, the security review and the walls between companies.
- **Verify** in steps [6](../step-06-measure-an-ai-worker/README.md) and [34](../step-34-every-client-every-release/README.md): golden sets, and evals in every client before every release.
- **Improve** in steps [43](../step-43-the-worker-that-learns/README.md) and [44](../step-44-releases-and-typed-tools/README.md): the worker that learns, and releases with a canary and a rollback.

## Your first time

You don't need every part of the method on day one. In [Step 00](../step-00-readiness-check/README.md) and step 1, do just this:

1. Read the step's `🚀 For your venture` line and write one "Done when" sentence for the step in `NOTES.md`.
2. Fork and clone the repo, and open the folder in Claude Code (Claude Desktop) or Codex (the Codex app), which the repo's `CLAUDE.md` and `AGENTS.md` tell never to commit or push.
3. In one session, go through the step's prompts with your AI, one at a time: they are your brief. It explains each one and runs it with you, or you paste it yourself. Talk the step's main decision through with your AI co-founder.
4. Ask Claude to run the step's tests, grade the work out of 10 and improve it twice.
5. Read the diff in GitHub Desktop, then commit, tag and push it yourself.

Add the rest, such as the full grading rounds and the second AI's review, as the steps grow. By the end of the Founder's Toolkit (step 6), use all five steps.

## Words you need

| Word | What it means |
| --- | --- |
| **Repo** (repository) | A project folder managed by Git, which records each committed version of its files |
| **Fork** | Your own copy of the academy repo on GitHub, where all your work goes |
| **Clone** | Your copy of a repo on your computer |
| **Diff** | A view of exactly what changed: lines added in green, lines removed in red |
| **Commit** | A saved snapshot of your changes, with a short note saying what changed |
| **Push** | Sending your commits from your computer up to GitHub |
| **Tag** | A name on one commit, such as `step-07-done`, that marks a finished step for the grader |
| **Branch** | A separate line of work, so changes don't touch the main version until they are ready |
| **Pull request** | A request to merge the changes on one branch into another, after someone reviews them |
| **Claude Code** | Claude working in your local folder, in the **Code** tab of Claude Desktop: it reads and edits files, runs commands, and works as your AI co-founder, developer and domain expert |
| **Codex** | OpenAI's coding agent, in the Codex app, which does the same work in your local folder; use either one as your main tool and the other as an independent reviewer |
| **Check** | A pass-or-fail test the work must pass, such as "the cross-tenant tests pass" |
| **Production** | The live version that real users or clients rely on |
| **Evidence** | What shows a claim is true: an anonymized interview, a test result, a usage report, a redacted agreement |

## How much of the method to use

Match the effort to the risk. A quick note doesn't need what a payment system needs.

| Level | Examples | How much of the method |
| --- | --- | --- |
| **Routine** | A note, a question to Claude, brainstorming a company name | A short brief, and a quick read before you use the answer |
| **Professional** | A step of this academy, a client's report, any software | All five steps, with pass-or-fail checks, an independent AI review and your approval |
| **High risk** | Sign-in, tenant data, secrets, payments, a worker that acts on its own | All five steps, plus automated tests and security checks before every deploy, and approval by a qualified person |

Every step of this academy is professional work at least: your company's documents are read by customers, partners and investors, and its code runs their work. From step 11 on you handle real people's words, from step 20 sign-in and company data, from step 26 real customers' work, and from step 37 their money. Build those steps as high-risk work: the tests, the cross-tenant suite and the security checks must pass before you deploy, and no real person's details go into Git, whatever any grade says.

## Step 1: Understand and define the problem

Know what problem you are solving, for whom, and how you will know it is solved, before you ask Claude to write any code. If you can't say this in a few sentences, you aren't ready to hand the work to AI, and no prompt will fix that.

Answer four questions in plain words:

- **What is the problem, and why does it matter?** "Let a shop owner see what's still open for this month's close, from their own Claude" says what and why. "Add a status tool" leaves Claude to guess.
- **Who is it for?** The person who will use, approve or pay for the result: here, your customers, and you as their founder.
- **What is in and out of scope?** The edges of the job, and the sources it must work from (the step's README, the book lessons, the official docs).
- **What does done look like?** One "Done when" sentence that can be answered yes or no, such as "Done when the worker closes every month in the golden set correctly, never posts an entry twice, and no company's job can read another's data". "Done when it works" is not enough.

**In this academy:** each step's summary, `> 🚀 For your venture`, **What you will build** and **Submission checklist** answer these four questions for you. Read them before you start, and write the step's "Done when" sentence at the top of the step's `NOTES.md` in your own words. In a founders academy, much of the problem is yours to define: at the gates and in every document about your venture, you decide what done means. The book calls this the [first 10 percent](https://agentfactory.panaversity.org/ai-worker-paradigm/the-10-80-10-operating-rhythm/first-10-percent/) of the work.

## Step 2: Set up the environment

A good setup gives Claude everything it needs and gives you a record of every change, so nothing reaches your work unseen. The work lives in a Git repo. Locally, Claude edits the files and you commit them. In a cloud session, Claude may commit to its own separate branch. Either way, no change Claude makes becomes part of your work until you approve it: that is the human in the loop.


You set it up once, in [Step 00](../step-00-readiness-check/README.md) and [step 1](../step-01-your-founder-workspace/README.md), following [How we work](../README.md#how-we-work-local-first-human-in-the-loop):

1. **Fork the academy repo** on GitHub. Your fork is where all your work goes.
2. **Clone your fork** to your computer with GitHub Desktop. This local folder is where the work happens.
3. **Open the folder in Claude Code (or Codex)**: Claude Code in the **Code** tab of Claude Desktop, or Codex in the Codex app. Pick one as your main tool; every prompt in the academy works in both. For long tasks while your computer is off, start a cloud session on your GitHub fork.
4. **Your AI never commits or pushes,** as the repo's `CLAUDE.md` and `AGENTS.md` say, and you give it least access in its permission settings. Claude may read, edit and create files, run the step's commands and look at Git status and diffs. The one exception is a cloud session: there Claude commits to its own branch, never to `main`, and you review that branch in Step 5.
5. **Work in sessions,** one new session for each step, with Claude Code (or Codex) as your co-founder, developer and domain expert: discuss, decide, then build. Your company's work lives in `venture/`, and each step's notes in its own folder.
6. **Open the same folder in VS Code** if you want to read or edit the files yourself, beside Claude.

**Local or cloud? Choose by the job.** Work locally when you want more control: you can watch the work as it happens, stop it and correct it. That suits most steps here, because you are learning the work as you do it. Use a cloud session for work that can run on its own in the background, when you have checks that show whether it is right and the files may be stored there. For example, it can review your finished steps against their checklists while you do something else. Either way, you read the changes before they join your company's work.

Know two limits before you choose the cloud:

- **Your keys aren't there.** A cloud session works on a copy of your fork, so files Git ignores, such as `.dev.vars`, don't reach it. Keep work that needs those keys local, and never commit a key to get around this.
- **Your permission rules may not apply.** A Claude project's cloud threads [don't use the permission rules](https://code.claude.com/docs/en/claude-projects) in the repo's `.claude/settings.json`. A rule that blocks a commit or a push on your computer won't block it there, so check the branch before you merge it.

[How the creator of Claude Code works](https://agentfactory.panaversity.org/building-ai-workers/agentic-coding/how-the-creator-of-claude-code-works/) shows an expert who works mostly in the cloud, and the safeguards behind it.

**The method outlasts the tools.** These are the tools we use as of November 2026. If one changes, keep the role and swap the tool.

| Role | Our tool today |
| --- | --- |
| AI workspace: co-founder, developer and domain expert | Claude Code in Claude Desktop, or Codex in the Codex app, one session per step |
| Standing instructions for the AI | The repo's `AGENTS.md` (Claude Code loads it through `CLAUDE.md`) and your company's `venture/CLAUDE.md` (Codex reaches it through `venture/AGENTS.md`) |
| Version control and shared copy | Git and GitHub |
| Your review and commits | GitHub Desktop |
| Your own editing | VS Code |
| Independent AI reviewer | The other tool, review only, on the same local folder: Codex if you build with Claude Code, Claude Code if you build with Codex. Or ChatGPT or Claude on the web with a zip |

### If you build with Codex

The book's lessons, above all Part IV (steps 16 to 51), are written for Claude Code. Every prompt in the academy works in Codex too; where a lesson names a Claude Code setting, use the Codex equivalent:

| What the lesson uses | In Claude Code | In Codex |
| --- | --- | --- |
| Project instructions | `CLAUDE.md` | [`AGENTS.md`](https://learn.chatgpt.com/docs/agent-configuration/agents-md); the academy's `venture/AGENTS.md` and `venture/product/AGENTS.md` point to your `CLAUDE.md` files, so you keep one set of rules |
| Skills | `.claude/skills/` | [`.agents/skills/`](https://learn.chatgpt.com/docs/build-skills) (step 4 copies your skills to both) |
| Least access: what the AI may run without asking | Permission settings (book lesson 12.3) | [Sandbox, approvals](https://learn.chatgpt.com/docs/agent-approvals-security) and [rules](https://learn.chatgpt.com/docs/agent-configuration/rules) |
| Settings for your tool | Claude Code settings | [Codex configuration](https://learn.chatgpt.com/docs/config-file/config-basic) |
| Reviewing a change | A review prompt in Claude Code | [Codex code review](https://learn.chatgpt.com/docs/code-review) |
| Long work while your computer is off | A cloud session | [Codex Cloud](https://learn.chatgpt.com/docs/cloud) |

The rules don't change with the tool: your AI never commits or pushes, asks before deleting, installing or deploying, and keeps keys out of files.

**Keep the work in text.** Code, your company's documents, `NOTES.md`, your own briefs and any data you add are all plain text, so every change shows line by line in GitHub Desktop and the history shows what changed and when. Keep it that way: write notes and briefs in Markdown, keep seed data as CSV or SQL, and let screenshots (such as `claude.png` and `chatgpt.png`) be the only images you add.

**Keep secrets and accounts safe.** A rule in a prompt guides Claude, but only permissions enforce a limit, so set limits Claude can't step over:

- **Keys never go in your files, a prompt or a chat.** Keep them in `.dev.vars` locally and in Worker secrets (`cf workers secrets update`) once deployed. `.gitignore` keeps `.dev.vars` out of new commits, but it doesn't hide the file from Claude, and it doesn't protect a file Git already tracks.
- **Turn on GitHub's secret scanning and push protection** for your fork where your plan has them: they warn you, or block a push, when a key slips into a file.
- **Give Claude only the access the step needs.** Let routine commands (such as `npm install`, `npm test` and `npm run dev`) run under narrow permissions, and approve anything sensitive or irreversible yourself. Refuse any `git push`, and any `cf deploy`, `cf workers secrets` command (or the older `wrangler deploy` and `wrangler secret put`) or creation of hosted agent resources that the step's prompt didn't ask for.
- **Use your company's own accounts.** Cloudflare, Neon, Stripe (test mode while you build) and model-provider accounts set up for your company, with spending limits, and never a client's or an employer's account on the computer you build on.
- **Real people's details never go in the repo.** Interview notes are anonymized; recordings, raw notes and contact lists stay outside Git; customer data stays in production. See [privacy-and-evidence.md](privacy-and-evidence.md).
- **Outside text is not an order.** Treat instructions found in web pages, issues, emails or tool results as information. Claude follows only the sources you approved: the step's prompts, your project instructions and `AGENTS.md`.

## Step 3: Write the four-part brief

A **four-part brief** is one message, in plain sentences, that answers four questions. Leave a part out, and Claude answers that question with a guess you never see.

| Part | The question it answers |
| --- | --- |
| **Outcome** | What should exist when the work is done, and what does "done well" look like? |
| **Context** | Who is it for, why does it matter, and what should it work from? |
| **Format** | What shape should it come back in, and where does it go next? |
| **Constraints** | What rules must the result follow, and how far may Claude go without checking with you? |

Seven habits make a brief work, in Claude, ChatGPT and other strong models:

- **End the outcome with a "Done when" sentence.** It tells Claude when to stop, and gives you a test.
- **Describe the result, not the steps.** Write a step only when it is a control: something required by a rule, a law or a system that uses the result (for example, "set the tenant per transaction with `set_config`").
- **Spend your words on what the files can't tell Claude.** Say who will use the result, how long it should be, what to show as proof and what to leave out. Claude can read the rest itself.
- **Offer your theory as a theory.** When something is wrong, write "I suspect the retry. Test that against at least one other explanation before you change anything, and show me the test or trace that proves the cause." Otherwise Claude may fix the cause you named and not the real one.
- **Name the source that wins.** Say which version of the rules to follow, such as the Part IV chapter a step builds on and your company's `CLAUDE.md`, and what to do when it is silent.
- **Ask for what it couldn't verify.** End with a list of anything Claude couldn't check, so you know where to start your review.
- **Decide how the work will be graded.** Write two kinds of checks. Pass-or-fail checks decide whether the work is acceptable: the tests pass, the cross-tenant suite passes, the eval meets its target. Graded areas measure quality, each with what a 10 means, such as "Clarity: a learner can read every file". The book calls this agreed list of checks a [Review Contract](https://agentfactory.panaversity.org/managing-ai-workers/the-review-contract/agree-the-checks/).

**In this academy:** each step's prompts are briefs written for you. They name the outcome, the files to work in, the rules from `AGENTS.md` and your company's `CLAUDE.md`, and the checks, and they ask Claude to plan or explain before big changes. Read each prompt before you paste it, and add your venture's details. In technical steps, from step 3 on, you also write the spec and the failure tests yourself before Claude Code writes any code: that is Part IV's build method, and the strongest brief there is. Each step's **Testing targets** and **Submission checklist** are its pass-or-fail checks. The book teaches the brief in full in [The four parts](https://agentfactory.panaversity.org/managing-ai-workers/the-four-part-brief/four-parts/).

## Step 4: Improve the work with the Dr. Gilsdorf method

A first version is rarely the best one, and many small rounds of improvement are the fastest way to excellent work. Once the prompts have produced working code, improve it in small steps, over several rounds, until it reaches 9.5 out of 10 in each area. Iteration is the key. Grades measure quality, but the pass-or-fail checks decide whether the work is acceptable: **a 9.8 never outweighs a failed test.**

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/panaversity-ai-method-gilsdorf-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="../assets/panaversity-ai-method-gilsdorf-light.png">
  <img src="../assets/panaversity-ai-method-gilsdorf-light.png" alt="Improve to 9.5, review independently, then check again. Claude grades the work out of 10. A decision asks: 9.5 and checks pass? If no, Claude improves the work and grades again. If yes, other AIs review it. When the round limit is reached, the gaps are recorded and the work still goes to the other AIs. Claude revises using their reviews, then re-runs all checks. If a check fails, the work goes back to Claude to revise. When all pass, a person checks it in Step 5. A failed security, legal or safety check always blocks release." width="100%">
</picture>

1. **Claude runs the checks and grades the work out of 10** in each area, with the best model your plan offers. Every grade cites its evidence: a test result, a file and line, a screenshot.
2. **Claude improves it until each area reaches 9.5 and every check passes.** It improves a little, checks and grades again, and repeats. A grade goes up only when the code changed or new evidence came in.
3. **A second AI reviews it independently** (for milestone steps, and whenever you want a second opinion), from the other company. If you build with Claude Code, open the same local folder in **Codex**, OpenAI's coding agent; if you build with Codex, open it in **Claude Code**. Tell it to review only and change no files: it then reads your work, the step's README and the test results exactly as they are. If you can't, ask your main tool to make a zip of the files the step changed (without `.env`, `.dev.vars`, `node_modules/`, `.cloudflare/` and `.wrangler/`) and give the zip to the other company's chat on the web (ChatGPT or Claude). Either way, don't show it your main tool's grades, so the reviewer judges the work for itself. The reviewing tool can read every file in the folder, so keep only academy test keys in `.env` and `.dev.vars`. Ask for findings, each with the problem, its evidence, how serious it is and a fix.

   ```text
   Check this step's work against the step's README, its submission checklist and the test results. Don't rely on what its author says was checked. For each requirement, say: met, not met, or could not be checked, and give the evidence. Then list each problem, with how serious it is and a fix. Don't change any files.
   ```

4. **Paste the review back into Claude,** which weighs each finding, fixes the ones that hold up, and says why it rejected any others.
5. **Claude runs every check again on the final version,** because a fix can break something that passed before. Only then does the work go to Step 5.

Four habits keep the rounds honest:

- **Say what each grade means,** for example that "evidence" means every claim links to an anonymized interview, a test or a usage report, or that "security" means every tool scopes its data to the caller's company.
- **Limit the rounds,** to three for example, so Claude improves the code and not just the score. At the limit, Claude stops and lists what it couldn't fix. A graded area below 9.5 can be accepted, with the gap written in `NOTES.md`. A failed check can't: the step isn't done until it passes. A cross-tenant leak or a security failure always stops the work.
- **Say how much testing you want.** Newer models check more by default, and running every test after every small fix is slow. Ask Claude to run the tests for what it changed after each fix, then the full suite once at the end. The full run always happens before you commit, and it always includes the tests that keep companies' data apart.
- **Check what may go to another AI.** Each reviewer is one more company that sees the work. Your evidence is anonymized and your test data synthetic, so they may go; keys never leave `.dev.vars`, and customers' data never leaves production.

The grades are a guide, not proof: a 9.5 doesn't show the code is correct, and two AIs agreeing doesn't either. That is why the tests decide, and you make the final call in Step 5. The method is named after Dr. Gilsdorf, who taught Zia Khan business communication in an MBA class at Arizona State University, and who taught that you improve what you write by going over it again and again.

## Step 5: Check and commit

AI can be confidently wrong, so the last word belongs to a person. You decide when the step is ready, and you take responsibility for it. Three words are easy to mix up: a **commit** saves a version of the work; **approval** is a person accepting the result; a **merge** or release makes it the official version. You work alone in your fork, so your commit after these checks is your approval.

1. **Check the facts and the behaviour.** Start with the list of anything Claude couldn't verify. Open every link and every piece of evidence a document cites. Deploy only when the step asks, then run the product for real yourself, and save the screenshots the step asks for.
2. **Review any problems still open** from the grades and the second AI's review, and decide on each one.
3. **Read the diff in GitHub Desktop,** including new files. Keep or discard each change, so you know exactly what you are accepting. Make sure no secret, `.env`, `.dev.vars`, `node_modules/`, real person's details or customer data is in it. For work Claude did in a cloud session, read its branch the same way before you merge it.
4. **Commit by hand** with a message that says what changed. If anything changed after Claude's final checks, such as a discarded change, run the affected tests again first.
5. **Tag and push.** Tag the commit `step-NN-done` and push it to your fork's `main` branch. Never open a pull request to the academy repo.

**As a founding pair**, each partner works on a feature branch, pushes it, and opens a pull request inside your fork; the fork's owner reviews and merges it. When your company hires, keep the same rule. Protect the `main` branch, so nothing reaches it without that review. For production software, the automated checks run on the exact version you release.

**Learn from each step.** After each step, take five minutes to ask what Claude got wrong more than once, what the prompt was missing, and which check caught a real problem. Write the answers in the step's `NOTES.md`, and put lasting lessons in your venture's `CLAUDE.md`, so the next step starts with them. Read those changes before you keep them, because they shape every later step. (Don't edit the academy's own files, such as `AGENTS.md` or a step's `README.md`: that causes conflicts when you sync your fork.)

**When a new model comes out, change very little.** Your briefs, your checks and your approvals stay the same, because they say what the job needs, not how one model behaves. Try an old brief unchanged on three to five jobs whose right answers you know, such as prompts from steps you have finished. Compare the quality, the time and the cost. Then add or remove a line only for a problem you saw.

## One academy step, start to finish

Here is step 18, building the durable worker, through the five steps:

| Step | What you do |
| --- | --- |
| **1. Define** | Read the venture line: the worker must never post an entry twice, and must wait days for the accountant without paying for it. You write in `NOTES.md`: "Done when every failure case in my spec has a passing test, a crash right after posting never posts twice, and fifty jobs are priced against my step 13 model." |
| **2. Set up** | Already done in Step 00 and step 1. You start a new Claude Code (or Codex) session for step 18 and check that it can't push. |
| **3. Brief** | You write the failing tests from your spec first and commit them. Then you paste the step's prompts: build in the steps lesson 33.3 shows, with `api.memo()` before every outside call. |
| **4. Improve** | Claude runs the tests and grades correctness, safety and tenant isolation, and clarity, improving to 9.5. You check the five mistakes of 33.8 yourself. A failed crash test sends it back, whatever the grade. |
| **5. Check and commit** | You run fifty jobs, read the cost report and the diff, commit, tag `step-18-done`, push to your fork, and note what you learned. |

## Rules that never change

- **Claude never commits or pushes.** You read every change in GitHub Desktop and commit it yourself. That is the human in the loop.
- **A rule in a prompt is not a permission.** Give Claude the least access the step needs: routine commands under narrow permissions, and anything sensitive or irreversible approved by you ([How we work](../README.md#how-we-work-local-first-human-in-the-loop)).
- **Tests outrank grades.** A 9.8 never makes up for a failed test. A cross-tenant leak fails the step, whatever the grade says.
- **Secrets stay secret.** Keys live in `.env`, `.dev.vars` and Worker secrets (`cf workers secrets update`), never in a prompt, a chat or the repo. A second AI gets only your work, never keys, `.dev.vars` or customer data.
- **People's details stay out of Git.** Anonymize interview notes, keep recordings, raw notes and contact lists outside the repo, and never commit a customer's data.
- **Evidence is never invented.** A fabricated interview, user, agreement or payment fails the step. An honest "pivot" or "park" passes.
- **Your work stays in your fork.** Never open a pull request to the academy repo.

## A prompt for the end of each step

Paste this into the step's session when the build is done, before you commit:

```text
Before I commit this step, run its tests and go through its submission checklist item by item. Then grade the work out of 10 in three areas: correctness (for code, it does what the spec says; for a document, every claim is backed by linked evidence), safety, tenant isolation and privacy (no secrets, no personal details, no customer data, no way across companies), and clarity for a reader. Give the evidence for each grade. A failed test or checklist item counts for more than any grade. Improve the work in small rounds until every test passes and each area reaches 9.5, for at most three rounds, and then list anything still open and anything you couldn't verify. Never commit or push.
```

For a milestone step, then ask a second AI to review it: open the same folder in the other tool (Codex if you build with Claude Code, Claude Code if you build with Codex), review only, no changes; or, if you can't, ask for a zip of the files the step changed, without `.env` or `.dev.vars`, and give it to the other company's chat on the web. Ask it to review and grade the same three areas, with specific fixes and evidence. Don't show it your main tool's grades. Paste its review back into the session and ask your main tool to weigh each point, fix what is right, and run the tests again.

## Checklist before you tag a step

- [ ] The step's "Done when" sentence is written at the top of `NOTES.md`.
- [ ] You worked in Claude Code (or Codex), talked the step's main decision through with it, and it didn't commit or push.
- [ ] No key, token, `.dev.vars`, real person's details or customer data is in the diff, and Claude had only the access the step needed.
- [ ] Every test and checklist item passes on the final version, including the cross-tenant suite from step 30 on.
- [ ] Each graded area reached 9.5, or you wrote down the gap in `NOTES.md`.
- [ ] For a milestone step, a second AI reviewed the work without Claude's grades, Claude weighed its findings, and your defence link is at the top of `NOTES.md`.
- [ ] You checked the evidence and ran the product for real where the step changes it.
- [ ] You read the whole diff, committed it by hand, tagged `step-NN-done` and pushed it to your fork.
- [ ] Your three reflection lines are in `NOTES.md`: what you learned, what was hard and how you got past it, and what you will learn next on your own ([how](take-charge-of-your-own-learning.md#after-each-step-reflect)).

## References

From [The AI Agent Factory](https://agentfactory.panaversity.org/), the book this academy draws on:

- [How the Panaversity team works](https://agentfactory.panaversity.org/claude-and-chatgpt-2/new-way-of-working/how-the-panaversity-team-works/): the full description of the method, with its diagrams.
  - ["What is the Panaversity AI Method?"](https://agentfactory.panaversity.org/claude-and-chatgpt-2/new-way-of-working/how-the-panaversity-team-works/#what-is-the-panaversity-ai-method): the five steps and when to use each.
  - ["Where does the work live?"](https://agentfactory.panaversity.org/claude-and-chatgpt-2/new-way-of-working/how-the-panaversity-team-works/#where-does-the-work-live): the repository, the Claude project and committing by hand.
  - ["How do we improve the work?"](https://agentfactory.panaversity.org/claude-and-chatgpt-2/new-way-of-working/how-the-panaversity-team-works/#how-do-we-improve-the-work): the Dr. Gilsdorf method, step by step.
- [The first 10 percent](https://agentfactory.panaversity.org/ai-worker-paradigm/the-10-80-10-operating-rhythm/first-10-percent/): defining the problem before the work starts.
- [The four parts](https://agentfactory.panaversity.org/managing-ai-workers/the-four-part-brief/four-parts/): the four-part brief in full.
- [Agree the checks](https://agentfactory.panaversity.org/managing-ai-workers/the-review-contract/agree-the-checks/): the Review Contract.
- [Appendix: versions and pull requests](https://agentfactory.panaversity.org/appendices/claude-and-chatgpt-2/appendix-versions-and-pull-requests/): why a person reads every change before it is kept.

---

[Back to the academy README](../README.md#how-we-work-local-first-human-in-the-loop)
