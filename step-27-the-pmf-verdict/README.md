# Step 27: The PMF Verdict

This is the MVP stage's exit test. After at least three iteration cycles, you put your pilot's numbers against the targets you wrote in step 25: retention, revenue and referral. You run the Sean Ellis survey and report it with its sample size, and the effort test: are you still pushing every customer, or has the product started pulling? Claude makes the strongest case against your traction. If the numbers miss, you work through three diagnostic questions. Then you decide: **launch**, **adjust and run more cycles**, **pivot**, or **return to the Idea stage**. Every one of them can pass.

> 🚀 **For your venture:** if both pilot shops closed two months on time, one is paying and one referred a neighbour, you have signals. If one stopped answering after the first month, that is a signal too, and the honest verdict may be "adjust and run more cycles".

> 🎓 **In a class?** This step is part of **class 17 of 31**. Open the [class 17 workspace](../docs/classes/class-17.md) for the day's plan and prompts. In class: instructions 1 to 4. At home: instructions 5 to 8, the practice questions and `NOTES.md`. Record defence 4 at home, then submit milestone 4. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

**Time:** about 6 hours, plus the defence.

## Learn first

- [*The Founder's Playbook*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup), the MVP stage: iterating toward evidence rather than completeness, and pivoting when the evidence demands it; and its exit criteria, the product-market fit signals of retention, revenue and referral.
- [36.8 Measuring improvement](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-self-improvement-platform/measuring-improvement/). Reading your verified autonomy rate honestly.
- [The numbers and the risks](https://agentfactory.panaversity.org/from-skills-to-income/the-numbers-and-the-risks/). What the numbers must say before you grow.

## Why this step matters

The Launch stage spends money on growth. Growing a product that hasn't found its fit is the most expensive mistake a startup can make, because each new customer makes the problem bigger. A verdict written against targets you set before the pilot, with the case against it in the same document, is the cheapest protection there is.

## The three diagnostic questions

If the numbers miss, ask before you decide:

1. **Is one segment responding differently?** Maybe one kind of customer is pulling and the others aren't.
2. **Is it a positioning problem or a product problem?** Do they not understand what it does, or does it not do enough?
3. **What would have to be true** for the next cycles to reach the targets, and is that plausible?

## What you will learn

- Compare results with targets set in advance, without moving the targets
- Run and report the Sean Ellis test honestly, with its sample size
- Judge whether the product pushes or pulls
- Diagnose a miss before deciding
- Make and defend a decision from evidence

## What you will build

`venture/docs/pmf-verdict.md`:

1. **The numbers against the targets**: activation, Day 7 and Day 30 retention, revenue and referral, each against its step 25 target, with any false positive called out.
2. **The Sean Ellis result** with its sample size (a small sample is reported as small, not as a percentage alone).
3. **The effort test**: what you still do by hand to keep each customer, and whether it is shrinking.
4. **The verified autonomy rate** from the pilot, against the step 25 baseline.
5. **The case against**: Claude's strongest argument that you don't have fit, and your answer.
6. **The diagnosis**, if the numbers miss: the three questions answered.
7. **The decision**: launch, adjust and run more cycles, pivot, or return to the Idea stage, with what would reverse it.

Improved in Gilsdorf rounds, reviewed by a second AI, and defended in **Defence 4**.

## Key concepts

- **Product-market fit signals**: A named group that returns, pays or refers without being pushed.
- **Sample size**: How many people answered; it decides how much a percentage means.
- **Effort test**: Whether you are still pushing the product, or it has started pulling.
- **Moving the goalposts**: Changing a target after seeing the result. Not allowed here.

## Outline

1. Numbers against targets
2. The survey and its sample
3. Push or pull
4. The case against
5. If the numbers miss
6. The decision
7. Defence 4

## Prerequisites

- [Step 26](../step-26-first-users/), with at least three iteration cycles logged

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** This is a milestone step: a second AI reviews the verdict before you decide.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it argues the verdict both ways. As your **developer**, it has no code to write in this step. As your **domain expert**, it checks whether the results would matter to a professional in the field. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 27, and write your "Done when" sentence at the top of `step-27-the-pmf-verdict/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-27-the-pmf-verdict/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Gather the numbers.** Send the Sean Ellis survey to every pilot user who has completed two jobs, then run the weekly report for the whole pilot.

```text
Read venture/docs/metrics.md (with its date), the pilot's weekly reports, the survey answers (anonymized) and venture/evidence/pilots/. Create venture/docs/pmf-verdict.md with sections 1 to 4 from this step's README. Compare each number with its target exactly as written in metrics.md; don't reinterpret a target. Report the survey with its sample size, and call out any false positive described in metrics.md.
```

**3. Hear the case against.**

```text
Make the strongest case that my product does not have product-market fit, from my evidence only, as a sceptical investor would. Then, if any number missed its target, help me answer the three diagnostic questions from this step's README in section 6, with evidence. Add your case to section 5 and help me write an honest answer.
```

**4. Decide and improve.** Write the decision yourself in section 7, with what would reverse it. Then:

```text
Grade pmf-verdict.md out of 10 in three areas: the numbers are real and against targets set in advance, the case against is weighed fairly, and the decision follows from the evidence. Give evidence for each grade and improve it for at most three rounds. Don't change my decision; tell me plainly if you think it doesn't follow.
```

**5. A second opinion.** Give the verdict and the anonymized evidence to a second AI, as the [method](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) describes, without Claude's grades. Paste its review back and let Claude weigh it.

**6. Record Defence 4.** Up to five minutes (see [SUBMITTING.md, section 10](../SUBMITTING.md#10-defend-your-project)): the numbers against the targets, your decision, the strongest argument against it, and one thing you changed because of it. Put the link at the top of `NOTES.md`.

**7. Talk it through with your co-founder.** Argue the other verdict. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
Argue for the opposite of the verdict I'm leaning towards, with our own evidence, as strongly as you can. Then tell me which number in metrics.md would have to change for you to agree with me, and whether you think I'm deciding from evidence or from hope. Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md.
```

**8. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let Claude improve the work in rounds. Then, in GitHub Desktop, read the whole diff (no secrets, no personal details, no customer data), commit it as `step-27: <what you did>`, tag it `step-27-done` in **History**, and click **Push origin**. Make sure the defence link is at the top of `NOTES.md` before you tag.

## Testing targets

- Every number is compared with a target committed before the pilot
- The decision states what would reverse it

## Practice questions

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-27.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Eleven questions written like the exam's, each at another startup's moment of decision. The first five are on one shared case: read the case, and look for the fact or the constraint that decides each question. The other six stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 27` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: Places on the trail

> Senda Papel, a startup in Cusco, builds an AI worker that asks the park for trail places for trekking agencies. It earns 6 soles for each place. Twelve small and eight large agencies took part in the pilot.
>
> The small ones like it, and ten of them still use it. The region has about 30 small agencies, and together they need 500 places a month. The large agencies need 20,000. Six of the eight large ones stopped after the first request. Their staff had thought that Senda Papel holds places in advance, and so they sent their lists too late. Only the park can hold places. The two that sent lists on time are happy.
>
> The founder phones all agencies on the morning when a new month's places open. Last month, two agencies had forgotten the day until the call. By the evening, all places are gone, and an agency without places loses its tours.
>
> **Constraints**
>
> 1. The targets file, committed before the pilot, says that days when the trail is closed don't count. The trail is closed in February.
> 2. Senda Papel needs 9,000 soles a month to live.
> 3. The park's site checks each passport number at once, and refuses a wrong one.

**1.** The target for Day 30 retention is 12 of 20 agencies.

```text
Agencies that came back within 30 days
                     small   large   all
every day counted      7       2       9
February left out     10       2      12
```

What should the verdict report? *Choose one.*

- **A.** 9 of 20, so the target is missed
- **B.** 12 of 20, so the target is met
- **C.** No result, until a year has passed
- **D.** 10 of 12, for small agencies only

**2.** The founder has time for one group in the next cycles, and has to choose where Senda Papel looks for its fit. What fits the evidence best? *Choose one.*

- **A.** A launch to small agencies now, and to large ones later
- **B.** More cycles with the small agencies, as most of them come back
- **C.** More cycles with the large agencies, as two of them are happy
- **D.** A pivot to hotels, as the larger agencies turned it down

**3.** The founder looks at the large agencies that stopped. Which change would answer their reason? *Choose one.*

- **A.** What an agency is told before it sends its first list
- **B.** What the worker shows after it has sent in the request
- **C.** What an agency pays while it is still trying the worker
- **D.** What the worker can do about places before they open

**4.** The founder wants to see whether agencies still send their lists when nobody pushes them. What should happen on the next opening day? *Choose one.*

- **A.** Send each agency an automatic message in the morning
- **B.** Phone each agency, and ask if it needed the reminder
- **C.** Phone nobody, and count the lists on the next morning
- **D.** Phone only the agencies that have sent nothing by noon

**5.** During the pilot, requests that needed no correction rose from 70 to 88 percent. Requests with a wrong passport number rose from none to 5 in 400, and staff corrected each one in a minute. How should the verdict treat this? *Choose one.*

- **A.** As a gain, with the five corrections named beside it
- **B.** As a gain, with a note that the error rate is normal
- **C.** As no change, until each group has 1,000 requests
- **D.** As a loss, as five serious errors outweigh the gain

#### Single questions

**6.** Exhibit: what a founder still does by hand to keep the customers.

| Month | Customers | Founder's hours | Day 30 retention |
| --- | --- | --- | --- |
| 1 | 5 | 20 | 80% |
| 2 | 8 | 40 | 80% |
| 3 | 10 | 60 | 80% |

What does the effort test say? *Choose one.*

- **A.** The product pulls, as retention has stayed at 80 percent
- **B.** The product pulls, as the number of customers has doubled
- **C.** The founder pushes less, as the hours serve more customers
- **D.** The founder pushes harder, as each customer takes longer

**7.** Which TWO count as product-market fit signals? *Choose two.*

- **A.** Sign-ups that doubled after a newsletter mentioned the product
- **B.** An expert's written review calling the product the best in its field
- **C.** A named group of customers who return each week without reminders
- **D.** Customers who pay the full price after the pilot ends

**8.** Exhibit: pilot results against targets.

| Measure | Target | Result |
| --- | --- | --- |
| Day 30 retention | 60% | 72% (13 of 18) |
| Paying after pilot | 2 companies | 1 company |
| Referral | 1 | 2 |

What is the most defensible verdict? *Choose one.*

- **A.** Adjust and run more cycles: retention and referral are strong, payment fell short
- **B.** Launch: two of the three targets were beaten clearly and by a wide margin
- **C.** Return to the Idea stage; the pilot was too small to show anything at all
- **D.** Pivot: one of the three targets was missed, which shows the fit is weak

**9.** A Sean Ellis survey of six users shows four "very disappointed". The founder writes "67 percent very disappointed: product-market fit confirmed." What is wrong? *Choose one.*

- **A.** 67 percent is below the 70 percent mark the survey requires
- **B.** The survey should only be sent to users who pay
- **C.** Nothing; the survey is the standard test of fit
- **D.** It hides a sample of six and treats one signal as proof

**10.** A founder's pilot customers pay but say they would switch to a cheaper rival tomorrow. What should the verdict note? *Choose one.*

- **A.** That loyalty can be fixed after launch with a discount for annual plans
- **B.** That payment proves fit, and talk of switching is normal negotiating
- **C.** Payment is a signal, but weak loyalty is a risk to test before launch
- **D.** That the price must be cut below the rival's at once

**11.** Put these in order for the verdict: (1) decide launch, adjust, pivot or go back; (2) compare the numbers with the step 25 targets; (3) hear the strongest case against the traction; (4) run the diagnostic questions if targets were missed. *Choose one.*

- **A.** 2, 1, 4, 3
- **B.** 2, 3, 4, 1
- **C.** 1, 2, 3, 4
- **D.** 3, 1, 2, 4

### Answers

<details>
<summary>Open the answers only after you have answered all eleven</summary>

**1. B.** The rule about closed days was committed before the pilot (constraint 1). Using it now changes nothing after the result. (A) would be the honest number if the file said nothing about closed days. Here it moves the target the other way, after the result. (C) throws away a target that can be checked today. The file already says what to do about February. (D) helps to explain the result, but the target was set for all agencies. *Domain 6, Product-Market Fit (6.2 Pilots and the Product-Market Fit Verdict).* Re-read: [Key concepts](#key-concepts)

**2. C.** All small agencies together bring 500 x 6 = 3,000 soles a month, and the company needs 9,000 (constraint 2). The large ones left for a reason that can be changed. (A) grows a business that ends at about 3,000 soles a month. (B) follows the group that responds, which is usually right. This group is too small to keep the company alive. (D) gives up a group whose need is real. Two large agencies are happy, and the others left over a misunderstanding. *Domain 6, Product-Market Fit (6.2 Pilots and the Product-Market Fit Verdict).* Re-read: [The three diagnostic questions](#the-three-diagnostic-questions)

**3. A.** The six expected something that Senda Papel doesn't do, so they sent their lists late. Agencies that understood it are happy. This is a problem of positioning, not of the product. (B) comes too late. The lists had already missed the opening day. (C) answers a complaint about the price, and nobody made one. (D) would give them what they expected, but only the park can hold places. *Domain 6, Product-Market Fit (6.2 Pilots and the Product-Market Fit Verdict).* Re-read: [The three diagnostic questions](#the-three-diagnostic-questions)

**4. D.** The lists that come before noon come without a push. An agency that forgot can still get its places, which are gone by the evening. (A) saves the founder's time, but it is still a push. (B) collects opinions after the push. It can't show what an agency would have done alone. (C) is the cleaner test, and right where a late list does no harm. Here two agencies forgot the day last month, and without a call they would lose their tours. *Domain 6, Product-Market Fit (6.2 Pilots and the Product-Market Fit Verdict).* Re-read: [Key concepts](#key-concepts)

**5. A.** The park's site refuses a wrong number at once (constraint 3), so none of the five reached a ticket. They are ordinary corrections, and the report still shows them. (B) hides the five behind the word normal. The reader can't judge what nobody shows. (C) asks for more data than the question needs. The move from 70 to 88 percent is large for 400 requests. (D) is right when an error does lasting harm. Here each one was caught at the door and cost a minute. *Domain 6, Product-Market Fit (6.2 Pilots and the Product-Market Fit Verdict).* Re-read: [What you will build](#what-you-will-build)

**6. D.** The hours for each customer went from 20 / 5 = 4 to 40 / 8 = 5 and 60 / 10 = 6. Retention holds because the founder does more by hand. (A) would be right with fewer hours each month. (B) shows growth, but each new customer needs more help than the last. (C) would be true if the hours had grown more slowly than the customers. *Domain 6, Product-Market Fit (6.2 Pilots and the Product-Market Fit Verdict).* Re-read: [Key concepts](#key-concepts)

**7. C, D.** Returning without being pushed is a signal. Paying at full price is a strong signal. (A) attention and sign-ups aren't use or payment; (B) praise, however expert, isn't customers using and paying. *Domain 6, Product-Market Fit (6.2 Pilots and the Product-Market Fit Verdict).* Re-read: [Key concepts](#key-concepts)

**8. A.** A mixed result supports more cycles aimed at the weak measure. (B) payment is the measure that makes it a business; (C) the sample is small, but the evidence points to adjusting; (D) one miss with strong retention doesn't justify a pivot. *Domain 6, Product-Market Fit (6.2 Pilots and the Product-Market Fit Verdict).* Re-read: [Key concepts](#key-concepts)

**9. D.** Report the sample size and weigh it with retention and payment. (A) the common signal is 40 percent; (B) paying users are one group; the problem is the claim; (C) it is one signal, not proof. *Domain 6, Product-Market Fit (6.2 Pilots and the Product-Market Fit Verdict).* Re-read: [Key concepts](#key-concepts)

**10. C.** Signals and risks are weighed together. (A) a discount may help, but the risk must be tested before launch, not assumed fixed; (B) it may be negotiating, but weak loyalty is a risk to test, not explain away; (D) a price cut is one option, not the verdict. *Domain 6, Product-Market Fit (6.2 Pilots and the Product-Market Fit Verdict).* Re-read: [Key concepts](#key-concepts)

**11. B.** Compare with the targets, hear the case against, find out why a number missed, then decide. (A) deciding before the diagnosis skips what it would show; (C) deciding first makes the rest a formality; (D) deciding before comparing with targets ignores them. *Domain 6, Product-Market Fit (6.2 Pilots and the Product-Market Fit Verdict).* Re-read: [Key concepts](#key-concepts)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-27-the-pmf-verdict/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] `pmf-verdict.md` has all seven sections, with each number against its step 25 target
- [ ] The Sean Ellis result is reported with its sample size
- [ ] The case against is in the document, with your answer, and a second AI reviewed it
- [ ] The decision follows from the evidence and says what would reverse it; if you adjust, pivot or go back, `NOTES.md` says how you continue
- [ ] Defence 4 recorded and linked at the top of `NOTES.md`
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** this step's main decision is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the step's main decision is yours, made before your AI argued the other side
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-27-done` and pushed

## References

- [*The Founder's Playbook*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup)
- [36.8 Measuring improvement](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-self-improvement-platform/measuring-improvement/)

---

← [Step 26: First Users](../step-26-first-users/) · [Roadmap](../README.md#roadmap) · [Step 28: Pay Down the Debt](../step-28-pay-down-the-debt/) →
