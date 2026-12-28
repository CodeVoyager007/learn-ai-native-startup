# Step 40: Plugins and the Directories

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts your next unfinished step by itself (or type `Teach me step 40` for this one) and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

Customers find tools for their AI apps in the apps' own directories. In this step you prepare four distinct deliverables, because they are related but not interchangeable: a versioned **plugin** (your skills, a few commands and your connector) for Claude apps that install plugins; a **Claude connector directory listing** for your remote MCP server; a **ChatGPT app submission** for the same server and its screens; and **direct installation** for customers who add your connector by its URL. You keep the paid check from step 37 on every connector call so the value stays on your server, and prepare the listing package for the Claude directory and the ChatGPT apps directory, meeting each one's rules on design, privacy and testing. Then you walk one customer company through setup, administrator approval and an update.

> 🚀 **For your venture:** an accountant searching the directory for "month-end close" finds Ledger Desk, adds it (the plugin in Claude, the app in ChatGPT, or the connector by its URL), signs in, and is asked to pay before their first close. The plugin is free to install; the work is what they pay for, on your server.

> 🎓 **In a class?** This step is part of **class 24 of 31**, with step 41. Open the [class 24 workspace](../docs/classes/class-24.md) for the day's plan and prompts. In class: instructions 1 and 2 (first meeting). At home: instructions 3 to 7, the practice questions and `NOTES.md`. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

> ✨ **Your Universal AI Application:** here you distribute what you built: the connector and apps listed in the Claude and ChatGPT directories, packaged as a plugin, with your standalone AI Worker still doing the paid work on your server. See [where this fits in the architecture](../docs/universal-ai-application.md#the-architecture).

**Time:** about 10 hours, plus the directories' review time.

## Learn first

- [16.5 What a plugin bundles](https://agentfactory.panaversity.org/building-ai-workers/skills-and-plugins/what-a-plugin-bundles/), [16.6 Shipping a version](https://agentfactory.panaversity.org/building-ai-workers/skills-and-plugins/shipping-a-version/) and [16.7 One skill, three bundles](https://agentfactory.panaversity.org/building-ai-workers/skills-and-plugins/one-skill-three-bundles/). What goes in a plugin, and how to version it.
- [17.9 How do you charge for a connector?](https://agentfactory.panaversity.org/building-ai-workers/connectors-and-mcp/charging-for-a-connector/).
- [From Skills to Income](https://agentfactory.panaversity.org/from-skills-to-income/overview/), with its pages [Two ways customers use your product](https://agentfactory.panaversity.org/from-skills-to-income/two-ways-customers-use-your-product/), [Why the value stays on your server](https://agentfactory.panaversity.org/from-skills-to-income/why-the-value-stays-on-your-server/) and [How it works on Claude and on OpenAI](https://agentfactory.panaversity.org/from-skills-to-income/how-it-works-on-claude-and-openai/). The four things you can build and sell, and why a plugin is a free door to paid work.

**Official docs:**

- [Claude Code plugins](https://code.claude.com/docs/en/plugins). The plugin format: skills, commands, agents and MCP servers in one package.
- [Anthropic: connectors directory](https://support.claude.com/en/articles/11596036-anthropic-connectors-directory-faq) and the submission guide it links. How a connector is listed in Claude, and what Anthropic reviews.
- [OpenAI: Apps SDK, submitting your app](https://developers.openai.com/apps-sdk/deploy/submission). How an app is listed in ChatGPT, and OpenAI's rules.

Directory rules change often. Read the current submission guide of each directory before you prepare your package, and record the date you read it.

## Why this step matters

A directory listing is a channel: customers who already use Claude or ChatGPT find you while looking for the work you do. A plugin makes installing your product one step instead of five. But neither may give away what you sell: the paid check stays on your server, so the plugin is a free door to work customers pay for.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/diagram-distribution-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="../assets/diagram-distribution-light.png">
  <img src="../assets/diagram-distribution-light.png" alt="One product core with the paid check on the server reaches customers through four different deliverables: a plugin, a Claude connector directory listing, a ChatGPT app submission and direct installation by URL. Each has its own rules and review. Free door, paid work." width="100%">
</picture>

## Why this technology for a startup: plugins and directories

- **What it is.** A plugin bundles skills, commands, agents and MCP connectors into one versioned package a customer installs. A directory is an AI app's catalogue of reviewed connectors and apps.
- **Why a founder uses it.** One install gives a customer your whole product; a listing puts you where buyers look.
- **What it solves.** Setup that takes a customer an afternoon; being invisible to buyers who search inside their AI app.
- **Alternatives.** Sending setup instructions by email (works for five customers, not fifty), or no listing (you rely on your own channels only).

## What you will learn

- Package skills, commands and a connector as a versioned plugin
- Keep the paid value on your server
- Prepare a listing package that meets each directory's rules on design, privacy and testing
- Take a customer through setup, administrator approval and an update

## What you will build

- `venture/plugin/`: a plugin with your shared skill, two or three commands for your customers' common requests (for Ledger Desk, `/close-status` and `/open-questions`), and your connector, with a version number and a changelog.
- The paid check from step 37 on every connector call, unchanged: the plugin itself carries no paid content.
- **Four host-specific deliverables**, listed in `venture/docs/distribution.md`: what each one ships (the plugin; the connector listing; the ChatGPT app submission; direct installation by URL), which customers it reaches, its own rules and review, and what it does not include. Never assume one package serves every host.
- `venture/docs/listing/`: for each directory, the listing text, screenshots, the privacy and data-use statements (from your step 33 documents), the test account and test steps the reviewers will use (a made-up company, never a customer's), and a checklist of that directory's current rules, with the date you read them.
- `venture/docs/customer-setup.md`: how one customer company installs your product on its host (the plugin, the ChatGPT app or the connector by URL), how its administrator approves it for their organization, and how an update reaches them; walked through with one pilot customer or a made-up company.

**If your customers use neither Claude nor ChatGPT**, you still build and test the plugin, and you may skip the directory submission, with the reason in `NOTES.md`.

## Key concepts

- **Plugin**: A versioned package of skills, commands, agents and connectors.
- **Directory**: An AI app's catalogue of reviewed connectors and apps.
- **Listing package**: Everything a directory's reviewers need: text, screenshots, privacy statements, a test account and test steps.
- **Free door, paid work**: The plugin is free to install; the work behind it is paid for on your server.

## Outline

1. What a plugin bundles
2. Your plugin, versioned
3. The value stays on your server
4. Each directory's rules
5. The listing package
6. One customer: setup, approval, update

## Prerequisites

- [Step 39](../step-39-skills-over-mcp/)

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** Submitting to a directory is outward-facing: you do it yourself, after review.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks what a stranger needs to trust your listing. As your **developer**, it builds the plugin and the listing packages. As your **domain expert**, it writes listing examples in the words people in the field use. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 40, and write your "Done when" sentence at the top of `step-40-plugins-and-the-directories/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-40-plugins-and-the-directories/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Build the plugin.**

```text
Read the Claude Code plugins docs and book lessons 16.5 to 16.7. Package venture/plugin/ with my shared skill, two or three commands for my customers' most common requests, and my production connector, with a version number and a CHANGELOG. Make sure it carries no paid content: every paid action goes through the connector and its server-side paid check. Show me how to install it locally and test each command against staging with a made-up company.
```

**3. Check the paid path.**

```text
Write a test that installing the plugin and calling every command and tool as an unpaid made-up company does no paid work and returns a link to my plans page (never to a checkout, which the ChatGPT directory doesn't allow), and that the same calls as a paid company work. Check that nothing in the plugin's files would let someone do the paid work without the connector.
```

**4. Prepare the listing packages.** Read each directory's current submission guide yourself first.

```text
Here are the current submission rules I read today for the Claude directory and the ChatGPT apps directory: [paste the key rules]. For each, draft venture/docs/listing/<directory>/: the listing text, the list of screenshots to take, privacy and data-use statements from venture/docs/security/, a test account for a made-up company with test steps, and a checklist of every rule with where my product meets it. Mark any rule I don't meet yet.
```

**5. One customer, end to end.**

```text
Draft venture/docs/customer-setup.md: how a customer company installs the plugin, how its administrator approves it for the organization, how its people connect, and how an update reaches them. I'll walk through it with one customer or a made-up company and tell you where it broke.
```

Submit to each directory yourself, if your customers use it. Record the submission dates and the outcome in `NOTES.md`.

**6. Talk it through with your co-founder.** Read your listing as a stranger. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
Read our directory listing as a sceptical customer comparing three similar plugins. Tell me why you would skip ours, and the one change to the listing or the first-run experience that would make you try it. Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md.
```

**7. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let Claude improve the work in rounds. Then, in GitHub Desktop, read the whole diff (no secrets, no personal details, no customer data), commit it as `step-40: <what you did>`, tag it `step-40-done` in **History**, and click **Push origin**.

## Testing targets

- The plugin installs and its commands work against staging
- An unpaid company gets no paid work through any part of the plugin

## Practice questions

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-40.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Eleven questions written like the exam's, each at another startup's moment of decision. The first five are on one shared case: read the case, and look for the fact or the constraint that decides each question. The other six stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 40` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: Before the summer fairs

> Quillay Permits, in Curico, prepares the permit files for street fairs. Amparo built it as a connector on its own server. Renato, a former city clerk, approves each file by hand, usually within a day. The person responsible for a fair can be changed only by Renato, after a phone call.
>
> Four fair organizers use Quillay in Claude, through a plugin that they installed themselves. Now the Los Boldos association has signed a contract. Its nine local offices work in ChatGPT, in one workspace of the association. Its administrator adds and updates every tool there, and follows a checklist that Quillay has never seen.
>
> Amparo also prepares a listing for the ChatGPT directory, for organizers who haven't heard of Quillay.
>
> **Constraints**
>
> 1. The nine offices start work on 20 November, in two weeks. The directory doesn't say how long a review takes.
> 2. The directory's rules, read this week: an app may link to a page that describes its plans, but not to a payment page.
> 3. The same rules: the reviewers' test account must show every function in the listing at once, with no waiting.

**1.** How should the clerks in the nine offices get Quillay? *Choose one.*

- **A.** By the connector's URL, added to their workspace
- **B.** As the plugin that the four organizers use
- **C.** From the directory, when the listing is approved
- **D.** On Quillay's website, with a login for each clerk

**2.** An organizer without a plan asks for a new permit file. The same answer has to work in both AI apps. What should the connector return? *Choose one.*

- **A.** The first half of the file, and a note about plans
- **B.** A short message, with a link to the page about plans
- **C.** A screen in the chat, where the organizer pays by card
- **D.** A short message, with a link to the payment page

**3.** Amparo adds two commands to the organizers' plugin.

```text
The four organizers' requests last month

| Request | Times |
| --- | --- |
| What is missing from my file? | 212 |
| Change the responsible person | 148 |
| Where is my file now? | 131 |
| Explain a city's rule to me | 37 |
```

Which two should they be? *Choose two.*

- **A.** A command that explains a city's rules
- **B.** A command that changes who is responsible
- **C.** A command that lists what a file still lacks
- **D.** A command that shows where a file is now

**4.** What should the test account for the directory's reviewers contain? *Choose one.*

- **A.** A made-up organizer with a plan, and one file that Renato has approved
- **B.** A made-up organizer without a plan, so that reviewers see the paid check
- **C.** A real organizer's files from last season, with all the names taken out
- **D.** A made-up organizer with a plan, and no files, so that reviewers start one

**5.** Before 20 November, Amparo has time for one full trial of setup and update. With whom should they do it? *Choose one.*

- **A.** With one of the organizers who know the product
- **B.** With a clerk from the busiest of the nine offices
- **C.** With the association's administrator, in its workspace
- **D.** With a made-up company, in a workspace of Quillay's own

#### Single questions

**6.** A startup in Pune sells a tax tool to accountants. Nine of ten customers come from one vendor's marketplace. Its contract says that the startup may not sell directly to a customer from the marketplace for twelve months. The founder worries about this dependence. What should they do first? *Choose one.*

- **A.** Ask marketplace customers to sign now for a direct contract in a year
- **B.** Raise the price in the marketplace, so that new customers come directly
- **C.** Wait for twelve months, and then start with direct sales
- **D.** Sell directly to accountants who don't use this marketplace

**7.** A startup sells an ordering service to small pharmacies. In interviews with 45 of them, two used an AI app at work, and the others do everything on WhatsApp. The plugin is built and tested. The founder has one free week, and planned to prepare the submissions to both directories. What should the founder do? *Choose one.*

- **A.** Prepare both submissions, as a listing is one more channel
- **B.** Prepare one submission, for the directory with more users
- **C.** Leave the submissions for now, and write down the reason
- **D.** Ask the 43 pharmacies to install an AI app first

**8.** Exhibit: how the last three customers of a startup in Tartu set up its connector.

| Stage | Time | Help from the founder |
| --- | --- | --- |
| Add the connector | 4 minutes | None |
| Approval by the administrator | 3 to 8 days | Three questions by mail: what it reads, where that is stored, who sees it |
| First job | 20 minutes | None |
| Update | 2 minutes | None |

What should the founder change first? *Choose one.*

- **A.** The setup guide gets a page for administrators
- **B.** The first job gets a short film as a guide
- **C.** The connector is added with one click
- **D.** The administrator gets a reminder after two days

**9.** A startup sells through one vendor's marketplace and also directly. In January the founder wrote: "If the marketplace takes more than 30 percent, we move our effort to direct sales." In June the vendor raises its share from 15 to 25 percent. Each customer there still brings a good contribution. What should the founder do? *Choose one.*

- **A.** Move the effort to direct sales now, before the next rise
- **B.** Keep the plan, and count the new share in the price and the numbers
- **C.** Lower the limit to 20 percent, so that it fits what has happened
- **D.** Leave the marketplace in June, and invite its customers to sign up directly

**10.** A directory asks which companies get customers' data from a connector. The startup's server sends the text of each question to model provider A. It uses provider B only in its evals, with made-up companies. The AI app has a model of its own, which the customer uses under their own contract with the app's maker. Which providers should the startup's privacy statement name? *Choose one.*

- **A.** Provider A and provider B
- **B.** Provider A
- **C.** Provider A and the maker of the AI app
- **D.** No name, but a link to each provider's policy

**11.** A startup in Leeds has a plugin at 60 debt advice offices. Each office installs a new version when its administrator has time, often a month later. On 1 June the law changes how a late fee is worked out, and from that day every office must use the new way. Where should the rule for the fee be? *Choose one.*

- **A.** In the plugin's skill, in a new version that comes out in May
- **B.** In the text of the plugin's command, where everyone can read it
- **C.** On the server, in the tool that the plugin's command calls
- **D.** In the plugin and on the server, so that each one checks the other

### Answers

<details>
<summary>Open the answers only after you have answered all eleven</summary>

**1. A.** Los Boldos has already chosen Quillay and has to start in two weeks (constraint 1). Direct installation by URL needs no review and works in the AI app that the clerks use. (B) was made for Claude, and the clerks work in ChatGPT. No package serves every host. (C) is the way to buyers who search in their AI app. Los Boldos doesn't need to find Quillay, and the review may end after the work has started. (D) is right for people who don't use an AI app. These clerks would have to leave the app in which they work. *Domain 4, Building Universal AI Applications (4.1 The Universal AI Application).* Re-read: [What you will build](#what-you-will-build)

**2. B.** The server refuses the paid work and says why. The link goes to the page that the directory allows (constraint 2), so one message works everywhere. (A) gives away paid work. The check on the server must come before any of it. (C) brings card details into the chat. Payment belongs on Quillay's own site. (D) is the shortest way to a sale, and it is fine for customers who add the connector by its URL. The directory's rules forbid it. *Domain 4, Building Universal AI Applications (4.11 Search with pgvector, Skills over MCP and Distribution).* Re-read: [Learn first](#learn-first)

**3. C, D.** Commands are for common requests that the product can finish by itself. These two are asked often, and they only read an organizer's own file. (A) is safe and useful, but it is asked far less often. The organizers can still ask it in their own words. (B) would answer the second most common request, but only Renato may do this, after a call. The command could never finish the job. *Domain 4, Building Universal AI Applications (4.11 Search with pgvector, Skills over MCP and Distribution).* Re-read: [What you will build](#what-you-will-build)

**4. A.** A new file waits up to a day for Renato, and reviewers must see every function at once (constraint 3). A file that is already approved shows them the end of the work. (B) shows one refusal, and hides nearly everything that the listing describes. (C) uses customer data. The test account must be a made-up company, even when names are removed. (D) is a good test when the product finishes a file within minutes. Here the reviewers would wait for Renato. *Domain 4, Building Universal AI Applications (4.11 Search with pgvector, Skills over MCP and Distribution).* Re-read: [What you will build](#what-you-will-build)

**5. C.** The administrator adds and updates every tool for the nine offices, by a checklist that Quillay doesn't know. The trial must find what fails there. (A) is the friendliest choice. But the organizers installed a plugin in another app, and nobody had to approve it. (B) would show how the work feels, but a clerk can neither add the connector nor allow an update. (D) is a good trial when no customer is ready. It can't show what is on the association's checklist. *Domain 4, Building Universal AI Applications (4.11 Search with pgvector, Skills over MCP and Distribution).* Re-read: [What you will build](#what-you-will-build)

**6. D.** The contract covers only customers from the marketplace. Others can be won directly today, and the startup depends less on one vendor. (A) still sells directly to these customers within the twelve months. (B) weakens the only channel that works, before another one is tested. (C) keeps the contract, but it makes the startup depend on one vendor for a year longer than needed. *Domain 3, Market Entry and Defensibility (3.1 Market Entry with the PPP Strategy).* Re-read: [Key concepts](#key-concepts)

**7. C.** A directory helps when buyers look for tools in their AI app. These buyers aren't there, so the week is better spent on WhatsApp. (A) is right for a product whose customers work in Claude or ChatGPT. (B) costs less, but it reaches the same two pharmacies at best. (D) asks customers to change how they work, only to fit the startup's plan. *Domain 4, Building Universal AI Applications (4.11 Search with pgvector, Skills over MCP and Distribution).* Re-read: [What you will build](#what-you-will-build)

**8. A.** All three administrators waited for the same answers. On a page in the guide, they have them on the first day. (B) shortens a stage that every customer finishes without help. (C) saves minutes, while the approval takes days. (D) helps when an administrator has forgotten the request. These three were waiting for the founder's answers. *Domain 4, Building Universal AI Applications (4.11 Search with pgvector, Skills over MCP and Distribution).* Re-read: [What you will build](#what-you-will-build)

**9. B.** The limit was set with a cool head, and 25 percent is below it. The change still belongs in the numbers, and direct sales go on as before. (A) is right above 30 percent. Acting now follows the shock and not the plan. (C) changes the limit after the event, only to reach an answer. (D) puts customers at risk who still pay their way. *Domain 3, Market Entry and Defensibility (3.1 Market Entry with the PPP Strategy).* Re-read: [Key concepts](#key-concepts)

**10. B.** Only provider A gets customers' data from the startup. (A) sounds more open, but B never sees a customer's data, so the statement would be wrong. It is right on the day when B gets a real question. (C) names a company that gets the data from the customer, and not from the startup. (D) tells what each provider does in general, but not which of them gets this data. *Domain 4, Building Universal AI Applications (4.11 Search with pgvector, Skills over MCP and Distribution).* Re-read: [Key concepts](#key-concepts)

**11. C.** The server changes once, on 1 June, and all 60 offices have the new rule on that day. (A) is right for steps that change rarely and may arrive late. Here some offices would use the old fee for weeks. (B) has the same delay, because the command is a part of the plugin. (D) gives two answers in every office that hasn't updated yet. *Domain 4, Building Universal AI Applications (4.11 Search with pgvector, Skills over MCP and Distribution).* Re-read: [What you will build](#what-you-will-build)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-40-plugins-and-the-directories/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] `venture/docs/distribution.md` separates the four deliverables (plugin, Claude connector listing, ChatGPT app submission, direct installation by URL), each with its host's rules
- [ ] `venture/plugin/` packages your skills, commands and connector, with a version and a changelog
- [ ] The paid check stays on your server, with a test that an unpaid company gets no paid work
- [ ] A listing package for each directory, with its rules checked and dated
- [ ] `customer-setup.md` walked through with one customer or a made-up company
- [ ] Submitted to the directories your customers use, with dates in `NOTES.md`; or, if your customers use neither Claude nor ChatGPT, the plugin built and tested and the reason for skipping the submission in `NOTES.md`
- [ ] Tenant isolation: the reviewers' test account is a made-up company, and it can't see any real customer's data
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** this step's main decision is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the step's main decision is yours, made before your AI argued the other side
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-40-done` and pushed

## References

- [Claude Code plugins](https://code.claude.com/docs/en/plugins)
- [From Skills to Income](https://agentfactory.panaversity.org/from-skills-to-income/overview/)
- [16.5 What a plugin bundles](https://agentfactory.panaversity.org/building-ai-workers/skills-and-plugins/what-a-plugin-bundles/)

---

← [Step 39: Skills over MCP](../step-39-skills-over-mcp/) · [Roadmap](../README.md#roadmap) · [Step 41: A Repeatable Channel](../step-41-a-repeatable-channel/) →
