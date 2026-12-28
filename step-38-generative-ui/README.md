# Step 38: Generative UI: The Screen Your Customer Asks For

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts your next unfinished step by itself (or type `Teach me step 38` for this one) and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

In step 22 you built one screen for one moment. Now your customers ask for things you never designed a screen for: "show me how this month compares with last", "which suppliers cost us most this quarter?", "where is every close for my three shops?". Generative UI is the answer: the customer states an intent in plain language, and the model chooses and fills the right screen from parts you built and approved, with live data from your server, in Claude and ChatGPT. In this step you build a small library of approved screen parts (a status board, a comparison, a trend, a list to act on), a dashboard tool the model fills from them, and the rules that keep it safe: the model chooses the layout, never the data or the permissions.

> 🚀 **For your venture:** the owner of three shops asks Claude "how are my closes going?" and a status board appears with one row per shop. "Why is the Elm Street shop behind?" turns it into a list of that shop's open questions, each one a click from the step 22 review screen. Their accountant asks ChatGPT "compare fuel spend across my clients this quarter" and gets a comparison for the companies they serve, and only those.

> 🎓 **In a class?** This step is part of **class 23 of 31**, with step 39. Open the [class 23 workspace](../docs/classes/class-23.md) for the day's plan and prompts. In class: instructions 1 to 3. At home: instructions 4 to 8, the practice questions and `NOTES.md`. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

> ✨ **Your Universal AI Application:** this is the north star of your apps inside Claude and ChatGPT. The customer asks, and your product shows the right screen, while the standalone AI Worker keeps doing the work behind it. See [where this fits in the architecture](../docs/universal-ai-application.md#the-architecture).

**Time:** about 12 hours.

## Learn first

- [20.10 Should the AI design the screen?](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/screens-the-ai-designs/). Fixed screens, approved parts and open screens. This is the core of generative UI.
- [20.15 How do the pieces fit together?](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/how-the-pieces-fit/). Core MCP plus extensions as one connector, and the common mistakes.
- [20.7 What if the data holds page code?](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/untrusted-text-on-the-screen/). Text you didn't write, shown safely on a screen the model filled.
- [Lab 20b, a full interactive app](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/lab-review-workspace/). A worked example the size of this step.
- *Refresh:* [20.4 Who does a click act as?](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/who-a-click-acts-as/) and [20.5 Does hiding a tool protect it?](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/hidden-is-not-protected/). Still true on every screen the model chooses.

**Official docs:**

- [MCP Apps overview](https://modelcontextprotocol.io/extensions/apps/overview). The standard behind every screen.
- [MCP Apps: build an app](https://modelcontextprotocol.io/extensions/apps/build). Linking tools to screens, and how a screen talks to the host.
- [MCP Apps SDK (`@modelcontextprotocol/ext-apps`)](https://github.com/modelcontextprotocol/ext-apps). The standard API, in Claude and ChatGPT alike.
- [MCP extensions client support](https://modelcontextprotocol.io/extensions/client-matrix). What renders where.

**Optional viewing:**

- [Generative UI for any agent, anywhere: A2UI, AG-UI, MCP Apps, and more](https://www.youtube.com/watch?v=UsMDkEsR-ok) (Google Cloud Tech, a Google Cloud Next 2026 session; the speakers include Ido Salomon, a co-creator of MCP Apps). A tour of the ways an agent can put a screen in front of a user. Watch it for the MCP Apps part and for how the approaches compare. It also covers A2UI and AG-UI, which this academy leaves out on purpose: they rely on a chat front end built to render them, usually one you host yourself, while MCP Apps work inside the AI apps your customers already use, such as Claude and ChatGPT (see [the scope note in the Universal AI Application guide](../docs/universal-ai-application.md#honest-limits)). So the video changes nothing you build in this step.

## Why this step matters

A fixed set of screens answers the questions you thought of. Customers will ask many more, and each one you answer in their AI app is a reason to stay. Generative UI is how an AI-native product grows its surface without you building a dashboard per request, and it is where products built around intent pull ahead of products built around navigation. It is also where it is easiest to go wrong: a model that writes the screen can show the wrong data, run page code from a record, or offer a button the person may not press. The approved-parts pattern keeps the creativity in the layout and the rules on your server.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/diagram-generative-ui-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="../assets/diagram-generative-ui-light.png">
  <img src="../assets/diagram-generative-ui-light.png" alt="The customer states an intent, the model chooses a layout from approved parts and data queries on fixed lists, the server validates the layout and fetches every value as the signed-in person, and the screen appears in Claude or ChatGPT with a text answer behind it." width="100%">
</picture>

## Why this technology for a startup: generative UI with MCP Apps

- **What it is.** Screens chosen and filled by the model at run time, from parts you built and approved, rendered by the AI app through the standard MCP Apps API. The data comes from your tools, checked as the signed-in person.
- **Why a founder uses it.** One small library of parts answers hundreds of questions, in Claude and ChatGPT, without a dashboard project for each.
- **What it solves.** Fixed dashboards nobody opens; customers exporting data to a spreadsheet to see what they asked for.
- **Alternatives.** Fixed screens only (safe, but limited to what you foresaw), open screens the model writes from scratch (flexible, hard to make safe), or a separate analytics product (more to build and sell).

**In the Agent Factory Stack.** Only the standard MCP Apps API. Each part is a React component in one self-contained `ui://` bundle; the dashboard tool takes a layout of approved part names and data queries from a fixed list, and the server fetches every number itself as the signed-in person.

## What you will learn

- The three kinds of screens (fixed, approved parts, open) and when each is safe
- Build a library of approved screen parts with React and the MCP Apps SDK
- Let the model choose and arrange parts from an intent, while the server fetches the data
- Link a generated screen to the step 22 review screen and the step 23 long work
- Test a screen the model chose, for safety, isolation and payload size

## What you will build

In `venture/product/`:

- **A parts library** of four to six approved parts (for Ledger Desk: a status board, a comparison, a trend, a list to act on, a single figure with its source), each a React component with a typed input, following the host's theme.
- **A `show_dashboard` tool** whose input is a layout of approved part names, each with a data query chosen from a fixed list (an enum, not free text), described so the model picks parts well. The server validates the layout, fetches every value itself with the tenant module and role contract, and returns the screen with a complete text answer behind it.
- **Links between screens:** an item on a list opens the step 22 review screen; a long job on a status board shows its step 23 task status.
- **The status screen** from your step 22 design, now built from the same parts.
- `evals/intents.jsonl`: twenty customer intents with the parts that should appear, run through the model with your tools by Promptfoo and scored with code assertions on the parts chosen.
- Tests and screenshots `claude.png`, `chatgpt.png` and `text.png`.

## Key concepts

- **Generative UI**: Interfaces chosen and filled by the model at run time, around what the user asked for.
- **Approved parts**: Screen components you built and tested, the only ones the model may use.
- **Layout**: The model's choice of parts and order; never the data or the permissions.
- **Data query from a fixed list**: The model names which data a part shows; the server decides how and for whom to fetch it.
- **Intent eval**: A test of whether the model picks the right parts for a request.

## Outline

1. Screens built around intent
2. Fixed, approved parts or open?
3. The parts library
4. The dashboard tool
5. The server fetches the data
6. Linking screens and long work
7. Safety, isolation and size
8. Does the model pick the right parts?

## Prerequisites

- [Step 37](../step-37-get-paid/)
- Your step 22 review screen and step 23 long work

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** Collect real requests from your customers first: the parts library should answer what they ask, not what looks good.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks which customer questions your fixed screens leave unanswered. As your **developer**, it builds the parts library, the dashboard tool and the intent eval. As your **domain expert**, it says which views a professional in your field really uses to decide. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 38, and write your "Done when" sentence at the top of `step-38-generative-ui/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-38-generative-ui/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Choose the parts from real requests.** List in `venture/product/docs/parts.md` the questions your pilot customers asked that no screen answered (from your step 26 feedback and connector logs), the four to six parts that would answer most of them, and the fixed list of data queries each part may show. Then:

```text
Read book lesson 20.10 and my docs/parts.md. Which of my customers' questions do these parts answer, which do they miss, and is any part really an open screen in disguise? Check my fixed list of data queries for each part: which are missing, and which are too broad. Answer as a table; don't edit the file.
```

**3. Tests first.**

```text
Read book lessons 20.4, 20.5, 20.7 and 20.15. Write failing tests in venture/product/test/dashboard/: show_dashboard refuses any part or data query not on the approved lists; every value is fetched by the server as the signed-in person, never taken from the model's input; a record containing HTML or script is shown as text; a user of company A asking for a comparison never sees company B's figures, and an accountant sees only the companies they serve; a click on a list item is a checked tool call; the payload stays within budget; every screen has a complete text answer; every part works with the keyboard alone, with visible focus that moves sensibly, has screen-reader labels and roles, announces changes, keeps confirmations reachable and clear, and renders at a phone's width. Show me them failing.
```

**4. Build the parts and the dashboard tool.**

```text
Read the MCP Apps overview, the build guide and the ext-apps README, and the build-mcp-app skill if it's available. Build the parts from docs/parts.md as React components in one self-contained ui:// bundle, and a show_dashboard tool that takes a layout of approved parts and data queries from fixed enums, validates it, fetches every value with the tenant module and role contract, and returns the screen with a text answer. Rebuild the status screen from the same parts, link list items to the step 22 review screen and show step 23 task status. Use only the standard MCP Apps API. Run the tests after each part.
```

**5. Measure the intents.**

```text
Write evals/intents.jsonl with twenty intents my customers might type (including three that need no screen), each with the parts that should appear, and add it to my Promptfoo eval set from step 34 so it runs through the model with my tools and scores the parts chosen with code assertions. Run it, and for every miss propose a change to a part's or the tool's description. I'll decide which to make.
```

**6. Try it in Claude and ChatGPT.** Deploy to staging, connect in Claude and ChatGPT as a made-up company, and ask five questions no fixed screen answers. Then do the same with screens off. Save `claude.png`, `chatgpt.png` and `text.png`, and add the intents to your step 34 eval set.

**7. Talk it through with your co-founder.** Question every part. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
Ask me ten questions a customer of mine might ask, and show me which parts you would choose for each. Then tell me which part is never chosen and should go, and which question needs a part we don't have. Challenge any screen that is there only because it looks good. Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md.
```

**8. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let Claude improve the work in rounds. Then, in GitHub Desktop, read the whole diff (no secrets, no personal details, no customer data), commit it as `step-38: <what you did>`, tag it `step-38-done` in **History**, and click **Push origin**.

## Testing targets

- The dashboard tests pass, including the approved-list, injection and cross-tenant tests
- The intent eval scores at least 17 of 20, with every miss explained
- The same questions answered on screens in Claude and ChatGPT, and by text alone

## Practice questions

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-38.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Eleven questions written like the exam's, each at another startup's moment of decision. The first five are on one shared case: read the case, and look for the fact or the constraint that decides each question. The other six stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 38` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: Questions from fourteen workshops

> Zerbia, in Fes, sells a connector to 14 cooperatives that weave carpets. Their managers ask in an AI app. When they type, they look at the answer on their phone. When they speak, they are weaving, and the app reads the answer aloud. The connector gets a mark with each request, "typed" or "spoken".
>
> The model builds screens from four approved parts: a board, a list, a trend and a comparison. The fixed list of data has five queries: orders by status, orders by country, open orders by weaver and date, sales by month and stock by type.
>
> Every Monday, the 14 managers hold a call. Each has the same five figures on the phone, and one of them says "now the third", and everyone looks.
>
> About one request in fifty is in Arabic, and the rest are in French. The text answer is right even when the model picks a wrong part.
>
> **Constraints**
>
> 1. A new part must be built, and tested in both languages and in each AI app. That takes two weeks.
> 2. This year, one manager has asked for maps, three times. Nobody else has.

**1.** This note comes from the connector's log.

```text
request    which orders are late, and who is weaving them?
part       list
data       orders by status
next       "yes, but who is weaving them?"
seen       31 times in 60 days, 11 cooperatives
```

What should the founders do? *Choose one.*

- **A.** Let the model ask for any field it needs
- **B.** Describe the queries on the fixed list more clearly
- **C.** Add a data query that includes the weaver
- **D.** Build a part that shows weavers at work

**2.** What should the connector offer for the Monday call? *Choose one.*

- **A.** A new part of its own for each of the figures
- **B.** A screen that the model lays out from the parts
- **C.** One fixed screen that the founders built
- **D.** A text with the five figures, without a screen

**3.** The founders add a request from the log to the intent eval, with its mark "typed": "What do we have in stock?" What should be the expected result? *Choose one.*

- **A.** The comparison, with last month's stock
- **B.** The board, with the stock of every type
- **C.** No part, only a few plain sentences
- **D.** The list, with every carpet and its type

**4.** The intent eval has 20 requests, 16 in French and 4 in Arabic. The target is 17, and the new version gets 18. Both misses are in Arabic. What should happen next? *Choose one.*

- **A.** Hold it, and build the four parts once more
- **B.** Release it, and ask for requests in French
- **C.** Release it, and note the two misses for repair
- **D.** Hold it, and test many more Arabic requests

**5.** A manager types: "Show me on a map where our carpets went." What should this manager get? *Choose one.*

- **A.** A note that maps aren't supported
- **B.** A map drawn by the model this once
- **C.** A list of the orders by country
- **D.** A map part, once it is ready

#### Single questions

**6.** A startup in Oaxaca shows orders to florists. Buyers write a note with each order. In a test, one note held a piece of page code, and the screen ran it. In another test, the model asked for a part called "web page", which nobody had built, and the tool tried to show it. Which TWO changes close these two holes? *Choose two.*

- **A.** Each part shows a note as plain text, whatever is in it
- **B.** The model reads each note first, and takes out any code
- **C.** A second model looks at each screen before it is shown
- **D.** The tool refuses every part that isn't on its list

**7.** A startup's dashboard shows spending by branch. A branch manager may see only their own branch, and the owner may see all. The server returns every branch of the company, and the screen hides the rows that a manager may not see. What should the founder change? *Choose one.*

- **A.** The model is told to leave out the other branches
- **B.** The text answer hides the same rows as the screen
- **C.** Managers get a part of their own, with only one row
- **D.** The server returns only the rows that this person may see

**8.** A startup's dashboard had four approved parts, and its intent eval scored 18 of 20. Then the founder added a fifth part, "history". It shows nearly the same as the part "trend", and no customer had asked for it. Now the eval scores 13. In all five new misses, the model took one of these two parts for the other. What should the founder do? *Choose one.*

- **A.** Accept either of the two parts in the eval
- **B.** Add a sixth part for the unclear requests
- **C.** Lower the target until the model has got used to it
- **D.** Take the new part out again

**9.** A bookkeeper looks after three cafes in Ghent. Two belong to one company, and the third to another. The bookkeeper has a role in both companies, and is signed in to the first one. In the AI app they ask: "Compare my three cafes." What should the dashboard show? *Choose one.*

- **A.** All three cafes, since the bookkeeper has a role in both companies
- **B.** The two cafes of this company, and nothing about the third
- **C.** No cafe, until the bookkeeper has asked again for one company
- **D.** The two cafes, and a line that the third isn't included

**10.** The owner of a museum shop in Delft asks: "What hasn't sold this year?" The answer is 1,900 items of 12 types. The owner always decides for a whole type, for example to sell all old calendars at half price. The approved parts are a board, a list and a trend. An AI app shows only a small amount of data well. What should the dashboard show? *Choose one.*

- **A.** A list with all 1,900 items, to scroll through
- **B.** A board with the types, and a list for the type that is opened
- **C.** A list with the first 50 items by name, and a button for the next 50
- **D.** A list with the 20 items that cost the shop the most

**11.** A generated dashboard lists 30 overdue invoices. The customer wants to approve reminders from it. The product already has a review screen, which shows the text of one reminder. It records who approved it, and the server checks this person's right. Some clients need a softer text. What should the founder build? *Choose one.*

- **A.** A link from each row to the review screen
- **B.** A button on each row, which sends the reminder at once
- **C.** A button above the list, which lets the model send all 30
- **D.** A copy of the review screen as a new part of the dashboard

### Answers

<details>
<summary>Open the answers only after you have answered all eleven</summary>

**1. B.** The fixed list already has the open orders by weaver. The model picked another query 31 times, so it can't tell from the descriptions which one fits. (A) would answer this one, but then the model decides which data leaves the database. (C) is right when no query on the list has the data. This one would double a query that exists, and make the choice harder. (D) takes two weeks, and the list part already fits the question. *Domain 4, Building Universal AI Applications (4.9 MCP Apps and Generative UI).* Re-read: [Key concepts](#key-concepts)

**2. C.** "Now the third" works only if all 14 phones show the same order. A layout that the model chooses can differ from phone to phone. (A) takes many weeks, and the order on the screen would still be the model's choice. (B) is the strength of generative UI when questions differ. Here the question is the same each week, and so must the layout be. (D) is written by the model each time, so the managers would look for the third figure in different places. *Domain 4, Building Universal AI Applications (4.9 MCP Apps and Generative UI).* Re-read: [Why this technology for a startup: generative UI with MCP Apps](#why-this-technology-for-a-startup-generative-ui-with-mcp-apps)

**3. B.** A manager who types is looking at the phone, and the fixed list has a query for the stock by type. The board shows all types at once. (A) adds something that the manager didn't ask for. (C) is right when the request is spoken. Then the manager is weaving, and the app reads the answer aloud. (D) asks for data that no query on the fixed list has. *Domain 4, Building Universal AI Applications (4.9 MCP Apps and Generative UI).* Re-read: [Build it with Claude Code (or Codex)](#build-it-with-claude-code-or-codex)

**4. C.** The score is above the target, and the set has far more Arabic than the real requests. A miss touches about one request in a hundred, and its text answer is still right. The two misses are written down for repair. (A) takes weeks, and nothing shows that the parts are wrong. The model picked the wrong ones. (B) moves the problem to the customers, who should ask in their own words. (D) is right when many managers write Arabic. Here every manager would wait for a repair that few of them need. *Domain 4, Building Universal AI Applications (4.9 MCP Apps and Generative UI).* Re-read: [Build it with Claude Code (or Codex)](#build-it-with-claude-code-or-codex)

**5. C.** The part and the data for it exist, and they answer where the carpets went. One manager's wish doesn't pay for two weeks of work (constraints 1 and 2). (A) is true, but it leaves a question open that the connector can answer. (B) is an open screen that nobody has tested, and it may put carpets in the wrong place. (D) is right when many customers ask for something that no part can show. So far it is one of 14. *Domain 4, Building Universal AI Applications (4.9 MCP Apps and Generative UI).* Re-read: [Build it with Claude Code (or Codex)](#build-it-with-claude-code-or-codex)

**6. A, D.** Both rules are in the code, so they hold for each note and for each layout. (B) sounds careful, but a model can miss a piece of code, or follow what is written in it. (C) comes late and can be wrong too. It is useful for judging the layout, not for keeping code out. *Domain 4, Building Universal AI Applications (4.9 MCP Apps and Generative UI).* Re-read: [Key concepts](#key-concepts)

**7. D.** What is hidden on the screen has still been sent, and the AI app can read it. The server knows from the sign-in who is asking. (A) makes the model the guard, and it has already received the rows. (B) hides them in one more place, but they still leave the server. (C) changes what the screen can show, while the server goes on sending all branches. *Domain 4, Building Universal AI Applications (4.7 Multi-Tenant Data on Neon and Better Auth).* Re-read: [What you will build](#what-you-will-build)

**8. D.** The fifth part answers no new question, and it makes the choice harder. Without it the model picked well. (A) is right when both parts serve the customer equally and both are needed. Here nobody needs the second one. (B) gives the model one more similar choice. (C) moves the target after the result, and the model doesn't learn from being used. *Domain 4, Building Universal AI Applications (4.9 MCP Apps and Generative UI).* Re-read: [Build it with Claude Code (or Codex)](#build-it-with-claude-code-or-codex)

**9. D.** Each call works for the company of the sign-in, and the line keeps the bookkeeper from reading two cafes as three. (A) is what they want, and they may see each cafe. But one screen would then mix the data of two companies. (B) keeps the wall, but it lets an incomplete answer look complete. (C) is safe too, but it holds back an answer that the server can give now. *Domain 4, Building Universal AI Applications (4.9 MCP Apps and Generative UI).* Re-read: [Key concepts](#key-concepts)

**10. B.** The board fits the owner's decision, and the small list shows the items when they are needed. (A) is complete, but it is far too much for a chat screen. (C) keeps the screen small, and it is right when the owner decides item by item. Here the first 50 names say nothing about the types. (D) helps when a few dear items need a decision of their own. This owner decides on a whole type, and most of its items are missing. *Domain 4, Building Universal AI Applications (4.9 MCP Apps and Generative UI).* Re-read: [Build it with Claude Code (or Codex)](#build-it-with-claude-code-or-codex)

**11. A.** The person sees the text before it goes out, and every approval takes the one path that is already checked. (B) saves a click, but nobody sees the text, and some clients need another one. (C) lets the model decide for 30 real people. (D) shows the text too, but there are then two screens with the same checks to repair and test. *Domain 4, Building Universal AI Applications (4.9 MCP Apps and Generative UI).* Re-read: [What you will build](#what-you-will-build)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-38-generative-ui/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] A library of approved parts and a `show_dashboard` tool built with the standard MCP Apps API, working in Claude and ChatGPT (`claude.png`, `chatgpt.png`)
- [ ] The model chooses only approved parts and data queries; the server fetches every value as the signed-in person, with tests
- [ ] Every screen has a complete text answer (`text.png`), customer data is never run as page code, and payloads stay within budget
- [ ] Every part passes the accessibility tests (keyboard only, focus, screen-reader labels, announced changes, accessible confirmations) and renders at a phone's width
- [ ] Screens link to the step 22 review screen and show step 23 task status
- [ ] The intent eval of twenty requests, with its score in `NOTES.md`, and its intents added to the step 34 eval set
- [ ] Tenant isolation: a comparison or status board never shows another company's figures, with a test
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** this step's main decision is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the step's main decision is yours, made before your AI argued the other side
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-38-done` and pushed

## References

- [Chapter 20. Interactive connectors](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/overview/)
- [MCP Apps overview](https://modelcontextprotocol.io/extensions/apps/overview)
- [MCP Apps SDK](https://github.com/modelcontextprotocol/ext-apps)

---

← [Step 37: Get Paid](../step-37-get-paid/) · [Roadmap](../README.md#roadmap) · [Step 39: Skills over MCP](../step-39-skills-over-mcp/) →
