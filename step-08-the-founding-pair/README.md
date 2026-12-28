# Step 8: The Founding Pair

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts your next unfinished step by itself (or type `Teach me step 08` for this one) and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

An AI-native company needs two kinds of knowledge: someone who knows the work as a professional, and someone who can build AI Workers to do it. In this step you write down who owns what, how you decide and settle disagreements, and the time each of you gives. Then you capture the expert's judgment: twenty rules of the work as the expert applies them, each with an example and a source, kept in your venture's **approved knowledge record** (a KSoR, built with Panaversity's open-source [ksor](https://github.com/panaversity/ksor)) so that no rule reaches your AI Worker until the expert approves it, and a first review contract, the agreement on how a person checks the worker's output and what they sign.

> 🚀 **For your venture:** a bookkeeping firm is only as good as the accountant who signs its months. For Ledger Desk, the expert owns the rules (what counts as a business expense, when a month is closed) and signs the review contract; the builder owns the stack, the specs and the tests.

> 🎓 **In a class?** This step is part of **class 5 of 31**, with step 7. Open the [class 5 workspace](../docs/classes/class-05.md) for the day's plan and prompts. In class: instructions 1 and 2. At home: instructions 3 to 6, the practice questions and `NOTES.md`. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

**Time:** about 5 hours, plus two sessions with your partner or expert.

## Learn first

- [*The Founder's Playbook*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup), on founders without a technical background who bring deep knowledge of a field. Why domain expertise is now a founder's edge.
- [35.5 The role contract in code](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/the-role-contract-in-code/). A preview: the review contract you write today becomes the rules your platform enforces in step 29.
- [16.3 Writing a skill with the expert](https://agentfactory.panaversity.org/building-ai-workers/skills-and-plugins/writing-a-skill-with-the-expert/). How to get an expert's judgment onto the page, as you did in step 4.
- [4.1 Six layers, six verbs](https://agentfactory.panaversity.org/ai-worker-paradigm/the-architecture-in-one-picture/five-layers/) and [the KSoR knows](https://agentfactory.panaversity.org/ai-worker-paradigm/the-architecture-in-one-picture/ksor-knows/). Where approved knowledge sits in every AI Worker, and why it wins over what the worker remembers.

**Official docs:**

- [ksor: Hello world](https://github.com/panaversity/ksor/blob/main/docs/tutorials/01-hello-world.md). From an empty folder to a record whose drafts reach no AI surface until a person approves them, in about fifteen minutes (Part 1 needs only Node.js 24 or newer).
- [ksor: Governance in practice](https://github.com/panaversity/ksor/blob/main/docs/tutorials/03-governance-in-practice.md). Owners, audiences, approval and takedown, as you will use them for the expert's rules.

## Why this step matters

Most early companies that fail between friends fail over things nobody wrote down: who decides, who does what, what happens when one person gives less time. And an AI-native company has a second risk: if the expert's judgment stays in their head, the worker can't follow it and nobody can check it. Writing both down now costs an afternoon.

## The trap to avoid

Letting Claude write the expert's rules. A model can produce twenty plausible rules for any profession in a minute, and they will sound right. They are not your expert's rules, and your product's quality rests on the difference. Here the expert writes or approves every rule. Claude Code (or Codex) can play the domain expert to teach you the field, rehearse with you and turn notes into drafts, and if you are a builder with no expert yet, that is how you start. Then you check each of its rules against a primary source yourself, and a qualified person signs every rule before a customer relies on it.

## What you will learn

- Split ownership between the expert and the builder
- Agree how decisions are made and disputes settled
- Capture an expert's judgment as rules with examples and sources
- Keep those rules in an approved knowledge record (KSoR) with ksor, where only approved rules are published
- Write a review contract: what is checked, by whom, and what they sign
- Work as a solo founder with a committed expert instead of a partner

## What you will build

`venture/docs/founders.md`:

- **Who owns what.** The expert owns the problem, the judgment, the review contract and the customer relationships. The builder owns the stack, the specs and the tests. Both own the evidence and the decisions.
- **How you decide.** Who decides what alone, what needs both, and how a disagreement is settled.
- **Time and commitment.** The hours each gives, and what happens if that changes. (Equity and legal agreements are for a lawyer; note that you will need one.)

`venture/ksor/`, your venture's **approved knowledge record**, created with `npx @panaversity/ksor@latest init ksor` (use npm, pnpm or bun, whichever you have): twenty rules of the work in `knowledge/rules/`, one Markdown document each, in the expert's words, each with a real (anonymized) example and a source (a standard, a law, a professional body's guidance, or the expert's experience, said so). Each document names its owner (the expert, by role, never by personal details), its audience and, once the expert has read it, the expert's approval. Until then it stays a draft, and `ksor build` reports it as not admitted to any machine surface, so it can never reach your AI Worker. `venture/ksor/instance.md` says what the record covers, and `venture/ksor/.ksor/governance.yaml` names the expert, by role (for example `human:expert`), as the owner and the only approval authority for `knowledge/rules/`, so `ksor build` refuses an approval from anyone else.

`venture/docs/review-contract.md`, version 1: what a reviewer checks in the worker's output, which checks must pass, what they sign, and what happens when they reject it. The expert signs it (a solo founder's committed expert signs it).

## Key concepts

- **Founding pair**: A domain expert and an AI builder, who own different halves of the company.
- **Committed expert**: For a solo founder, a professional who agrees to write the rules and sign the review contract.
- **Expert rule**: One decision the expert makes, with an example and a source.
- **KSoR (Knowledge System of Record)**: The one governed, approved record of what your company knows and requires, which wins over anything the AI remembers. Built here with ksor.
- **Admitted**: A document `ksor build` publishes to the machine surfaces because a person approved it. A draft is never admitted.
- **Review contract**: The agreed checks a person applies to the worker's output before it goes to a customer.

## Outline

1. Two kinds of knowledge
2. Who owns what
3. Deciding and disagreeing
4. Twenty rules from the expert, in a KSoR
5. The first review contract
6. Solo, with a committed expert

## Prerequisites

- [Step 7](../step-07-choose-your-vertical/)
- Two sessions booked with your partner or expert

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** Claude asks and drafts; the founders decide.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it acts as a neutral third founder when you and your partner disagree. As your **developer**, it has no code to write yet. As your **domain expert**, it stands in for the missing half of the pair: the expert's side if you are a builder, teaching and drafting rules for a real professional to correct and sign, or, until you find one, for you to verify against primary sources. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 8, and write your "Done when" sentence at the top of `step-08-the-founding-pair/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-08-the-founding-pair/README.md, venture/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Draft who owns what.**

```text
Help us draft venture/docs/founders.md with the three sections in this step's README. Ask us one question at a time: what each of us does best, the hours each gives, which decisions each makes alone, and how we settle a disagreement. Where we disagree, write both views and don't pick. Add a line that equity and any agreement between us need a lawyer, and don't draft legal terms.
```

**3. Capture the expert's rules.** In a session with the expert, go through the work one case at a time. For each decision they make, ask: what do you do, why, can you show me an example, and where does the rule come from? Take rough notes yourself.

```text
If venture/ksor/ doesn't exist yet, create it with npx @panaversity/ksor@latest init ksor and read its AGENTS.md. In .ksor/governance.yaml, make the expert's role (human:expert, no personal details) the owner and the only approval authority for knowledge/rules/. Here are rough notes from a session with our expert: [paste]. Draft one document per rule in venture/ksor/knowledge/rules/, in the expert's words, with an anonymized example and its source, owned by the expert's role and left as drafts (no approval). Mark any rule that is only implied by the notes, and any example that could identify a real person or company. Don't add rules that aren't in the notes, and never write an approval yourself. Run ksor build and show me how many documents were admitted. List the questions the expert should answer to reach twenty.
```

Take the drafts back to the expert. They correct, add and approve each rule; only then is its approval recorded (by the expert, or by you on their written say-so, noted in `NOTES.md`). Run `ksor build` again and watch the admitted count rise to twenty.

*No human expert yet?* Don't stall: interview your AI as the expert, verify it, and keep looking for a person ([the four rules](../docs/one-person-unicorn.md#no-human-expert-yet-interview-ai-as-your-domain-expert)). Start by learning the field, so you can ask good questions:

```text
Play the domain expert for our venture: an experienced professional in our field. Walk me through one real-looking case of the work from start to finish, explaining each decision you make and why. Then list ten rules you would apply, each with the exact primary source it rests on (the law or regulation and its section, the regulator's guidance, the professional standard, or the official documentation) and marked "draft: verify against [source]". Say plainly where a rule is your judgment rather than a source, or differs by country. Don't write anything to venture/ksor/.
```

Then build your twenty rules the same way as with a person, with three changes. In `.ksor/governance.yaml` the approval authority for `knowledge/rules/` is your own role (`human:founder`) until an expert joins. Before you approve a rule, open its source yourself and check that it says what the rule says; rewrite or drop the rule if it doesn't. And each approval's note reads **"AI expert, verified against [source]"**, with your role as the person who checked it. Your AI still never records an approval. When a qualified person joins, make their role the approval authority and have them re-approve the twenty.

**4. Write the review contract.**

```text
From the expert's approved rules in venture/ksor/, draft venture/docs/review-contract.md, version 1: what a reviewer checks in each piece of the worker's output, which checks are pass-or-fail and which are judgment, what the reviewer signs, and what happens when they reject the work. Keep it to one page. The expert will edit and sign it.
```

With no expert yet, you sign version 1 as the founder, and it says plainly who must sign before a customer relies on the worker's output: your expert once you find one, a paid review by a qualified professional, or the customer's own professional at your first pilot.

**5. Talk it through with your co-founder.** Settle how you will decide together. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
Act as a neutral third co-founder for my partner and me. Ask each of us what we expect to decide alone, what we must decide together, and what happens when we disagree. Point out where our answers differ, and help us write the agreement. Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md.
```

**6. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let Claude improve the work in rounds. Then, in GitHub Desktop, read the whole diff (no secrets, no personal details, no customer data), commit it as `step-08: <what you did>`, tag it `step-08-done` in **History**, and click **Push origin**.

## Testing targets

- Twenty rules, each with an example and a source, approved by the expert (or, with no expert yet, by you, each marked "AI expert, verified against [source]" after you checked that source)
- `ksor build` admits all twenty, admits nothing still in draft, and refuses an approval from anyone but the approving role (the expert's, or yours until an expert joins)
- A review contract the expert has signed (a signature line with a date and role, no personal details), or, with no expert yet, one you signed that names who must sign before a customer relies on it

## Practice questions

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-08.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Ten questions written like the exam's, each at another startup's moment of decision. The first five are on one shared case: read the case, and look for the fact or the constraint that decides each question. The other five stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 8` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: Solar power for shops

> Ngozi has installed solar power for ten years. Tunde builds AI. Their startup in Lagos has an AI Worker that writes about 60 free price estimates a week. Each one says that it is only a first guess, and nobody can order from it. About five shops a week then ask for a design. Ngozi measures the roof, the worker writes the design, and the shop pays and gets exactly what the design says.
>
> The startup's knowledge record holds twenty rules in a public repository. Eighteen are approved. The two drafts are about lithium batteries. A pilot with twelve shops is planned for Monday, and all twelve have chosen lithium batteries.
>
> The number of panels depends on the city, because each city has its own hours of sun. Many customers are bakeries. Kano alone has hundreds of them.
>
> **Constraints**
>
> 1. The founders' agreement says: "Ngozi decides the rules of the work. A rule that makes customers pay more needs both founders."
> 2. Bello, a registered engineer, reviews the worker's output for three hours a week. Only Bello may approve rules on cables and fuses.
> 3. Bello needs 10 minutes to check an estimate, and 30 minutes to check a design.

**1.** Ngozi wants a new rule: every battery is a fifth larger than the shop's use needs. Tunde thinks that this is too much. How is this settled? *Choose one.*

- **A.** Tunde decides, as the worker's builder
- **B.** Ngozi decides, as the expert on the work
- **C.** Bello decides, as the registered engineer
- **D.** Both founders agree, or the rule waits

**2.** The founders write the first review contract. What should Bello check and sign? *Choose one.*

- **A.** Ten estimates and one design, picked each week
- **B.** Each finished design, before the shop pays for it
- **C.** Each estimate and each design, before they leave
- **D.** Each estimate, before it goes to the shop

**3.** Ngozi writes a new rule: the main fuse must be within reach of a person who stands on the floor. What has to happen before the worker uses it? *Choose one.*

- **A.** Ngozi approves it, as the rule's author
- **B.** Bello reads the rule and then approves it
- **C.** Ngozi and Tunde both approve the rule
- **D.** Tunde tests the rule, and then admits it

**4.** It is Friday, and Ngozi won't have time for the two drafts until Wednesday. What should the founders do about the pilot? *Choose one.*

- **A.** Start on Monday, with the drafts marked as drafts
- **B.** Start on Thursday, once all rules are approved
- **C.** Start on Monday, with the drafts approved by Tunde
- **D.** Start on Monday with the rules that are approved

**5.** A rule says how to count the panels for a shop that works at night. Ngozi decided this first for a bakery in Kano. Which example should go into the rule's document? *Choose one.*

- **A.** A shop in Nigeria, with its use of power and its panels
- **B.** A bakery in Kano, with its street and its opening year
- **C.** A bakery in Kano, with its use of power and its panels
- **D.** An invented bakery, with numbers that Claude has chosen

#### Single questions

**6.** A startup in Oaxaca writes storage plans for cheese makers. One document in its knowledge record says: "Fresh cheese leaves the cold room for two hours at most." It names the owner by role, and the expert has approved it. The founders want the document to be complete before the worker uses it. Which TWO additions does the document need? *Choose two.*

- **A.** A real case, and what the expert decided in it
- **B.** The expert's full name, so that customers can ask
- **C.** A table of the times that other advisers give
- **D.** The source of the rule, such as a law

**7.** In a founding pair in Accra, the expert checks and signs every tax letter before it reaches a customer. One check takes 15 minutes. The startup sells 40 letters a week, and the expert gave 10 hours. From Monday the expert can give only 3 hours. A second expert may join in a month. What should the pair do until then? *Choose one.*

- **A.** Let the expert check 12 letters, picked from the 40
- **B.** Let the builder check the 28 letters that are left
- **C.** Take on only 12 letters a week, all of them checked
- **D.** Let a second AI check all 40, and the expert 12

**8.** A pharmacist and a builder in Kumasi sell a worker that checks orders inside the stock system that most pharmacies there run. The vendor offers to keep the pharmacist's 30 rules as settings in that system, for free. Next year the pair wants to serve pharmacies that run another system. Where should the rules live? *Choose one.*

- **A.** In the startup's own approved record, which the worker reads
- **B.** In the vendor's settings, close to the orders that they check
- **C.** In both, with the vendor's settings as the version that counts
- **D.** In each pharmacy's account, so that every owner can change them

**9.** A startup in Quebec City answers builders' questions on noise. A new law came into force this morning. The worker reads only approved documents. The expert will read the draft on Thursday.

```text
Document         Version   Evening limit   Status
site-noise       3         65 decibels     approved
site-noise       4         55 decibels     draft
```

What should happen until Thursday? *Choose one.*

- **A.** Go on with version 3, as the expert has approved it
- **B.** Pass questions on evening noise to a person
- **C.** Let the worker use version 4, as it has the new law
- **D.** Let the worker quote both, and the builder choose

**10.** A builder in Vigo writes rules with an expert on insurance for fishing boats. The expert has one afternoon. There are 200 files from last year. In 180 of them the expert followed the printed handbook, which the builder has. In 20 the expert decided against it. Which files should they go through together? *Choose one.*

- **A.** Twenty files, drawn by chance from all 200
- **B.** The 20 newest files, which the expert remembers best
- **C.** The 20 files in which the expert left the handbook
- **D.** Two typical files for each month of the year

### Answers

<details>
<summary>Open the answers only after you have answered all ten</summary>

**1. D.** A larger battery makes the shop pay more, so the agreement asks for both founders (constraint 1). (A) owns the stack and the tests, and not the rules that the worker follows. (B) is right for most rules of the work. This one changes what customers pay. (C) has the last word on cables and fuses only (constraint 2). *Domain 2, Idea Validation and Customer Discovery (2.2 The Founding Pair and the Expert's Judgment).* Re-read: [What you will build](#what-you-will-build)

**2. B.** A shop relies on the design, and gets what it says. Five designs take two and a half hours, so all of them fit into Bello's week (constraint 3). (A) fits into the time, but four designs a week would reach shops without a signature. (C) sounds safest, but it needs more than twelve hours a week, and nobody can order from an estimate. (D) takes ten hours a week, and leaves the paper that shops pay for without a check. *Domain 2, Idea Validation and Customer Discovery (2.2 The Founding Pair and the Expert's Judgment).* Re-read: [Key concepts](#key-concepts)

**3. B.** Rules on fuses have one approver, and that is Bello (constraint 2). Until then the rule stays a draft, and the worker never sees it. (A) is how most of this startup's rules are approved, but not those on fuses. (C) is needed when a rule raises the price. The founders still can't approve a rule on fuses. (D) can show that the worker follows the rule, but not that the rule is right. A test is no approval. *Domain 4, Building Universal AI Applications (4.6 The Three Governed Records).* Re-read: [What you will build](#what-you-will-build)

**4. B.** All twelve shops chose lithium batteries, and the two drafts are the rules for these. Without them, the worker would have no approved rule for any battery in the pilot. (A) brings unapproved rules to the worker. A mark on a draft doesn't keep it from shaping an answer. (C) records an approval from someone who isn't the approver for these rules. (D) would be right if the shops used lead batteries. Then nobody would need the drafts. *Domain 4, Building Universal AI Applications (4.6 The Three Governed Records).* Re-read: [Key concepts](#key-concepts)

**5. C.** The number of panels depends on the city, so the example needs it. Hundreds of bakeries in Kano fit this description, so it points to nobody. (A) hides the most, but without the city nobody can see why the number of panels is right. (B) adds details that may point to one bakery, and they don't help to explain the rule. (D) is safe to publish, but the rule should show a decision that the expert really made. *Domain 2, Idea Validation and Customer Discovery (2.2 The Founding Pair and the Expert's Judgment).* Re-read: [What you will build](#what-you-will-build)

**6. A, D.** A rule needs its source, so that anyone can check the two hours. A real example shows how the expert uses the rule when things are not normal. (B) puts a real person's details into the record. The role is enough. (C) shows what others do, but not what this expert decides, or why. *Domain 2, Idea Validation and Customer Discovery (2.2 The Founding Pair and the Expert's Judgment).* Re-read: [Key concepts](#key-concepts)

**7. C.** Customers rely on every letter, and the review contract asks for a signature on each. Three hours are enough for 12 checks of 15 minutes, so 12 is what the startup can sell. (A) would do for work that nobody relies on. Here 28 letters would go out unsigned. (B) gives the check to a person who can't judge the work. (D) may find mistakes early, but it can't sign for the 28 other letters. *Domain 2, Idea Validation and Customer Discovery (2.2 The Founding Pair and the Expert's Judgment).* Re-read: [Key concepts](#key-concepts)

**8. A.** The rules are what the pair brings into any system. In its own record they stay approved, and they come along when the second system is added. (B) saves work while there is only one system. Next year the rules would be locked in with one vendor. (C) lets the vendor's copy win over what the pharmacist approved. (D) is right for a pharmacy's own preferences, but not for the expert's rules, which need the pharmacist's approval. *Domain 3, Market Entry and Defensibility (3.1 Market Entry with the PPP Strategy).* Re-read: [Key concepts](#key-concepts)

**9. B.** Version 3 is approved but out of date, and version 4 is new but not approved. Until Thursday the worker has nothing safe to say on this point. (A) is right as long as the law hasn't changed. Since this morning, version 3 gives builders a wrong limit. (C) gives builders a text that the expert hasn't read. The draft may have the law wrong. (D) passes the doubt on to the person who pays for a clear answer. *Domain 4, Building Universal AI Applications (4.6 The Three Governed Records).* Re-read: [Key concepts](#key-concepts)

**10. C.** The builder can read the handbook alone. The expert's own judgment is in the 20 other files, and only the expert can say why. (A) is a good way to measure a worker. Here about 18 of them would only repeat the handbook. (B) helps the memory, but most of them would follow the handbook too. (D) shows a normal year, but the normal cases are already in print. *Domain 2, Idea Validation and Customer Discovery (2.2 The Founding Pair and the Expert's Judgment).* Re-read: [Key concepts](#key-concepts)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-08-the-founding-pair/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] `founders.md` says who owns what, how you decide, how you settle disagreements and the time each gives
- [ ] `venture/ksor/` holds twenty rules, each with an anonymized example and a source, and `ksor build` admits all twenty
- [ ] A person, not Claude, approved every rule (Claude never records an approval): the expert, or, with no expert yet, you after checking each rule's primary source, noted "AI expert, verified against [source]"; `NOTES.md` says how
- [ ] `review-contract.md` is signed by the expert (a solo learner's committed expert signs it), or, with no expert yet, by you, naming who must sign before a customer relies on the worker's output
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** this step's main decision is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the step's main decision is yours, made before your AI argued the other side
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-08-done` and pushed

## References

- [*The Founder's Playbook*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup)
- [35.5 The role contract in code](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/the-role-contract-in-code/)
- [ksor](https://github.com/panaversity/ksor), Panaversity's open-source Knowledge System of Record

---

← [Step 7: Choose Your Vertical](../step-07-choose-your-vertical/) · [Roadmap](../README.md#roadmap) · [Step 9: A Problem You Can Test](../step-09-a-problem-you-can-test/) →
