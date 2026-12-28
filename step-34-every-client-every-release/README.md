# Step 34: Every Client, Every Release: Connector Evals and Cross-Client Tests

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts your next unfinished step by itself (or type `Teach me step 34` for this one) and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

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

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-34.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Eleven questions written like the exam's, each at another startup's moment of decision. The first five are on one shared case: read the case, and look for the fact or the constraint that decides each question. The other six stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 34` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: The Thursday trucks

> Mevazor, in Samarkand, prepares export papers for fruit growers. It is a connector inside Claude and ChatGPT. Of its 34 customers, 31 use ChatGPT, nearly always on a phone among the trees. The trucks leave on Thursday night, and their papers are made on that day.
>
> The eval set has 40 requests, and one run costs 5 dollars. Each run tests one model from each of the two apps. The set runs before each release, about four times a month. Thirteen of the 40 ask where a truck is, each time in slightly different words.
>
> The ministry publishes a list of plant-health codes four times a year. Between the lists, customs changes some codes every Monday, and reads them by phone to its registered agents. Rano, the founders' expert, is one of them, and writes the codes down with the date.
>
> In May, the growers asked for the checklist screen whenever they ask if a truck is ready to leave. The founders agreed, and it went live.
>
> **Constraints**
>
> 1. Evals may cost at most 45 dollars a month.
> 2. When a tool stops working well in an AI app, the repair and its tests take a day.

**1.** An AI app can change its model at any time. When should the set also run against the live product? *Choose one.*

- **A.** Every night of the week
- **B.** Every Wednesday morning
- **C.** Every Friday morning
- **D.** Only before each release

**2.** A release moves the buttons on the checklist screen. Only 20 minutes are left for the test by hand. Where should the founders start? *Choose one.*

- **A.** In ChatGPT, on a laptop
- **B.** In Claude Desktop, on a laptop
- **C.** In Claude, in a browser
- **D.** In ChatGPT, on a phone

**3.** The first run after a release in May shows this miss.

```text
request    is truck 14 ready to leave?
expected   get_truck_status, no screen      (written 12 April)
got        get_truck_status, checklist screen
```

What should the founders change? *Choose one.*

- **A.** Nothing, since 39 of 40 is a good score
- **B.** The code that opens the screen
- **C.** The expected result in the eval set
- **D.** The description of the checklist screen

**4.** The business oracle needs this week's plant-health codes for ten kinds of fruit. Where should they come from? *Choose one.*

- **A.** From the last ten papers that customs accepted
- **B.** From the ministry's list, with its date
- **C.** From Rano, with the date of the call
- **D.** From the product's own table of codes

**5.** The growers' messages show twelve new kinds of request. How should these get into the eval set? *Choose one.*

- **A.** They wait until somebody writes a new set
- **B.** They are added, and every run then has 52 requests
- **C.** They are added, and the set runs before releases only
- **D.** They replace twelve requests that repeat each other

#### Single questions

**6.** A connector makes invoices and sends reminders to real people. Its eval set has 40 requests. The founder wrote them all, and most of them name the tool that they need. The set scores 98 percent, but customers complain that the wrong tool is used. Which TWO additions would teach the founder most? *Choose two.*

- **A.** Requests in the words that customers use, with made-up names
- **B.** The founder's requests from the launch demo, which all pass
- **C.** Requests that measure how fast the database answers
- **D.** Requests to send a reminder, which must bring a confirmation first

**7.** A startup's client matrix says that a third AI app shows its approval screen. The founder took this from the app's announcement in spring. Now a customer reports that the screen stays empty in this app, while the text answer works. Two other customers use the same app. What should the founder do first? *Choose one.*

- **A.** Take the app out of the matrix, and tell the three customers who use it
- **B.** Open the screen in that app by hand, and record what it shows, with the date
- **C.** Write to the app's maker, and leave the matrix as it is until they answer
- **D.** Build the screen again for this app, with the app's own private API

**8.** Exhibit: eval scores in CI. The gate stops a release if an AI app drops by more than 3 points. The new release repairs a wrong total that customers see on their invoices now. It also has new texts for all tool descriptions.

| Client | Last release | Whole release | Repair alone |
| --- | --- | --- | --- |
| Claude | 96% | 95% | 96% |
| ChatGPT | 94% | 81% | 94% |

What should the founders do? *Choose one.*

- **A.** Release everything, since a wrong total is worse than a lower score
- **B.** Set the limit to 15 points for this release, and back to 3 after it
- **C.** Hold everything until the new texts score well in ChatGPT too
- **D.** Release the repair alone, and work on the new texts

**9.** Customers of a florist's connector in Bogota got a wrong total when an order had three or more kinds of flowers. In each case the AI app picked the right tool, `price_order`, with the right input. The error was in the function that adds up the lines. It is repaired now. What stops this fault from coming back? *Choose one.*

- **A.** Three new requests in the eval set that runs through a model
- **B.** A test by hand in each AI app before each release
- **C.** A test in code that gives the function three kinds of flowers
- **D.** A higher target score for the eval set

**10.** Boat owners use a harbour's connector in Porto to choose a free berth on a screen with a plan. One AI app doesn't show screens. There, the text answer lists all 300 free berths, one on each line. Eight customers use this app, and most of them give up. What should the startup change? *Choose one.*

- **A.** The text answer: it gives the 300 berths in pages of 30
- **B.** The text answer: it asks for length and date, and names three
- **C.** The text answer: it adds price and size to each line
- **D.** The screen for this app: it is built with the app's private API

**11.** Every Monday, a startup's eval set runs against the live product with a made-up company. Last Monday 38 of 40 requests passed, and today 33. There was no release in between. In the five new misses, the model picked the right tool with the right input. All five start paid work, and the server refused it. Requests that only read still pass. What should the founder repair first? *Choose one.*

- **A.** The descriptions of the five tools
- **B.** The expected results of the five requests
- **C.** The last release, which goes back one version
- **D.** The account of the made-up company

### Answers

<details>
<summary>Open the answers only after you have answered all eleven</summary>

**1. B.** A Wednesday run finds a problem with a day left to repair it before Thursday's papers (constraint 2). Four or five runs cost 20 to 25 dollars, beside about 20 for the releases. (A) finds a change soonest, but it costs about 150 dollars a month (constraint 1). (C) finds a problem the morning after the trucks have left, and most of a week early for the next ones. (D) costs nothing more, but between two releases a changed model would go unseen until a grower needs papers. *Domain 4, Building Universal AI Applications (4.14 Production Readiness and Release Gates).* Re-read: [What you will build](#what-you-will-build)

**2. D.** That is where nearly all customers will press these buttons, and a small display is where a moved button is most easily lost. (A) is the right app but not the right device. A screen can fit a laptop and still hide a button on a phone. (B) is on the plan too, but few customers would notice a problem there. (C) covers at most three customers. It comes later in the plan. *Domain 4, Building Universal AI Applications (4.14 Production Readiness and Release Gates).* Re-read: [What you will build](#what-you-will-build)

**3. C.** The product does what the growers asked for in May. The expected result was written in April and is now out of date, so the founders accept the change and correct the set. (A) leaves a false alarm in the set, and the next real miss is then easier to overlook. (B) would remove something that customers asked for and got. (D) is the usual repair when a screen appears where nobody wants it. Here the growers want it. *Domain 4, Building Universal AI Applications (4.14 Production Readiness and Release Gates).* Re-read: [What you will learn](#what-you-will-learn)

**4. C.** Customs is the source of the weekly changes, and Rano hears them each Monday and notes the date. No printed list has them. (A) shows codes from earlier weeks, and the product itself wrote those papers. (B) is the usual primary source, and it would be right if the codes stood there. This list is up to three months old. (D) only proves that the product agrees with itself. *Domain 4, Building Universal AI Applications (4.14 Production Readiness and Release Gates).* Re-read: [Build it with Claude Code (or Codex)](#build-it-with-claude-code-or-codex)

**5. D.** Thirteen requests test one thing, and one of them is enough for it. The set stays at 40, and a run still costs 5 dollars. (A) leaves the growers' real requests untested for now, with no need. (B) is best when money allows it. A run would then cost 6.50, and eight runs a month cost 52 dollars (constraint 1). (C) fits the budget, but a model change between two releases would no longer be seen. *Domain 4, Building Universal AI Applications (4.14 Production Readiness and Release Gates).* Re-read: [What you will build](#what-you-will-build)

**6. A, D.** The set must sound like customers, and it must cover the act that reaches real people. (B) adds more requests in the founder's own words. They pass already, as the present ones do. (C) is useful in a load test. It says nothing about which tool the model picks. *Domain 4, Building Universal AI Applications (4.14 Production Readiness and Release Gates).* Re-read: [Key concepts](#key-concepts)

**7. B.** The matrix must say what works today and how that was tested. This line was never tested. (A) gives up three customers for whom the text answer still works. (C) may take weeks, and until then the matrix promises something that nobody has seen. (D) is a second screen to look after, built before anybody knows what is wrong. *Domain 4, Building Universal AI Applications (4.14 Production Readiness and Release Gates).* Re-read: [Key concepts](#key-concepts)

**8. D.** The repair passes the gate, and customers get right totals today. The new texts caused the drop. (A) swaps one fault for another: in ChatGPT, 13 more requests in 100 would go wrong. (B) moves the limit after the result, so the gate protects nobody. (C) is right when the parts can't be separated. Here customers would go on getting wrong totals with no need. *Domain 4, Building Universal AI Applications (4.14 Production Readiness and Release Gates).* Re-read: [Key concepts](#key-concepts)

**9. C.** The model did nothing wrong, so the test goes where the fault was. It runs in seconds at every change, and it checks the exact total. (A) is right when the model picks a wrong tool. Here it would cost model calls to test an addition. (B) can miss it, because a person has to think of three kinds each time. (D) makes the gate stricter about the choice of tools, and that was right. *Domain 4, Building Universal AI Applications (4.14 Production Readiness and Release Gates).* Re-read: [Key concepts](#key-concepts)

**10. B.** A fallback must let the customer finish the job, and nobody can choose from 300 lines. (A) makes each answer short, but the owner still reads ten pages. (C) helps to compare a few berths, but there are still 300 lines, and longer ones. (D) brings the plan back, but it is a second screen to look after, and only one app can use it. *Domain 4, Building Universal AI Applications (4.8 The Product as an MCP Connector).* Re-read: [Key concepts](#key-concepts)

**11. D.** The server lets this company read, and refuses its paid work. That points to what the account may do, for example a plan that has ended, and not to the tools. (A) is the usual first step after a drop, because an AI app may have changed its model. Here the right tools were picked. (B) would make a refusal the result that the test expects. (C) helps when a release caused the drop. There was none this week. *Domain 4, Building Universal AI Applications (4.14 Production Readiness and Release Gates).* Re-read: [Key concepts](#key-concepts)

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
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** this step's main decision is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the step's main decision is yours, made before your AI argued the other side
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-34-done` and pushed

## References

- [Claude API: MCP connector](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector)
- [MCP extensions client support](https://modelcontextprotocol.io/extensions/client-matrix)
- [Chapter 20. Interactive connectors](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/overview/)

---

← [Step 33: Security and Compliance as Product Work](../step-33-security-and-compliance-as-product/) · [Roadmap](../README.md#roadmap) · [Step 35: Production Ready](../step-35-production-ready/) →
