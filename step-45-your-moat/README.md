# Step 45: Your Moat

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts your next unfinished step by itself (or type `Teach me step 45` for this one) and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

If a well-funded rival copied your product today, would your users stay? That is the Scale stage's hardest question, and this step answers it with evidence. You build an edge-case suite from real scenarios your expert has seen, each one a case a generic competitor would get wrong, and it grows every time a new one appears: it is a map of your moat. You put the expert's knowledge into the product as Agent Skills and approved procedures, feed users' accept and reject signals into the learning loop, audit what your customers have built on you, add one deep integration they can build on, check whether your growth compounds, test what survives if your biggest platform or your main model provider shuts you out, score your venture on the five moats, and write a one-page moat narrative.

> 🚀 **For your venture:** a generic AI bookkeeper can categorize a coffee. Ledger Desk knows that a supplier's credit note in one format reverses last month's invoice, that a market stall's cash takings need a different close, and that one bank's feed duplicates refunds. Two hundred such cases, each from a real close, are what a copycat doesn't have.

> 🎓 **In a class?** This step is part of **class 27 of 31**. Open the [class 27 workspace](../docs/classes/class-27.md) for the day's plan and prompts. In class: instructions 1 to 4. At home: instructions 5 to 8, the practice questions and `NOTES.md`. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

**Time:** about 15 hours.

## Learn first

- [*The Founder's Playbook*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup), the Scale stage: turning domain expertise and institutional knowledge into AI context, compounding the data users generate, and creating workflow lock-in.
- [36.6 From reasoning to code](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-self-improvement-platform/from-reasoning-to-code/). Expertise that becomes code is expertise a rival must rebuild.
- [Five ways to protect your firm from the model makers](https://agentfactory.panaversity.org/from-skills-to-income/the-numbers-and-the-risks/#five-ways-to-protect-your-firm-from-the-model-makers). The five things to own (a niche, the data, the workflow, distribution and your choice of model), and what the record of failed AI startups shows.
- [16.3 Writing a skill with the expert](https://agentfactory.panaversity.org/building-ai-workers/skills-and-plugins/writing-a-skill-with-the-expert/). Growing the skills of steps 4 and 39.

**Official docs:**

- [QuickBooks Online: get started](https://developer.intuit.com/app/developer/qbo/docs/get-started) and [sandbox companies](https://developer.intuit.com/app/developer/qbo/docs/develop/sandboxes). The API and test companies for your first external adapter.
- [Xero: getting started](https://developer.xero.com/documentation/getting-started-guide/). A second accounting system to adapt to, with its own demo company.

## Why this step matters

Building is cheap now for everyone, including your competitors. What isn't cheap is what you learned doing the work: the edge cases, the expert's judgment, the corrections thousands of jobs produced, and the places your customers have woven you into their own work. A moat you can test is one you can defend to customers and investors, and one you know how to deepen every week.

## The trap to avoid

Mistaking features for a moat, or building a product that OpenAI, Anthropic or Google could ship next month as a feature of their own apps. Anything you can describe in a feature list, a funded rival can build in weeks with the same AI tools you use. A moat is what they can't copy quickly: your expert's judgment on the hard cases, the corrections thousands of real jobs produced, and the work your customers have built on top of you. If your moat page names features rather than evidence, the answer to the copycat question is "no".

## What you will learn

- Build an edge-case suite as a map of your moat
- Put the expert's knowledge into the product as skills and approved procedures
- Feed users' accept and reject signals into learning
- Audit your customers' integrations and switching cost
- Serve your governed door (DSoR) from a customer's own system, such as QuickBooks, with an adapter that passes the contract tests
- Build one integration customers build on
- Name the growth loops and network effects your product has, with a measure for each, and the ones it doesn't have yet
- Run the platform cut-off test: what survives if your biggest distribution platform, or your main model provider, shuts you out
- Score your venture on the five moats (niche, data, workflow, distribution, choice of model) and plan to fix the weakest
- Write a moat narrative that answers the copycat question

## What you will build

- `venture/product/test/edge-cases/`: an edge-case suite from real scenarios your expert has seen (anonymized, with synthetic data), each with why a generic competitor would get it wrong, run like the golden set, growing with every new case. At least twenty to start, with a process in `docs/edge-cases.md` for adding each new one.
- The expert's knowledge in the product: each edge case the worker got wrong becomes an approved document in your KSoR (`venture/ksor/`), and the skills of steps 4 and 39 grow with it, each naming the KSoR document and version it encodes, so a changed rule shows which skills are now stale.
- Accept and reject signals: every correction a reviewer makes recorded with its reason, feeding the experience records of step 43.
- `venture/docs/integration-audit.md`: what each customer has built on you (reports they rely on, processes that start from your events, people trained on your screens), what they depend on, and their switching cost, from your usage data and conversations.
- **Your first external adapter**: the governed door (DSoR) from step 18 served by the system your customers already use (for Ledger Desk, QuickBooks Online first, then Xero), built against the vendor's sandbox. Each company connects its own account with OAuth (tokens encrypted and refreshed, never in tool input); the adapter declares what the vendor can't do, respects its rate limits, never posts twice, and re-reads before acting, because the accountant may change records there directly. A timeout is `OUTCOME_UNKNOWN`, as [DSoR section 25](https://github.com/panaversity/dsor/blob/main/specs/dsor/03-execution.md#25-in-flight-exclusivity-unknown-outcomes-and-reconciliation) requires: it is never retried blindly, a reconciliation looks the entry up by its idempotency key (QuickBooks accepts one per request), and whatever it can't settle goes to a person, never the agent. The adapter declares, as a [DSoR connector](https://github.com/panaversity/dsor/blob/main/specs/dsor/05-bindings.md#35-connector-contract), whether the vendor supports a downstream idempotency key and an outcome lookup. It passes the same contract tests as `native-neon`, and a company's adapter is switched in its settings with no tool changed. Customers keep their books where they are; your worker does the work in them.
  - **Isolation without row-level security.** Row-level security protects only your Neon adapter. Here isolation rests on the OAuth tokens: each company's token is stored under its own key (`org:<orgId>:...`), looked up only from the verified company, and the external account it points to is checked on every call, so a mix-up can't post into another company's books. The cross-tenant suite runs against this adapter too.
  - **What you mirror, and what you read live.** Write down the rule in `docs/architecture.md`: the vendor's records are the truth and are read live before any write; you keep in Neon only what your product needs to work and prove itself (your audit log of every action, the embeddings that step 32's search by meaning uses, with a source ID and a "last synced" time, and the golden-set fixtures). Refresh the mirror from the vendor's change notifications (webhooks or a change feed) plus a nightly check, and mark anything older than your limit as stale rather than answer from it.
  - **Going live takes more than a sandbox.** Intuit and Xero review an app before it gets production access or a marketplace listing, and the review can take weeks, so start it as soon as the adapter passes in the sandbox. Run the contract tests against the vendor's sandbox nightly or by hand, not on every push, because they need the network and count against its rate limits; the fake adapter keeps CI fast.
- One deep integration on your step 29 public API: a webhook, export or endpoint that customers build on (for Ledger Desk, a webhook that tells a customer's accountant when a month is ready to sign), with documentation and tests.
- `venture/docs/growth-and-platform-risk.md`, in two parts:
  - **Growth loops and network effects.** For each loop you claim (for Ledger Desk: an accountant who receives the month-end webhook brings other clients; each correction makes the next close better for that customer; usage lifts your directory listing), write its steps, the measure that shows it turning (for example the share of new customers referred by existing ones), and its value today from your data. Say plainly which effects you don't have. A learning advantage counts only for what your customers allowed you to learn ([what the worker may learn](../docs/piggyback-protocol-pivot.md#what-the-worker-may-learn-and-what-it-may-not)), never by pooling one company's records with another's. Most young companies have no network effect yet: "none yet, and this is what would create one" is an honest answer.
  - **The platform cut-off test.** Suppose your biggest distribution platform (a marketplace, an AI app directory or an incumbent's API) shut you out tomorrow. From your own data, answer four questions: can the product still run (which hosts, adapters and accounts are yours); can you legally reach your customers (whose contact list and billing relationship it is, and what the platform's terms allow); what share of revenue would survive after 30 and 90 days; and what you would do in the first week. Then rehearse one part: switch the platform off for one made-up company in staging and run its work end to end through your direct channel. Run the same test for your **main model provider**: switch the worker to its second qualified model in staging and run the edge-case suite. If the results fall apart, you depend on one provider, and that provider can raise your price, change your results or cut you off. What you learn feeds your pivot triggers below.
- `venture/docs/moat.md`: it opens with a **five-moat scorecard**, then one page answering, with evidence, "if a well-funded rival copied the product today, would your users stay?", ending with your **pivot triggers** from the [Piggyback Protocol Pivot](../docs/piggyback-protocol-pivot.md#when-to-pivot-and-whether-to): the evidence (validation across vendors, domain coverage, scale, incumbent pressure) that would move you from depending on a vendor's platform to your own channel and records, each as a measure with a threshold you set (for example direct-channel CAC against marketplace CAC, the share of revenue that depends on one incumbent, the cost of each adapter), where each stands today, and whether you pivot at all: staying the expert-in-the-middle is a valid answer.
  - **The five-moat scorecard.** Score each moat from 0 (none) to 3 (strong, with evidence), and point to the evidence: **a niche** (the one problem you solve better than a general assistant, shown by the edge-case suite against a plain model), **the data** (records and corrections a rival can't copy, learned only with permission), **the workflow** (what customers have built around you, from the integration audit), **distribution** (the customer relationships and channels you own, from the cut-off test) and **your choice of model** (the edge-case suite on a second model). Then the **feature test**: if OpenAI, Anthropic or Google shipped your core feature in its own app next month, what would your customers still need you for? Name your weakest moat, the one thing you will do to raise it, and the date you'll score it again.

## Key concepts

- **Moat**: What makes your customers stay, and rivals struggle, even if your product is copied.
- **Edge case**: A real situation that generic software gets wrong and your expert gets right.
- **Workflow lock-in**: Customers' own work built around yours, so switching costs them.
- **Switching cost**: What a customer would lose, redo or retrain to leave you.
- **Growth loop**: A cycle in which using the product brings new customers or makes the product better, shown by a measure, not assumed.
- **Network effect**: The product becomes more valuable to each customer as more customers use it.
- **Platform cut-off test**: A rehearsal of losing your biggest platform, to see what of your product, customers and revenue survives.
- **Feature risk**: The chance that a model maker ships what your product does as a feature of its own app. The defence is a business they can't easily replace, not a better prompt.

## Outline

1. What a copycat can't copy
2. The edge-case suite
3. The expert's knowledge, in the product
4. Signals from every review
5. What customers build on you
6. Your first external adapter
7. One integration to build on
8. Growth loops and the platform cut-off test
9. The five-moat scorecard and the moat narrative

## Prerequisites

- [Step 44](../step-44-releases-and-typed-tools/)

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** The edge cases come from your expert's experience, not from Claude's imagination.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it argues that your moat is weaker than you think. As your **developer**, it builds the edge-case suite and the integrations. As your **domain expert**, it writes the hard edge cases a professional in the field meets, for your expert to confirm. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 45, and write your "Done when" sentence at the top of `step-45-your-moat/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-45-your-moat/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. The edge-case suite.** In sessions with your expert, collect real situations a generic competitor would get wrong. Write rough notes outside the repo.

```text
Here are anonymized notes on edge cases from our expert: [paste]. For each, write a test case in venture/product/test/edge-cases/ with synthetic data shaped like the real situation, the right answer as the expert gives it, and one line on why a generic competitor would get it wrong. Don't invent cases or answers. Then run the suite on our worker and on a plain model with no skills or memory, and show me where each fails.
```

**3. Knowledge in the product, and signals.**

```text
For every edge case the worker failed, propose the smallest addition to our skills or approved procedures that would fix it, with its source from the expert. I and the expert approve each. Then make sure every reviewer correction is recorded with its reason in the experience records, and that the edge-case suite runs in CI.
```

**4. Integrations.**

```text
From usage data and my notes on customer conversations (anonymized), draft venture/docs/integration-audit.md: what each customer segment has built on us, what they depend on, and their switching cost. Then help me spec one integration customers would build on, and build it with tests first: documented, versioned, signed where it sends events, and scoped to the customer's company.
```

Then build your first external adapter:

```text
Read the vendor's developer docs for [QuickBooks Online, or the system most of my customers use] and my port in src/dsor/ and test/contract/. In the vendor's sandbox, build an adapter for the port: OAuth per company (tokens encrypted, refreshed, never logged), its rate limits, a timeout treated as OUTCOME_UNKNOWN and reconciled by looking the entry up by its idempotency key (never retried blindly, and settled by a person if the lookup can't), a declared list of what it can't do, and a re-read before every write. Store each company's tokens under its own key, look them up only from the verified company, check the connected account on every call, and run the cross-tenant suite against this adapter. Write the mirror rule in docs/architecture.md: what we keep in Neon (audit log, search embeddings with source ID and last-synced time, golden-set fixtures), how webhooks and a nightly check refresh it, and when data counts as stale. Run the contract tests against it, and list every test it fails and why. Don't touch any tool. Then switch one made-up company to it in its settings and run a close end to end.
```

**5. Growth loops and the cut-off test.** First write in `NOTES.md`, on your own, the loop you believe drives your growth and the platform you would least like to lose.

```text
Read my NOTES.md guess, venture/docs/integration-audit.md, my funnel and channel records from step 41 and my usage data. Help me write venture/docs/growth-and-platform-risk.md. Part 1: for each growth loop I claim, its steps, the measure that shows it turning and its value today, and say plainly where the data shows no loop or no network effect. Part 2: the platform cut-off test for the platform I named: what still runs, whether we can legally reach our customers, what share of revenue survives after 30 and 90 days, and our first week's plan. Then help me rehearse it in staging: switch that platform off for one made-up company and run its work through our direct channel. Tell me what broke.
```

**6. The narrative.**

```text
Read the edge-case results, integration-audit.md, growth-and-platform-risk.md, learning-report.md and my unit economics. First I'll score our five moats myself in NOTES.md (niche, data, workflow, distribution, choice of model, each 0 to 3), before you see my scores. Then help me write venture/docs/moat.md: it opens with the five-moat scorecard, each score with the evidence behind it from these files, and the feature test (if OpenAI, Anthropic or Google shipped our core feature next month, what would customers still need us for?). Challenge any score my evidence doesn't support. Then one page that answers "if a well-funded rival copied the product today, would our users stay?" with evidence for and against. Then argue as the rival: how would you beat us, and what would it cost you? Add my answer.
```

**7. Talk it through with your co-founder.** Let a rival copy you. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
Be the well-funded rival who has just copied our product. Tell me your plan to win our customers within six months. Then step out of the role and tell me which part of our moat that plan can't touch, and which part it beats. Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md.
```

**8. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let Claude improve the work in rounds. Then, in GitHub Desktop, read the whole diff (no secrets, no personal details, no customer data), commit it as `step-45: <what you did>`, tag it `step-45-done` in **History**, and click **Push origin**.

## Testing targets

- The external adapter passes the same contract tests as `native-neon` in the vendor's sandbox, with any gaps declared, in a nightly or manual job
- The cross-tenant suite passes against the external adapter: one company's token never reaches another company's books
- Search and audit still work for a company on the external adapter, from the mirror, with stale entries marked

- At least twenty edge cases in CI, with the worker's and a plain model's results compared
- The integration's tests pass
- The cut-off rehearsal: with the platform switched off, a made-up company's work runs end to end through the direct channel, or what broke is recorded
- The edge-case suite runs on the worker's second qualified model, and the difference from the first is recorded

## Practice questions

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-45.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Fourteen questions written like the exam's, each at another startup's moment of decision. The first seven are on two shared cases: read the case, and look for the fact or the constraint that decides each question. The other seven stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 45` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: Thirty-six vineyards

> Tonel Claro, near Santa Cruz in Chile, prepares cellar records and delivery lists for 36 small vineyards. Ignacia runs it. Eusebio, a winemaker, checks each vineyard's papers.
>
> Twenty vineyards came through a growers' association. Fourteen of these had heard of it from a member that was already a customer. Sixteen came through two dealers, who get a fee. All the vineyards pay Tonel Claro directly. They have let it learn from their corrections for three harvests, and each lesson stays with its own vineyard.
>
> Eusebio has collected 46 edge cases. The worker gets 45 right, and 44 on its second model. A plain model without any skills now gets 43.
>
> Nine accountants serve 30 of the vineyards. Each month they type the totals from a PDF into their own programs. The vineyard Quebrada Lila puts evening loads on the delivery list of the next day, because its buyer's contract asks for this. No other vineyard does so. The cellar record always keeps the real day.
>
> **Constraints**
>
> 1. The accountants' programs can open a file. They can't receive messages from another system.
> 2. Before the harvest in March, Tonel Claro has time for one integration.

**1.** Ignacia scores the five moats. What should they work on first? *Choose one.*

- **A.** Asking the vineyards for wider permission to learn from their work
- **B.** Repairing the cases that fail only on the second model
- **C.** Collecting real cases that a plain model still gets wrong
- **D.** Finding a further channel beside the association and the dealers

**2.** Ignacia writes the page about growth loops. Which loop can they claim today, with a measure from their own data? *Choose one.*

- **A.** A customer tells another member of the association
- **B.** An accountant tells the other vineyards that they serve
- **C.** A dealer gets a fee, and looks for the next vineyard
- **D.** A correction at one vineyard makes the work better for all

**3.** The worker puts an evening load from Quebrada Lila on the wrong delivery list. Where should the repair go? *Choose one.*

- **A.** Into the worker's code, as one more check of the date
- **B.** Into Quebrada Lila's own rules, approved by its owner
- **C.** Into the shared skill, as a question for the winemaker
- **D.** Into the shared knowledge record, approved by Eusebio

**4.** Ignacia wants the accountants to build their monthly work on Tonel Claro. What should they build before March? *Choose one.*

- **A.** A monthly file with the totals, in the programs' format
- **B.** A page in the chat where accountants see the totals
- **C.** A signed webhook that says when a month is ready
- **D.** A public API with documents and a key for each accountant

#### Case 2: Bills at the car desks

> Tausi Hire, in Arusha, has an AI Worker that adds charges to customers' bills at 40 small car hire firms. All the firms pay the same price. Many of them keep their bills in Karibu Desk, a hire system with its own app shop. Zawadi has built an adapter for it.
>
> At these firms, the staff also change bills by hand in Karibu Desk. The cashier can see each line of a bill on the screen. The API gives only a bill's total, and whether it is closed.
>
> Once an hour, the product copies all open bills into Neon with one API call, and stores the time. At a busy firm, staff ask the worker about 300 questions a day, such as "How much does car 14 owe?" Most ask while the customer waits to pay. The worker adds about 20 charges a day there.
>
> **Constraints**
>
> 1. Karibu Desk allows 5,000 API calls a day for each firm.
> 2. It accepts no idempotency key, and it can't say what happened to an earlier call.
> 3. Its terms let it close its app shop and its API together, 30 days after a notice.

**5.** At 3 p.m. the worker adds a repair to a bill in Karibu Desk, and the call times out. The customer pays and leaves at 5 p.m. What should happen to the repair? *Choose one.*

- **A.** The cashier looks at the bill and settles it before five
- **B.** The nightly check compares all the bills and settles it
- **C.** The worker sends the same repair again, with the same key
- **D.** The worker looks the repair up by its key, then decides

**6.** Zawadi decides where the worker reads a bill at the busy firm. Which rule should it follow? *Choose one.*

- **A.** Answer from the copy, and use the copy before each charge as well
- **B.** Answer from the copy, and read live only when staff doubt the answer
- **C.** Answer from the copy and give its time, and read live before a charge
- **D.** Read live for every answer, and read live again before each charge

**7.** Zawadi runs the platform cut-off test for Karibu Desk.

```text
| Firms | They pay | Their bills are in |
| --- | --- | --- |
| 12 | through the app shop | Karibu Desk |
| 8 | Tausi Hire directly | Karibu Desk |
| 6 | through the app shop | Tausi's own records |
| 14 | Tausi Hire directly | Tausi's own records |
```

After a cut-off, what share of the revenue goes on without any change? *Choose one.*

- **A.** 55 percent
- **B.** 70 percent
- **C.** 50 percent
- **D.** 35 percent

#### Single questions

**8.** A startup in Hanoi plans the work of dental labs. A copy of the product will be on sale in January. The founder now asks what each customer would have to redo if it moved to the copy. Which TWO facts show a high cost of leaving? *Choose two.*

- **A.** A lab opens the product every day, and types the plan into its own system
- **B.** A lab starts each order when the startup's event reaches its own system
- **C.** A lab has trained 12 people on the review screens, and has 3,000 corrections stored
- **D.** A lab gives the product the best marks in every survey

**9.** A startup sells through a vendor's marketplace. Its written rule says: "We leave when two things are true. Our own channel wins customers for less than the marketplace does. And less than half of our revenue comes from this vendor." Today a customer costs $380 on its own channel and $400 in the marketplace. The vendor brings 70 percent of the revenue. A rival left last week. What should the founder do? *Choose one.*

- **A.** Leave now, because the startup's own channel has become the cheaper one
- **B.** Leave now, because the rival could win the customers outside the marketplace
- **C.** Stay, and raise the limit for the vendor's share to 70 percent of revenue
- **D.** Stay, and put more of the sales work into the startup's own channel

**10.** A startup's worker checks customs forms. Its edge-case suite should show what a rival with a plain model can't copy. Its golden set should show whether the worker does its daily work well. The expert has time to add one case to the edge-case suite this week. Which one should it be? *Choose one.*

- **A.** A real form that the worker got right and a plain model got wrong
- **B.** A real form that the worker got wrong and a plain model got right
- **C.** A form made up by the coding agent, which both of them got wrong
- **D.** A real form from the largest customer, which both of them got right

**11.** Most customers of a startup came through one AI app's directory. The product also runs on the startup's own site, and customers pay the startup directly by card. The worker has passed its tests on a second model. The directory doesn't give sellers the customers' addresses, but its terms let a seller ask customers for them. What should the founder do first to be ready for a cut-off? *Choose one.*

- **A.** Move the payments of all customers to an account of its own
- **B.** Test the worker on a third model from another provider
- **C.** Ask each customer for an address, and for leave to write to it
- **D.** Copy the product to a second host, and switch between the two

**12.** For two months, a startup's dream has found no lesson for one customer. Yet the customer's reviewers rejected 40 of 300 drafts in that time. The log shows who rejected each draft and when, and nothing else. What should the founder change first? *Choose one.*

- **A.** The review screen, so that each rejection is stored with a reason
- **B.** The dream, so that it runs every night and not once a week
- **C.** The dream's model, so that a stronger one looks for the pattern
- **D.** The dream's sources, so that it reads other customers' reviews too

**13.** A startup in Accra writes summaries of meetings between schools and parents. A teacher then approves each summary, and it goes into the school's official records. Of its 40 schools, 36 use this last part every week. Next month, a model maker will offer meeting summaries for free in its own app. Where should the founder put the next three months? *Choose one.*

- **A.** Into summaries that are better than the model maker's
- **B.** Into a lower price, so that schools have no reason to leave
- **C.** Into the way from the approval to the school's records
- **D.** Into summaries in five more languages of the region

**14.** A startup's main model gets 57 of its 60 edge cases right, and a second model gets 38. The main provider will raise its price by half next month. Today the model costs the startup $2 of each $40 that a customer pays, so it will cost $3. What should the founder do now? *Choose one.*

- **A.** Move the worker to the second model with a canary
- **B.** Move the small customers to the second model first
- **C.** Raise the customers' price before the new cost starts
- **D.** Pay the new price, and repair the cases on the second model

### Answers

<details>
<summary>Open the answers only after you have answered all fourteen</summary>

**1. C.** A plain model now gets 43 of the 46 cases, and the worker gets 45. The suite hardly shows anything that a general assistant can't do, so the niche is the weakest moat. (A) is right where learning isn't allowed yet. These vineyards agreed to it three harvests ago. (B) is worth doing, but the loss is small. On the second model, the worker still gets 44 right. (D) is a good plan when one platform holds the customers. Here there are three sources, and all the vineyards pay Tonel Claro directly. *Domain 3, Market Entry and Defensibility (3.2 The Moat).* Re-read: [What you will build](#what-you-will-build)

**2. A.** Fourteen of the 36 vineyards heard of Tonel Claro from a customer. So using the product brings new customers, and the share that came this way is the measure. (B) is a loop that many products for small firms hope for. No vineyard here has come through an accountant yet. (C) is a channel that brings customers for money. It stops when the fee stops, so it isn't a loop. (D) would be a network effect, but each lesson stays with the vineyard that it came from. *Domain 3, Market Entry and Defensibility (3.2 The Moat).* Re-read: [What you will build](#what-you-will-build)

**3. B.** Only this vineyard's contract asks for the next day's list. As a rule of one company, it corrects the lists there and changes nothing for the other 35. (A) gives one buyer's contract a place in everyone's code, and the next contract would need new code. (C) would ask all 36 vineyards about something that is clear for each of them. (D) is the usual way for an edge case, because most of them are true for every customer. Here it would put the loads of 35 other vineyards on the wrong list. *Domain 3, Market Entry and Defensibility (3.2 The Moat).* Re-read: [Step 39, Key concepts](../step-39-skills-over-mcp/#key-concepts)

**4. A.** The accountants' programs can open a file but can't receive a message (constraint 1). With the file, 30 vineyards' monthly work starts from Tonel Claro, and leaving would cost them that. (B) shows the same totals in a nicer way, but the accountants would still type them. (C) is a strong integration where the other system can listen. These programs can't. (D) lets others build anything, but these programs can't call it, and nine accountants won't write code. *Domain 3, Market Entry and Defensibility (3.2 The Moat).* Re-read: [What you will build](#what-you-will-build)

**5. A.** The outcome is unknown, and Karibu Desk can't tell the worker what happened (constraint 2). A person can see the line on the screen while the customer is still there. (B) is a good last safety net, but the customer will have left hours before it runs. (C) is safe only when the vendor recognizes the key. Here the customer might pay for two repairs. (D) is the right way with a vendor that stores the key and answers such a question. This one does neither. *Domain 4, Building Universal AI Applications (4.6 The Three Governed Records).* Re-read: [What you will build](#what-you-will-build)

**6. D.** Customers pay on these answers, and staff change bills by hand, so a total from the last hour can be wrong. About 300 answers, 20 reads and 20 charges a day are far below the limit of 5,000 calls (constraint 1). (A) saves calls that nobody has to save. The bill may have been closed since the last hour, and the charge would go wrong. (B) sounds practical, but staff can't see that a total is old. The customer has left before anybody doubts it. (C) is the best rule when the limit is tight. Here the customer would pay an old total, though a live one costs nothing extra. *Domain 4, Building Universal AI Applications (4.6 The Three Governed Records).* Re-read: [What you will build](#what-you-will-build)

**7. D.** The app shop and the API can close together (constraint 3). Only the 14 firms that pay directly and have their bills in Tausi's own records are untouched, and 14 of 40 is 35 percent. (A) counts all 22 firms that pay directly. Eight of them have bills that the worker can no longer reach. (B) takes away only the 12 firms that lose both. Losing one of the two is enough to stop the work or the payment. (C) counts all 20 firms in Tausi's own records. Six of them pay through the app shop, so their payments stop. *Domain 3, Market Entry and Defensibility (3.1 Market Entry with the PPP Strategy).* Re-read: [What you will build](#what-you-will-build)

**8. B, C.** The lab in (B) would have to build the start of every order again. In the lab in (C), 12 people would learn new screens, and a copy wouldn't know the corrections. (A) shows that the product is used a lot. But a plan from the copy could be typed in just as well. (D) is good news, but it costs a happy lab nothing to try the copy. *Domain 3, Market Entry and Defensibility (3.2 The Moat).* Re-read: [Key concepts](#key-concepts)

**9. D.** One of the two conditions is true, and the other is far away. More sales through its own channel lower the vendor's share, and they already cost less. (A) would be right if the cost were the only condition, but leaving now puts 70 percent of the revenue at risk. (B) follows a rival whose numbers nobody here knows. (C) changes the limit after seeing the number, and then the rule no longer warns of anything. *Domain 3, Market Entry and Defensibility (3.1 Market Entry with the PPP Strategy).* Re-read: [What you will build](#what-you-will-build)

**10. A.** The case is real, and it shows something that the worker can do and a plain model can't. (B) is useful, but it shows a weakness of the worker. It belongs in the golden set, with a repair. (C) looks hard, but no customer has ever sent such a form, and no expert has met it. (D) belongs in the golden set, as it is daily work. A rival would get it right too. *Domain 3, Market Entry and Defensibility (3.2 The Moat).* Re-read: [What you will build](#what-you-will-build)

**11. C.** The product, the payments and the model would all survive. But after a cut-off, the startup couldn't tell most of its customers where to find it. (A) is right when a platform collects the money, but here the customers already pay the startup. (B) prepares for the loss of a model provider, and one tested second model already does this. (D) helps when the host fails. The directory isn't the host, and the site would keep running. *Domain 3, Market Entry and Defensibility (3.1 Market Entry with the PPP Strategy).* Re-read: [What you will build](#what-you-will-build)

**12. A.** The dream can only learn from what is recorded, and the log doesn't say what was wrong with the 40 drafts. (B) helps when evidence comes in fast, but more runs would read the same empty records. (C) helps when the evidence is there and the model misses it. (D) would bring more examples, but a dream may read only one company's records. *Domain 4, Building Universal AI Applications (4.13 Improving the Worker Safely).* Re-read: [What you will build](#what-you-will-build)

**13. C.** The summary will soon be free, but the free app doesn't get a teacher's approval into the school's records. Nearly all the schools use this part, so it is what they would still need. (A) is where the startup is weakest. The model maker will improve its free summaries faster than a small team can. (B) can't beat a price of zero, and it leaves less money for what the schools need. (D) would open new schools for a while. But a new language is easy for a model maker to add. *Domain 3, Market Entry and Defensibility (3.2 The Moat).* Re-read: [Key concepts](#key-concepts)

**14. D.** The rise costs one dollar in 40, but the second model fails 22 of the 60 cases. So the startup can pay, but it couldn't leave this provider if it had to, and that is the gap to close. (A) is right when the second model passes the suite. (B) limits the harm to fewer customers, but they would get wrong results too. (C) is right when a cost takes much of the price. Here it would upset customers over one dollar. *Domain 3, Market Entry and Defensibility (3.2 The Moat).* Re-read: [What you will build](#what-you-will-build)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-45-your-moat/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] An edge-case suite of at least twenty real scenarios, synthetic data only, run in CI, with a process for adding new ones
- [ ] The expert's knowledge added as skills or procedures for each failed case, approved by the expert
- [ ] `integration-audit.md` and one integration customers build on, documented and tested
- [ ] `moat.md` answers the playbook's question with evidence: if a well-funded rival copied the product today, would your users stay? It ends with your pivot triggers as measures with your own thresholds, where each stands, and your decision whether to pivot at all
- [ ] Tenant isolation: the integration sends each company only its own events, signed, with a test
- [ ] `moat.md` opens with the five-moat scorecard: each moat scored 0 to 3 with its evidence, the feature test answered, and the weakest moat with one action and a date to score it again
- [ ] `growth-and-platform-risk.md` names each growth loop with its measure and today's value (or says there is none yet), and answers the platform cut-off test from your data, with the rehearsal's result, for your biggest platform and your main model provider
- [ ] An external DSoR adapter (for Ledger Desk, QuickBooks Online) passing the contract tests in the vendor's sandbox, switched per company with no tool changed
- [ ] Tenant isolation: each company's vendor tokens stored under its own key and the cross-tenant suite passing against the external adapter
- [ ] The mirror rule written in `docs/architecture.md`, and the vendor's production review and, where it runs one, its marketplace listing started (or a date set to start them)
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** this step's main decision is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the step's main decision is yours, made before your AI argued the other side
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-45-done` and pushed

## References

- [*The Founder's Playbook*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup)
- [36.6 From reasoning to code](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-self-improvement-platform/from-reasoning-to-code/)

---

← [Step 44: Releases and Typed Tools](../step-44-releases-and-typed-tools/) · [Roadmap](../README.md#roadmap) · [Step 46: The Company Runs on Workers](../step-46-the-company-runs-on-workers/) →
