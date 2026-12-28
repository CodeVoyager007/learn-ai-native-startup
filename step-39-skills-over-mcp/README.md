# Step 39: Skills over MCP

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts your next unfinished step by itself (or type `Teach me step 39` for this one) and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

In step 4 you wrote Agent Skills for yourself. Now your product ships skills to your customers, through your connector. Skills over MCP is an MCP extension that lets a server offer skills to the AI app that connects to it, so a customer's own Claude or ChatGPT does the work your firm's way. In this step you serve two kinds: a shared skill for every customer (how your firm does the work) and per-company skills for each customer's own rules, served only to that company, with private caching, versions and your approval before a skill reaches anyone. And each customer's administrator decides which of their employees may connect.

> 🚀 **For your venture:** every Ledger Desk customer gets the shared skill "how Ledger Desk prepares a month for close". Each shop also gets its own skill, with its chart of accounts, its approval limit and its owner's rules ("fuel is always the van, never personal"). One shop's rules never reach another shop.

> 🎓 **In a class?** This step is part of **class 23 of 31**, with step 38. Open the [class 23 workspace](../docs/classes/class-23.md) for the day's plan and prompts. In class: instructions 1 to 3. At home: instructions 4 to 7, the practice questions and `NOTES.md`. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

> ✨ **Your Universal AI Application:** skills travel with your connector, so a customer's own Claude or ChatGPT does the work your firm's way, while your standalone AI Worker follows the same rules on your server. See [where this fits in the architecture](../docs/universal-ai-application.md#the-architecture).

**Time:** about 10 hours.

## Client support

Skills over MCP is new, and AI apps are adding support for it at different speeds. Check the [extensions client support matrix](https://modelcontextprotocol.io/extensions/client-matrix) before you start, and record in `NOTES.md` which apps you tested and what each did. Where an app can't load skills from a server yet, your connector still works, and the skill can be given to the customer as part of your plugin in step 40.

## Learn first

- [20.11 How does a skill travel with the connector?](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/skills-that-travel-with-the-server/). How a server offers skills, and how the app loads them.
- [20.12 Who approves a skill from a server?](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/approving-a-skill-from-a-server/). Why a skill from a server is a trust decision for the customer, and an approval step for you.
- [20.13 Which employees connect](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/employees-through-their-company/). The customer's administrator decides who may connect.
- [16.3 Writing a skill with the expert](https://agentfactory.panaversity.org/building-ai-workers/skills-and-plugins/writing-a-skill-with-the-expert/). The skills you serve are your expert's work.

**Official docs:**

- [MCP extensions overview](https://modelcontextprotocol.io/extensions/overview). What extensions are, and how a client and server agree to use one.
- [Agent Skills overview](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview). The skill format you already know from step 4.

## Why this step matters

Your expert's know-how is your product's real value, and until now it lived only inside your worker. Serving it as skills puts it inside every customer's own AI app, so even work done outside your worker follows your method. Per-company skills make your product fit each customer without a custom build. And because skills shape what an AI does, serving the wrong one to the wrong company is a breach, not a bug.

## Why this technology for a startup: Skills over MCP

- **What it is.** An MCP extension through which a server lists and serves skills to the connected AI app, which loads each one only when a task needs it, as with any Agent Skill.
- **Why a founder uses it.** It ships your method, and each customer's own rules, to wherever your customers work, from one place you control and version.
- **What it solves.** Know-how that stays in your worker; customers who want their own rules followed; skills copied around and out of date.
- **Alternatives.** Skills inside your worker only (customers' own AI apps don't get them), skills sent as files (out of date at once, and no per-company control), or a plugin (step 40: good for packaging, but not per company).

## What you will learn

- Serve skills from your MCP server with the Skills over MCP extension
- Keep a shared skill and per-company skills apart
- Cache per-company answers privately, so no shared cache serves the wrong company
- Version skills and approve each one before it reaches customers
- Let each customer's administrator decide which employees connect

## What you will build

In `venture/product/`:

- Skills served over MCP: a **shared** skill from your step 4 and step 8 work (approved by your expert), and **per-company** skills built from each company's own settings (for Ledger Desk: chart of accounts, approval limit, owner's rules), stored in Neon under row-level security.
- Listing and serving checked with the tenant module on every request: a company's skills are listed and served only to that company, and every list or read result that depends on the caller is returned with private caching.
- Versions: each skill has a version; a new version is a draft until approved (shared skills by your expert, a company's skills by its owner), and the approval is in the audit log.
- Connection rules: each customer's owner (administrator) chooses which roles or people may connect the connector, enforced at sign-in.
- Tests, including that company A's skill is never listed or served to company B.

## Key concepts

- **Skills over MCP**: An MCP extension that lets a server offer skills to the AI app connected to it.
- **Shared skill**: How your firm does the work, served to every customer.
- **Per-company skill**: One customer's own rules, served only to that customer.
- **Private caching**: Marking a result as specific to the caller, so no shared cache gives it to anyone else.
- **Skill approval**: The step in which a person approves a skill version before customers get it.

## Outline

1. How a skill travels with the connector
2. A shared skill
3. Per-company skills
4. Private caching
5. Versions and approval
6. Who may connect
7. What works where today

## Prerequisites

- [Step 38](../step-38-generative-ui/)

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** The expert approves the shared skill; each customer's owner approves their company's skill.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks which skill is worth sharing, and which stays private. As your **developer**, it builds and tests the skills server. As your **domain expert**, it writes the domain method a skill should carry, for your expert to correct. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 39, and write your "Done when" sentence at the top of `step-39-skills-over-mcp/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-39-skills-over-mcp/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Decide what to serve.**

```text
Read book lessons 20.11 to 20.13 and my venture/skills/. Help me decide which of my skills become the shared skill served to every customer, and what a per-company skill should contain, built from each company's settings. Write the plan in venture/product/docs/skills-over-mcp.md, including who approves each kind and how a new version reaches customers. Don't write code yet.
```

**3. Tests first.**

```text
Write failing tests: company A's per-company skill is never listed or served to company B, whatever the request says; every list or read result that depends on the caller is returned with private caching; a draft skill version is never served; approving a version is recorded in the audit log; a person the company's owner hasn't allowed to connect is refused at sign-in. Use two made-up companies. Show me them failing.
```

**4. Build it.**

```text
Read the MCP extensions overview and the client support matrix, then add Skills over MCP to my MCP server using the standard extension, not a client-specific API. Serve the shared skill and per-company skills built from each company's settings in Neon under row-level security, resolved with the tenant module on every request, with private caching on caller-specific results. Add versions with approval (expert for shared, owner for per-company), and the connection rules set by each company's owner. Run the tests after each part.
```

**5. Try it where it works.** Connect from each AI app you can, as members of two made-up companies, and ask for work that should load the per-company skill. Record in `NOTES.md` what each app did, and save a screenshot as `skills.png`.

**6. Talk it through with your co-founder.** Decide what to share and what to keep. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
Ask me which part of our expert's method is our real advantage, and whether shipping it as a skill gives it away. Help me decide which skills are shared, which are per company and which stay inside the worker, with the reason for each. Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md.
```

**7. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let Claude improve the work in rounds. Then, in GitHub Desktop, read the whole diff (no secrets, no personal details, no customer data), commit it as `step-39: <what you did>`, tag it `step-39-done` in **History**, and click **Push origin**.

## Testing targets

- The skills tests pass, including the cross-company listing test
- Tested in at least one AI app that supports the extension, with the results recorded

## Practice questions

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-39.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Ten questions written like the exam's, each at another startup's moment of decision. The first five are on one shared case: read the case, and look for the fact or the constraint that decides each question. The other five stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 39` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: New cooks every week

> Sufra Ready, in Dammam, helps restaurant groups pass food safety inspections. Its connector serves skills to the cooks' AI app, on each kitchen's tablet. Rawan builds it. Faris, a former inspector, approves the shared skill. A free public handbook has the steps for finding kitchen risks. Groups pay for the finished inspection file.
>
> A new customer, Nawras Kitchens, has 14 kitchens. Its cooks come from an agency, use the agency's email addresses, and change almost every week. Nawras gives each one the role "cook" on the first day and removes it on the last. It wants its entries in Urdu, signed by the head chef. It sets its own fridge check times once a year, on a visit day. All groups clean their ice machines the same way.
>
> **Constraints**
>
> 1. The AI app stops using a changed skill until a manager approves it on the tablet. Managers visit each kitchen only on the first Sunday of the month.
> 2. Sufra Ready pays for each model call on its server. The AI app's reasoning is on the customer's plan.
> 3. An inspector must see who made each entry, and that a manager approved the fridge check times on that kitchen's tablet.
> 4. Cooks may not see the prices that Nawras pays.

**1.** The cooks should be able to check their own kitchen for risks. Where should the method for this go? *Choose one.*

- **A.** Into the shared skill, as steps for the AI app
- **B.** Into a separate skill for each group, with its name
- **C.** Behind a server tool that returns only the risks
- **D.** Into the description of every tool of the connector

**2.** Where should the fridge check times of Nawras be kept? *Choose one.*

- **A.** In its company settings, where a tool reads them
- **B.** In the description of the tool that logs a check
- **C.** In the shared skill, with the times of each group
- **D.** In a skill of its own, which only Nawras gets

**3.** On Monday the 10th, Faris approves three clearer sentences for the shared skill. The old text isn't wrong. When should Rawan release them? *Choose one.*

- **A.** First to Nawras this week, and later to all the others
- **B.** Together, on the day before the managers' next visit
- **C.** Together, on the same day, with a new version number
- **D.** One by one, on each of the next three Sunday mornings

**4.** The owner of Nawras must set the rule for who may connect. Which rule should Rawan suggest? *Choose one.*

- **A.** Each cook whom the owner has added by name
- **B.** One account for the tablet in each kitchen
- **C.** Everyone with a Nawras email address
- **D.** Everyone who has the role "cook" at Nawras

**5.** Rawan writes the first skill that only Nawras will get. Which two lines belong in it? *Choose two.*

- **A.** That each entry is written in Urdu
- **B.** How the ice machines are cleaned
- **C.** That the head chef signs the entries
- **D.** The prices agreed with suppliers

#### Single questions

**6.** Exhibit: what a startup's server marks for caches. A public result may be given to any caller.

| Result | Depends on | Cache |
| --- | --- | --- |
| List of the skills that a caller can use | The caller's company | Public |
| Shared skill, close-the-month | Nothing | Private |
| Acme's skill, expense rules | The caller's company | Private |

What must be repaired before the release? *Choose one.*

- **A.** The list of skills, which must be private
- **B.** The shared skill, which must be public
- **C.** Acme's skill, which must not be cached at all
- **D.** All is in order, since Acme's skill is private

**7.** A startup serves the skill "taxi-and-travel-rules" to one customer. The customer's owner has approved it, and the AI app lists it. When staff ask "can I claim this ride?", the app answers from general knowledge and never loads the skill. Its description says "Travel rules, version 3". What should the startup change first? *Choose one.*

- **A.** The skill's text, so that it is shorter and loads faster
- **B.** The description, so that it says for which questions it is useful
- **C.** The tool descriptions, so that each one holds the travel rules
- **D.** The scope, so that all customers get the skill

**8.** A startup in Cork takes bookings for vets through AI apps. Its skill tells the app to ask for the animal's weight before it books. Of 30 vets, 28 use an app that can't load skills yet, and their bookings often come without a weight. The founder can't say when this app will support skills. What should the founder do now? *Choose one.*

- **A.** Wait with the rule until this app can load skills
- **B.** Put the full text of the skill into each tool's description
- **C.** Make the weight a required field, described as "ask the owner"
- **D.** Build the skill once more with this app's private API

**9.** A startup serves 14 skills, all made from its expert's approved rules. The expert corrects rule 9 in the knowledge record, and the correction is approved. Nobody can say which of the 14 skills contain rule 9, so all of them must be read again. What should each skill carry from now on? *Choose one.*

- **A.** The date on which it was last changed
- **B.** The name of the expert who approved it
- **C.** The whole knowledge record, so that it is complete
- **D.** The documents and versions that it was made from

**10.** Put these in order for a per-company skill: (1) the company's owner approves the version; (2) the company's owner says which rules are its own; (3) serve it only to that company, cached privately; (4) package the rules as a skill. *Choose one.*

- **A.** 2, 4, 1, 3
- **B.** 4, 2, 1, 3
- **C.** 2, 4, 3, 1
- **D.** 3, 2, 4, 1

### Answers

<details>
<summary>Open the answers only after you have answered all ten</summary>

**1. A.** Anyone can read the method in the handbook, so there is nothing to hide. In the skill, the customer's own AI app follows the steps, and Sufra Ready pays for no model call (constraint 2). (B) makes many copies of steps that are the same for everyone, and each copy needs its own approval. (C) is right for a method that is the startup's own secret, because a loaded skill can be read. This method is public, and each check would cost Sufra Ready a model call. (D) puts long steps into every request. A skill is loaded only when a task needs it. *Domain 4, Building Universal AI Applications (4.11 Search with pgvector, Skills over MCP and Distribution).* Re-read: [Why this technology for a startup: Skills over MCP](#why-this-technology-for-a-startup-skills-over-mcp)

**2. D.** The manager approves each version of a skill on the kitchen's tablet, and that is what an inspector must see (constraint 3). The times change on a visit day, so the kitchens aren't left without the skill. (A) is right for times that change every week, because no skill changes then. But a change in the settings needs no approval on the tablet, so the inspector would find none. (B) is the same for every group, so it can't hold the times of one. (C) shows each group's times to all the others, and every change stops the skill for all of them. *Domain 4, Building Universal AI Applications (4.11 Search with pgvector, Skills over MCP and Distribution).* Re-read: [Key concepts](#key-concepts)

**3. B.** Each release leaves the cooks without the skill until a manager approves it (constraint 1). One release just before the visit costs them a day, and not about four weeks. (A) is a careful way to try a risky change. These are only clearer sentences, and Nawras would lose its skill. (C) is good practice where people can approve at once. Here it takes a working skill away for weeks. (D) keeps each change small, but the first release already stops the skill until next month. *Domain 4, Building Universal AI Applications (4.11 Search with pgvector, Skills over MCP and Distribution).* Re-read: [Learn first](#learn-first)

**4. D.** Nawras already gives and removes the role on the right days, so access starts and ends with the work. Each cook still signs in as a person, as the inspector needs (constraint 3). (A) is stricter, and it suits a small team that stays. Here the owner would have to change the list for 14 kitchens almost every week. (B) is easy on a shared tablet, but nobody could see which person made an entry. (C) shuts out the cooks, who use the agency's addresses. *Domain 4, Building Universal AI Applications (4.11 Search with pgvector, Skills over MCP and Distribution).* Re-read: [What you will build](#what-you-will-build)

**5. A, C.** Both are Nawras's own way of working, they don't change often, and every cook has to know them. (B) is useful to cooks, but it is the same for all groups. It belongs in the shared skill, where one copy serves everyone. (D) would help to check a delivery, and they are Nawras's own. But a cook can read a loaded skill, and may not see such prices (constraint 4). *Domain 4, Building Universal AI Applications (4.11 Search with pgvector, Skills over MCP and Distribution).* Re-read: [Key concepts](#key-concepts)

**6. A.** The list is different for each company. A public copy can show another company which skills Acme has. (B) would save some time, but a private copy of a shared skill does no harm. (C) goes further than needed. A private copy is given only to the caller for whom it was made. (D) looks at the skill's text and forgets that the list tells something too. *Domain 4, Building Universal AI Applications (4.11 Search with pgvector, Skills over MCP and Distribution).* Re-read: [Key concepts](#key-concepts)

**7. B.** The app loads a skill only when a task seems to need it, and it decides that from the description. This one names no kind of question. (A) helps when a skill is loaded and then not followed. This one is never loaded. (C) puts the rules into every request, needed or not. (D) gives one customer's rules to others, and the app still wouldn't know when to use them. *Domain 4, Building Universal AI Applications (4.11 Search with pgvector, Skills over MCP and Distribution).* Re-read: [Why this technology for a startup: Skills over MCP](#why-this-technology-for-a-startup-skills-over-mcp)

**8. C.** The tool is there in every app. It makes no booking without a weight, and the description tells the app to ask and not to guess. The skill stays for the apps that can load it. (A) leaves 28 vets with incomplete bookings for an unknown time. (B) reaches the app, but the whole text is then sent with every request, for one missing field. (D) helps in this app only, and it must be built again when the app changes. *Domain 4, Building Universal AI Applications (4.11 Search with pgvector, Skills over MCP and Distribution).* Re-read: [Key concepts](#key-concepts)

**9. D.** Then a search for the corrected document finds the skills that need a new version. (A) shows how old a skill is, but not whether rule 9 is in it. (B) tells whom to ask, and it is the same name on all 14. (C) makes every skill long, and each correction would then change all of them. *Domain 4, Building Universal AI Applications (4.11 Search with pgvector, Skills over MCP and Distribution).* Re-read: [Key concepts](#key-concepts)

**10. A.** Rules, packaging, approval, then serving it privately. (B) packaging rules that the owner hasn't given yet; (C) serving before approval; (D) serving something that doesn't exist yet. *Domain 4, Building Universal AI Applications (4.11 Search with pgvector, Skills over MCP and Distribution).* Re-read: [Key concepts](#key-concepts)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-39-skills-over-mcp/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] A shared skill and per-company skills served over MCP with the standard extension
- [ ] Caller-specific results are privately cached; draft versions are never served; approvals are in the audit log
- [ ] Each company's owner decides who may connect, enforced at sign-in, with a test
- [ ] `NOTES.md` records which AI apps you tested and what each supported (`skills.png`)
- [ ] Tenant isolation: one company's skill is never listed or served to another, with a test
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** this step's main decision is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the step's main decision is yours, made before your AI argued the other side
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-39-done` and pushed

## References

- [20.11 How does a skill travel with the connector?](https://agentfactory.panaversity.org/building-ai-workers/mcp-apps/skills-that-travel-with-the-server/)
- [MCP extensions overview](https://modelcontextprotocol.io/extensions/overview)
- [Extensions client support matrix](https://modelcontextprotocol.io/extensions/client-matrix)

---

← [Step 38: Generative UI: The Screen Your Customer Asks For](../step-38-generative-ui/) · [Roadmap](../README.md#roadmap) · [Step 40: Plugins and the Directories](../step-40-plugins-and-the-directories/) →
