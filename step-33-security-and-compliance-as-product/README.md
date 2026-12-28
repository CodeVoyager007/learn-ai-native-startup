# Step 33: Security and Compliance as Product Work

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts your next unfinished step by itself (or type `Teach me step 33` for this one) and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

Your next customers will send a security questionnaire before they sign. In this step you treat security and compliance as product work, not paperwork done once. You review your code against the framework your target buyers expect (for example SOC 2, GDPR, HIPAA or your country's data-protection law), turn the gaps into a sequence of fixes and a list of controls and documents, and build three controls into the product: audit logging, access reviews and data retention. You write a security page, a subprocessor list that includes your model providers, and answers to a standard security questionnaire, and keep them in the repo, updated with each release.

> 🚀 **For your venture:** an accounting practice that resells Ledger Desk to its clients asks who can see their clients' books, where the data is stored, which AI providers see it, how long you keep it, and how you'd know if someone looked. You answer from the repo, the same day.

> 🎓 **In a class?** This step is part of **class 20 of 31**, with step 34. Open the [class 20 workspace](../docs/classes/class-20.md) for the day's plan and prompts. In class: instructions 1 and 2. At home: instructions 3 to 7, the practice questions and `NOTES.md`. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

**Time:** about 10 hours.

## Learn first

- [*The Founder's Playbook*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup), the Launch stage: why security and compliance stop being deferrable, and how to make them a product workstream.
- [35.7 Tenants, connectors and deletion](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/tenants-connectors-and-deletion/) and [35.4 Model routing](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/model-routing/). Data classes, retention, and which providers see which data.
- [18.16 Who did what, for which company?](https://agentfactory.panaversity.org/building-ai-workers/securing-connectors/watching-who-did-what/) and [18.15 Running the sign-in server](https://agentfactory.panaversity.org/building-ai-workers/securing-connectors/the-sign-in-server-you-run/).

**Official docs:**

- [AICPA SOC 2](https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2). What a SOC 2 report covers.
- [GDPR overview from the European Commission](https://commission.europa.eu/law/law-topic/data-protection_en). The EU's data-protection rules.
- [Anthropic Trust Center](https://trust.anthropic.com/) and [OpenAI Trust Portal](https://trust.openai.com/). Your model providers' own security and data documentation, for your subprocessor list.

## Why this step matters

Security questionnaires end more early enterprise deals than price does. A startup that can answer them from documents kept up to date, backed by controls in the code, closes faster and sleeps better. Done as product work, compliance is a feature that sells.

## The trap to avoid

Mistaking an AI scan for a compliance review. Claude can map your code to a framework's controls and find real gaps quickly. It can't certify you, and it can be wrong about what a control requires. Use it to prepare; before you claim compliance with anything, a qualified person reviews it. This step never claims certification, and neither should you until you have it.

## What you will learn

- Pick the framework your buyers expect, and map your product to it
- Turn gaps into a remediation sequence
- Build audit logging, access reviews and data retention into the product
- Write a security page, a subprocessor list and questionnaire answers
- Keep them current with each release

## What you will build

In `venture/docs/security/`:

- `framework-review.md`: the framework your target buyers expect and why; each relevant control, with where your product meets it (file and line, or document), the gaps, and a remediation sequence.
- `security-page.md`: a plain-words page for customers: how data is kept apart, encrypted, retained and deleted, who can access it, and how to report a problem.
- `subprocessors.md`: every company that processes customer data for you (Cloudflare, Neon, each model provider through AI Gateway, Stripe from step 37), what each sees, where, and under what terms, linked to their own documentation.
- `questionnaire.md`: answers to a standard security questionnaire, each pointing to the evidence.

In `venture/product/`:

- **Audit logging**: every action on customers' records is already audited by your governed door (DSoR, step 18), whose decision and evidence records are the audit of those actions; don't build a second copy. This log adds what the door doesn't see: every sign-in, role change, data export, deletion and administrator action, with who, which company, what and when, append-only, readable by the company's owner, beside the door's records for that company.
- **Access reviews**: a monthly report per company of who has which role, sent to its owner to confirm.
- **Data retention**: per data class, how long it is kept, and a scheduled job that deletes what has expired, with a test.

## Key concepts

- **Control**: A specific safeguard a framework expects, such as "access is reviewed regularly".
- **Subprocessor**: A company that processes your customers' data on your behalf.
- **Audit log**: An append-only record of who did what, for which company, and when.
- **Retention policy**: How long each kind of data is kept before it is deleted.
- **Security questionnaire**: The list of questions a buyer's security team sends before signing.

## Outline

1. Which framework your buyers expect
2. Mapping the product to it
3. Audit logging
4. Access reviews
5. Retention
6. The security page and subprocessors
7. The questionnaire, answered from evidence

## Prerequisites

- [Step 32](../step-32-search-by-meaning/)

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** Every claim in a security document must point to evidence in the code or a document.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks which control a buyer will ask about first. As your **developer**, it builds the controls and the documents. As your **domain expert**, it explains the rules your field's buyers must follow, for a qualified professional to confirm. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 33, and write your "Done when" sentence at the top of `step-33-security-and-compliance-as-product/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-33-security-and-compliance-as-product/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Choose the framework and map to it.**

```text
From my interviews and pilots, help me decide which framework my target buyers will ask about (for example SOC 2, GDPR, HIPAA, or my country's data-protection law), and why. Then map venture/product/ to its relevant controls: for each control, where the product meets it (file and line, or a document), or the gap. Write venture/docs/security/framework-review.md with a remediation sequence for the gaps. Say clearly that this is preparation, not a certification or a legal opinion.
```

**3. Build the three controls.**

```text
Add to venture/product/, with tests first: an append-only audit log of sign-ins, role changes, approvals, exports, deletions and administrator actions (who, company, what, when), readable by the company's owner only; a monthly access review per company sent to its owner; and a retention policy per data class with a scheduled job that deletes expired data. Run the cross-tenant suite after each.
```

**4. Write the customer-facing documents.**

```text
Draft venture/docs/security/security-page.md, subprocessors.md (every company that processes customer data for us, what it sees and under what terms, linked to their own trust pages) and questionnaire.md (answers to a standard security questionnaire, each pointing to its evidence in the repo). Describe my step 31 privacy filter on the security page as a measured control, with its recall from privacy-filter-eval.md and its stated limits, never as anonymization; it runs on our own infrastructure, so it isn't a subprocessor, but the Container host is. Mark any answer we can't yet support as a gap, never as done.
```

**5. Keep them current.** Add a line to `venture/product/docs/deploy.md`: before each release, check whether the change affects the security page, the subprocessor list or the questionnaire, and update them.

**6. Talk it through with your co-founder.** Rehearse procurement. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
Act as the procurement officer of one of my target buyers. Ask me the questions their security questionnaire would ask, and tell me which of my answers would lose the deal. Then help me rank the gaps by how many deals each would cost. Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md.
```

**7. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let Claude improve the work in rounds. Then, in GitHub Desktop, read the whole diff (no secrets, no personal details, no customer data), commit it as `step-33: <what you did>`, tag it `step-33-done` in **History**, and click **Push origin**.

## Testing targets

- Tests for the audit log, access review and retention job pass
- Every questionnaire answer points to evidence, or is marked as a gap

## Practice questions

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-33.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Eleven questions written like the exam's, each at another startup's moment of decision. The first five are on one shared case: read the case, and look for the fact or the constraint that decides each question. The other six stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 33` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: Sixty questions by Friday

> Dakraam, two founders in Utrecht, sells an AI worker that plans repairs in rented homes. A housing association wants to sign. It has sent 60 questions about security, due on Friday. They ask for facts and evidence, and the association's own lawyer judges whether these are enough.
>
> The repairs are done by plumbers and painters from 30 small firms. Each person has an account, and all these accounts have the same rights. Every firm's manager has one too. Every change to a repair order goes through Dakraam's governed door, which records who made it and who approved it. Sign-ins and exports are recorded nowhere.
>
> Tenants send photos of the damage. Each repair has a guarantee of twelve months, and the firm's signed report settles disputes about it. Photos only help to plan the job.
>
> **Constraints**
>
> 1. The association's board decides on Monday. Its members get one page about security, and not the 60 answers.
> 2. An open gap is accepted if it has an owner and a date. No data is loaded before 1 March.
> 3. The association gives each worker a pass for its buildings, and takes it back on the last day. The firms' managers often sign lists of their staff without reading them.

**1.** Which audit log should Dakraam build? *Choose one.*

- **A.** A record of each AI run, with its model and its cost
- **B.** One new log for every act, with the repair orders in it
- **C.** One for sign-ins, exports and other acts outside the door
- **D.** A copy of the door's records that the association can search

**2.** Once a month, somebody has to confirm the list of accounts. Who should that be? *Choose one.*

- **A.** Each firm's manager, for the people of that firm
- **B.** Each user, in reply to a short message
- **C.** The association's administrator, for all firms
- **D.** Dakraam's founders, from the last sign-ins

**3.** It is Wednesday. The answers are nearly done, and one founder has two free days. What should be finished first? *Choose one.*

- **A.** The page about security for the board
- **B.** The job that deletes old photos
- **C.** The monthly check of the accounts
- **D.** The log of sign-ins and exports

**4.** On Thursday, each answer has its evidence, and the open gaps are marked. Dakraam's own lawyer can read everything next Wednesday. What should the founders do? *Choose one.*

- **A.** Send all the answers on Friday, as they are
- **B.** Send them with a line that Dakraam follows the GDPR
- **C.** Ask to send them once the lawyer has read them
- **D.** Send the technical ones now, and the others later

**5.** The retention policy needs a line for the tenants' photos. When should a photo be deleted? *Choose one.*

- **A.** At the end of the association's contract
- **B.** On the day when the repair order is closed
- **C.** On the day when the tenant has moved out of the home
- **D.** Twelve months after the repair, if no dispute is open

#### Single questions

**6.** A buyer's questionnaire asks: "Have you tested that you can restore our data?" The startup's host makes a backup every day. Nobody at the startup has restored one yet. The first test is planned for 12 May, and the contract would start on 1 April. Which TWO belong in the answer? *Choose two.*

- **A.** That no restore has been tested so far
- **B.** That a restore will be tested before the contract starts
- **C.** The date of the first test, and who will run it
- **D.** That the host's daily backups have been tested for this

**7.** A startup in Tbilisi plans routes for couriers. Its list of subprocessors names the host, the database and the model provider. The founder goes through the other services that the startup uses. Which one belongs on the list too? *Choose one.*

- **A.** The coding agent, which works in the repo with made-up routes
- **B.** The newsletter service, which has the addresses of people who read the founder's news
- **C.** The error service, which gets each failed request with the recipient's address
- **D.** The map data, which the founder downloads to the startup's own server

**8.** A buyer's framework says: "Access ends within 24 hours after a person leaves." A coding agent marks this control as met, and points to the startup's written policy, which says the same. The founder looks at the sign-in records. The last two people who left lost their access after three days and after nine days. How should the control be marked? *Choose one.*

- **A.** As met, since the policy asks for the same 24 hours
- **B.** As a gap, with an owner and a date for the repair
- **C.** As a gap, until the policy is changed to ten days
- **D.** As met, with a note on the two late cases

**9.** Exhibit: the draft of a retention policy at a parcel startup in Gdansk.

| Data | Kept for | Used for |
| --- | --- | --- |
| Signed delivery slips | 90 days | Claims: a customer has 60 days, and the insurer may ask for the slip up to 60 days later |
| Model requests in the logs | 30 days | Faults, which customers report within four weeks |
| Sign-in records | 13 months | The buyers' review, once a year |
| Draft messages | 7 days | Sending, on the same day or a few days later |

Which line doesn't fit its purpose? *Choose one.*

- **A.** The sign-in records
- **B.** The model requests
- **C.** The draft messages
- **D.** The delivery slips

**10.** A startup in Galway sells staff planning to small hotels. It has talked to 15 buyers. Twelve hotels asked where the data of their staff is stored and who can see it. One bank asked for a SOC 2 report, and then chose another product. There is time for one framework review this quarter. Which one should it be? *Choose one.*

- **A.** The data-protection law that the hotels must follow
- **B.** The SOC 2 controls, as large buyers ask for them
- **C.** The one that the largest competitor names on its website
- **D.** None, until a hotel asks for a certificate

**11.** A startup's contracts promise 30 days' notice before a new company receives customers' data. The release of 1 March contains code for a second model provider, but a setting keeps it off. The founder chooses between two providers at the end of April. The chosen one gets its first text on 1 June. When should the subprocessor list and the notice name it? *Choose one.*

- **A.** On 1 March, with the release that contains the code
- **B.** On 15 May, at the next quarterly review of the list
- **C.** By 2 May, when the choice has been made
- **D.** On 1 June, when the provider gets its first text

### Answers

<details>
<summary>Open the answers only after you have answered all eleven</summary>

**1. C.** The door already keeps the proof for repair orders. The log adds what the door doesn't see, and both are shown side by side. (A) is useful for costs. It doesn't say which person did what. (B) sounds complete, but it keeps a second copy of the door's records, and the two can disagree. (D) adds nothing new. Sign-ins and exports would still be recorded nowhere. *Domain 5, Trust: Security, Compliance and Honest Evidence (5.2 Compliance and Enterprise Readiness).* Re-read: [What you will build](#what-you-will-build)

**2. C.** The question is whether each person still works there. The association knows, because it gives out the passes and takes them back (constraint 3). (A) is the natural choice when only the firm knows who has left. Here the managers sign without reading, so a wrong name would stay. (B) asks the people whose access is in doubt. Someone who has left can still say yes. (D) can see who is inactive, but not who has left and still signs in. *Domain 5, Trust: Security, Compliance and Honest Evidence (5.2 Compliance and Enterprise Readiness).* Re-read: [What you will build](#what-you-will-build)

**3. A.** The board decides on Monday, and this page is all it will read (constraint 1). The three controls can be open gaps with a date, as no data comes before March (constraint 2). (B) has nothing to delete yet, since no photo is loaded before March. (C) checks accounts that don't exist for this customer until March. (D) is the control that buyers often ask for first. It can follow before 1 March, with an owner and a date. *Domain 5, Trust: Security, Compliance and Honest Evidence (5.2 Compliance and Enterprise Readiness).* Re-read: [What you will build](#what-you-will-build)

**4. A.** The answers state facts with evidence, and the buyer's lawyer judges them. Nothing claims that Dakraam complies with a law, so there is no claim to review first. (B) adds the one claim that a qualified person would have to review first. (C) is right before you claim compliance. Here it misses the board's meeting for a check that the buyer does itself. (D) leaves the buyer's lawyer with half of the facts before Monday. *Domain 5, Trust: Security, Compliance and Honest Evidence (5.2 Compliance and Enterprise Readiness).* Re-read: [The trap to avoid](#the-trap-to-avoid)

**5. B.** A photo helps to plan the job, and after that nothing uses it. The firm's signed report is the proof in a dispute. (A) can keep pictures of people's homes for years after their last use. (C) follows the tenant and not the repair. A photo could go too early or stay for many years. (D) is right when the photos are the proof under the guarantee. Here pictures of people's homes would be kept for a year without a use. *Domain 5, Trust: Security, Compliance and Honest Evidence (5.2 Compliance and Enterprise Readiness).* Re-read: [Key concepts](#key-concepts)

**6. A, C.** A gap can be accepted if it is stated plainly and has an owner and a date. (B) sounds reassuring, but the test comes six weeks after the start. It would be right if the test moved to March. (D) turns a backup into a test. The host makes the copies, and nobody has restored one for this startup. *Domain 5, Trust: Security, Compliance and Honest Evidence (5.2 Compliance and Enterprise Readiness).* Re-read: [What you will build](#what-you-will-build)

**7. C.** A failed request holds a customer's data, so this company processes it for the customers. (A) would belong there if the agent worked with customers' real routes. (B) holds personal data too, but these are the startup's own readers, and not data that a customer has given it to process. (D) comes in and sends nothing out. *Domain 5, Trust: Security, Compliance and Honest Evidence (5.2 Compliance and Enterprise Readiness).* Re-read: [Key concepts](#key-concepts)

**8. B.** The records show what really happens, and it isn't what the control asks for. (A) proves that the rule is written down, not that it is kept. (C) would fit the policy to the delay. The buyer's control still asks for 24 hours. (D) is open about the delay, and it would do for one exception among many. Here both of the last two cases were late. *Domain 5, Trust: Security, Compliance and Honest Evidence (5.2 Compliance and Enterprise Readiness).* Re-read: [Key concepts](#key-concepts)

**9. D.** The insurer can ask for the slip up to 60 + 60 = 120 days after the delivery, and it is gone after 90. (A) looks long, but a yearly review has to look back over the whole year. (B) hold customers' data, so they are the usual first suspect. Here the 30 days fit the time in which faults are reported. (C) are gone after a week, and some of them are needed for a few days. *Domain 5, Trust: Security, Compliance and Honest Evidence (5.2 Compliance and Enterprise Readiness).* Re-read: [Key concepts](#key-concepts)

**10. A.** The review follows the buyers. The hotels' questions are about personal data, and the law sets the rules for it. A qualified adviser checks the result. (B) is right when the target buyers are banks and other large companies. Here it was one of 15, and it has gone. (C) follows the competitor's buyers, and nothing here says that they are small hotels too. (D) waits for a word that hotels don't use. They have asked twelve times already. *Domain 5, Trust: Security, Compliance and Honest Evidence (5.2 Compliance and Enterprise Readiness).* Re-read: [Key concepts](#key-concepts)

**11. C.** The promise counts back from the first text: 30 days before 1 June is 2 May, and by then the provider is known. (A) is right when a release sends data at once. On 1 March nobody knows which provider it will be. (B) gives customers only 17 days. (D) makes the list true on that day, but customers get no notice at all. *Domain 5, Trust: Security, Compliance and Honest Evidence (5.2 Compliance and Enterprise Readiness).* Re-read: [Key concepts](#key-concepts)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-33-security-and-compliance-as-product/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] `framework-review.md` maps the product to one named framework, with gaps and a remediation sequence, and says it is not a certification
- [ ] Audit logging, access reviews and retention are built, with tests, and actions on customers' records come from the DSoR door's evidence rather than a second log
- [ ] The security page, subprocessor list (with your model providers) and questionnaire answers are in the repo, each claim backed by evidence, with the step 31 privacy filter described by its measured recall, not as anonymization
- [ ] The deploy checklist keeps them current with each release
- [ ] Tenant isolation: a company's owner sees only their own company's audit log and access review, with a test
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** this step's main decision is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the step's main decision is yours, made before your AI argued the other side
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-33-done` and pushed

## References

- [*The Founder's Playbook*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup)
- [18.16 Who did what, for which company?](https://agentfactory.panaversity.org/building-ai-workers/securing-connectors/watching-who-did-what/)

---

← [Step 32: Search by Meaning: Answers That Cite or Abstain](../step-32-search-by-meaning/) · [Roadmap](../README.md#roadmap) · [Step 34: Every Client, Every Release: Connector Evals and Cross-Client Tests](../step-34-every-client-every-release/) →
