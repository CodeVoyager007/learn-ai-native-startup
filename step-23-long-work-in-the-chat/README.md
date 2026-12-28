# Step 23: Long Work in the Chat: Tasks, Events and Confirmations

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts your next unfinished step by itself (or type `Teach me step 23` for this one) and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

Real work takes longer than a chat reply. A month's close runs for minutes or days, waits for people, and sometimes needs a yes before it does something that can't be undone. In this step your connector handles that work the MCP way. **Tasks** let a customer start long work from Claude or ChatGPT, get a handle back at once, and check its status or collect the result later, while your step 19 Workflow does the work. **Events** let your server tell the customer's AI app when something happens, such as "the bank feed is in" or "the close is waiting for you". And **confirmations** (MCP elicitation) make every irreversible action ask the signed-in person first, with a plain fallback for apps that can't ask.

> 🚀 **For your venture:** the owner says to Claude "start October's close". Claude gets a task handle at once and says the worker is on it. An hour later an event says six questions are waiting, and the owner answers them on the step 22 screen. When the accountant says "approve the close" in ChatGPT, the connector asks "Approve October for Sample Hardware? This locks the month." before anything is locked.

> 🎓 **In a class?** This step is part of **class 14 of 31**, with step 22. Open the [class 14 workspace](../docs/classes/class-14.md) for the day's plan and prompts. In class: instructions 1 to 3. At home: instructions 4 to 7, the practice questions and `NOTES.md`. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

> ✨ **Your Universal AI Application:** the standalone AI Worker and the app inside Claude and ChatGPT are one product. Here the chat starts, follows and approves the work your worker does in the background. See [where this fits in the architecture](../docs/universal-ai-application.md#the-architecture).

> 🧪 **Client support:** Tasks and Events are MCP extensions that Claude and ChatGPT are still rolling out. Check the [client support matrix](https://modelcontextprotocol.io/extensions/client-matrix) and build the fallback in every case: a `get_job_status` tool for apps without Tasks, and status on the step 22 screen for apps without Events.

**Time:** about 10 hours.

## Learn first

> **Note:** the book covers Tasks in one section of lesson 20.14 and does not yet cover Events. Use the official docs below to fill the gaps.

- [20.1 What is an MCP extension?](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/what-an-mcp-extension-is/). How extensions are added, and how fallbacks work when an app doesn't support one.
- [20.14 How does a program sign in with no person?, section "What is the Tasks extension?"](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/machines-with-no-person/#what-is-the-tasks-extension). Task handles, `tasks/get` and `input_required`.
- [Field guide: change notifications](https://agentfactory.panaversity.org/building-ai-workers/connectors-and-mcp/field-guide-connectors/#change-notifications). How a server tells a client that something changed, the core mechanism Events builds on.
- *Refresh:* [17.7 What if a record tells the AI what to do?](https://agentfactory.panaversity.org/building-ai-workers/connectors-and-mcp/untrusted-output/). What a task result or event may and may not carry.

**Official docs:**

- [MCP: Tasks](https://modelcontextprotocol.io/extensions/tasks/overview). Task handles, `tasks/get` and the task lifecycle.
- [MCP: Events](https://modelcontextprotocol.io/extensions/events/overview). How clients subscribe and servers emit events.
- [MCP: Elicitation](https://modelcontextprotocol.io/specification/2026-07-28/client/elicitation). Asking the person for a confirmation or for input in the middle of a tool call.
- [Cloudflare Workflows](https://developers.cloudflare.com/workflows/). The engine behind each task, from step 19.

## Why this step matters

A product that can only answer quick questions in the chat is a demo. A product a customer can hand real work to, from the AI app they already use, is a business. Long work needs three things a single tool call can't give: a handle to come back to, a way to hear when the work needs you, and a firm "are you sure?" before anything irreversible. Get them wrong and the chat times out, the customer never learns the work is stuck, or a model approves a month nobody checked.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/diagram-long-work-in-the-chat-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="../assets/diagram-long-work-in-the-chat-light.png">
  <img src="../assets/diagram-long-work-in-the-chat-light.png" alt="A customer starts long work in Claude or ChatGPT, gets a task handle at once, the Workflow runs the worker, an Event says the work is waiting, a confirmation is asked before anything irreversible, and the result appears on a screen. Each extension has a fallback." width="100%">
</picture>

## Why this technology for a startup: Tasks, Events and elicitation

- **What it is.** Three standard MCP features. Tasks turn a tool call into a job with a handle and a status. Events let a server push a short notice to a subscribed client. Elicitation lets a tool pause and ask the person a question (a form for a confirmation, a link for anything sensitive).
- **Why a founder uses it.** Your worker's real jobs (a close, an import, a report) become things a customer starts, follows and approves without leaving Claude or ChatGPT.
- **What it solves.** Chat timeouts on long work; customers who never hear that the worker needs them; irreversible actions taken because a model said so.
- **Alternatives.** Email and links back to your own site (works, but pulls customers out of the chat), or polling tools only (works everywhere, and is the fallback you build anyway).

**In the Agent Factory Stack.** The connector stays stateless: each task is a step 19 Workflow run whose ID is the task handle, events go out through a Queue so no tool call waits on them, and a confirmation's `requestState` is sealed and bound to the company, person, tool, arguments and an expiry, so it can't be replayed by someone else.

## What you will learn

- Start long work as an MCP Task backed by a Cloudflare Workflow, and report its status and result
- Emit Events when work changes state or needs a person, with payloads that carry no customer data
- Confirm every irreversible action with elicitation, with a sealed `requestState` and a two-call fallback
- Re-check the person's current role before each consequential step of background work
- Build fallbacks for apps that don't support an extension yet

## What you will build

In `venture/product/`:

- **A task** on your longest tool (for Ledger Desk, `start_close`): it starts the step 19 Workflow with the tenant envelope (company, person, request ID), returns a task handle at once, and reports status and the result through `tasks/get`. A `get_job_status` tool gives the same answer to apps without Tasks.
- **Events** for the moments a customer cares about (for Ledger Desk, `close.waiting_for_you` and `close.ready_to_approve`), published through a Queue, scoped to the company, carrying IDs and a short summary, never record contents.
- **Confirmations** on every destructive or irreversible tool (for Ledger Desk, `approve_close`): elicitation in form mode with a plain question naming the company and the effect, a `requestState` sealed with an HMAC and bound to company, person, tool, arguments and an expiry, and a two-call fallback for apps without elicitation (the first call changes nothing and sends a confirmation code to the person by email, never through the model, and the second call must carry it).
- **Authority at run time:** before each consequential step, the Workflow re-checks the person's current membership and role, and stops with a clear reason if they were removed or demoted mid-run.
- Tests for all of it, and screenshots `claude.png` and `chatgpt.png` showing a task started and a confirmation asked.

## Key concepts

- **Task**: A tool call turned into a job with a handle, a status and a result to collect later.
- **Event**: A short notice a server sends a subscribed client when something happens.
- **Elicitation**: A tool pausing to ask the person for a confirmation or input.
- **Sealed `requestState`**: The confirmation's context, signed so it can't be changed or reused by someone else.
- **Two-call fallback**: A confirmation done in two tool calls for apps that can't ask.
- **Authority at run time**: Checking the person's rights when the action happens, not when the work started.

## Outline

1. Work longer than a reply
2. A task backed by a Workflow
3. Status, results and the fallback tool
4. Events that tell the customer
5. Are you sure? Confirmations with elicitation
6. Sealed state and the two-call fallback
7. Removed mid-run
8. Claude and ChatGPT

## Prerequisites

- [Step 22](../step-22-your-first-mcp-app/)
- Your step 19 Workflow

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** List every action that can't be undone before you write a line of code: each one needs a confirmation.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks which moments a customer must hear about and which they don't. As your **developer**, it builds the task, the events and the confirmations, with their fallbacks and tests. As your **domain expert**, it names the actions in your field that must never happen without a person's yes. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 23, and write your "Done when" sentence at the top of `step-23-long-work-in-the-chat/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-23-long-work-in-the-chat/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. List the long work, the moments and the irreversible actions.** Write `venture/product/docs/long-work.md` yourself: which tools start long work, which events a customer should get and when, and every action that can't be undone, with the question the person must answer. Then:

```text
Read the MCP Tasks, Events and Elicitation docs, book lesson 20.14's Tasks section and my venture/product/docs/long-work.md. Check my list: is there an irreversible action I missed? Does any event carry customer data it shouldn't? Which apps support each extension today, according to the client support matrix, and what does each fallback look like? Answer as a table; don't edit the file.
```

**3. Tests first.**

```text
Write failing tests in venture/product/test/long-work/: start_close returns a task handle at once and the Workflow runs with the tenant envelope; tasks/get and get_job_status report the same status for the right company only; events go only to subscribers of the same company and carry no record contents; approve_close asks for confirmation and does nothing until it gets one; a sealed requestState replayed by another person, for another company, with changed arguments or after expiry is refused; the two-call fallback works for an app without elicitation; a reviewer demoted mid-run stops the Workflow before the approval, with a clear reason. Use made-up data. Show me them failing.
```

**4. Build it.**

```text
Implement docs/long-work.md in my existing MCP server, with only standard MCP APIs. Back each task with my step 19 Workflow (the run ID is the task handle), publish events through a Queue, add elicitation confirmations with a requestState sealed by HMAC and bound to company, person, tool, arguments and expiry, and the two-call fallback. Re-check the person's current role before each consequential Workflow step. Keep the server stateless. Run the tests after each part.
```

**5. Try it in Claude and ChatGPT.** Deploy to staging, connect in Claude and ChatGPT, start a long job for a made-up company, follow it, and approve it through the confirmation. Where an app doesn't support an extension yet, use the fallback and note which one in `NOTES.md`. Save `claude.png` and `chatgpt.png`.

**6. Talk it through with your co-founder.** Rehearse the waiting. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
Play a customer who starts a long job and then goes to lunch. Walk me through what they see, hear and must do until the work is approved, in Claude and in ChatGPT, and tell me where they would be confused or would miss something. Then challenge one event as noise and one confirmation as too easy to click through. Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md.
```

**7. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let Claude improve the work in rounds. Then, in GitHub Desktop, read the whole diff (no secrets, no personal details, no customer data), commit it as `step-23: <what you did>`, tag it `step-23-done` in **History**, and click **Push origin**.

## Testing targets

- The long-work tests pass, including the replay, expiry and mid-run demotion tests
- A long job started, followed and approved in Claude and ChatGPT, with the fallbacks used where an extension isn't supported

## Practice questions

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-23.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Ten questions written like the exam's, each at another startup's moment of decision. The first five are on one shared case: read the case, and look for the fact or the constraint that decides each question. The other five stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 23` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: Offers to public hospitals

> Rukn Offers, a startup in Irbid, Jordan, helps trading firms make offers for medical equipment to public hospitals. Engineers at the firms use its connector in Claude and ChatGPT.
>
> For a whole offer, a Workflow collects prices for about six hours. It only reads, from the price services of the firm's suppliers. Then it writes a draft and sends it to the firm's partners. For a single price, an engineer asks in the chat, and the supplier's service needs about twenty minutes to answer. Its price is good for that day only.
>
> Engineers work in shifts and take over each other's offers. Everyone in a firm may see all of its offers. The team meets each day at four and reads the drafts that are there.
>
> Sometimes a supplier's service gives no price at all. Then somebody has to phone the supplier.
>
> **Constraints**
>
> 1. Suppliers take calls only until two o'clock. An offer with a missing price is almost always lost.
> 2. A firm can upload its offer to the public portal as often as it likes. Only the last one before the deadline counts.
> 3. A question to the portal is published at once, with the firm's name. Nobody can take it back.

**1.** An engineer asks the tool `get_price` what one microscope costs. How should the tool answer? *Choose one.*

- **A.** With the last price that was saved
- **B.** With a task handle, to check later
- **C.** With the price, in the same call
- **D.** With a note, then the price by email

**2.** A firm wants only one event for each offer. When should it come? *Choose one.*

- **A.** When the draft of the offer is ready to read
- **B.** When the last price for the offer has come in
- **C.** When the Workflow starts to collect prices
- **D.** When a supplier has given no price by noon

**3.** Engineers find that the connector asks "Are you sure?" far too often. The startup will keep one of these confirmations. Which tool should have it? *Choose one.*

- **A.** The one that uploads an offer to the portal
- **B.** The one that sends a question to the portal
- **C.** The one that starts to collect the prices
- **D.** The one that writes a new draft of an offer

**4.** Two hours after an engineer has started an offer, the firm removes them from its account. What should the Workflow do? *Choose one.*

- **A.** Start again from the beginning for a colleague
- **B.** Go on, and stop before it sends out the draft
- **C.** Stop at once, and say that they were removed
- **D.** Go on to the end, as they had the right to start it

**5.** An engineer starts an offer at seven and goes home at noon. Half an hour later, a colleague in the same firm asks ChatGPT how far it is. What should the status tool do? *Choose one.*

- **A.** Refuse, as the handle belongs to the first engineer
- **B.** Show nothing until the offer is ready, then the result
- **C.** Show the status, as it would to the first engineer
- **D.** Ask the first engineer first, and then show the status

#### Single questions

**6.** A connector starts a report that takes 40 minutes. It has four steps, and the third one waits for a file from the bank. Last week, a deploy during the third step lost two reports, and the paid searches of the first two steps had to be bought again. Where should the work run? *Choose one.*

- **A.** In the tool call itself, with a longer time limit
- **B.** In one Queue message, which does all four steps
- **C.** In a Workflow, which saves the result of each step
- **D.** In the server's memory, with a status tool beside it

**7.** The tool `cancel_contract` can't be undone. One AI app shows no confirmation forms, and ten customers use it. In a test there, the model added `confirmed: true` to its first call, and nobody had asked the person. What should the server do for this app? *Choose one.*

- **A.** Take `confirmed: true` as a yes, and write it to the log
- **B.** Refuse the tool there, until the app can show the form
- **C.** Email a link, and cancel when the person opens the link
- **D.** Name the effect, email the person a code, and wait for it

**8.** When a manager confirms an action, the server gets a sealed state back. The team bound this state to the company, the tool and an expiry of ten minutes, and to nothing else. Which TWO misuses are still possible? *Choose two.*

- **A.** A colleague in the same company sends the manager's state
- **B.** Somebody in another company sends the manager's state
- **C.** The manager's state for order 40 is sent for order 90
- **D.** The manager's state from last week is sent once more

**9.** An order to a paper mill can't be taken back. Exhibit: what happened to order 55.

| Time | Event |
| --- | --- |
| 10:00 | The tool asks Mara to confirm 400 kg. The question is valid until 10:15 |
| 10:04 | A colleague changes the order to 900 kg |
| 10:06 | Mara confirms |

What should the server do with Mara's answer? *Choose one.*

- **A.** Refuse it, and ask Mara again with the new amount
- **B.** Send 900 kg, as this is the newest amount in the order
- **C.** Send 400 kg, as Mara said yes to exactly this amount
- **D.** Wait until 10:15, and send the amount in the order then

**10.** A laboratory's connector sends an event to a veterinary practice when a test result is ready. Everybody at the practice sees these events, also the trainees. About 60 cases are open at any time. Only two vets may read results. What should the event say? *Choose one.*

- **A.** "Bruno, the dog of Mrs Adam: iron is low, please call"
- **B.** "A new result is ready. Please open the laboratory's connector"
- **C.** "Case 4471: a result is ready. Open the case to read it"
- **D.** "Case 4471: a result is ready. It is serious, so call today"

### Answers

<details>
<summary>Open the answers only after you have answered all ten</summary>

**1. B.** The price takes twenty minutes, far longer than one chat reply. The handle lets the engineer go on working, and ask for the result later in the same chat. (A) answers at once, but a price is good for one day only. The engineer could offer a price that no longer holds. (C) is right when a supplier answers in a few seconds. Here the call would time out long before the price comes. (D) takes the engineer out of the chat, and the model never sees the price that it was asked for. *Domain 4, Building Universal AI Applications (4.10 Long Work and Confirmations in the Chat).* Re-read: [Why this step matters](#why-this-step-matters)

**2. D.** A missing price needs a person before two o'clock (constraint 1), and nobody would notice it in time without the event. (A) is the usual moment, and right when nobody knows when to look. Here the team reads all drafts at four anyway. (B) tells the firm that everything is fine, and nobody has to do anything. (C) tells the engineer something that they know, because they started the offer. *Domain 4, Building Universal AI Applications (4.10 Long Work and Confirmations in the Chat).* Re-read: [Why this step matters](#why-this-step-matters)

**3. B.** A question is public at once and can never be taken back (constraint 3). The other three can be corrected or done again. (A) looks like the biggest step, but a firm can replace its offer until the deadline (constraint 2). (C) runs for hours, but it only reads, and it can be started again. (D) changes only the firm's own draft, which the team reads and can write again. *Domain 4, Building Universal AI Applications (4.10 Long Work and Confirmations in the Chat).* Re-read: [Key concepts](#key-concepts)

**4. B.** The Workflow checks the person's rights before each step with consequences. Collecting prices only reads, so the first such step is sending the draft to the partners. (A) collects two hours of prices a second time, though nothing is wrong with them. (C) is right when the next step already acts for the removed person. Here it throws away reading that does no harm and that the firm can use. (D) checks the right only at the start, and sends out a draft for somebody who has no right any more. *Domain 4, Building Universal AI Applications (4.10 Long Work and Confirmations in the Chat).* Re-read: [What you will build](#what-you-will-build)

**5. C.** The status belongs to the firm, and everyone in it may see its offers. The server checks the company and the role, and the colleague has both. (A) is how a sealed confirmation works, which only one person may answer. A status is something else, and here the next shift needs it. (B) hides the one thing that the colleague wants to know. (D) waits for a person who has gone home, for data that the colleague may see. *Domain 4, Building Universal AI Applications (4.10 Long Work and Confirmations in the Chat).* Re-read: [What you will build](#what-you-will-build)

**6. C.** After a deploy, a Workflow goes on from the last saved step, so the searches aren't bought twice. It can also wait for the bank's file. (A) loses everything when the call or the server ends. (B) is good for many small and separate jobs. Here a repeat starts at the first step and buys the searches again. (D) shows how far the work is, but the work is lost with the server. *Domain 4, Building Universal AI Applications (4.10 Long Work and Confirmations in the Chat).* Re-read: [Key concepts](#key-concepts)

**7. D.** The first call then changes nothing. The code goes to the person and never through the model, so the model can't confirm by itself. (A) counts the model's word as the person's yes. (B) is safe, but ten customers lose a tool, although a second call can do the job. (C) also reaches the person, but opening a link isn't a yes. A mail program can open links by itself. *Domain 4, Building Universal AI Applications (4.10 Long Work and Confirmations in the Chat).* Re-read: [What you will build](#what-you-will-build)

**8. A, C.** The state doesn't name the person, and it doesn't name the arguments, such as the order number. Both must be in the seal. (B) fails, because the state is bound to the company. (D) fails, because the state is too old after ten minutes. *Domain 4, Building Universal AI Applications (4.10 Long Work and Confirmations in the Chat).* Re-read: [What you will build](#what-you-will-build)

**9. A.** Mara said yes to 400 kg, and the order now says something else. Neither amount has a yes that fits the order. (B) sends an amount that Mara has never seen. (C) would be right if nobody had changed the order. Now it ignores the colleague's correction, and the order can't be taken back. (D) only waits, and at 10:15 there is still no yes to 900 kg. *Domain 4, Building Universal AI Applications (4.10 Long Work and Confirmations in the Chat).* Re-read: [Key concepts](#key-concepts)

**10. C.** The vets know which case to open, and the result stays behind their sign-in. (A) saves a click, but trainees read an owner's name and a result that they may not see. (B) is enough for a practice with one open case. With 60, the vets must look for it. (D) names the case and helps a vet to hurry, but it tells everybody something about the result. *Domain 4, Building Universal AI Applications (4.10 Long Work and Confirmations in the Chat).* Re-read: [What you will build](#what-you-will-build)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-23-long-work-in-the-chat/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] Long work runs as an MCP Task backed by your Workflow, with a status tool as the fallback
- [ ] Events go out through a Queue, carry no record contents, and reach only the same company
- [ ] Every irreversible action asks for confirmation, with a sealed `requestState` and a two-call fallback, with tests for replay and expiry
- [ ] A person removed or demoted mid-run stops the work before the next consequential step, with a test
- [ ] Tenant isolation: a task handle, status or event from one company can't be read by another, with a test
- [ ] `claude.png` and `chatgpt.png` show a task started and a confirmation asked; `NOTES.md` says which fallbacks each app needed
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** this step's main decision is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the step's main decision is yours, made before your AI argued the other side
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-23-done` and pushed

## References

- [MCP: Tasks](https://modelcontextprotocol.io/extensions/tasks/overview)
- [MCP: Events](https://modelcontextprotocol.io/extensions/events/overview)
- [MCP: Elicitation](https://modelcontextprotocol.io/specification/2026-07-28/client/elicitation)
- [Chapter 20. Interactive connectors](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/overview/)

---

← [Step 22: Your First MCP App: Approve in the Chat](../step-22-your-first-mcp-app/) · [Roadmap](../README.md#roadmap) · [Step 24: Security Review Before Any User](../step-24-security-review-before-any-user/) →
