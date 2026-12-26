# Step 34: Every Client, Every Release: Connector Evals and Cross-Client Tests

Your product now lives inside other companies' AI apps, and those apps change without asking you. A model update can stop choosing your tool; a client release can render your screen differently or drop an extension; your own change can break ChatGPT while Claude still works. In this step you make that visible before customers see it. You turn your tool-selection eval from step 21 into an automated eval set that calls your deployed connector through the Claude API's MCP connector, covering tools, screens and confirmations. You write a cross-client test plan for Claude on the web, Claude Desktop and ChatGPT, with what each supports today. And you make both a gate in CI, so no release reaches production unless the connector still works in every client you sell through.

> 🚀 **For your venture:** every Monday, and before every release, Ledger Desk's eval set asks forty realistic questions through the connector ("what's open for October?", "approve the close", "can I expense my phone?") and checks the right tool, the right screen and the right confirmation. When a model update made the review screen appear for a simple status question, the eval caught it before any shop did.

> 🎓 **In a class?** This step is part of **class 20 of 31**, with step 33. Open the [class 20 workspace](../docs/classes/class-20.md) for the day's plan and prompts. In class: instructions 1 to 3. At home: instructions 4 to 8, the practice questions and `NOTES.md`. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

> ✨ **Your Universal AI Application:** distribution through Claude and ChatGPT only pays if your product works in both, every week. This step makes that a measured fact, not a hope. See [where this fits in the architecture](../docs/universal-ai-application.md#the-architecture).

**Time:** about 9 hours.

## Learn first

- [17.6 How do you trust a connector an agent wrote?](https://agentfactory.panaversity.org/building-ai-workers/connectors-and-mcp/specify-generate-verify/). Writing the checks before trusting what a coding agent built.
- [MCP Apps field guide F1, Testing a page](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/field-guide-mcp-apps/#f1-testing-a-page) and [F2, The interactive-connector checklist](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/field-guide-mcp-apps/#f2-the-interactive-connector-checklist). Testing screens, and the checklist an interactive connector must pass.
- [20.16 How do today's products do this?, "How to show your connector's screen in your app"](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/how-todays-tools-realize-it/#how-to-show-your-connectors-screen-in-your-app). What Claude and ChatGPT support today, and how to connect and test in each.
- [20.15 How do the pieces fit together?](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/how-the-pieces-fit/). Core MCP plus extensions as one connector, and the common mistakes to test for.

**Optional reading (not graded):**

- [The AI-native SDLC playbook](https://claude.com/resources/articles/the-ai-native-sdlc-playbook) (Louis Claxton, Anthropic, August 2026; one vendor's view of its own products, not a study), its **Test** and **Deploy** sections. It suggests a small eval set (20 to 50 tasks) that runs in CI whenever `CLAUDE.md`, skills or hooks change, with every production incident turned into a new eval, and it keeps the production deploy for a person to approve: "The agent does everything up to the production gate and nothing past it." Compare that with the eval gate you build in this step. The article doesn't change what you build.

**Official docs:**

- [Claude API: MCP connector](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector). Calling your remote MCP server from the Claude API, so the eval set runs automatically.
- [MCP extensions client support](https://modelcontextprotocol.io/extensions/client-matrix). What each AI app supports today, the basis of your test plan.
- [MCP Inspector](https://modelcontextprotocol.io/docs/tools/inspector). Calling the server by hand while you debug a failure.
- [Cloudflare: GitHub Actions](https://developers.cloudflare.com/workers/ci-cd/external-cicd/github-actions/). Running the eval set and tests in CI before a deploy.
- [Promptfoo: MCP](https://www.promptfoo.dev/docs/integrations/mcp/), [the Anthropic provider](https://www.promptfoo.dev/docs/providers/anthropic/) and [CI/CD](https://www.promptfoo.dev/docs/integrations/ci-cd/). Running the eval set against your connector, and as a gate in CI.

## Why this step matters

When you sell through someone else's app, part of your product is outside your control. Customers don't care whose fault a broken screen is; they see your product fail. Founders who distribute through AI apps need the same discipline as founders who ship mobile apps across many phones: a matrix of clients, a test for each, and a gate that stops a bad release. The eval set is also your early warning for model changes, which will happen many times while your company is alive.

## Why this technology for a startup: connector evals and a client matrix

- **What it is.** An eval set is a fixed list of realistic requests with the expected tool, screen or confirmation, run through a real model against your deployed connector and scored. A client matrix lists each AI app you support, what it supports, and how you test it.
- **Why a founder uses it.** It turns "it worked when I tried it" into a number you track, and stops releases that would break a paying customer's channel.
- **What it solves.** Silent breakage from model updates, client releases and your own changes; arguments about whether a change made things better.
- **Alternatives.** Manual testing before each release (slow, skipped when busy), or waiting for customer complaints (the most expensive test there is).

**In the Agent Factory Stack.** The Promptfoo eval set calls your staging connector through the Claude API's MCP connector with a test company's token, and records results per release. Tests that run the Worker run in the Workers runtime. Manual checks in ChatGPT and Claude Desktop follow the written plan, with screenshots.

## What you will learn

- Grow a tool-selection eval into an eval set covering tools, screens and confirmations
- Run the eval set automatically against a deployed connector through the Claude API's MCP connector
- Write a client matrix and a cross-client test plan from what each app supports today
- Make the eval set and the tests a release gate in CI
- Read a failed eval and decide: fix the description, fix the code, or accept the change

## What you will build

In `venture/product/`:

- `evals/connector.jsonl`: at least forty realistic requests, each with the expected tool (or none), whether a screen should appear, and whether a confirmation must be asked, including requests that should use no tool, ambiguous ones, and attempts to approve without confirmation.
- `evals/connector/promptfooconfig.yaml`: a [Promptfoo](https://www.promptfoo.dev/docs/intro/) config that runs the set through the Claude API's MCP connector against your staging connector as a made-up company, checks each request by code (which tool was called and with which arguments, whether a screen appeared, whether a confirmation was asked), and writes a dated report with the overall score and every miss.
- `docs/client-matrix.md`: Claude on the web, Claude Desktop and ChatGPT (and any other app you sell through), with what each supports today (screens, Tasks, Events, elicitation, skills), the fallback you use where it doesn't, and a manual test for each.
- A CI workflow that runs the tests and the eval set on every change and blocks a production deploy below your target score. It also runs `ksor build` on `venture/ksor/`, so a malformed or unapproved rule fails the build, and only admitted documents are published to search (step 32).
- A weekly scheduled run of the eval set against production with a test company, so a model update shows up as a dropped score.
- Screenshots `claude.png`, `claude-desktop.png` and `chatgpt.png` from your manual pass.
- `docs/VERIFICATION.md`: an evidence package for the commit you tag, covering all four levels of [verification](../docs/agentic-app-verification.md), with your business oracle in `docs/verification/oracle.md` and the browser's screenshots in `docs/verification/browser/`.

## Key concepts

- **Eval set**: Realistic requests with expected outcomes, run through a real model and scored.
- **Client matrix**: Each AI app you support, what it supports today, and how you test it.
- **Release gate**: A check in CI that blocks a deploy when tests fail or the eval score drops.
- **Regression**: Something that used to work and no longer does.
- **Scheduled eval**: The eval set run on a schedule against production, to catch changes you didn't make.

## Outline

1. Products you don't control
2. From tool selection to an eval set
3. Running evals through the Claude API
4. The client matrix
5. The manual pass
6. A gate in CI
7. Watching for model changes
8. Reading a failed eval

## Prerequisites

- [Step 33](../step-33-security-and-compliance-as-product/)

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** Write the expected outcomes yourself: they are your product's promises in each client.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks which failure in which client would cost you a customer. As your **developer**, it builds the eval runner, the CI gate and the scheduled run. As your **domain expert**, it writes requests the way a busy professional in your field would really type them. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 34, and write your "Done when" sentence at the top of `step-34-every-client-every-release/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-34-every-client-every-release/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Write the client matrix.**

```text
Read the MCP extensions client support matrix, book lesson 20.16 and my MCP server. Draft venture/product/docs/client-matrix.md: for Claude on the web, Claude Desktop and ChatGPT, what each supports today for screens, Tasks, Events, elicitation and skills, which fallback my server uses where support is missing, and a short manual test for each. Mark anything you couldn't confirm from the docs as unconfirmed. I'll check it against the apps.
```

**3. Write the eval set.** Grow your step 21 `evals/tool-selection.jsonl` into `evals/connector.jsonl` yourself: at least forty requests with the expected tool, screen and confirmation. Then:

```text
Read my evals/connector.jsonl and my tool and screen descriptions. Which requests are too easy, which expected outcomes would you argue with, and which kinds of customer request are missing (no tool needed, ambiguous, an approval without confirmation, a question about another company)? Suggest additions as a table; don't edit the file.
```

**4. Build the runner and the gate.**

```text
Read the Claude API MCP connector docs and Cloudflare's GitHub Actions guide. Read the Promptfoo docs on the Anthropic provider, MCP and assertions. Write evals/connector/promptfooconfig.yaml to run evals/connector.jsonl through the Claude API's MCP connector against my staging connector as a made-up company (token from a secret, never committed). Check tool and arguments with Promptfoo's trajectory assertions and screen and confirmation with code assertions, no judge, and write a dated report. Add a GitHub Actions workflow that runs ksor build on venture/ksor/, my Vitest tests and the Promptfoo eval set on every change and blocks a production deploy below the target score in my NOTES.md, and a weekly scheduled run against production with the test company. Estimate the cost of one run first and show me.
```

**5. The manual pass.** Follow `docs/client-matrix.md` in each app, as a made-up company, and fix or record every difference. Save `claude.png`, `claude-desktop.png` and `chatgpt.png`.

**6. Verify the running product and its business answers.** Read [Agentic Application Verification](../docs/agentic-app-verification.md). Before you paste the prompt, write `venture/product/docs/verification/oracle.md` yourself: at least ten customer questions about your test company's data, each with the answer your domain expert gave or that you checked against a primary source, and how you got it. Record your choice of browser driver in `venture/docs/decision-log.md`.

```text
Help me verify my product at the four levels in docs/agentic-app-verification.md. First, show me what levels 1 and 2 already prove, with the commands and their results. Then read venture/product/docs/verification/oracle.md and tell me which kinds of case are missing (a money total, a top N, a date edge, an empty result, a refuse-or-escalate answer, another company's data), but don't compute or change any oracle answer: the answers come from my expert or a primary source. Then call my tools over MCP as each test company and compare each structured result with the oracle. Then drive a real browser against my deployed connector and web app as my test companies only (I will sign in myself, and you never type a password), ask the oracle questions that show a screen, and save what each screen showed, any console error and a screenshot in venture/product/docs/verification/browser/. List every mismatch and stop. Don't change any code until I have decided whether the oracle or the product is wrong. Then draft venture/product/docs/VERIFICATION.md with the four-level table for this commit, what failed and what I changed, and what this does not prove.
```

**7. Talk it through with your co-founder.** Decide what a failure means. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
Show me the three worst misses from the last eval run. For each, ask me whether the fix belongs in the tool description, the code or the expected outcome, and argue for your view. Then challenge my target score: is it high enough to protect a paying customer, and low enough that we still ship? Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md.
```

**8. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let Claude improve the work in rounds. Then, in GitHub Desktop, read the whole diff (no secrets, no personal details, no customer data), commit it as `step-34: <what you did>`, tag it `step-34-done` in **History**, and click **Push origin**.

## Testing targets

- The eval set scores at or above your target, with every miss explained
- A deliberately broken tool description fails the CI gate and blocks the deploy
- The manual pass is done in every app in your client matrix
- A real browser driven by your AI, and your oracle's answers, agree with the deployed product (levels 3 and 4 of verification)

## Practice questions

> 📝 **Practice in the PCSF-F style.** Eleven questions written like the exam's: most are short scenarios about another startup at a moment of decision, and some show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on your own with the answers at the end, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 34` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

**1.** A model update makes an AI app stop choosing the startup's tool for common requests. The startup changed nothing. How would it find out first? *Choose one.*

- **A.** The AI app's release notes, which list every behaviour change
- **B.** A scheduled eval set that runs against production every day
- **C.** Customer complaints, which usually arrive within a day
- **D.** The startup's unit tests, which run on every commit

**2.** Which TWO belong in a connector eval set? *Choose two.*

- **A.** Realistic requests with the expected tool and result
- **B.** The founder's favourite example requests from the demo
- **C.** Requests that test the speed of the database only
- **D.** Requests that should trigger a confirmation before an action

**3.** What is a client matrix? *Choose one.*

- **A.** Each MCP feature in the spec, with the date it was first released
- **B.** Each customer, their plan, and which AI apps they have connected
- **C.** Each AI app supported, what it supports today, and how it is tested
- **D.** Each model the platform routes to, with its price and quality score

**4.** A founder's change works in Claude but breaks the screen in ChatGPT. What stops it reaching production? *Choose one.*

- **A.** Testing only in the founder's favourite AI app, which most customers use anyway
- **B.** A note in the release asking ChatGPT users to wait for a fix
- **C.** A canary release to 10 percent of Claude users first
- **D.** A release gate in CI that runs the cross-client checks and blocks the deploy

**5.** Exhibit: eval scores in CI.

| Client | Last release | This change |
| --- | --- | --- |
| Claude | 96% | 95% |
| ChatGPT | 94% | 81% |

The gate blocks drops of more than 3 points. What happens? *Choose one.*

- **A.** The deploy proceeds: the average is still above 85 percent
- **B.** The deploy proceeds: Claude, the main client, held steady
- **C.** The deploy is blocked: ChatGPT dropped 13 points
- **D.** The gate is changed to allow 15 points, so the deploy proceeds

**6.** How does the startup's eval set call the connector deployed on Cloudflare? *Choose one.*

- **A.** Through a model API's MCP connector, as an AI app would
- **B.** By sending requests to the connector's /mcp URL with a scripted HTTP client
- **C.** By asking a person to click through each AI app every day
- **D.** By calling the tool functions directly in a unit test

**7.** What is a regression? *Choose one.*

- **A.** A bug that a release introduced in a brand-new feature
- **B.** Something that used to work and no longer does
- **C.** A slow drop in quality across every client over months
- **D.** A statistical method for forecasting revenue

**8.** An extension a screen depends on isn't supported in one AI app. What does the startup do? *Choose one.*

- **A.** Mark that app as unsupported for the whole product, and stop testing it there
- **B.** Remove the screen from every app, so that all customers get the same experience
- **C.** Use that app's own private API to build the same screen just for that app
- **D.** Provide a fallback, such as the text answer, and note it in the client matrix

**9.** Why can't the startup rely on manual testing in each AI app? *Choose one.*

- **A.** Manual testing is too slow to cover a fixed list of AI apps before each release
- **B.** AI apps change without warning, so checks must run automatically and often
- **C.** Manual testers see screens differently from the model, so they miss tool-choice errors
- **D.** Manual tests can't check screens, only the text answers each app shows

**10.** Put these in order for a release: (1) deploy to production; (2) run the eval set and cross-client checks in CI; (3) merge the change; (4) the gate passes. *Choose one.*

- **A.** 3, 2, 4, 1
- **B.** 1, 2, 4, 3
- **C.** 3, 1, 2, 4
- **D.** 2, 4, 1, 3

**11.** After an AI app updates its model, the eval for "show this month's unpaid invoices" fails: the model now calls `list_invoices` without its status filter. The startup changed nothing. What is the likeliest fix? *Choose one.*

- **A.** Rewrite the eval's expected answer to accept the unfiltered call
- **B.** Sharpen the tool's description and schema so the filter's purpose is clear
- **C.** Add a new tool for unpaid invoices only, and leave the failing eval in place
- **D.** Accept the change and close the eval; clients' models are outside the founder's control

### Answers

<details>
<summary>Open the answers only after you have answered all eleven</summary>

**1. B.** Scheduled evals catch changes the founder didn't make. (A) release notes rarely list such changes; (C) customers find it after the harm, if they report it; (D) nothing was committed, and unit tests don't call the model. *Domain 4, Building Universal AI Applications (4.14 Production Readiness and Release Gates).* Re-read: [Key concepts](#key-concepts)

**2. A, D.** They measure whether the model chooses and uses the tools right. Confirmations are part of the connector's behaviour. (B) favourites aren't a representative set; (C) database speed isn't a connector eval. *Domain 4, Building Universal AI Applications (4.14 Production Readiness and Release Gates).* Re-read: [Key concepts](#key-concepts)

**3. C.** The matrix shows where the product works and how it is checked. (A) the matrix is about the apps the startup supports and tests; (B) that is a customer list, not a client matrix; (D) that is a routing table. *Domain 4, Building Universal AI Applications (4.14 Production Readiness and Release Gates).* Re-read: [Key concepts](#key-concepts)

**4. D.** The gate blocks a release that fails in any client sold through. (A) other customers are left broken; (B) the customers are harmed first; (C) a canary in one client never shows the ChatGPT break; the gate runs every client before deploy. *Domain 4, Building Universal AI Applications (4.14 Production Readiness and Release Gates).* Re-read: [Key concepts](#key-concepts)

**5. C.** A regression in one client blocks the release. (A) averages hide a regression in one client; (B) every client sold through counts; (D) moving the threshold after the result defeats the gate. *Domain 4, Building Universal AI Applications (4.14 Production Readiness and Release Gates).* Re-read: [Key concepts](#key-concepts)

**6. A.** It tests the real connector with a real model. (B) a script picks the tools itself, skipping the model's choice the eval measures; (C) manual checks don't scale or run in CI; (D) that skips the model's choice. *Domain 4, Building Universal AI Applications (4.14 Production Readiness and Release Gates).* Re-read: [Key concepts](#key-concepts)

**7. B.** Release gates exist to catch them. (A) a regression used to work; a new feature's bug never did; (C) that is drift; a regression is a specific thing that broke; (D) a different meaning of the word. *Domain 4, Building Universal AI Applications (4.14 Production Readiness and Release Gates).* Re-read: [Key concepts](#key-concepts)

**8. D.** The matrix records support; fallbacks keep the product working. (A) one missing extension doesn't justify dropping the app; (B) a fallback serves the one app without hurting the others; (C) private APIs break portability. *Domain 4, Building Universal AI Applications (4.8 The Product as an MCP Connector).* Re-read: [Key concepts](#key-concepts)

**9. B.** Automated, scheduled checks keep up with changes. (A) speed matters, but the deeper reason is that apps change on their own; (C) tool choice can be watched by hand; the deeper reason is that apps change on their own; (D) they can check screens; apps changing is the reason. *Domain 4, Building Universal AI Applications (4.14 Production Readiness and Release Gates).* Re-read: [Key concepts](#key-concepts)

**10. A.** Merge, run the checks, pass the gate, then deploy. (B) deploying first exposes customers before any check; (C) checks after deploy are too late; (D) the merged change is what the checks must test. *Domain 4, Building Universal AI Applications (4.14 Production Readiness and Release Gates).* Re-read: [Key concepts](#key-concepts)

**11. B.** When the model's choice changes, the tool's description is the first suspect: fix it and rerun the evals. (A) changing the expected answer hides the regression; (C) a near-duplicate tool adds confusion and leaves the gate failing; (D) a failing eval needs a decision with reasons, and here the fix is in the founder's hands. *Domain 4, Building Universal AI Applications (4.14 Production Readiness and Release Gates).* Re-read: [What you will build](#what-you-will-build)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-34-every-client-every-release/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] An eval set of at least forty requests covering tools, screens and confirmations, run automatically through the Claude API's MCP connector, with its latest score in `NOTES.md`
- [ ] A client matrix for Claude on the web, Claude Desktop and ChatGPT, with fallbacks and a manual pass (`claude.png`, `claude-desktop.png`, `chatgpt.png`)
- [ ] A CI gate that blocks a production deploy when tests fail, `ksor build` fails or the eval score drops, shown working once with a deliberate break
- [ ] A weekly scheduled eval run against production with a test company
- [ ] `venture/product/docs/VERIFICATION.md` covers all four levels of [verification](../docs/agentic-app-verification.md) for the commit you tag: what ran, the result and the evidence for each, with your oracle (answers from your expert or a primary source, never from the product's code) in `verification/oracle.md`, browser screenshots in `verification/browser/`, what failed and what you changed, and what this does not prove
- [ ] Tenant isolation: the eval set includes requests for another company's data, and every one is refused
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score out of ten and the domains of any misses are in `NOTES.md`, from answering the ten questions on your own before opening the answers
- [ ] **Decision log:** this step's main decision is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the step's main decision is yours, made before your AI argued the other side
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-34-done` and pushed

## References

- [Claude API: MCP connector](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector)
- [MCP extensions client support](https://modelcontextprotocol.io/extensions/client-matrix)
- [Chapter 20. Interactive connectors](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/overview/)

---

← [Step 33: Security and Compliance as Product Work](../step-33-security-and-compliance-as-product/) · [Roadmap](../README.md#roadmap) · [Step 35: Production Ready](../step-35-production-ready/) →
