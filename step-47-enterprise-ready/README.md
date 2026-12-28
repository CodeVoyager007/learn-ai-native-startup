# Step 47: Enterprise Ready

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts your next unfinished step by itself (or type `Teach me step 47` for this one) and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

Larger customers buy differently. Before a multi-year contract, their procurement, security and legal teams ask for things a small customer never does. In this step you find out what three target accounts would ask for, and build it: a gap analysis, product documentation a customer's team can use, a support playbook with response times, service levels backed by your step 35 measurements, single sign-on through Better Auth, and a sandbox tenant and demo environment that sells while you are busy.

> 🚀 **For your venture:** an accounting firm with forty small-business clients wants to run all of them on Ledger Desk. It asks for single sign-on for its staff, a 99.5 percent service level on closes, a named support contact, documentation for its team, and a sandbox to try it with made-up clients first.

> 🎓 **In a class?** This step is part of **class 28 of 31**, with step 46. Open the [class 28 workspace](../docs/classes/class-28.md) for the day's plan and prompts. In class: instructions 1 and 2 (second meeting). At home: instructions 3 to 6, the practice questions and `NOTES.md`. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

**Time:** about 10 hours.

## Learn first

- [*The Founder's Playbook*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup), the Scale stage: scaling technical operations into enterprise-grade infrastructure.
- [18.14 How does a company come in, change and leave?](https://agentfactory.panaversity.org/building-ai-workers/securing-connectors/a-companys-life/) and [18.15 Running the sign-in server](https://agentfactory.panaversity.org/building-ai-workers/securing-connectors/the-sign-in-server-you-run/).
- [19.7 Shared tables, or a database per company?](https://agentfactory.panaversity.org/building-ai-workers/business-data-and-retrieval/three-ways-to-keep-data-apart/). When an enterprise customer pays for its own database.

**Official docs:**

- [Better Auth: SSO plugin](https://better-auth.com/docs/plugins/sso). Single sign-on with OIDC and SAML, linked to a company.

## Why this step matters

One enterprise customer can be worth fifty small ones, and losing one at procurement after months of selling is painful. Knowing in advance what they will ask, and having it ready, shortens the sale and raises the price you can charge. It also makes your product better for everyone.

## Why this technology for a startup: single sign-on

- **What it is.** Signing in through the customer's own identity provider (OIDC or SAML), so their IT team controls who can reach your product. Better Auth's SSO plugin links each provider to one company's organization.
- **Why a founder uses it.** Enterprise security teams expect it before signing, and it lets their IT remove a leaver everywhere at once.
- **What it solves.** Lost deals at procurement, and accounts that outlive the people who left the customer.
- **Alternatives.** An identity platform such as Auth0, WorkOS or Okta's own (more features, a monthly bill per connection), or building SAML yourself (don't).

## What you will learn

- Run a gap analysis against what enterprise procurement asks for
- Write product documentation a customer's team can use
- Set up support with response times you can keep
- Offer service levels backed by measurements
- Add single sign-on per company
- Build a sandbox tenant and a demo environment

## What you will build

- `venture/docs/enterprise/gap-analysis.md`: for three target accounts (by segment and size, never by name in Git), what their procurement, security and legal teams will ask for before a multi-year contract, from your conversations and public procurement requirements; what you have; the gaps; and a plan.
- `venture/docs/product/`: documentation a customer's team can use: getting started, roles and permissions, the review screens, the connector and plugin, the API and integration, data and deletion, and an FAQ.
- `venture/docs/enterprise/support-playbook.md`: channels, hours, severity levels (from your bug triage), response and resolution times, and escalation.
- `venture/docs/enterprise/service-levels.md`: the service levels you offer, each backed by your step 35 measurements, with what happens if you miss one.
- In `venture/product/`: single sign-on per company with Better Auth's SSO plugin (OIDC and SAML), linked to that company's organization, with tests.
- A sandbox tenant with made-up data that a prospect can try on their own, reset nightly, and a demo environment with a scripted walkthrough.

## Key concepts

- **Procurement**: How a large organization buys, with its security, legal and finance checks.
- **Gap analysis**: What buyers will require, against what you have.
- **Service level agreement**: A service level promised in a contract, with a remedy if missed.
- **Single sign-on (SSO)**: Signing in with the customer's own identity provider.
- **Sandbox tenant**: A safe company with made-up data for prospects to try.

## Outline

1. What three target accounts will ask
2. Documentation a customer's team can use
3. Support with response times
4. Service levels you can back
5. Single sign-on
6. A sandbox that sells

## Prerequisites

- [Step 46](../step-46-the-company-runs-on-workers/)

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** Promise only service levels your step 35 measurements support.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it plays an enterprise buyer's procurement team. As your **developer**, it builds single sign-on and the sandbox. As your **domain expert**, it explains what larger firms in your field require of a supplier. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 47, and write your "Done when" sentence at the top of `step-47-enterprise-ready/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-47-enterprise-ready/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. The gap analysis.**

```text
From my notes on conversations with larger prospects (anonymized) and public procurement requirements for my vertical, draft venture/docs/enterprise/gap-analysis.md for three target accounts described by segment and size only: what their procurement, security and legal teams will ask for before a multi-year contract, what we already have (with links to venture/docs/security/ and the product), the gaps, and a plan in order of what blocks a sale first.
```

**3. Documentation, support and service levels.**

```text
Draft the customer documentation in venture/docs/product/ from what the product does today (check each claim against the code), a support playbook with severity levels from my bug-triage.md, and service levels in venture/docs/enterprise/service-levels.md backed only by measurements in venture/product/docs/service-levels.md and my load report. Add a short data-protection page for buyers that explains my step 31 privacy filter from privacy-filter-eval.md, with its limits. Flag any promise the measurements don't support.
```

**4. Single sign-on and the sandbox.**

```text
Read the Better Auth SSO plugin docs. Add single sign-on per company (OIDC and SAML) linked to the company's organization, tests first: a user from one company's identity provider can only ever join that company. Then build a sandbox tenant with made-up data that resets nightly, and a demo environment with a scripted walkthrough in venture/docs/enterprise/demo.md. Run the cross-tenant suite.
```

**5. Talk it through with your co-founder.** Rehearse an enterprise buyer. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
Run a mock procurement call with me: be the buyer's security lead, then their lawyer, then their finance lead. Ask what each would ask, and afterwards tell me which answers would stall the deal and which document would fix each. Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md.
```

**6. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let Claude improve the work in rounds. Then, in GitHub Desktop, read the whole diff (no secrets, no personal details, no customer data), commit it as `step-47: <what you did>`, tag it `step-47-done` in **History**, and click **Push origin**.

## Testing targets

- The SSO tests pass, including that an identity provider can only admit users to its own company
- The sandbox resets nightly and holds only made-up data

## Practice questions

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-47.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Ten questions written like the exam's, each at another startup's moment of decision. The first five are on one shared case: read the case, and look for the fact or the constraint that decides each question. The other five stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 47` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: Nine hundred lifts

> Ginevra's startup Filo Sicuro, in Genoa, runs an AI worker that prepares safety files for lifts. It follows each repair until an engineer signs the file. That takes about eight working days.
>
> Levante Case, a property group with 900 lifts, has opened a tender. Offers close on 30 November, and the service starts on 1 March. An offer must state support times, and a service level for files ready by 8 a.m. Levante's staff sign in through its identity provider. Forty small firms repair the lifts, and none of them is in that system.
>
> In the last two quarters, Filo Sicuro reached 99.8, 99.7 and 99.1 percent, then 99.8, 99.9 and 99.8. Each month had the same number of files.
>
> **Constraints**
>
> 1. Levante refuses offers below 99.5 percent. The supplier chooses whether the level counts by month or by quarter.
> 2. No real data may enter the product before the contract is signed.
> 3. In December, Levante's team tries each product alone, and follows some files from start to signature.
> 4. Levante sets its own backup schedule, and pays extra for it.

**1.** Which service level should Ginevra put in the offer? *Choose one.*

- **A.** 99.9 percent, counted by the quarter
- **B.** 99.0 percent, counted by the month
- **C.** 99.5 percent, counted by the quarter
- **D.** 99.5 percent, counted by the month

**2.** A technician from a repair firm must add photos to a file. How should this person sign in? *Choose one.*

- **A.** Through single sign-on with the repair firm's own provider
- **B.** With one account for each repair firm, under a long password
- **C.** Through Levante's identity provider, as its own staff do
- **D.** With an account of their own, invited into Levante's company

**3.** What should Levante's team use in December? *Choose one.*

- **A.** The shared sandbox, which is reset every night
- **B.** A sandbox of its own, reset after the trial
- **C.** The demo environment, with Ginevra as the guide
- **D.** A production company, with ten of its lifts

**4.** Levante chooses Filo Sicuro and signs. Where should its records be kept? *Choose one.*

- **A.** In Levante's own cloud, run by Levante's own staff
- **B.** In the shared tables, under row-level security
- **C.** In the shared tables, with longer backups for everyone
- **D.** In a separate database, with the same migrations

**5.** It is 16 November, and Ginevra can finish one more piece of work this month. Which one should it be? *Choose one.*

- **A.** The support playbook, with a time for each severity
- **B.** A status page, where a customer can see each incident
- **C.** The guide for new users, with roles and permissions
- **D.** Single sign-on for the staff of the property group

#### Single questions

**6.** A startup in Gdansk prepares loading reports for a port, ready by 6 a.m. In eight months, seven reports were late. Each time, the port's own data had arrived after 5 a.m., and a report needs one hour. The port now wants a service level agreement. Which TWO points should it contain? *Choose two.*

- **A.** The level that a rival of the startup promised last year
- **B.** The time by which the port's data has to be there
- **C.** A promise of 100 percent, as the startup was never late itself
- **D.** What the port gets back when the level is missed

**7.** A startup in Oaxaca has two people for support, from 9 a.m. to 5 p.m. A buyer runs night markets. It signs only if a person answers within four hours when the product is down, also at night. It pays $2,000 a month. A partner firm in another time zone offers a trained person for the nights, at $300 a month. What should the support playbook promise this buyer? *Choose one.*

- **A.** Four hours, as soon as the partner firm has signed
- **B.** Four hours from today, as nights with problems are rare
- **C.** The next morning, which two people can always keep
- **D.** Four hours, with the AI Worker as the one who answers

**8.** A startup in Kampala turns doctors' voice notes into letters for clinics. Its contracts list every company that handles the data. They say that customers hear of a new one 30 days before it starts, and may object. The founder has found a new speech service. It costs half as much, and it has passed the startup's own security check. What should the founder do? *Choose one.*

- **A.** Change now, and send out the new list on the same day
- **B.** Change now, but take the patients' names out of the notes first
- **C.** Change when every clinic has signed a new contract
- **D.** Tell all the clinics now, and change after 30 days

**9.** Thirty-one of a startup's 40 customers copy its totals by hand into the accounting system Vela each month. A large buyer would sign for any one of its four wishes, and each takes a month to build. The founder wants the one that makes the product hardest to leave. Which wish should come first? *Choose one.*

- **A.** A report in the format of the buyer's head office
- **B.** A page in the buyer's own colours, with its logo
- **C.** An export of the monthly totals into Vela
- **D.** A second language for the buyer's branch abroad

**10.** A founder in Cluj has asked three target accounts what they need before they can sign. The team can do one thing at a time.

| Gap | Who asks for it | Without it, they | Weeks to build |
| --- | --- | --- | --- |
| Single sign-on | Arda | can't sign | 4 |
| A status page | All three | would be sorry | 2 |
| Proof of deletion | Brenn | can't sign | 3 |
| An outside audit | Corvo | can't sign | 26 |

Arda decides in 5 weeks, Brenn in 12 and Corvo in 40.

What should the team start with? *Choose one.*

- **A.** The status page
- **B.** Single sign-on
- **C.** The proof of deletion
- **D.** The outside audit

### Answers

<details>
<summary>Open the answers only after you have answered all ten</summary>

**1. C.** The quarters reached about 99.5 and 99.8 percent, so the measurements support this promise. It also meets the limit in constraint 1. (A) looks strong, but neither quarter reached it. (B) is a level that every month has reached, and a careful promise elsewhere. Levante would refuse the offer. (D) was missed in one month of six, when the result was 99.1. *Domain 5, Trust: Security, Compliance and Honest Evidence (5.2 Compliance and Enterprise Readiness).* Re-read: [What you will build](#what-you-will-build)

**2. D.** The technicians aren't in Levante's identity provider. An invited account with a small role still ties each person to Levante's company only. (A) means up to forty connections, for small firms that have no team to run one. (B) hides which person added a photo, and it stays open when somebody leaves the firm. (C) is the best way for Levante's staff. It can't admit people whom the provider doesn't know. *Domain 5, Trust: Security, Compliance and Honest Evidence (5.2 Compliance and Enterprise Readiness).* Re-read: [Why this technology for a startup: single sign-on](#why-this-technology-for-a-startup-single-sign-on)

**3. B.** A file takes about eight working days, so the trial must keep its made-up data for longer than a night. No real data is needed. (A) is right for prospects who look around for an hour. Here every file would disappear on its first evening. (C) works for a first meeting. The team wants to try the product alone (constraint 3). (D) would show the real work, but real data may not enter before the contract (constraint 2). *Domain 5, Trust: Security, Compliance and Honest Evidence (5.2 Compliance and Enterprise Readiness).* Re-read: [What you will build](#what-you-will-build)

**4. D.** A backup schedule of its own is a reason that can be written into a contract, and Levante pays for it (constraint 4). A database per company is there for such a customer. (A) takes the product's data out of the startup's hands. Levante asked for a schedule, not for the work of running it. (B) is the right start for every company, and it keeps the data apart. But one company in it can't have its own backup schedule. (C) makes all the customers follow one buyer's wish, and it changes for all of them when Levante changes its mind. *Domain 5, Trust: Security, Compliance and Honest Evidence (5.2 Compliance and Enterprise Readiness).* Re-read: [Step 30, Why this technology for a startup: tenant keys in every store](../step-30-tenant-walls-and-deletion/#why-this-technology-for-a-startup-tenant-keys-in-every-store)

**5. A.** The offer has to state support times when it closes on 30 November. The other pieces are needed later, when the service starts. (B) builds trust with customers, but nothing in the tender depends on it. (C) helps Levante's team from the first day of the service. The offer doesn't ask for it. (D) is often what a large buyer checks first. Levante's staff need it on 1 March, so there is time after the offer. *Domain 5, Trust: Security, Compliance and Honest Evidence (5.2 Compliance and Enterprise Readiness).* Re-read: [What you will build](#what-you-will-build)

**6. B, D.** Without a time for the port's data, the startup would pay for delays that the port causes. And an agreement has to say what follows when the startup itself misses the level. (A) shows what the port may expect. But a promise has to rest on what this startup has measured. (C) sounds strong. But eight good months don't rule out a bad night of its own, and one would break the promise. *Domain 5, Trust: Security, Compliance and Honest Evidence (5.2 Compliance and Enterprise Readiness).* Re-read: [Key concepts](#key-concepts)

**7. A.** With the partner firm, a person is awake at night, so the promise can be kept. The contract pays far more than this costs. (B) is a promise that nobody can keep in the first bad night. How rare it is doesn't help on that night. (C) is the careful answer when there is no one else. Here it loses the buyer, although help costs $300. (D) is right for simple questions about the product. The buyer asked for a person. *Domain 5, Trust: Security, Compliance and Honest Evidence (5.2 Compliance and Enterprise Readiness).* Re-read: [What you will build](#what-you-will-build)

**8. D.** The contracts promise a notice of 30 days, and the clinics need this time to object. The new service may be good, but the promise doesn't depend on that. If a clinic objects, its data stays with the old service until this is settled. (A) is honest, but the clinics would learn of it too late to object. (B) lowers the risk, but the new company would still handle the clinics' data without the notice. (C) does more than the contracts ask for. One clinic that forgets to sign would stop the change for all. *Domain 5, Trust: Security, Compliance and Honest Evidence (5.3 Real People, Privacy and Honest Evidence).* Re-read: [Key concepts](#key-concepts)

**9. C.** The export helps this buyer, and 31 present customers would build their monthly work on it too. Leaving would then cost all of them something. (A) would tie this one buyer closely to the product, but nobody else reads that format. (B) helps to win over the buyer's staff, but a rival can copy it in days. (D) opens a new market when many customers need the language. Here one branch does. *Domain 3, Market Entry and Defensibility (3.2 The Moat).* Re-read: [Key concepts](#key-concepts)

**10. B.** Arda can't sign without it, and decides in five weeks. The work takes four, so it has to start now. All the others can still be ready in time. (A) is what all three ask for, and it is quick. But no account needs it to sign, and two weeks would make the sign-on too late for Arda. (C) stops a signature as well, but Brenn decides in 12 weeks. There is time for it after the sign-on. (D) takes longest, which is often a reason to start early. Corvo decides in 40 weeks, so 14 weeks are left before it has to begin. *Domain 5, Trust: Security, Compliance and Honest Evidence (5.2 Compliance and Enterprise Readiness).* Re-read: [What you will build](#what-you-will-build)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-47-enterprise-ready/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] `gap-analysis.md` for three target accounts (by segment, no names), with a plan
- [ ] Customer documentation, a support playbook and service levels backed by measurements
- [ ] Single sign-on per company with Better Auth's SSO plugin, with tests
- [ ] A sandbox tenant and a demo environment
- [ ] Tenant isolation: a user from one company's identity provider can only ever join that company, and the sandbox can't reach any real customer's data, with tests
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** this step's main decision is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the step's main decision is yours, made before your AI argued the other side
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-47-done` and pushed

## References

- [*The Founder's Playbook*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup)
- [Better Auth: SSO plugin](https://better-auth.com/docs/plugins/sso)

---

← [Step 46: The Company Runs on Workers](../step-46-the-company-runs-on-workers/) · [Roadmap](../README.md#roadmap) · [Step 48: Build Go-to-Market](../step-48-build-go-to-market/) →
