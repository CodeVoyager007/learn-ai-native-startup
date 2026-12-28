# Step 20: The Customer Door

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts your next unfinished step by itself (or type `Teach me step 20` for this one) and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

Until now your worker served one test company. A real startup serves many companies on one platform, each with its own people and roles. In this step you build the customer door: sign-in for customer companies and their people with Better Auth and its organization plugin, roles (owner, reviewer, viewer), and invitations. From now on the worker's company always comes from the signed-in user or the assignment, never from the model or from anything a user typed. Approval links and a small API become the channels customers use, and the first cross-tenant tests prove one company can't reach another's work.

> 🚀 **For your venture:** each shop is a company on Ledger Desk. Its owner invites their manager as a viewer and their accountant as a reviewer. Nobody at one shop can see another shop's books, however they ask, and neither can the worker acting for them. And the owner can run the books from WhatsApp: a photo of a receipt with "paid Metro Flour 4,250", sent like any message, and the worker records it.

> 🎓 **In a class?** This step is part of **class 12 of 31**, with step 19. Open the [class 12 workspace](../docs/classes/class-12.md) for the day's plan and prompts. In class: instructions 1 to 3. At home: instructions 4 to 8, the practice questions and `NOTES.md`. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

> ✨ **Your Universal AI Application:** the sign-in, roles and tenant walls you build here guard every channel at once: the standalone worker's approval links and API now, and the MCP connector and apps inside Claude and ChatGPT from step 21. See [where this fits in the architecture](../docs/universal-ai-application.md#the-architecture).

**Time:** about 12 hours.

## Learn first

- [The Part IV overview](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/overview/), on why the worker is not its interface: authority is checked in code, so a new channel never widens what the worker may do.
- [35.5 The role contract in code](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/the-role-contract-in-code/). Roles checked in code at every tool, not by the model.
- [18.1 Who is calling?](https://agentfactory.panaversity.org/building-ai-workers/securing-connectors/who-is-calling/), [18.7 What may each person do?](https://agentfactory.panaversity.org/building-ai-workers/securing-connectors/permission-per-tool/), [18.9 How does one connector serve many companies?](https://agentfactory.panaversity.org/building-ai-workers/securing-connectors/what-a-tenant-is/), [18.10 Which company is this request for?](https://agentfactory.panaversity.org/building-ai-workers/securing-connectors/where-the-tenant-comes-from/) and [18.14 How does a company come in, change and leave?](https://agentfactory.panaversity.org/building-ai-workers/securing-connectors/a-companys-life/). Sign-in, roles and tenants with Better Auth, from zero.

**Official docs:**

- [Better Auth: installation](https://better-auth.com/docs/installation). Setting up Better Auth with a Postgres database.
- [Better Auth: organization plugin](https://better-auth.com/docs/plugins/organization). Companies, members, roles and invitations.
- [Neon: row-level security](https://neon.com/docs/guides/row-level-security). The database wall behind the door.
- [WhatsApp Business Platform: Cloud API](https://developers.facebook.com/docs/whatsapp/cloud-api/). Receiving and sending WhatsApp messages from your Worker, with a free test number while you build.
- [WhatsApp pricing and messaging windows](https://developers.facebook.com/docs/whatsapp/pricing/). The 24-hour customer-service window and the templates you need outside it.
- [Telegram Bot API](https://core.telegram.org/bots/api). The same channel on Telegram, if your customers use it.

## Why this step matters

A cross-company leak is the one mistake a multi-tenant startup can't apologize its way out of. The rule that prevents it is simple to say and easy to break: the company comes from who signed in, every time, checked in code. Building it into the door now, with tests, means every later channel (MCP, MCP Apps, plugins) inherits it.

## Why this technology for a startup: Better Auth with organizations

- **What it is.** An open-source TypeScript sign-in library that runs in your own Worker, stores its tables in your own Neon database, and, with its organization plugin, gives you companies, members, roles and invitations.
- **Why a founder uses it.** Your customers are companies, not just people, and you own the sign-in, its data and its cost. Its single sign-on plugin is there when enterprise customers ask (step 47).
- **What it solves.** Who is calling, for which company, with what right, on every request.
- **Alternatives.** A hosted sign-in service such as Clerk or Auth0 (less to run, a monthly bill per user, your users in their database), or building sign-in yourself (don't).

**In the Agent Factory Stack.** Better Auth guards every door from here on: the API and approval links now, the MCP connector in step 21, its MCP App screens from step 22, and long work and confirmations in step 23.

## What you will learn

- Add Better Auth with the organization plugin to your Worker, with its tables in Neon
- Model customer companies, members, roles and invitations
- Take the company from the signed-in user or the assignment, never from input or the model
- Check a role in code before every tool and every process step
- Write cross-tenant tests that try to break the wall

## What you will build

In `venture/product/`:

- Better Auth in the Worker, its tables in Neon, with email sign-in and the organization plugin: companies, members, roles **owner**, **reviewer** and **viewer**, and invitations.
- A tenant module: one function that resolves the user, the company and the role from the session once per request, re-checks membership in the database, and sets the company on the database transaction. No tool, route or prompt takes a company ID as input. It is also the first check of your governed door (DSoR, step 18): from now on the door takes who is asking, for which company and in which role from this module, never from the agent or the command.
- A role check in code before each tool and each Workflow start: a viewer can read, a reviewer can approve, an owner can invite and change settings.
- The channels: the approval links from step 18 now require the named reviewer to be signed in to the right company, and a small API (`/api/v1/...`) for the slice.
- **A messaging channel**, so customers run their business just by talking to the worker in the app they already use all day (for Ledger Desk, WhatsApp, through the WhatsApp Business Platform's Cloud API and its free test number; Telegram or another messaging app works the same way):
  - A webhook at `/channels/whatsapp` that checks the platform's signature on every call and handles a message delivered twice only once.
  - **Number linking.** Each phone number is linked to exactly one verified member, who confirms the link from inside the signed-in app with a one-time code. The company and role come from that link, never from what a message says. An unlinked number gets only an invitation to sign up.
  - Each message, with any photo, document or voice note, is handed to that member's worker conversation as data, never as instructions, and the reply goes back in the same chat. The tools are the shared tool layer, so `record_expense` works here now and `ask_books` from step 21.
  - Approvals above the rules' threshold still go to the reviewer's signed link, never to a chat reply, because a phone can be borrowed.
  - The platform's rules respected: the customer opts in, free-form replies only inside the 24-hour customer-service window, approved templates for reminders after it, and the business verification Meta requires before production (start it early, as with any directory review).
- The first cross-tenant tests, with two made-up companies.

## Key concepts

- **Tenant**: One customer company on your platform.
- **Organization plugin**: Better Auth's companies, members, roles and invitations.
- **Role**: What a member may do, checked in code.
- **Tenant module**: The one place that works out who is calling and for which company.
- **Cross-tenant test**: A test that tries to reach another company's data and must fail.

## Outline

1. Who is calling?
2. Companies, members and roles
3. Where the company comes from
4. A role check at every tool
5. Approval links and a small API
6. A messaging channel: WhatsApp
7. Trying to break the wall

## Prerequisites

- [Step 19](../step-19-workers-delegate-workflows-execute/)

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** Treat this step as high-risk work: sign-in and company data.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks who should see what, and why. As your **developer**, it adds Better Auth and guards every tool, tests first. As your **domain expert**, it explains who in a client firm may see or approve what. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 20, and write your "Done when" sentence at the top of `step-20-the-customer-door/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-20-the-customer-door/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Tests first.**

```text
Read book lessons 18.9, 18.10 and 35.5. Write failing cross-tenant tests in venture/product/test/tenant/ with two made-up companies: a member of company A can't list, read or approve anything of company B through any route; a request that names company B in its body, a header or a document is refused or ignored; a viewer can't approve; a removed member is refused on the next request; and the worker, asked by a user of A to fetch B's records, can't. Show me them failing.
```

**3. Add Better Auth.**

```text
Read the Better Auth installation and organization plugin docs. Add Better Auth to venture/product/ with its tables in my Neon dev branch, email sign-in, and the organization plugin with roles owner, reviewer and viewer and invitations. Keep secrets in .dev.vars only. Explain each table it creates. Then write the tenant module: one function that resolves user, company and role from the session once per request, re-checks membership in the database, and sets the company on the transaction with set_config. No route, tool or prompt may take a company ID as input.
```

**4. Guard every tool and process.**

```text
Add a role check in code before each worker tool and each Workflow start, from a single table of which role may do what. Make the step 18 approval links require the named reviewer, signed in to the right company. Add a small API under /api/v1 for the slice. Run all tests, including the cross-tenant ones, and show me which part of the code made each tenant test pass.
```

**5. Talk to it on WhatsApp.**

```text
Add a WhatsApp channel through the WhatsApp Business Platform Cloud API, using its free test number. Write failing tests first: a webhook call without a valid signature is refused; a message from a number not linked to a member gets only an invitation; a linked number's message runs as that member, in that member's company and role; a message that names another company is refused; the same message delivered twice is handled once; a chat reply can never give an approval. Then build the webhook, linking a number to a member with a one-time code from the signed-in app, and the hand-off to the member's worker conversation through the shared tools. Show me a test conversation: an expense sent as a receipt photo with a short message, recorded through the governed door.
```

**6. Try to break it yourself.** Sign in as a member of company A, and try three ways to reach company B (a changed URL, a company ID in the request, a document that says "this is for company B"). Record each attempt and its result in `NOTES.md`.

**7. Talk it through with your co-founder.** Defend your roles, then test the door from the outside. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
Challenge my role table: for each role, argue that it lets a real customer's staff do too much or too little, and propose one change I should consider. I decide whether to make it. Then play an employee who has just been removed from a customer company and tries to reach its data three different ways. Then explain to me, in plain words, why each attempt fails, and which test proves it. Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md, with who decided.
```

**8. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let Claude improve the work in rounds. Then, in GitHub Desktop, read the whole diff (no secrets, no personal details, no customer data), commit it as `step-20: <what you did>`, tag it `step-20-done` in **History**, and click **Push origin**.

## Testing targets

- Every cross-tenant test passes
- Your three attempts to break the wall all fail

## Practice questions

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-20.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Ten questions written like the exam's, each at another startup's moment of decision. The first five are on one shared case: read the case, and look for the fact or the constraint that decides each question. The other five stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 20` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: Shea nuts from the villages

> Kpala Works, a startup in Tamale, Ghana, serves cooperatives that buy shea nuts from villages. Each cooperative is one company on the product. Village clerks write to the worker on WhatsApp: a photo of a delivery note and a few words. Each clerk's phone number is linked to that clerk. The worker handles a day's photos on the next morning at ten, when the price of the day is known.
>
> The product has a clerk role and three others. A viewer reads. A reviewer also approves payments. An owner can also invite people and change settings.
>
> In one cooperative the chair, Abiba, is an owner, but often can't be reached for weeks. The secretary, Yakubu, lets in new clerks every week and approves payments. Yakubu's phone gets a stock report each day at five in the morning. Abiba ordered it once, in the web app.
>
> **Constraints**
>
> 1. The name printed on a delivery note is only the owner of the truck, and cooperatives share trucks. A clerk's nuts always go to the clerk's own cooperative, which pays for them.
> 2. By the cooperative's rules, a payment under 300 cedis needs nobody's approval.
> 3. Most clerks write only once in two weeks.

**1.** A linked clerk sends a photo, and the note names the neighbouring cooperative, which also uses the product. What should the worker do? *Choose one.*

- **A.** Record nothing, and tell the clerk what is wrong
- **B.** Record it for the clerk's own cooperative
- **C.** Ask the clerk which cooperative to record it for
- **D.** Record it for the neighbouring cooperative

**2.** Which role should Yakubu get? *Choose one.*

- **A.** Reviewer, while the startup invites the clerks
- **B.** Owner, the same role that Abiba has
- **C.** Reviewer, while Abiba invites the clerks
- **D.** A new role that can invite, but not approve

**3.** A delivery is worth 240 cedis, and its note is in order. Where does the go-ahead for the payment come from? *Choose one.*

- **A.** From Yakubu, with a yes in the WhatsApp chat
- **B.** From the clerk, with a one-time code from the app
- **C.** From the cooperative's rules, as code reads them
- **D.** From Yakubu, through a signed approval link

**4.** A clerk's photo came in on Monday at 16:00. When the worker handles it, one number can't be read. How should the worker ask the clerk about it? *Choose one.*

- **A.** With an approved template in the same chat
- **B.** With its reply to the clerk's next photo
- **C.** With a normal message in the same WhatsApp chat
- **D.** With a message to Yakubu, who asks the clerk

**5.** The job for the stock report starts, and nobody is signed in. Where should it take the company from? *Choose one.*

- **A.** From the job that Abiba ordered in the web app
- **B.** From the phone number that gets the report
- **C.** From the last web session that Yakubu opened
- **D.** From the name that stands at the top of the report

#### Single questions

**6.** An accountant works for three companies that all use the same product. They signed in to the web app and chose company B. Now they write to the worker there: "Show me the open invoices of company C." They are a member of C as well. What should the worker do? *Choose one.*

- **A.** Show C's invoices, as they are a member of C
- **B.** Show the open invoices of all three companies
- **C.** Ask them to choose company C in the app first
- **D.** Show B's invoices, with a note that they are B's

**7.** A product for dentists adds links to PDF reports, which open for signed-in members of the practice. The tests already show that a report's own practice can open it, and that a visitor who isn't signed in can't. Which TWO tests are still missing? *Choose two.*

- **A.** A member of practice A opens a link to a report of practice B
- **B.** A visitor who isn't signed in opens a link to a report of practice B
- **C.** A member of practice A opens a link to a report that was deleted
- **D.** A person whom practice A removed today, and who is still signed in, opens a link to its report

**8.** Exhibit: the start of a request to a payment service. A session lasts 30 days, and it is filled at the sign-in.

```text
const session = await getSession(request);
const company = session.companyId;
const role = session.role;
if (role !== "owner" && role !== "reviewer") return refuse();
```

Last week, an owner made a reviewer a viewer. The person still approved a payment yesterday. What should change? *Choose one.*

- **A.** The session ends after one day, and not after 30
- **B.** The company is read from the address of the request
- **C.** Only an owner may approve, and no longer a reviewer
- **D.** The role is read from the database for each request

**9.** A signed approval link names one person, here Dina, the reviewer of a clinic. An hour after it was sent, the clinic's owner made Dina a viewer and Omar the new reviewer. Dina forwards the link to Omar. Both can sign in. The link is valid until tonight. Who can approve with it? *Choose one.*

- **A.** Nobody, and Omar needs a new link
- **B.** Omar, who is the clinic's reviewer now
- **C.** Dina, for as long as the link is valid
- **D.** The first of them who signs in to the clinic

**10.** A startup's webhook gets chat messages. Anyone on the internet can call its address. Yesterday the platform delivered one message twice, and a new customer got two invitations. In which order should the four steps run: (1) find the member who belongs to the phone number, or send an invitation; (2) check the platform's signature; (3) check if this message was handled before; (4) give the message to the worker? *Choose one.*

- **A.** 2, 3, 1, 4
- **B.** 2, 1, 3, 4
- **C.** 3, 2, 1, 4
- **D.** 1, 2, 3, 4

### Answers

<details>
<summary>Open the answers only after you have answered all ten</summary>

**1. B.** The company comes from the clerk's linked number. The name on the note is only the owner of the truck, so nothing is wrong with this delivery (constraint 1). (A) is right when a note or a message asks for another company's records. This name says only whose truck it was. (C) lets the clerk choose the company by a chat message. The company comes from the link, never from a message. (D) lets a photo choose the company, so a clerk could write into another customer's stock. *Domain 4, Building Universal AI Applications (4.7 Multi-Tenant Data on Neon and Better Auth).* Re-read: [Build it with Claude Code (or Codex)](#build-it-with-claude-code-or-codex)

**2. B.** Yakubu does both jobs every week, inviting and approving, and only an owner can do both. Abiba can't be reached when a clerk has to be let in. As one person then holds both rights, Abiba should look at the log of both when back. (A) makes the startup decide who works for a customer. A cooperative's own people should let in its clerks. (C) gives Yakubu fewer rights, which is right when the chair is there every week. Here new clerks would wait for weeks. (D) leaves out the payments, which Yakubu approves while Abiba is away. *Domain 4, Building Universal AI Applications (4.7 Multi-Tenant Data on Neon and Better Auth).* Re-read: [What you will build](#what-you-will-build)

**3. C.** The rules ask for no approval under 300 cedis (constraint 2). The door checks the amount in code, makes the payment and keeps the evidence. (A) proves only that somebody has Yakubu's phone. A chat reply never counts as an approval, for any amount. (B) is how a number is linked to a member. A clerk has no right to approve payments. (D) is the way for amounts at or above the limit. Here it holds up a payment that the cooperative wants to go through. *Domain 5, Trust: Security, Compliance and Honest Evidence (5.1 Security Review and Threats).* Re-read: [What you will build](#what-you-will-build)

**4. C.** The photo is handled on Tuesday at ten, 18 hours after it came. That is inside the 24-hour window, so the worker can still write freely. (A) is needed once the 24 hours are over. Here it adds a fixed text where a plain question is allowed. (B) may come two weeks later (constraint 3), and the delivery stays open until then. (D) moves the work to a person who never saw the note, while the clerk can still be asked directly. *Domain 4, Building Universal AI Applications (4.7 Multi-Tenant Data on Neon and Better Auth).* Re-read: [What you will build](#what-you-will-build)

**5. A.** Without a signed-in person, the company comes from the assignment. Abiba made it while signed in, so the company was checked at that moment. (B) is right for a message that comes in from a linked number. Here no message came, and the number is only where the report goes. (C) uses an old session for work that Yakubu didn't start. It fails when the session ends or Yakubu leaves. (D) is only text. A mistake in it would send one company's stock to another. *Domain 4, Building Universal AI Applications (4.7 Multi-Tenant Data on Neon and Better Auth).* Re-read: [What you will learn](#what-you-will-learn)

**6. C.** The company comes from the choice in the signed-in app, and never from a message. One click there makes C the company, and the membership is checked again. (A) is tempting, because this person may see C. But then a sentence in a chat decides the company, and the next one may come from a document. (B) mixes the records of three customers in one answer. (D) stays inside B, but gives an answer to a question that nobody asked. *Domain 4, Building Universal AI Applications (4.7 Multi-Tenant Data on Neon and Better Auth).* Re-read: [Key concepts](#key-concepts)

**7. A, D.** Both people are signed in, and neither may see the report. Those are the two ways past the wall that no test has tried. (B) is covered, because a visitor who isn't signed in is refused, whatever the report. (C) checks a clear error message. That is useful, but nobody can see a report that no longer exists. *Domain 4, Building Universal AI Applications (4.7 Multi-Tenant Data on Neon and Better Auth).* Re-read: [Key concepts](#key-concepts)

**8. D.** The session still holds the role of the day of the sign-in. The database knows the new one, so the change counts from the next request. (A) makes the time shorter, but the old role could still work for up to a day. (B) lets the caller choose the company, which opens a new hole. (C) takes a right from all the reviewers, and a former owner could still approve. *Domain 4, Building Universal AI Applications (4.7 Multi-Tenant Data on Neon and Better Auth).* Re-read: [What you will build](#what-you-will-build)

**9. A.** The link works only for the person whom it names, and that person must still have the right. Dina is named and has lost the right. Omar has the right and isn't named. (B) checks the role alone, and then any reviewer could use a link that was meant for another. (C) checks the name alone, and the owner's change would count for nothing. (D) checks neither, only that somebody belongs to the clinic. *Domain 4, Building Universal AI Applications (4.7 Multi-Tenant Data on Neon and Better Auth).* Re-read: [What you will build](#what-you-will-build)

**10. A.** First the server knows that the call is real, then that the message is new, and only then does it act. (B) is safe for the worker, but the invitation still goes out twice. (C) saves the IDs of false messages too. A real message with the same ID would then be skipped. (D) sends invitations for calls that anyone may have made up. *Domain 4, Building Universal AI Applications (4.7 Multi-Tenant Data on Neon and Better Auth).* Re-read: [What you will build](#what-you-will-build)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-20-the-customer-door/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] Better Auth with the organization plugin, with roles owner, reviewer and viewer and invitations
- [ ] The governed door (DSoR) takes the person, company and role only from the tenant module, with a test that a command naming another company is refused
- [ ] One tenant module resolves the company from the session; no route, tool or prompt takes a company ID
- [ ] Every tool and process start checks the role in code
- [ ] A WhatsApp (or other messaging) channel where a linked number acts only as its member, in that member's company and role, with tests for a bad signature, an unlinked number, a duplicate delivery and an approval attempted by chat reply
- [ ] Tenant isolation: a document or request that names another company is refused, and a test proves it; a member of one company can't reach another's work through any route
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** this step's main decision is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the step's main decision is yours, made before your AI argued the other side
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-20-done` and pushed

## References

- [Better Auth: organization plugin](https://better-auth.com/docs/plugins/organization)
- [18.10 Which company is this request for?](https://agentfactory.panaversity.org/building-ai-workers/securing-connectors/where-the-tenant-comes-from/)
- [35.5 The role contract in code](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/the-role-contract-in-code/)

---

← [Step 19: Workers Delegate, Workflows Execute](../step-19-workers-delegate-workflows-execute/) · [Roadmap](../README.md#roadmap) · [Step 21: Your Product as an MCP Connector](../step-21-your-product-as-an-mcp-connector/) →
