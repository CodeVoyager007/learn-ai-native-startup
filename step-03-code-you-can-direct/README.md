# Step 3: Code You Can Direct

In this academy you will not type most of your code. Claude Code (or Codex) will. Your job is the part that decides whether the code is right: you write a short spec and the tests that must pass, Claude Code (or Codex) writes the code until they do, and you review what it wrote with a checklist. This is the build method of Part IV of the book, and you use it in every technical step. Here you practise it on one small, real function your venture needs, and learn enough TypeScript to read what Claude wrote.

> 🚀 **For your venture:** your product will be written mostly by an AI. The founder's protection is a spec and tests that only the right code passes. For Ledger Desk: match each bank line to the transaction already recorded for it, or say there is no match.

> 🎓 **In a class?** This step is part of **class 2 of 31**, with step 2. Open the [class 2 workspace](../docs/classes/class-02.md) for the day's plan and prompts. In class: instructions 1 to 3. At home: instructions 4 to 7, the practice questions and `NOTES.md`. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

**Time:** about 6 hours.

## Learn first

- [32.8 Set up once, and build with Claude Code](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/choosing-the-foundation/set-up-once-with-claude-code/). The four steps of every build in Part IV: spec, failure tests, Claude Code writes, you review.
- [13.1 You read, the agent writes](https://agentfactory.panaversity.org/building-ai-workers/programming-fundamentals/you-read-the-agent-writes/). How much code you need to read, and how to read it.
- [13.11 Tests first](https://agentfactory.panaversity.org/building-ai-workers/programming-fundamentals/tests-first/). Why the tests come before the code.
- [15.3 Layers of trust](https://agentfactory.panaversity.org/building-ai-workers/code-review/why-review-changes/). Why every change is reviewed, and what review catches.

**Official docs:**

- [The TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html). Types, functions and modules, when you want more than this step gives.
- [Vitest: getting started](https://vitest.dev/guide/). The test runner the academy uses.

## Why this step matters

Claude Code (or Codex) is fast and usually right, and "usually" is the problem. A matching function that is right 95 percent of the time posts the wrong payment to one bank line in twenty. The founder who owns the spec and the tests owns the quality of the product, even without writing the code.

## Why this technology for a startup: TypeScript and tests first

- **What it is.** TypeScript is JavaScript with types, so many mistakes show up before the code runs. A test is a small program that checks one behaviour and fails loudly when it is wrong.
- **Why a founder uses it.** The whole stack (Cloudflare Workers, Better Auth, MCP servers) is written in it, and tests are how you check work you didn't write.
- **What it solves.** Code that looks right and isn't; changes that silently break what worked.
- **Alternatives.** Python (good, but not the language of this stack), or no tests (fast for a day, slow for ever after).

## What you will learn

- Read types, functions, `async`/`await`, modules and imports
- Write a one-page spec with the cases that matter, including the awkward ones
- Write failing tests first, by hand, and keep Claude from changing them
- Review Claude's code with a checklist and catch at least one mistake
- Read a failing test's output and say what went wrong

## What you will build

`venture/toolkit/<function-name>/`, for Ledger Desk `match-bank-line/`:

- `SPEC.md`, one page: what the function takes and returns, the rules (same amount, date within three days, the reference if there is one), and at least six cases, including the awkward ones (two possible matches, a split payment, a refund, a currency other than the business's own).
- `match.test.ts`, written by you before any code: one test per case, failing.
- `match.ts`, written by Claude Code (or Codex) until every test passes.
- `REVIEW.md`, your review with the checklist below, and the mistake you caught.

**The review checklist.** Does the code do only what the spec says? Did Claude change a test to make it pass? Is any case in the spec untested? What happens with empty input, a wrong type or a huge list? Is there anything you can't explain?

## Key concepts

- **Spec**: A short document that says what the code must do, with cases, before the code exists.
- **Failure test**: A test written first, that fails until the code is right.
- **Type**: A label on a value (a number, a date, a list of transactions) that TypeScript checks for you.
- **`async` and `await`**: How code waits for something slow, such as a database or a model.
- **Review**: Reading what Claude wrote against the spec, with a checklist, before you accept it.

## Outline

1. Just enough TypeScript to read
2. A spec for one real function
3. Tests first, by hand
4. Claude Code (or Codex) writes until they pass
5. Review with a checklist
6. The mistake you caught

## Prerequisites

- [Step 2](../step-02-how-ai-workers-work/)

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** In this step the spec and the tests are your brief.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it challenges whether your spec says what you mean. As your **developer**, it writes the code to your spec and tests, and runs them. As your **domain expert**, it checks that your test cases match how the work is really done. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 3, and write your "Done when" sentence at the top of `step-03-code-you-can-direct/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-03-code-you-can-direct/README.md, venture/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Learn to read the code first.**

```text
Teach me enough TypeScript to read the tiny worker in venture/toolkit/tiny-worker/: types, interfaces, functions, async/await, imports and exports, and how a Vitest test is written and how it fails. Use lines from that code as examples, one idea at a time, and after each idea give me a two-line exercise and check my answer. Don't change any files.
```

**3. Write the spec and the tests yourself.** Write `SPEC.md` by hand, with your expert if you have one. Then ask Claude only to check it:

```text
Read my venture/toolkit/match-bank-line/SPEC.md. Don't write any code. List cases I've missed that a real bookkeeper would meet, and any rule that is ambiguous. I'll decide which to add.
```

Then write `match.test.ts` yourself, one test per case, and ask Claude to run it, so you see every test fail. Commit the spec and the failing tests in GitHub Desktop, so the history shows they came first.

**4. Let Claude Code (or Codex) write the code.**

```text
Read SPEC.md and match.test.ts in venture/toolkit/match-bank-line/. Write match.ts so that every test passes. Do not change, skip or delete any test, and do not add behaviour the spec doesn't ask for. If a test seems wrong, stop and tell me why instead of changing it. Run the tests after each change and show me the result.
```

**5. Review it yourself.** Go through the review checklist in this README on `match.ts`, and write `REVIEW.md`. Then ask:

```text
Here is my REVIEW.md. Now review match.ts yourself against SPEC.md as a strict senior engineer: anything that passes the tests but breaks the spec, any input that would crash it, and any case with no test. Don't fix anything yet; list the findings and I'll decide.
```

**6. Talk it through with your co-founder.** Find the test you are missing. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
Review the spec and failure tests we wrote. Which failure would hurt a customer most that we haven't tested yet? Argue for one more test, and tell me which part of your code I must be able to explain before I trust it. Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md.
```

**7. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let Claude improve the work in rounds. Then, in GitHub Desktop, read the whole diff (no secrets, no personal details, no customer data), commit it as `step-03: <what you did>`, tag it `step-03-done` in **History**, and click **Push origin**.

## Testing targets

- Every test in `match.test.ts` passes, and none was changed by Claude
- `REVIEW.md` records at least one real mistake or gap you caught

## Practice questions

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-03.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Ten questions written like the exam's, each at another startup's moment of decision. The first five are on one shared case: read the case, and look for the fact or the constraint that decides each question. The other five stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 3` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: A fee for every night

> Leonor's startup in Portugal helps people who rent out holiday flats. One function works out the fee that guests pay to the town for each night. An agent writes the code, and Leonor writes the spec and the right answers.
>
> The town has a new rule from 1 April. Until 31 March the old rule holds: 1 euro a night, with no limit on the nights. The town's website has a table of 40 worked stays. It was made for the old rule.
>
> The 90 tests run in four seconds.
>
> **Constraints**
>
> 1. From 1 April, each guest aged 13 or older pays 2 euros a night, for at most 7 nights of a stay.
> 2. The booking service takes only a whole number of nights, from 1 to 30. It refuses everything else.
> 3. The function runs once a month for each host. The biggest host has 300 stays a month.

**1.** The agent stops at a failing test, and shows Leonor this output.

```text
FAIL  fee.test.ts > one adult, 9 nights from 10 April
  Expected: 18
  Received: 14
```

What should happen next? *Choose one.*

- **A.** Leonor changes the expected fee in the test to 14
- **B.** Leonor deletes this test, and the agent goes on
- **C.** The agent changes the expected fee in the test to 14
- **D.** The agent changes the code until it returns 18

**2.** Leonor wants to add one more case to the spec before the agent goes on. Which one is needed most? *Choose one.*

- **A.** A stay from 29 March to 3 April this year
- **B.** A stay of 0 nights, or of -2 nights
- **C.** A stay whose nights arrive as a word
- **D.** A stay of 400 nights in one flat

**3.** Leonor wants twenty more tests for stays in May. Where should the expected fees come from? *Choose one.*

- **A.** From the agent, which works them out from the spec
- **B.** From the worked stays in the town's own table
- **C.** From Leonor, who works each one out from the rule
- **D.** From the fees that guests paid in May last year

**4.** Three tests fail, and the agent repairs them one by one. When should it run which tests? *Choose one.*

- **A.** The failing test each time, and all before the commit
- **B.** The whole set, after every single repair
- **C.** The whole set, once all three repairs are done
- **D.** The tests of the changed file, after each repair

**5.** The spec asks for a warning when a stay is entered twice. Leonor finds that the code compares every stay with every other one to do this. With a million stays it would run for hours. What is the best decision? *Choose one.*

- **A.** Add a failing test with a million stays for one host
- **B.** Have the agent refuse any list of over 1,000 stays
- **C.** Accept it as it is, and write the limit into `REVIEW.md`
- **D.** Have the agent rewrite it for lists of any size

#### Single questions

**6.** A founder reviews code the agent wrote to match bank lines with recorded transactions. All tests pass. Which TWO review checks still matter most? *Choose two.*

- **A.** Check that each function has a type signature, so the type checker covers every value it handles
- **B.** Run the tests a second time to make sure they really pass and weren't just lucky on the first run
- **C.** Compare the code with the spec's awkward cases, such as a refund or a payment in two parts, and check each is tested
- **D.** Look for behaviour the spec never asked for, such as silently dropping lines that don't parse

**7.** Exhibit: test output.

```
FAIL  match.test.ts > two lines, same amount, same day
  Expected: [{ line: 7, tx: "T-104" }, { line: 8, tx: "T-105" }]
  Received: [{ line: 7, tx: "T-104" }, { line: 8, tx: "T-104" }]
```

What went wrong? *Choose one.*

- **A.** The code matched line 8 before line 7, so the results came back in the wrong order
- **B.** The test is wrong: with equal amounts and dates, either transaction is an acceptable match
- **C.** The code matched the lines in the wrong order, so line 7 should have matched T-105
- **D.** The code matched both bank lines to the same transaction instead of a different one each

**8.** A startup in Recife shows prices in euros. `getRate` asks a web service, and gives 0.17 when it is tried alone. One test fails every time.

```text
async function getRate(currency) { ... }

const rate = getRate("EUR");
return 100 * rate;

  Expected: 17
  Received: NaN   (not a number)
```

What should the founder ask the agent to do? *Choose one.*

- **A.** "Give the test more time before it fails."
- **B.** "Return 0 when the price isn't a number."
- **C.** "Wait for the rate before you use it."
- **D.** "Try the service again when it fails."

**9.** A startup works out delivery prices. Its spec says: "A parcel of more than 20 kg costs double." A customer paid double for a parcel of exactly 20 kg. All 40 tests pass, and none of them has a parcel of 20 kg. What should the founder do first? *Choose one.*

- **A.** Add a test for a parcel of 20 kg, and see it fail
- **B.** Change the spec, so that it speaks of 20 kg exactly
- **C.** Let the agent correct the code, and test it afterwards
- **D.** Let the agent write all the tests again from the spec

**10.** A founder's review checklist for code the agent wrote has grown to 60 items, and reviews now take hours. Which change keeps reviews effective? *Choose one.*

- **A.** Hire a part-time reviewer to work through the 60 items, so the founder reviews nothing at all
- **B.** Ask the agent to review its own code against the 60 items, and read only the items it marks as failed
- **C.** Review only every third change in full, and skim the others, so that the average review time comes down
- **D.** Automate the checks code can do (formatting, types, tests, banned imports) and keep review for judgment

### Answers

<details>
<summary>Open the answers only after you have answered all ten</summary>

**1. A.** The rule counts at most 7 nights, and 7 x 2 is 14. The code is right and the test is wrong, so the person who owns the right answers corrects it. (B) leaves the limit of 7 nights without the test that just met it. (C) ends with the right number, but then the agent decides what counts as right. (D) is the usual next step, because a test normally says what is right. Here it would make guests pay for two nights too many. *Domain 1, The AI-Native Founder's Toolkit (1.2 Directing Code You Did Not Write).* Re-read: [What you will learn](#what-you-will-learn)

**2. A.** Some of its nights fall under the old rule and some under the new one. Such a stay will come this spring, and the spec must say how to count it. (B) is a good awkward case when such numbers can reach the function. Here the booking service refuses them (constraint 2). (C) is a danger when any text is accepted. Here the service passes on whole numbers only. (D) tests a size that the booking service doesn't let through. *Domain 1, The AI-Native Founder's Toolkit (1.2 Directing Code You Did Not Write).* Re-read: [What you will build](#what-you-will-build)

**3. C.** Stays in May follow the new rule. No source with worked examples exists for it, so the founder has to work out what is right. (A) lets one reader of the spec write both the code and its answers, so a wrong reading passes its own test. (B) is normally the best source, because the town itself made it. This table still shows the old rule. (D) shows real payments, but at 1 euro a night and with no limit. *Domain 1, The AI-Native Founder's Toolkit (1.2 Directing Code You Did Not Write).* Re-read: [Key concepts](#key-concepts)

**4. B.** The whole set takes four seconds. So the agent sees at once when a repair breaks something else, and saves nothing by running less. (A) is a good plan when the whole set takes many minutes. Here it only hides a new fault for longer. (C) makes it harder to see which of the three repairs broke something. (D) can miss a fault in a part that uses the changed file. *Domain 1, The AI-Native Founder's Toolkit (1.2 Directing Code You Did Not Write).* Re-read: [Build it with Claude Code (or Codex)](#build-it-with-claude-code-or-codex)

**5. C.** The biggest list has 300 stays, once a month (constraint 3), so the slow way still ends at once. The note tells later readers where the limit is. (A) turns a size that no host has into work for this week. (B) adds a rule that the spec doesn't ask for, against a list that doesn't come. (D) is right for code that will meet long lists. Here it risks new faults in code that works, for a size nobody has. *Domain 1, The AI-Native Founder's Toolkit (1.2 Directing Code You Did Not Write).* Re-read: [What you will build](#what-you-will-build)

**6. C, D.** Passing tests only cover the cases someone wrote; the review checks that every case in the spec has a test. Code can pass tests while doing unrequested things; a reviewer looks for anything the spec didn't ask for. (A) types catch some mistakes but say nothing about whether the spec's awkward cases were handled; (B) rerunning the same tests checks the same cases again; a flaky test is worth fixing, but it isn't what the review is for. *Domain 1, The AI-Native Founder's Toolkit (1.2 Directing Code You Did Not Write).* Re-read: [Key concepts](#key-concepts)

**7. D.** Line 8 was expected to match T-105 but received T-104, so one transaction was used twice. (A) the order is the same in both lists; the second match is the wrong transaction; (B) each bank line is a separate payment and needs its own transaction; using one twice leaves the other unmatched; (C) line 7 matched T-104 as expected; line 8 is the problem. *Domain 1, The AI-Native Founder's Toolkit (1.2 Directing Code You Did Not Write).* Re-read: [Key concepts](#key-concepts)

**8. C.** An `async` function gives back a promise, and not yet the rate. Without `await`, the code multiplies 100 by a promise, and that is not a number. (A) helps when a slow answer breaks a time limit. This test failed because of a wrong value, not because of time. (B) hides the fault, and customers would see a price of 0. (D) is good for a service that is sometimes down. Here `getRate` works, and the test fails every time. *Domain 1, The AI-Native Founder's Toolkit (1.2 Directing Code You Did Not Write).* Re-read: [Key concepts](#key-concepts)

**9. A.** The spec is already clear: 20 kg is not more than 20 kg. What is missing is a test that shows the fault, so that the agent can't miss it and it can't come back. (B) is the first step when the spec leaves the case open. This one doesn't. (C) may repair the price, but nobody has seen a test fail for the right reason. (D) replaces 40 good tests to add one, and the agent would then set its own right answers. *Domain 1, The AI-Native Founder's Toolkit (1.2 Directing Code You Did Not Write).* Re-read: [Key concepts](#key-concepts)

**10. D.** Automate what can be checked mechanically, and spend human review time on what needs judgment, such as fit to the spec. (A) it moves the hours rather than removing the mechanical ones, and the founder stops seeing the code; (B) the author grading itself tends to pass its own work; (C) skipped reviews are where unreviewed mistakes get in. *Domain 1, The AI-Native Founder's Toolkit (1.2 Directing Code You Did Not Write).* Re-read: [Key concepts](#key-concepts)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-03-code-you-can-direct/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] `SPEC.md` has at least six cases, including at least two awkward ones
- [ ] The tests were committed before the code, or `NOTES.md` explains how you know they were written first
- [ ] All tests pass, and the diff shows Claude didn't change your tests
- [ ] `REVIEW.md` uses the checklist and names one mistake Claude made that your review caught
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** any decision this step asked of you is in `venture/docs/decision-log.md`, with the options you weighed and who decided it, and the main one is yours
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-03-done` and pushed

## References

- [32.8 Set up once, and build with Claude Code](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/choosing-the-foundation/set-up-once-with-claude-code/)
- [13.11 Tests first](https://agentfactory.panaversity.org/building-ai-workers/programming-fundamentals/tests-first/)
- [The TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)

---

← [Step 2: How AI Workers Work](../step-02-how-ai-workers-work/) · [Roadmap](../README.md#roadmap) · [Step 4: Agent Skills](../step-04-agent-skills/) →
