# Step 22: Your First MCP App: Approve in the Chat

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts your next unfinished step by itself (or type `Teach me step 22` for this one) and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

Your connector can answer in words. Now it gets a screen. MCP Apps let a tool return its own interactive screen, which Claude and ChatGPT render inside the conversation from your server through one standard API. In this step, still in the MVP, you build the one screen your first users will touch most: the review screen, where a customer accepts or corrects the worker's work and approves it. Every screen has a text answer behind it for apps that show none, every click is a tool call checked on your server as the signed-in person, customer data is never run as page code, the screen follows the host's theme, and its payload stays small.

> 🚀 **For your venture:** the owner asks Claude "What do you need from me for October?" and a screen appears in the chat with the month's open questions, each with the worker's suggested answer to accept or change. Their accountant opens the same close in ChatGPT and approves it. Neither left their AI app, and neither learned a new website.

> 🎓 **In a class?** This step is part of **class 14 of 31**, with step 23. Open the [class 14 workspace](../docs/classes/class-14.md) for the day's plan and prompts. In class: instructions 1 to 3. At home: instructions 4 to 7, the practice questions and `NOTES.md`. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

> ✨ **Your Universal AI Application:** this is where your product becomes an interactive app inside Claude and ChatGPT, not only a connector that talks. The standalone AI Worker from step 18 does the work; this screen is where your customer approves it. See [where this fits in the architecture](../docs/universal-ai-application.md#the-architecture).

**Time:** about 10 hours.

## Learn first

- [Chapter 20. Interactive connectors](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/overview/), above all [20.2 When does a screen beat text?](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/when-a-screen-beats-text/), [20.3 How does a tool get a screen?](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/how-an-mcp-app-works/), [20.4 Who does a click act as?](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/who-a-click-acts-as/), [20.5 Does hiding a tool protect it?](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/hidden-is-not-protected/), [20.6 What can the page reach?](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/the-sandbox/) and [20.9 What if the AI app shows no screens?](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/a-text-answer-behind-every-screen/).
- [MCP Apps field guide F1, Testing a page](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/field-guide-mcp-apps/#f1-testing-a-page). How to test a screen before a customer sees it.
- [How it works on Claude and on OpenAI](https://agentfactory.panaversity.org/from-skills-to-income/how-it-works-on-claude-and-openai/). The same app in both.

**Official docs:**

- [MCP Apps overview](https://modelcontextprotocol.io/extensions/apps/overview). How a tool declares a screen, and how the host renders it.
- [MCP Apps: build an app](https://modelcontextprotocol.io/extensions/apps/build). Linking a tool to its screen, and how the screen talks to the host.
- [MCP Apps SDK (`@modelcontextprotocol/ext-apps`)](https://github.com/modelcontextprotocol/ext-apps). The standard API you use, in Claude and ChatGPT alike.
- [MCP extensions client support](https://modelcontextprotocol.io/extensions/client-matrix). Which AI apps show screens today.

## Why this step matters

Approval is the moment your business is paid for: the customer accepts the work, and you can charge for it. In text, a review of twenty items is slow and easy to get wrong. On a screen inside the chat it takes a glance and a click, in the AI app the customer already uses. Building it now, before your first users (step 26), means your pilot measures the product customers will really use, and your security review (step 24) covers the screen too. A screen is also a new door: a click must be checked as carefully as any API call, and a hidden button is not a locked one.

## Why this technology for a startup: MCP Apps

- **What it is.** An MCP extension that lets a tool return an interactive screen (HTML, built here with React) that the AI app renders in a sandbox inside the conversation. The screen calls your server's tools through the host, as the signed-in person.
- **Why a founder uses it.** Your product's key moments (review, approve, check status) happen where your customers already are, in Claude and ChatGPT, without you building and marketing a separate web app.
- **What it solves.** Long text exchanges for work that needs a glance and a click; customers leaving the chat to approve something; one integration per AI app.
- **Alternatives.** Text only (works everywhere, slow for reviews), a link out to your own web app (more to build, breaks the flow), or a vendor-only app format (one channel, their rules).

**In the Agent Factory Stack.** Only the standard MCP Apps API (`@modelcontextprotocol/ext-apps`), so the same screen works in Claude and ChatGPT. Never client-specific APIs. Screens are React, bundled into self-contained `ui://` resources served by the same Worker as `/mcp`.

## What you will learn

- When a screen beats text, and when it doesn't
- How a tool gets a screen, and how the host renders it in a sandbox
- Build a review screen with React and the MCP Apps SDK
- Put a complete text answer behind every screen
- Check every click on the server as the signed-in person, and why hiding a tool doesn't protect it
- Keep customer data out of page code, follow the host's theme and keep payloads small

## What you will build

In `venture/product/`:

- **A review screen** on one tool (for Ledger Desk, `review_open_questions`): the items to review, each with the worker's suggestion and its reason, accept and correct controls, and a submit that calls a tool on your server. The person who may approve (for Ledger Desk, the accountant) sees an approve button; others don't, and the server refuses them anyway.
- **A half-finished review that survives:** the person's accepted and corrected items are kept as a draft in a Durable Object named from the verified company and person (`org:<orgId>:user:<userId>`), never from tool input, so they can close the chat and finish later, in Claude or in ChatGPT.
- **A text answer** behind the screen with the same content and the same actions by text, for apps that show no screens.
- **Every action is a tool call** checked on the server with the step 20 tenant module and role contract. Tools meant only for the screen are hidden from the model, and still checked.
- **Safe rendering:** customer data shown as text, never as HTML or script; the host's theme followed; the payload kept under a size you set and test.
- **One screen, two faces:** the same React review component also renders the page behind the worker's signed approval links from step 20, so a reviewer who gets a link by email sees the screen they know from the chat.
- A `build:screens` script that bundles the screen into a self-contained `ui://` resource, and screen tests that run in CI.
- Screenshots in your step folder: `claude.png` and `chatgpt.png` showing the review screen, and `text.png` showing the text answer.

## Key concepts

- **MCP App**: An interactive screen a tool returns, rendered by the AI app in a sandbox inside the conversation.
- **`ui://` resource**: The self-contained bundle (HTML, script and styles) your server serves for a screen.
- **Sandbox**: The isolated frame the screen runs in; it can reach your server only through the host.
- **Text answer**: The complete answer behind a screen, for apps and people that use text.
- **Hidden tool**: A tool meant only for a screen, not shown to the model; still checked on every call.
- **Payload budget**: The maximum size of the data a screen receives.

## Outline

1. When a screen beats text
2. How a tool gets a screen
3. The review screen
4. A text answer behind every screen
5. Who does a click act as?
6. Hidden is not protected
7. Theme, safety and size
8. Claude and ChatGPT

## Prerequisites

- [Step 21](../step-21-your-product-as-an-mcp-connector/)

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** Design the screen on paper first: what the person needs to see, and the one decision it helps them make.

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

**4. Build the screen.**

```text
Read the MCP Apps overview, the MCP Apps build guide and the @modelcontextprotocol/ext-apps README, and the build-mcp-app skill if it's available. Build the review screen from docs/screens.md as a React screen bundled into a self-contained ui:// resource on my existing tool, with a build:screens script, using only the standard MCP Apps API (no client-specific calls). Follow the host's theme, render customer data as text, and keep the payload within budget. Every action is a tool call to my server, checked with the tenant module and role contract. Run the tests after each part.
```

**5. Try it in Claude and ChatGPT.** Deploy to staging, open your connector in Claude and in ChatGPT, and review a made-up company's work on the screen. Then turn off screens (or use an app without them) and do the same review by text. Save `claude.png`, `chatgpt.png` and `text.png`.

**6. Talk it through with your co-founder.** Question the screen. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
Use our review screen as a busy customer would, and tell me where you would hesitate or click the wrong thing. Then ask me which decision the screen helps the customer make, and challenge anything on it that is there only because it looks good. Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md.
```

**7. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let Claude improve the work in rounds. Then, in GitHub Desktop, read the whole diff (no secrets, no personal details, no customer data), commit it as `step-22: <what you did>`, tag it `step-22-done` in **History**, and click **Push origin**.

## Testing targets

- The screen tests pass, including the hidden-tool, injection and payload tests
- The same review done on the screen in Claude and ChatGPT, and by text alone

## Practice questions

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-22.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Ten questions written like the exam's, each at another startup's moment of decision. The first five are on one shared case: read the case, and look for the fact or the constraint that decides each question. The other five stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 22` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: Forty labels every quarter

> Cap Rapi, a startup in Melaka, Malaysia, helps food makers order their labels. A food maker's buyers work with its connector in Claude and in ChatGPT.
>
> Once a quarter, a buyer goes through a list of the company's 40 labels. For each one, the worker suggests how many to order, and the buyer accepts or changes it on a review screen. This takes a few days, at the office in ChatGPT and at home in Claude. Buyers also say changes in the chat, such as "fifty boxes for number twelve".
>
> Two buyers check each list, one after the other. The second one must not see what the first one changed, so that both find mistakes. Then a manager compares both and approves the order. The manager works with email and a browser, and has no AI app.
>
> **Constraints**
>
> 1. Each buyer must see every line, also the lines that stay the same.
> 2. The screen may get 60 KB of data at a time. A line has 0.5 KB, and a label's picture has 30 KB.
> 3. Buyers have no right to approve an order. The manager learns that a list is finished only when a buyer says so.

**1.** Where should the manager approve the order? *Choose one.*

- **A.** On the review screen, from a signed link and a sign-in
- **B.** In a reply to an email that shows the whole order
- **C.** On the review screen in the chat, as the buyers do
- **D.** In a new web app, with its own pages for managers

**2.** Where should a half-finished check of the list be kept? *Choose one.*

- **A.** On the server, in one draft for each buyer
- **B.** In the chat, as a message with all the changes
- **C.** On the server, in one draft for each order
- **D.** In the screen itself, until all lines are done

**3.** The server gets a tool that changes the number on one line. Who should be offered this tool? *Choose one.*

- **A.** Neither, until the list is sent
- **B.** The model only, not the screen
- **C.** The screen only, not the model
- **D.** Both the model and the screen

**4.** What should the review screen get when it opens? *Choose one.*

- **A.** The lines with a new number, and the rest on request
- **B.** The first 10 lines with pictures, then the next 10
- **C.** All 40 lines, each of them with its small picture
- **D.** All 40 lines, and a picture when a line is opened

**5.** The second buyer has checked the last line. What should the screen offer at the end? *Choose one.*

- **A.** A button that hands the list to the manager
- **B.** No button, as the buyer's part is over
- **C.** An approve button that the server refuses
- **D.** A grey approve button, with the reason

#### Single questions

**6.** A review screen has the button "Next 20 lines". Its tool `next_lines` is hidden from the model. A tester calls the tool from a script, with their own valid sign-in, and gets lines of their own company. As a viewer, they may read these lines. The tool refuses lines of other companies. What should the team do? *Choose one.*

- **A.** Refuse each call that doesn't come from the screen
- **B.** Leave the tool as it is, and note the test
- **C.** Show the tool to the model, as it isn't secret
- **D.** Give the tool a long name that nobody can guess

**7.** A review screen shows a supplier's name taken from an invoice. One supplier's name contains HTML and script. Others have real names such as `Bolts <10 mm>`. What must the screen do? *Choose one.*

- **A.** Strip anything inside angle brackets from the name before it is shown
- **B.** Ask the model to rewrite the name in plain words before showing it
- **C.** Show customer data as text, and never run it as code in the page
- **D.** Show the name only after the reviewer clicks to reveal it

**8.** A price screen runs in the sandbox of the AI app, in Claude and in ChatGPT. It must show the customer's logo, which has 4 KB, and get new prices when the buyer clicks "Refresh". The logos and the prices are on the startup's server. Which TWO ways work in both apps? *Choose two.*

- **A.** The screen signs in to the startup's server by itself
- **B.** The tool sends the logo together with the screen's data
- **C.** The screen reads new prices from the other messages in the chat
- **D.** The screen calls a price tool through the AI app

**9.** A shop owner approves orders on a review screen. Of 30 owners, 22 use an AI app that shows screens, and 8 use one that shows only text. Exhibit: the last test before Monday's release.

| Check | Screen | Text answer |
| --- | --- | --- |
| All 12 order lines are there | Yes | Yes |
| The reason for each suggested number | Yes | No |
| The owner can approve | Yes | Yes |
| Dark theme followed | No | Does not apply |

There is time for one repair. Which one? *Choose one.*

- **A.** The dark theme, as most of the owners see the screen
- **B.** Approval by text, which should be removed for now
- **C.** The way to the screen, with a link for the 8 owners
- **D.** The reasons, which the text answer should give too

**10.** A connector for parcels has screens for most of its tools. The founder now plans one for `get_parcel`. People ask it, "Has parcel 812 left?", mostly on a phone, and need only yes or no and a date. What should the tool give back? *Choose one.*

- **A.** A small screen with the status, the date and a picture
- **B.** A link to the parcel's page on the startup's own site
- **C.** A screen with all open parcels, with number 812 marked
- **D.** A sentence with the answer and the date, and no screen

### Answers

<details>
<summary>Open the answers only after you have answered all ten</summary>

**1. A.** The manager has only email and a browser. The same screen can also open from a signed link and show both drafts. The sign-in proves who the manager is, and the server checks the role. (B) reaches the manager, but an email reply doesn't prove who approved, or what exactly. (C) is the best place for people who work in Claude or ChatGPT. The manager has neither. (D) would work, but it is a second product to build and to test. The parts of the review screen exist already. *Domain 4, Building Universal AI Applications (4.9 MCP Apps and Generative UI).* Re-read: [What you will build](#what-you-will-build)

**2. A.** A buyer goes on in another AI app, so the draft must be on the server. The two buyers must not see each other's changes, so each has their own. (B) stays in one AI app, and the buyer goes on in the other one at home. (C) is right when people fill in one list together. Here the second buyer would see what the first one changed. (D) is lost when the buyer closes the chat, and the work takes days. *Domain 4, Building Universal AI Applications (4.9 MCP Apps and Generative UI).* Re-read: [What you will build](#what-you-will-build)

**3. D.** Buyers click on the screen, and they also say changes in the chat. For a spoken change, the model has to be able to call the tool. (A) would save changes only at the end, but a check takes days and moves between two AI apps. (B) leaves the controls on the screen without a tool to call. (C) keeps the model's list of tools short, and it is right for a tool that only a button needs. Here a change in words would have no tool. *Domain 4, Building Universal AI Applications (4.9 MCP Apps and Generative UI).* Re-read: [Key concepts](#key-concepts)

**4. D.** Every line must be seen (constraint 1), and 40 lines have 20 KB. One picture more makes 50 KB, which is still inside the limit (constraint 2). (A) is the usual way to keep a screen small. Here a buyer could finish without ever seeing the lines that stay the same. (B) has 305 KB for each ten lines, about five times the limit. (C) has 20 KB of lines and 1,200 KB of pictures, far over the limit. *Domain 4, Building Universal AI Applications (4.9 MCP Apps and Generative UI).* Re-read: [What you will build](#what-you-will-build)

**5. A.** A buyer can't approve, but the manager hears about the list only from a buyer (constraint 3). So the screen must offer the hand-over. (B) is enough when the manager is told in another way. Here the finished list would lie there, and nobody would know. (C) invites a click that must fail. The server's check is needed, but it is no reason to show the button. (D) explains the rule, but the order still doesn't move on. *Domain 4, Building Universal AI Applications (4.9 MCP Apps and Generative UI).* Re-read: [What you will build](#what-you-will-build)

**6. B.** Hiding a tool only keeps it out of the model's list. The server checked the person, the company and the role, and gave the tester what they may read. (A) tries to protect lines that this person can see anyway, and a script can copy what a screen sends. (C) makes the model's list longer, though only a button needs this tool. (D) hides the tool a little better, but a name is no check. *Domain 4, Building Universal AI Applications (4.9 MCP Apps and Generative UI).* Re-read: [Key concepts](#key-concepts)

**7. C.** Customer data is never run as code in the screen. (A) stripping misses other forms of code and mangles real names; show data as text; (B) a model rewrite is not a reliable defence; (D) hiding it until a click still runs the code once it is shown. *Domain 5, Trust: Security, Compliance and Honest Evidence (5.1 Security Review and Threats).* Re-read: [Key concepts](#key-concepts)

**8. B, D.** A small logo fits into the data that the tool sends. For new prices, the screen asks the AI app, which calls the tool as the signed-in person. (A) needs a direct way out of the sandbox, and a second sign-in beside the one that the person has. (C) can't work, as the sandbox doesn't show the screen the rest of the chat. *Domain 4, Building Universal AI Applications (4.9 MCP Apps and Generative UI).* Re-read: [Key concepts](#key-concepts)

**9. D.** Eight owners could approve numbers without seeing why the worker suggests them. The text must be enough for the same decision. (A) reaches more owners, but a light screen still shows them everything. (B) is right if the text can't be repaired before Monday. There is time for one repair, and this one removes the need. (C) sends these owners out of their AI app for one missing column. *Domain 4, Building Universal AI Applications (4.9 MCP Apps and Generative UI).* Re-read: [Key concepts](#key-concepts)

**10. D.** One sentence answers the whole question, and it works in every app. (A) looks like the other tools, but it is slower to load and says nothing more. (B) is useful for a long history, and here it takes people out of the chat for one word. (C) is right when somebody compares many parcels. Here they asked about one. *Domain 4, Building Universal AI Applications (4.9 MCP Apps and Generative UI).* Re-read: [What you will learn](#what-you-will-learn)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-22-your-first-mcp-app/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] A review screen built with the standard MCP Apps API, working in Claude and ChatGPT (`claude.png`, `chatgpt.png`)
- [ ] The same review works by text alone (`text.png`), and the same React component renders the worker's signed approval-link page
- [ ] Every click is a tool call checked on the server; a hidden tool called directly is still refused for a person without the role, with a test
- [ ] Customer data is never run as page code, and the payload stays within budget, with tests
- [ ] Tenant isolation: a user of one company can't load another company's screen data, with a test
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** this step's main decision is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the step's main decision is yours, made before your AI argued the other side
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-22-done` and pushed

## References

- [Chapter 20. Interactive connectors](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/overview/)
- [MCP Apps overview](https://modelcontextprotocol.io/extensions/apps/overview)
- [MCP Apps SDK](https://github.com/modelcontextprotocol/ext-apps)

---

← [Step 21: Your Product as an MCP Connector](../step-21-your-product-as-an-mcp-connector/) · [Roadmap](../README.md#roadmap) · [Step 23: Long Work in the Chat: Tasks, Events and Confirmations](../step-23-long-work-in-the-chat/) →
