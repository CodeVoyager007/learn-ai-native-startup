# Step 37: Get Paid

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts your next unfinished step by itself (or type `Teach me step 37` for this one) and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

A company is a business when customers pay it. In this step you put your price live in Stripe (test mode while you build), charging per accepted result, metered from your usage rows, with disputes and credits. Every call to your product checks, on your server, who the caller is and whether their company has paid; payment always happens outside the AI, never through a checkout inside a chat screen. You set plans by seat, organization, subscription or use, with limits per customer, write an order form and terms, turn the contract of success into a renewal, and work out how you will receive payments from abroad.

> 🚀 **For your venture:** Ledger Desk charges each shop a monthly fee per closed month, by volume band, invoiced when the accountant signs the close. A month the accountant rejected isn't charged. A shop that hasn't paid can still read its books, but no new close starts.

> 🎓 **In a class?** This step is part of **class 22 of 31**, with step 36. Open the [class 22 workspace](../docs/classes/class-22.md) for the day's plan and prompts. In class: instructions 1 and 2. At home: instructions 3 to 7, the practice questions and `NOTES.md`. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

**Time:** about 10 hours.

## Learn first

- [37.4 Pay for accepted work](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-economics-of-digital-ftes/pay-for-accepted-work/). Charging for results a person accepted, and what to do about disputes.
- [From Skills to Income](https://agentfactory.panaversity.org/from-skills-to-income/overview/) and its page [Why the value stays on your server](https://agentfactory.panaversity.org/from-skills-to-income/why-the-value-stays-on-your-server/). Why your paid check lives on your server, not in a prompt or a skill file.
- [17.9 How do you charge for a connector?](https://agentfactory.panaversity.org/building-ai-workers/connectors-and-mcp/charging-for-a-connector/). Payment around an MCP connector, done outside the AI.

**Official docs:**

- [Stripe: usage-based billing](https://docs.stripe.com/billing/subscriptions/usage-based). Metering usage and billing for it.
- [Stripe: test mode](https://docs.stripe.com/test-mode). Building without real money.
- [MCP: Elicitation, URL mode](https://modelcontextprotocol.io/specification/2026-07-28/client/elicitation#url-mode-elicitation-requests). Sending a person from the chat to your own payment page, without card details passing through the AI.
- [Stripe: global availability](https://stripe.com/global). Whether Stripe is available where your company is registered; if not, use the payment processors available in your country, from their official documentation.
- [Founding across borders](../docs/founding-across-borders.md). Getting paid by customers in other countries, merchant of record or your own account, currency and tax.

## Why this step matters

Getting paid tests everything before it: whether the value is real, whether the price is right, and whether your product can tell a paying customer from one who hasn't paid. Charging per accepted result also keeps you honest: you earn only when your worker's output was good enough for a person to accept.

## Why this technology for a startup: metered billing with a paid check on the server

- **What it is.** Stripe holds your prices, customers and subscriptions, and charges from usage you report. Your server checks, on every call, whether the caller's company has an active plan and is within its limits.
- **Why a founder uses it.** Your price is per result, which needs metering; your customers are companies, which need plans and limits per company.
- **What it solves.** Revenue that depends on trust; customers who keep using without paying; prices that can't follow usage.
- **Alternatives.** Manual invoices (fine for the first five customers, then a burden), or a marketplace's billing (convenient, with their fee and their rules).

## What you will learn

- Model plans by seat, organization, subscription or use, and choose one
- Meter accepted results from usage rows, with disputes and credits
- Check payment status on the server on every call, outside the AI
- Write an order form and terms, and turn a contract of success into a renewal
- Receive payments from abroad, with the processors available to you

## What you will build

In `venture/product/`:

- Stripe in test mode: products and prices for your plans, customers per company, and usage reported per accepted result from usage rows (accepted means a person approved it), with a unique key for each result in our own database, and idempotency keys on the reports, so a result is never charged twice (Stripe remembers a key for about a day).
- A paid check in the tenant module: every API call, MCP call and process start checks the company's plan and limits on the server. Unpaid companies can read but not start new work. No payment ever happens inside a chat screen: the connector sends people to a payment page on your own site.
- Disputes and credits: a customer can dispute a result; an upheld dispute issues a credit and marks the result rejected.
- Tests: a rejected result is never charged; a repeated usage report charges once; an unpaid company can't start new work; one company's usage never appears on another's invoice.

In `venture/docs/`:

- `pricing.md`: the plan you chose and why (from step 36's floor), the limits per plan, and what happens at each limit.
- `order-form.md` and `terms.md`: plain-words drafts, with a note that a lawyer reviews them before use.
- `renewal.md`: how each pilot's contract of success becomes a paid renewal.
- `payments-from-abroad.md`: how you receive payments from customers in other countries, using the processors available where your company is registered, from their official documentation.

If a pilot customer pays for real, a redacted invoice in `venture/evidence/payments/` is the evidence.

## Key concepts

- **Accepted result**: A piece of work a person approved; the unit you charge for.
- **Metered billing**: Charging from usage reported as it happens.
- **Paid check**: A server-side check of a company's plan and limits on every call.
- **Credit**: Money returned against a disputed result.
- **Order form**: The document a customer signs to buy a plan.

## Outline

1. What you charge for
2. Plans and limits
3. Metering accepted results
4. The paid check on every call
5. Disputes and credits
6. Order forms, terms and renewals
7. Payments from abroad

## Prerequisites

- [Step 36](../step-36-know-your-numbers/)
- A Stripe account in test mode, or the official sandbox of the processor available to you

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** Treat this step as high-risk work: it moves money. Test mode only until you have reviewed it.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks what you will do when a customer pays late. As your **developer**, it builds billing tests first, with payment outside the AI. As your **domain expert**, it explains how clients in the field expect to be invoiced and to pay. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 37, and write your "Done when" sentence at the top of `step-37-get-paid/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-37-get-paid/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Choose the plan.** Decide first, yourself: write in `venture/docs/decision-log.md` which pricing model you would choose (by seat, by organization, by subscription or by use) and why, and commit it before you ask your AI.

```text
Read venture/docs/unit-economics.md, my pilots' contracts of success and book lesson 37.4. Lay out plans by seat, by organization, by subscription and by use for my product, with what each would have charged my pilot customers last month and the margin at each. Don't recommend one: compare the numbers with the choice I logged in venture/docs/decision-log.md, tell me where they argue against it, and ask me one question at a time. I decide. Write my choice and its limits in venture/docs/pricing.md.
```

**3. Tests first, then billing.**

```text
Read the Stripe usage-based billing docs. Write failing tests: a rejected result is never charged; the same usage report sent twice charges once; an unpaid company can read but can't start new work through the API, the MCP server or a schedule; one company's usage never appears on another's invoice; an upheld dispute issues a credit. Then build it in Stripe test mode: products and prices from pricing.md, a Stripe customer per company, usage reported per accepted result with an idempotency key, and the paid check in the tenant module. Keep Stripe keys in .dev.vars and Worker secrets only.
```

**4. Payment stays outside the AI.**

```text
Make sure no payment can be made inside a chat: when an unpaid company's user calls the MCP connector, the tool asks the person to pay through MCP URL-mode elicitation, which opens the payment page on our own site outside the chat, and returns a clear message with a link to our plans page for apps without elicitation. If the connector is listed in a directory, follow its rules on payment links. No card details ever pass through the chat or the model. Add a test. Then show me the whole flow in test mode: sign up, pay, run a job, have it accepted, see it metered, dispute it, see the credit.
```

**5. The paperwork.**

```text
Draft venture/docs/order-form.md, terms.md and renewal.md in plain words, from pricing.md and my contracts of success, with a note that a lawyer reviews them before use. Then help me write payments-from-abroad.md: for the country where my company is registered, which processors can receive payments from customers abroad, their fees and payout times, from their official docs (link each). Don't guess availability; say where I must check.
```

**6. Talk it through with your co-founder.** Handle a disputed invoice. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
Play a customer disputing an invoice: 'Your worker's result was wrong, so we won't pay for it.' Let me respond. Then tell me what our terms, our acceptance check and our records say, and whether I kept the customer while keeping the rule. Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md.
```

**7. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let Claude improve the work in rounds. Then, in GitHub Desktop, read the whole diff (no secrets, no personal details, no customer data), commit it as `step-37: <what you did>`, tag it `step-37-done` in **History**, and click **Push origin**.

## Testing targets

- The billing tests pass in test mode, including never charging twice and never charging a rejected result
- The whole flow, from sign-up to credit, run in test mode

## Practice questions

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-37.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Ten questions written like the exam's, each at another startup's moment of decision. The first five are on one shared case: read the case, and look for the fact or the constraint that decides each question. The other five stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 37` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: Rosters for dive resorts

> Lawod, in Cebu, plans the weekly staff rosters of dive resorts. A roster is accepted when the resort's manager approves it, and it costs 900 pesos. Managers often change an approved roster and approve it again, sometimes three times. The price is for one week at one resort, with all its changes.
>
> Small resorts pay by card before each month. Now Karagatan, a chain of nine resorts, wants to sign. Each of them is open all year and needs one roster a week. Karagatan's finance team sets its budget in January, and pays no bill that differs from the agreed amount. Its order form says that a bill is due after 45 days.
>
> A diving association in Thailand and Japan wants the rosters for its 150 resorts. Lawod expects 600,000 pesos a month from them.
>
> **Constraints**
>
> 1. Lawod answers for a roster that goes against the resort's staff list. The resort answers for what is in the list.
> 2. For money from abroad, Lawod's own account costs 4 percent, and an accountant for foreign sales taxes 20,000 pesos a month. A merchant of record costs 10 percent, and handles these taxes.

**1.** Each accepted roster writes one billing row, and Lawod's database refuses a second row with the same key. What should the key be made from? *Choose one.*

- **A.** The ID of the worker's run
- **B.** The content of the roster
- **C.** The ID of the approval
- **D.** The resort and the week

**2.** Which plan should Lawod offer to Karagatan? *Choose one.*

- **A.** A price for each manager who can sign in
- **B.** A low fixed price, and more for busy months
- **C.** The usual 900 pesos for each accepted roster
- **D.** A fixed price a month for each resort

**3.** Karagatan gets its first bill on 1 March. On 20 March no money has come, and one of its managers asks for next week's roster. What should the server do? *Choose one.*

- **A.** Start the roster, and say nothing of the bill
- **B.** Let the manager read, but start nothing new
- **C.** Start the roster, but hold it until the money comes
- **D.** Refuse every call until the money has come

**4.** How should Lawod receive the money from Thailand and Japan? *Choose one.*

- **A.** Through a merchant of record, for all sales abroad
- **B.** Through its own account, with the accountant
- **C.** Through whichever of the two each resort prefers
- **D.** Through its own account, and see to the taxes later

**5.** A manager won't pay for last week's roster, because a guide had to work on a day off. The staff list doesn't show this day off. How should Lawod handle the dispute? *Choose one.*

- **A.** Give a credit for the one shift that was wrong
- **B.** Keep the charge, and show what the list said
- **C.** Give a credit for the roster, and mark it as rejected
- **D.** Take the week out of the usage rows

#### Single questions

**6.** A startup checks a company's plan each time a person opens its connector. One company's plan ended at midnight. At 2 a.m. its import started from a schedule, as every night, and did paid work until 4 a.m. No person took part. What should change? *Choose one.*

- **A.** The company's staff can't sign in once the plan has ended
- **B.** The schedule of a company is deleted when its plan ends
- **C.** The night's work is put on the next bill
- **D.** The plan is also checked when a process starts

**7.** A company has added a startup's connector by its URL. Its plan has ended, and a user asks for a new report in the chat. The AI app can ask the user for a confirmation, and it can open a web page if the user agrees. What should the founder build? *Choose one.*

- **A.** A card form on a screen in the chat, built with the standard API
- **B.** A question whether to open the startup's own payment page
- **C.** A question whether to pay, and then a tool that takes the card number
- **D.** The report first, and a payment link under the finished work

**8.** A startup in Kigali charges for each translation that a customer's editor accepts. The invoice for May says 212. The customer's finance team writes: "We don't believe that we accepted so many. Please show us." Which TWO records answer this? *Choose two.*

- **A.** The number of model calls that the customer's jobs used in May
- **B.** The usage rows for May, one for each accepted translation
- **C.** The approvals, with the name of the editor and the time
- **D.** The total for May on the payment processor's page

**9.** A pilot's contract of success names 90 percent of reports on time, and then a price of $600 a month. The pilot reached 93 percent. The team wants to keep the product. A new finance director signs the contracts now, and asks for "one more free month, to have a look". What should the founder offer? *Choose one.*

- **A.** The free month, with the same goal as before
- **B.** A price of $400 for the first half year
- **C.** The order form at $600, and a talk about the pilot's results
- **D.** A new pilot, with a goal that the director chooses

**10.** Exhibit: the plans of a startup that checks export papers.

| Plan | Price a month | Accepted results included |
| --- | --- | --- |
| Starter | $49 | 20, and $3 for each one more |
| Growth | $199 | 100 |

Most customers have about the same number each month. The founder wants to tell a Starter customer when Growth would cost less.

From how many results a month is that? *Choose one.*

- **A.** From 21 results
- **B.** From 51 results
- **C.** From 71 results
- **D.** From 101 results

### Answers

<details>
<summary>Open the answers only after you have answered all ten</summary>

**1. D.** One week at one resort is charged once, whatever changes later. A second approval days later finds the row there and adds nothing to the bill. A payment processor may forget a repeated key after a day or so, so this rule belongs in Lawod's own table. (A) is new each time the worker changes the roster, so the week is charged again. (B) changes as soon as one shift moves, and the same week then looks like a new one. (C) is right when each approval is a new piece of work. Here three approvals of one week would be charged three times. *Domain 7, Unit Economics, Pricing and Growth (7.1 Pricing per Result and Getting Paid).* Re-read: [What you will build](#what-you-will-build)

**2. D.** The finance team pays only a known amount. As each resort needs one roster every week, a fixed price still follows the work that is accepted. (A) is a known amount, but one manager per resort says little about the value of the rosters. (B) gives a different bill in busy months, and the finance team won't pay it. (C) ties the price to the result, and it suits the small resorts. But months have four or five weeks, so the bills would differ. *Domain 7, Unit Economics, Pricing and Growth (7.1 Pricing per Result and Getting Paid).* Re-read: [What you will learn](#what-you-will-learn)

**3. A.** The bill is due after 45 days, so on 20 March nothing is late. The plan is active, and the paid check has to know that. (B) is right for a company that hasn't paid what is due. Karagatan still has almost four weeks. (C) breaks the agreement as well. The resort needs the roster now, and its bill isn't late. (D) goes further than the product does with a late payer, who can still read. *Domain 7, Unit Economics, Pricing and Growth (7.1 Pricing per Result and Getting Paid).* Re-read: [What you will build](#what-you-will-build)

**4. B.** At 600,000 pesos a month, the own account costs 24,000 plus 20,000 for the accountant, so 44,000. A merchant of record costs 60,000. (A) is the simplest way, and it is cheaper while sales abroad are small. At this size it costs 16,000 pesos more each month. (C) needs the accountant as soon as one resort pays into the own account, and still pays 10 percent on the others. (D) looks cheapest, but the taxes are owed from the time of the sale, whether somebody deals with them or not. *Domain 7, Unit Economics, Pricing and Growth (7.1 Pricing per Result and Getting Paid).* Re-read: [Learn first](#learn-first)

**5. B.** The roster followed the list, and the resort answers for the list (constraint 1). The dispute isn't upheld, and the record shows why. (A) sounds fair, but nothing was sold by the shift, and Lawod made no mistake in it. (C) is right when a dispute is upheld. Here the worker did what the resort's own data said. (D) hides what happened. The rows and the bills would no longer agree. *Domain 7, Unit Economics, Pricing and Growth (7.1 Pricing per Result and Getting Paid).* Re-read: [What you will build](#what-you-will-build)

**6. D.** The import went through a door that has no check. A check at each start closes it for schedules, calls and everything that comes later. (A) stops the people, but the schedule doesn't sign in. It would also stop them from reading their own data. (B) stops this one import. Other processes would still start, and the schedule must be built again when the company pays. (C) hopes for money from a company that has no plan. *Domain 7, Unit Economics, Pricing and Growth (7.1 Pricing per Result and Getting Paid).* Re-read: [What you will build](#what-you-will-build)

**7. B.** The person leaves the chat and pays on the startup's own page, so no card details pass through the chat or the model. The report starts after the server sees the plan. (A) looks simple for the user, but the standard API doesn't make a chat screen the place for card details. (C) asks politely, and then the card number goes through the model. (D) does paid work for a company without a plan. *Domain 7, Unit Economics, Pricing and Growth (7.1 Pricing per Result and Getting Paid).* Re-read: [Build it with Claude Code (or Codex)](#build-it-with-claude-code-or-codex)

**8. B, C.** The rows show which 212 translations are on the bill, and the approvals show who accepted each one. (A) explains the startup's costs. One translation can need many calls, or a call can end in a rejected text. (D) shows the number that the startup itself has reported, so it repeats the claim and doesn't prove it. *Domain 7, Unit Economics, Pricing and Growth (7.1 Pricing per Result and Getting Paid).* Re-read: [Key concepts](#key-concepts)

**9. C.** The goal was met, so the agreed price is due. The director is new and needs to see the results, and that takes a talk, not a month. (A) tests again what has been proved, and it teaches the customer that work is free. (B) lowers a price that nobody has called too high. (D) is right when the director needs something that the pilot didn't test. Nothing here says so. *Domain 7, Unit Economics, Pricing and Growth (7.1 Pricing per Result and Getting Paid).* Re-read: [Key concepts](#key-concepts)

**10. C.** With 70 results, Starter costs 49 + 50 x 3 = $199, the same as Growth. The next one makes it $202. (A) is the first result with an extra price, and Starter then costs only $52. (B) finds the 50 extra results, but it forgets the 20 that are included. (D) is the limit of Growth. A customer who waits until then pays far too much for a long time. *Domain 7, Unit Economics, Pricing and Growth (7.1 Pricing per Result and Getting Paid).* Re-read: [Key concepts](#key-concepts)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-37-get-paid/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] Prices in Stripe test mode (or your processor's sandbox), charging per accepted result, metered from usage rows with idempotency keys
- [ ] The paid check runs on the server on every API call, MCP call and process start; payment never happens inside a chat
- [ ] `pricing.md`, `order-form.md`, `terms.md`, `renewal.md` and `payments-from-abroad.md` are written
- [ ] If a customer paid for real, a redacted invoice is in `venture/evidence/payments/`
- [ ] Tenant isolation: one company's usage never appears on another's invoice, with a test
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** this step's main decision is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the step's main decision is yours, made before your AI argued the other side
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-37-done` and pushed

## References

- [37.4 Pay for accepted work](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-economics-of-digital-ftes/pay-for-accepted-work/)
- [Stripe: usage-based billing](https://docs.stripe.com/billing/subscriptions/usage-based)
- [17.9 How do you charge for a connector?](https://agentfactory.panaversity.org/building-ai-workers/connectors-and-mcp/charging-for-a-connector/)

---

← [Step 36: Know Your Numbers](../step-36-know-your-numbers/) · [Roadmap](../README.md#roadmap) · [Step 38: Generative UI: The Screen Your Customer Asks For](../step-38-generative-ui/) →
