# The Quratulain Zero-Cost AI Workflow

*How to do this academy's work with AI for $0 while you build, using free plans and a free AI API, until you have real customers. Based on the workflow of **Quratulain Bilal**, a Panaversity learner who finished a whole bootcamp for $0.*

Quratulain finished a whole Panaversity bootcamp without paying for anything new. What got her there was not a clever tool but a way of working: free AI, the free plans of every service, checks that don't depend on the AI, and careful work by hand wherever a paid plan would automate a step. We call it **the Quratulain Zero-Cost AI Workflow**. This guide shows how to use it in the academy.

> [!NOTE]
> **How this fits the academy.** The academy is built in Claude Code, with Codex or OpenCode as options. For $0, use Codex on ChatGPT's free plan or OpenCode with a free model ([the two free routes](#the-two-free-routes-today)); either is enough on its own. With a free AI API for the model calls, building costs nothing; a company with real customers has real costs, and [Costs](costs.md) lists them. Every rule in [How we work](../README.md#how-we-work-local-first-human-in-the-loop) still applies.

> [!TIP]
> **Start here.** Five things, then read the rest when you need it:
>
> 1. Read [What zero cost means here](#what-zero-cost-means-here): what is free in the academy, and what isn't.
> 2. Get your free AI ready: [In this academy](#in-this-academy) says how.
> 3. Copy the [`NOTES.md` template](#how-to-use-notesmd) into your step's folder, and write your plan before you ask the AI for anything.
> 4. After every change, run a check that doesn't depend on the AI, and paste the exact failure back.
> 5. Write down anything you did by hand or skipped, then commit the work yourself in GitHub Desktop.

## Contents

- [What zero cost means here](#what-zero-cost-means-here)
- [Words you need](#words-you-need)
- [The idea in one line](#the-idea-in-one-line)
- [The six habits](#the-six-habits)
- [The free tools](#the-free-tools)
- [The two free routes today](#the-two-free-routes-today)
- [Set up your free AI agent safely](#set-up-your-free-ai-agent-safely)
- [The loop for every step](#the-loop-for-every-step)
- [What free costs you](#what-free-costs-you)
- [How to use `NOTES.md`](#how-to-use-notesmd)
- [Checklist for each step](#checklist-for-each-step)
- [In this academy](#in-this-academy)

## What zero cost means here

- **What you spend:** $0 while you build. A company with real customers has real costs, and [Costs](costs.md) lists them.
- **What you build with:** Codex on ChatGPT's free plan, or OpenCode with a free model, as your co-founder, developer and domain expert; a free AI API, through Cloudflare AI Gateway, for your product's own model calls ([how](#getting-an-ai-api-for-free)); the free plans of Cloudflare, Neon and GitHub to run and store it; Stripe in test mode.
- **How the work is checked:** the step's tests, your knowledge record, and a qualified expert who signs off what the AI drafts in their field.
- **What you can't do for free:** live customers (their data needs a paid key from a provider that doesn't train on it), live payments, and messaging at scale.

## Words you need

- **AI agent:** an AI that works on the files in your folder, not just in a chat: it reads, edits and runs commands. Claude Code, Codex and OpenCode are agents.
- **Free model and usage limit:** an AI model you can use at no cost, up to a limit per hour or day. When you hit the limit, it slows down or stops until it resets.
- **AI API and API key:** an AI API lets your own program call an AI model; the API key is the password your program uses for it. Keep it in a git-ignored file, never in your code or a chat.
- **Cloudflare AI Gateway:** a free Cloudflare service that sits between your program and the AI provider, so you can switch models, add a backup and see every call and its cost.
- **`NOTES.md`:** the notes file in each step's folder: your plan, problems and results, and the AI's memory of the step ([how to use it](#how-to-use-notesmd)).
- **Check:** anything that proves the work is right without asking the AI: a test, the typecheck, your knowledge record, or a qualified expert's review.
- **Typecheck and tests:** the typecheck finds code that uses a library the wrong way; tests run the code and confirm it does what it should.
- **Diff:** the list of lines a change added or removed. GitHub Desktop shows it before you commit.
- **Commit and push:** saving a checked change in Git, then sending it to your fork on GitHub. You do these yourself, never the AI.

## The idea in one line

**Let the free AI do the work, but never take its word that the work is right: check it yourself, and when a check fails, show the AI exactly what failed.**

Free AI models make more mistakes than paid ones, and they often say "done, it works" when it doesn't. So the AI's own report is never your proof. Your proof is a check that doesn't depend on the AI:

- **The typecheck and the tests** for your code.
- **A qualified expert** for anything in their field: the AI's domain knowledge is a draft until a professional signs it.

When a check fails, don't tell the AI "it's broken, fix it". Paste the exact error, or the exact wrong figure and the right one, and ask it to fix that. Working this way, Quratulain's free tools cost her more hours but not lower quality, because every step still had to pass its checks before she submitted it. Keep the same checks and you can do the same.

## The six habits

Each habit is one thing you do, with an example.

1. **Write your plan down before the AI starts.** Before you ask for any work, write in `NOTES.md` ([how](#how-to-use-notesmd)) what you want, how you will know it's right, and what the AI must not touch. Start each new chat by asking the AI to read that file, so it always knows the plan, even if you switch to another free model.
   *Example: "Read NOTES.md. Then tell me your plan for this step. Don't change anything yet."*
2. **Ask for one small piece at a time.** Not the whole step at once: one tool, one table, one section of a report. Check that piece before you ask for the next one. Small pieces are easier to check, and free models make fewer mistakes on them.
3. **When something is wrong, show the AI exactly what is wrong.** Don't say "it doesn't work, fix it". Copy the exact error message, or point to the exact wrong figure and the right one. Tell the AI not to change your check to make it pass.
   *Example: "Your report says the total is 4,200, but the rows in the source file add up to 3,850. Recalculate it from the file and show me the rows you used."*
4. **Never take the AI's word for it. Check it yourself.** The AI will often say "done, it works" when it isn't. Run the check yourself: the test, the app, or the source file. Believe what the check shows, not what the AI says.
5. **If the free plan can't do something automatically, do it by hand and say so.** Some things need a paid plan to run on their own, such as a scheduled job or an automatic test. Do them by hand instead, and write down what you did and what happened, including anything that failed the first time.
6. **Write down everything you skipped.** If the free route can't do something at all, note it in `NOTES.md`: what you skipped, what you did instead, and what that can't prove. Then the grader sees an honest gap, not a hidden one.

## The free tools

What a paid route would use, and the free substitute that does the same job in the academy.

| What it's for | What a paid route would use | What you use for free | Cost |
| --- | --- | --- | --- |
| Your co-founder, developer and domain expert | Claude Code (or Codex) on a paid plan | Codex on ChatGPT's free plan, or OpenCode with a free model, hosted or local ([how](#the-two-free-routes-today)) | $0 |
| Your product's own model calls | A paid API key | A free AI API through Cloudflare AI Gateway ([which one](#getting-an-ai-api-for-free)) | $0 while you build |
| Hosting and background work | Cloudflare Workers paid plan | Workers free plan (100,000 requests a day) | $0 while you build |
| Your database | Neon paid plan | Neon Free plan | $0 while you build |
| Storing the code, with checks on every upload | GitHub paid | GitHub Free | $0 |
| Payments | Stripe with real money | Stripe test mode, with fake cards | $0 until you sell |
| Web address | Your own domain | The free address Cloudflare gives every app, until launch | $0 until launch |

### Check before you rely on it

Free plans and free models change often. The numbers here are as of December 2026. Before you start, check each service you need at its official page, and know your fallback.

| Service | Free allowance (December 2026) | Where to check today | If it's gone or too small |
| --- | --- | --- | --- |
| Codex on ChatGPT's free plan | Included, with usage limits | [Using Codex with your ChatGPT plan](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan) | OpenCode with a free model ([the two free routes](#the-two-free-routes-today)) |
| Cloudflare AI Gateway | Free core features | [AI Gateway pricing](https://developers.cloudflare.com/ai-gateway/reference/pricing/) | Call the free API directly, and keep its key in a git-ignored file |
| Cloudflare Workers and its services | 100,000 requests a day | [Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/) | Test on your own computer, and delete test resources you no longer need |
| Neon | 0.5 GB per project | [Neon pricing](https://neon.com/pricing) | Smaller sample data; delete branches you no longer need |
| GitHub Actions | Free on a public fork | [GitHub Actions billing](https://docs.github.com/en/billing/managing-billing-for-your-products/managing-billing-for-github-actions/about-billing-for-github-actions) | Run the same checks on your own computer before each commit |
| Stripe | Test mode | [Stripe testing](https://docs.stripe.com/testing) | Always test mode while you learn |

Write the date you checked, and anything that changed, in your Step 00 `NOTES.md`.

## The two free routes today

*As of 20 December 2026. Free models, offers and prices change every few weeks, and we update this section when they do.*

You can build the whole academy for $0 with either free agent: Codex on ChatGPT's free plan, or OpenCode with a free model. Both are [optional agents](your-coding-agent-and-github-desktop.md#if-you-use-codex-or-opencode) the academy allows, every prompt works in both, and the same `AGENTS.md` rules apply. Many learners keep both, so when one hits its limit they carry on in the other. These are the two OpenCode routes, and Route 2 also works from Codex.

**Route 1: a free hosted model in OpenCode (easiest).**

1. Download OpenCode Desktop: <https://opencode.ai/desktop>
2. Open your fork's folder in it and type `/models`.
3. Choose **DeepSeek V4.1 Flash 1214 Free**. OpenCode lists it as free for a limited time, with zero retention and nothing used for training ([OpenCode Zen](https://opencode.ai/docs/zen/)).
4. Give it the step's prompt, as the step says.

**Route 2: a local model (full privacy).** For a real customer's data, a client's code, or anything that must never leave your laptop:

1. Download Ollama: <https://ollama.com/download>
2. In a terminal, run `ollama run muse-glimmer-1.5`. The download is about 19 GB. When the chat prompt appears, type `/bye` to leave it; Ollama keeps running in the background.
3. Use it from your agent. In OpenCode, type `/models` and choose `ollama/muse-glimmer-1.5:30b`; OpenCode finds a running Ollama on its own. In Codex, open the Ollama app, choose **Apps** and turn on **ChatGPT (Desktop)**, then pick the model in Codex's model list ([Ollama's guide](https://docs.ollama.com/integrations/codex-app)). Only requests to the Ollama model stay on your laptop: switch back to a ChatGPT model and your work goes to OpenAI again.

Your work stays on your computer, and after the download it works without internet. It needs a strong computer: Ollama says a 32 GB Mac or a 24 GB graphics card. On a 16 GB laptop it won't run well, so use Route 1. It is also slower and weaker on long, multi-step work, so give it smaller pieces.

**Which to use.** Codex's free plan or Route 1 while you build with made-up data. Route 2 once your work holds a real customer's data or a client's code, unless the customer has approved the provider. These routes are for your coding agent; your product's own model calls are separate ([Getting an AI API for free](#getting-an-ai-api-for-free)).

**How free compares with a paid model.** Claude Opus 5.6, the paid comparison, costs $4 per million input tokens and $20 per million output tokens ([Claude pricing](https://platform.claude.com/docs/en/about-claude/pricing)). Published benchmark figures, higher is better:

| Benchmark | Claude Opus 5.6 (paid) | DeepSeek V4.1 Flash 1214 (free, hosted) | Muse Glimmer 1.5 (free, local) |
| --- | --- | --- | --- |
| Terminal-Bench 4.1 | 73.0 | 61.1 | 34.9 |
| Terminal-Bench Science 0.1 | 79.3 | 46.5 | 18.1 |
| OSWorld V2.1 | 89.9 | 83.3 | not compared |
| DeepSWE v1.1 | not compared | about 80.5 | 74.1 |

The first two Opus figures are from [Anthropic's launch page](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6), and the third is as [LLM Stats reports it](https://llm-stats.com/blog/research/claude-opus-5-6-sonnet-5-6-launch), from part of the OSWorld test set only. The DeepSeek figures were published with [DeepSeek's 14 December release](https://venturebeat.com/ai/deepseek-v4-1-flash-1214-arrives-as-open-weights-under-mit-license-with-autonomous-desktop-control/); the Glimmer figures are Meta's and [Artificial Analysis's](https://artificialanalysis.ai/models/muse-glimmer-1-5). Each vendor ran its own tests with its own settings, so read them as a rough guide. The paid model still leads on long, hard work, and the free hosted model comes close on much of it. Your own test matters more: give a new model a piece of a step you have already finished, and check its work with the step's tests.

## Set up your free AI agent safely

This applies to both zero-cost agents: Codex on ChatGPT's free plan and OpenCode.

1. **Let it read the rules.** Codex and OpenCode read `AGENTS.md` at the repo root, which is where this academy's rules live. Open each session by asking the agent to read `AGENTS.md`, the step's `README.md` and your `NOTES.md`.
2. **Give it least access.** Set the agent's permissions so it asks before it runs commands or edits files, and never let it commit or push. You commit, tag and push in GitHub Desktop.
3. **Mind where your work goes.** A free hosted model may log or train on what you send it. Read its data policy, and never give it keys, passwords, connection strings, `.dev.vars` or a client's private data.
4. **Keep `NOTES.md` current.** Free models hit usage limits, and you will switch models mid-step. If `NOTES.md` holds the design, the decisions and the last error, any model can pick up the work in one read.

## The loop for every step

### 1. Specify

Read the step's `README.md` and the lessons it links. Ask the AI for a plan, not the work: what it will make, what it will touch and how you will check it. Write the agreed plan into `NOTES.md`.

An example plan prompt:

```text
Read this step's README and NOTES.md. Before building anything, tell me what you will change, which files it touches, how we will test it, and what a qualified expert must review. Give me the plan, no code yet.
```

### 2. Build

One change at a time, with a check after each. When a check fails, paste the exact evidence back. Read every change that touches security, money, people's data or another company's data before you accept it, and ask the AI to explain a file before it edits one of these.

An example error prompt:

```text
npm test fails with: [the exact output]. Do not change the test. Explain what the test expects, then fix the code so it passes, and show me the change before you save it.
```

### 3. Check

Run every check the step asks for, and check the result outside the model: the tests, the app itself, and, for anything in a professional's field, the expert. A free model will often say "done, it works"; the check decides, not the model.

### 4. Improve, check and commit

These are steps 4 and 5 of the [Panaversity AI Method](panaversity-ai-method.md), and they work on free tools too:

1. A failed check means the step isn't done, whatever any grade says.
2. Ask the AI to grade the work out of 10 with evidence and improve it in rounds toward 9.5 (the [end-of-step prompt](panaversity-ai-method.md#a-prompt-for-the-end-of-each-step)). Expect more rounds on a free model.
3. At milestones, get a second AI's review, using the other company's tool: Claude's free plan on the web with a zip of the step folder if you build with Codex or OpenCode.
4. Do the milestone work your academy requires, and end `NOTES.md` with your three [reflection](take-charge-of-your-own-learning.md#after-each-step-reflect) lines.
5. Read the diff in GitHub Desktop, then commit, tag and push it yourself.

## What free costs you

**What the free route can't do here.**

1. **Real customers.** From the moment a real customer's data goes through your product, switch to a paid key with a spending limit, from a provider that doesn't train on your data.
2. **Daily limits and weaker answers on free AI APIs.** Tests run on recorded model answers, so they need no key; save live calls for checking the real thing.
3. **Usage limits** on Codex's free plan and OpenCode's free models. Keep `NOTES.md` current so you can pick up where you stopped.
4. **Live payments and messaging at scale.** Stripe stays in test mode, and messaging uses free test numbers until launch.

**What it costs in time.** Most of this would disappear with a paid plan and a top model, which is why the $0 claim is honest only when it names its price in hours:

1. **Waiting or switching** when you hit a usage limit, and re-explaining the context each time.
2. **Out-of-date suggestions**, caught only because a check or the official docs disagreed.
3. **Mistakes that take several rounds** of pasted evidence, where a paid model might need one.
4. **Reading every change yourself**, because free-model output is never trusted on sight.
5. **Doing by hand** what a paid plan would do automatically.

Quratulain's rough estimate, from her own work rather than a benchmark: 30 to 40% more rounds on the hard steps.

**What free didn't cost her: correctness.** Every step she built for $0 still passed all its checks before she submitted it. The bar was the same; only the time to reach it was longer. That is her experience, not a promise: a beginner who skips the checks will get weaker work from a free model than from a paid one.

**When to pay.** Pay when you have real customers, or when time matters more than money. Treat each cost as a line in your company's budget, and write it, with the date, in `NOTES.md`.

## How to use `NOTES.md`

`NOTES.md` is a plain text file in each step's folder. It is your notebook for that step and the AI's memory of it. Free AI models forget everything when a chat ends or hits its usage limit, and you will often switch models, so anything that matters must be written in this file, not left in the chat.

**Where it lives.** One `NOTES.md` in each step's folder, for example `step-03-.../NOTES.md`. If it isn't there, create it. The academy grades it, so its own required items (such as a link or your reflection) also go in it, where the step's submission checklist says.

**When you write in it.**

| When | What you write | Who writes it |
| --- | --- | --- |
| Before you ask the AI for anything | What you are building, how you'll know it's done, and what the AI may and may not do (the first three parts of the template below) | You. The AI can suggest, but you decide |
| After you agree a plan with the AI | The plan: the pieces, in order | The AI drafts it; you read and correct it |
| Each time something fails | What failed, the exact error or wrong figure, and what fixed it | The AI drafts it; you check it |
| When you skip something or do it by hand | What, why, and what you did instead | You |
| At the end of the step | Your three reflection lines | You, in your own words |

**How the AI uses it.** Start every new chat, and every switch to another model, with:

```text
Read NOTES.md in this step's folder before anything else. Tell me in three lines where we are and what the next piece is. Don't change any files yet.
```

When a piece is done, end with:

```text
Add to NOTES.md what we just did, anything that failed and how we fixed it, and the next piece. Show me the change before you save it.
```

**A template to copy.** Paste this at the top of the step's `NOTES.md` and fill in the first three parts yourself before the AI does any work:

```markdown
## Step NN plan

### What I'm building
One sentence, in the client's words.

### How I'll know it's done
- The checks that must pass (tests, figures that must match the source, things the app must do)
- What I'll keep as proof (test results, screenshots, the source rows)
- Grade target: 9.5 out of 10, but any failed check means not done

### What the AI may do
- Without asking: read files, edit files in `venture/` and this step's folder, run the checks
- Ask me first: install anything, change a database, publish anything, anything that costs money
- Never: commit or push, show or copy passwords and keys, touch another step's folder
- Stop and tell me if: a check fails twice in a row, or a change touches sign-in, money or another company's data

### The plan
The pieces, in order, and any decisions and why.

### Problems and fixes
Which model I used, what failed (the exact error or wrong figure), and what fixed it.

### Done by hand or skipped
What, why, and what I did instead.
```

## Checklist for each step

- [ ] I read the step's README and its lessons before asking for work.
- [ ] The plan is in `NOTES.md`, and the AI reads it back each session.
- [ ] I made one change at a time, with a check after each.
- [ ] I pasted exact evidence back and never let the AI change a check to pass.
- [ ] I checked the result outside the model, not just in its summary.
- [ ] I read every change that touches security, money or people's data.
- [ ] The step's checks and submission checklist pass.
- [ ] I graded and improved the work in rounds, with a second AI's review at milestones.
- [ ] Anything I did by hand or skipped is labelled in `NOTES.md`, with its free substitute and its limit.
- [ ] No keys, passwords or private data went to a model or into git.
- [ ] `NOTES.md` ends with my reflection, and I committed, tagged and pushed in GitHub Desktop.

## In this academy

**Your free agent.** Codex on ChatGPT's free plan, or OpenCode with a free model ([The two free routes today](#the-two-free-routes-today)); both are optional agents the academy allows. Each reads `AGENTS.md`, and every prompt in the academy works in both. Free plans have usage limits, so keep `NOTES.md` current and expect to pause when you hit one. Claude Code, the academy's default, needs a paid Claude plan. When one agent's limit runs out, switch to the other; for private work, use Route 2.

### Getting an AI API for free

**Yes, while you build.** The academy's stack sends every model call through Cloudflare AI Gateway, and it can use any model there, with Claude as the default. Its tests run on recorded model answers, so they need no key at all. So while you build with made-up data, you can point the gateway at a free API instead of a paid one:

| Free API | What it gives (as of late 2026) | Watch out for |
| --- | --- | --- |
| [Cloudflare Workers AI](https://developers.cloudflare.com/workers-ai/platform/pricing/) | Cloudflare's own AI service: it runs open models (such as Llama) on Cloudflare's computers, and your Cloudflare account already includes it. Free up to 10,000 "neurons" a day; a neuron is Cloudflare's unit for measuring AI use, and a bigger model or a longer answer uses more of them | Smaller, open models, not Claude or GPT; when the day's allowance runs out, calls fail until it resets |
| [OpenRouter free models](https://openrouter.ai/collections/free-models) | 20 or more free models behind one key, no card, about 50 requests a day | The list of free models changes |
| [Google AI Studio (Gemini)](https://ai.google.dev/gemini-api/docs/pricing) | A free tier of Gemini models, with long context | Outside the EU and UK, Google may use free-tier prompts to train its models |
| [Groq](https://console.groq.com/docs/rate-limits) | Fast open models, around 1,000 requests a day | Open models only |
| [Cerebras](https://inference-docs.cerebras.ai/support/rate-limits) | Open models, around a million tokens a day | Open models only |
| [GitHub Models](https://docs.github.com/en/github-models) | Several well-known models with your GitHub account, a daily request limit | Small context and low daily limits |

Limits change often: check each provider's page before you rely on it. Never send real people's data, a client's data or keys to a free tier, and read its data policy first.

**How to use them well.**

- **Pick one main free API and one backup**, and set both up in [AI Gateway](https://developers.cloudflare.com/ai-gateway/), so when one hits its daily limit your worker switches to the other.
- **Write which model you used in `NOTES.md`.** A free model may give weaker answers than Claude, and your evals should say which model they ran on.
- **Switch to a paid key before real data.** From the moment a real customer's data goes through your worker, use a paid key with a monthly spending limit and a provider that doesn't train on your data. Write the date in `NOTES.md`.
- **Apply for credits.** [Anthropic's startup program](https://claude.com/programs/startups) gives API credits to some startups. It isn't guaranteed, so don't plan around it.

**Free while you build, not when you sell.** The habits keep the build at $0 on the free tiers, but the [Costs](costs.md) page lists what a running company pays for: model calls from step 2 (set a monthly spending limit first and they stay at cents while you build), a domain at launch, a paid Workers plan likely once you have customers, and payment fees once Stripe is live. Write each real cost, with the date, in that step's `NOTES.md`, and treat it as a line in your company's budget.

**Your checkers.** The step's tests, your knowledge record (KSoR), and your domain expert. In a company, the most important checker is a person: a qualified professional signs off what the AI drafts in their field.

**Second opinions.** Your independent reviewer before each milestone is the other company's AI. On a free route, that is Claude's free plan on the web, given a zip of the step folder (never `.env`, `.dev.vars` or keys).

**Milestones.** Pass each [milestone](../README.md#milestones) as [SUBMITTING.md](../SUBMITTING.md) describes.

---

*Written by Quratulain Bilal and edited by Panaversity. Back to the [academy README](../README.md).*
