# Step 6: Measure an AI Worker

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts your next unfinished step by itself (or type `Teach me step 06` for this one) and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

A worker you can't measure is a worker you can't sell, price or improve. In this step you measure the tiny worker from step 2: you write a golden set of twenty cases from your venture with the right answer for each, check its answers with code first and a model judge second, work out the cost of each call from its tokens, and run the same set on a cheaper model to compare quality and cost. These are the words Part IV of the book assumes you know. This step ends the Founder's Toolkit with your first project defence.

> 🚀 **For your venture:** your price, your margin and your promise to customers all rest on two numbers: how often the worker is right, and what each job costs. For Ledger Desk: twenty bank lines, the category an accountant would choose for each, and the cost of categorizing all twenty on two models.

> 🎓 **In a class?** This step is part of **class 4 of 31**. Open the [class 4 workspace](../docs/classes/class-04.md) for the day's plan and prompts. In class: instructions 1 to 3. At home: instructions 4 to 7, the practice questions and `NOTES.md`. Record defence 1 at home, then submit milestone 1. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

**Time:** about 6 hours, plus the defence.

## Learn first

- [24.2 Golden sets](https://agentfactory.panaversity.org/building-ai-workers/evaluating-ai-workers/golden-sets/). Cases with known right answers, and how to pick them.
- [24.4 LLM-as-judge](https://agentfactory.panaversity.org/building-ai-workers/evaluating-ai-workers/llm-as-judge/). When a model may grade a model, and when code must.
- [21.12 What each call costs](https://agentfactory.panaversity.org/building-ai-workers/agent-loop-by-hand/tokens-caching-and-what-a-call-costs/). Tokens in, tokens out, and the price of a call.
- [29.1 Tokens and why output varies](https://agentfactory.panaversity.org/building-ai-workers/model-selection-and-cost/tokens-and-why-output-varies/) and [29.3 Tiers: quality, latency and cost](https://agentfactory.panaversity.org/building-ai-workers/model-selection-and-cost/tiers/). Why the same job costs more on one model than another.
- [32.3 The model is the biggest bill](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/choosing-the-foundation/the-model-is-the-biggest-bill/). Why model choice, not hosting, decides a worker's cost.

**Official docs:**

- [Define success criteria and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests). Writing tests for a model's output.
- [Pricing](https://platform.claude.com/docs/en/about-claude/pricing). The prices you use for the cost of each call.
- [Promptfoo: getting started](https://www.promptfoo.dev/docs/intro/). The academy's eval framework: test cases, providers, assertions, a report and side-by-side models.
- [Promptfoo: assertions](https://www.promptfoo.dev/docs/configuration/expected-outputs/) and [model-graded checks](https://www.promptfoo.dev/docs/configuration/expected-outputs/model-graded/). Code checks first, a judge only where code can't decide.
- [Promptfoo: custom providers](https://www.promptfoo.dev/docs/providers/custom-api/). Calling your own TypeScript worker from an eval.

## Why this step matters

"It seems to work" is how founders end up with a product that is right 80 percent of the time and priced as if it were right every time. A golden set and a cost per job turn opinions into numbers you can defend to a customer, an investor and yourself. You will build on them in steps 13, 16, 25 and 36.

## Why this technology for a startup: evaluation and cost per job

- **What it is.** A golden set is a fixed list of cases with known right answers. Code checks catch what can be checked exactly; a judge model grades what can't, against a rubric. The cost per job is the sum of each call's input and output tokens times the model's prices.
- **Why a founder uses it.** It is how you know whether a change made the worker better, and whether a cheaper model is good enough.
- **What it solves.** Guessing at quality and cost; choosing a model by fashion.
- **Alternatives.** Trying a few examples by hand (you see what you hope to see), or trusting a public benchmark (it isn't your work).

## What you will learn

- Write twenty cases that cover the common, the awkward and the dangerous
- Check with code first, and use a judge only where code can't
- Keep some cases held out, so you don't tune the worker to the test
- Work out the cost of a call and of a job from its tokens
- Compare two models on the same set, on quality and cost

## What you will build

In `venture/toolkit/tiny-worker/`:

- `golden/cases.jsonl`: twenty cases from your venture (made up, or anonymized and approved by your expert), each with an input and the right answer; five marked held out.
- `promptfooconfig.yaml` and `provider.ts`, in [Promptfoo](https://www.promptfoo.dev/docs/intro/), the academy's eval framework: the worker as a custom TypeScript provider, run on every case, checked with code where it can (the category is exactly right) and by a judge model only where it can't (is the reason sound?). It writes `eval-report.md` with the score, the failures, and the tokens and cost of each case. The cases stay in your own `golden/cases.jsonl`, so you could move them to another framework unchanged.
- The same eval on a cheaper model, and a short comparison: quality, cost per job, and which you would choose and why.

## Key concepts

- **Golden set**: Cases with right answers, fixed before you start improving.
- **Held-out cases**: Cases you never look at while improving, so the score stays honest.
- **Code check**: A check written in code; exact, cheap and always preferred.
- **Judge**: A model grading another model's answer against a rubric, used only where code can't check.
- **Cost per job**: What one complete piece of work costs in model calls.

## Outline

1. Twenty cases, with your expert
2. Code checks first
3. A judge for what code can't check
4. The cost of each call
5. A cheaper model, compared
6. Your defence

## Prerequisites

- [Step 5](../step-05-the-cloud-in-an-afternoon/)

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** This is a milestone step: ask a second AI to review your work before you commit.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it challenges whether a cheaper model is good enough. As your **developer**, it builds and runs the eval. As your **domain expert**, it drafts golden-set cases and the expected answers for your expert to correct. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 6, and write your "Done when" sentence at the top of `step-06-measure-an-ai-worker/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-06-measure-an-ai-worker/README.md, venture/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Write the golden set with your expert.**

```text
Help me write venture/toolkit/tiny-worker/golden/cases.jsonl: twenty cases for my worker's job [for Ledger Desk: categorize a bank line], with fifteen common cases, three awkward ones and two that would be costly to get wrong. All data must be made up or anonymized. Leave the "expected" field empty: my expert and I fill in every right answer ourselves. Mark five cases held_out: true.
```

Fill in every expected answer with your expert. Don't let Claude fill them.

**3. Build the eval.**

```text
Read the evaluation docs and book lesson 24.4. Read the Promptfoo getting-started, custom-provider and assertion docs. Set up Promptfoo in venture/toolkit/tiny-worker/ with promptfooconfig.yaml and provider.ts (the worker as a custom TypeScript provider), loading the cases that aren't held out from golden/cases.jsonl. Check the category with a code assertion, and only for the reason use a model-graded rubric (sound, weak, wrong). Work out each case's cost from its input and output tokens and the published prices, kept in one prices.ts file with the date you read them. Have a small script turn Promptfoo's results into eval-report.md with the score, each failure with the worker's answer and the right one, and the total and per-case cost. Run it once with npx promptfoo eval, and show me the results view.
```

**4. Compare a cheaper model.**

```text
Add a cheaper model from the pricing page as a second provider, so Promptfoo runs both side by side on the same cases, then run the held-out cases for both models. Add a comparison to eval-report.md: score, cost per job, and the failures the cheaper model added. Tell me which you would choose for this job and what evidence would change your mind, but let me decide.
```

**5. Prepare your defence.** Read [SUBMITTING.md, section 10](../SUBMITTING.md#10-defend-your-project). Record up to five minutes: the worker runs; one call from its trace, with its cost worked out aloud; one test or case that failed and what you changed; and one thing Claude wrote that you changed or refused, and why. Put the link at the top of `NOTES.md`.

**6. Talk it through with your co-founder.** Decide what quality is good enough to charge for. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
Look at our golden-set scores and our price per job with me. Which number would worry an investor, and which would worry a customer? Ask me what quality bar we need before we charge, and challenge me if I set it by what we got rather than what customers need. Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md.
```

**7. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let Claude improve the work in rounds. Then, in GitHub Desktop, read the whole diff (no secrets, no personal details, no customer data), commit it as `step-06: <what you did>`, tag it `step-06-done` in **History**, and click **Push origin**. Make sure the defence link is at the top of `NOTES.md` before you tag.

## Testing targets

- The eval runs on both models and writes `eval-report.md`
- The held-out score is reported separately from the rest

## Practice questions

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-06.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Ten questions written like the exam's, each at another startup's moment of decision. The first five are on one shared case: read the case, and look for the fact or the constraint that decides each question. The other five stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 6` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: Which list is it for?

> Fahad and Rashida's startup runs repairs for old apartment blocks in Karachi. Residents send messages, and since January a worker has put each one on a list: plumber, electrician, carpenter or painter. It also picks one of six fixed replies, which the residents' committee has approved word for word.
>
> Last year Rashida did both by hand. The 9,000 messages are kept, with the list and the fixed reply that she chose. Names and flat numbers are taken out. The messages are of every kind, in Urdu and English.
>
> Now the founders want a golden set of 50 cases, 10 of them held out, to compare two models by 28 May.
>
> **Constraints**
>
> 1. Rashida sees the worker's choice for each message before anyone goes out. When it is wrong, moving the message costs 20 rupees of work.
> 2. A visit by the wrong worker costs 200 rupees.
> 3. Rashida has no free hour before 1 June.
> 4. Three new blocks join on 1 June. Most people there write in Sindhi.

**1.** Where should the 50 cases and their right answers come from? *Choose one.*

- **A.** This month's messages, on the lists after her corrections
- **B.** Last year's messages, on the lists that Rashida chose
- **C.** This month's messages, sorted by the stronger model
- **D.** New messages, which Rashida now sorts for the set

**2.** How should the eval check the replies to the residents? *Choose one.*

- **A.** Rashida reads a sample of the replies each week
- **B.** Code compares the reply with the right one
- **C.** A judge marks them, tested on Rashida's own marks
- **D.** A judge model marks each reply with a rubric

**3.** The two models have run on the golden set.

```text
Model      Right list   Model cost for each message
Stronger   98 percent   6 rupees
Cheaper    90 percent   1 rupee
```

Which model costs less for each message, with the mistakes counted? *Choose one.*

- **A.** The stronger one: 0.4 rupees, against 2 rupees
- **B.** The stronger one: 10 rupees, against 21 rupees
- **C.** The cheaper one: 3 rupees, against 6.4 rupees
- **D.** The cheaper one: 1 rupee, against 6 rupees

**4.** The cheaper model gets 38 of the 40 open cases right, but only 7 of the 10 held-out ones. What should Fahad do first? *Choose one.*

- **A.** Give the job to a stronger model from now on
- **B.** Study the three mistakes, and change the prompt
- **C.** Run it on 100 more messages from last year
- **D.** Ask Rashida if the three right answers are right

**5.** In June, Rashida has time to add ten cases to the set. Which cases are needed most? *Choose one.*

- **A.** Messages that are rude, or that threaten to complain
- **B.** Messages in Sindhi, sorted with a person who reads it
- **C.** Messages of the usual kinds, such as a dripping tap
- **D.** Messages on two trades, such as water in a lamp

#### Single questions

**6.** A founder improves their worker's prompt for two weeks, checking it each day against the same twenty cases, and the score climbs from 70 to 95 percent. A new customer's jobs are of the same kinds, and score 72 percent. What most likely happened? *Choose one.*

- **A.** The new customer needs a prompt of its own, because every company writes its jobs in another way
- **B.** The prompt was tuned to the twenty cases, so the 95 percent was never its real score
- **C.** The new customer's jobs are harder than average, so the score will settle back near 95 percent over time
- **D.** The model provider quietly changed the model during the two weeks, which made the founder's tuned prompt work less well

**7.** A judge model marks the letters that a worker writes for a hotel group in Kandy. A person marked 40 of them as well, and the two agree on 36. In the other four, the judge says "good" and the person says "cold". All four refuse a refund, and the 40 letters hold only five refusals. Which TWO steps come next? *Choose two.*

- **A.** Trust the judge now, as it agrees in 90 percent
- **B.** Write into the rubric what a good refusal needs
- **C.** Change the four marks, so that both say "good"
- **D.** Compare the two again, on more letters that refuse

**8.** A startup in Nairobi sorts photos for estate agents. Last month its bill for model calls was 90 dollars. Of this, 30 dollars were for the founder's own evals. Another 12 dollars were for customers' jobs that had to run a second time. The worker finished 2,000 jobs for customers. What did one finished job cost in model calls? *Choose one.*

- **A.** 2.4 cents
- **B.** 3.0 cents
- **C.** 4.5 cents
- **D.** 3.9 cents

**9.** A startup in Mombasa checks customs forms. In its golden set, one case expects a duty of 18 percent. The worker answers 8. The founder looks into the expert's signed notes for this case, and they say 8. Somebody typed the case wrongly. Two models have already run on the set. What should the founder do? *Choose one.*

- **A.** Leave the case, as answers are fixed before a run
- **B.** Take the case out, so that nobody can doubt the set
- **C.** Correct the case, and score both models again
- **D.** Count the answer as right for the model that gave it

**10.** A founder's worker got all 15 open cases right, and 4 of the 5 held-out ones. The founder had worked with the open cases for two weeks. An investor asks how good the worker is, and wants one sentence today. Which sentence is best? *Choose one.*

- **A.** "It is right in 95 percent of our 20 test cases."
- **B.** "It is right in 80 percent of the work it gets."
- **C.** "It is right in every case that we worked on."
- **D.** "It got 4 of 5 new cases right, and we need more."

### Answers

<details>
<summary>Open the answers only after you have answered all ten</summary>

**1. B.** Rashida's own judgment is already there for last year, and she made it before the worker existed. It costs no new hour. (A) are close to real work, but Rashida saw the worker's choice first. A wrong choice that looks fine may have stayed. (C) measures how well the other model agrees with it, and not who is right. (D) is the usual way to start a golden set, but she has no free hour before the comparison (constraint 3). *Domain 1, The AI-Native Founder's Toolkit (1.3 Measuring and Costing an AI Worker).* Re-read: [Key concepts](#key-concepts)

**2. B.** The reply is one of six fixed texts, so each case has one exact right answer. Code checks that without mistakes and almost for free. (A) sees only some of the replies, and takes time that she doesn't have. (C) is a careful way to use a judge, but this job needs none. (D) is the tool for replies that the worker writes freely. Here it adds cost, and mistakes of its own. *Domain 1, The AI-Native Founder's Toolkit (1.3 Measuring and Costing an AI Worker).* Re-read: [Key concepts](#key-concepts)

**3. C.** Rashida catches each mistake before a visit, so it costs 20 rupees. Cheaper: 1 + 0.10 x 20 = 3. Stronger: 6 + 0.02 x 20 = 6.4. (A) counts the mistakes, but leaves out what the models cost. (B) counts 200 rupees for each mistake. That is the price of a wrong visit, and Rashida stops those. (D) names the right model, but leaves the mistakes out. *Domain 1, The AI-Native Founder's Toolkit (1.3 Measuring and Costing an AI Worker).* Re-read: [Why this technology for a startup: evaluation and cost per job](#why-this-technology-for-a-startup-evaluation-and-cost-per-job)

**4. C.** Ten cases are few, so 7 of 10 may be bad luck. Thousands of messages with Rashida's answers are left, and Fahad learns the real score without using up the ten. (A) costs more for every message, before anyone knows whether the present one is really that weak. (B) is a good step for mistakes in open cases. Here the ten would no longer be held out, for a lesson from only three. (D) makes sense when the answers are in doubt. These are Rashida's own from last year, and she has no free hour (constraint 3). *Domain 1, The AI-Native Founder's Toolkit (1.3 Measuring and Costing an AI Worker).* Re-read: [Key concepts](#key-concepts)

**5. B.** Most messages from the new blocks will be in Sindhi (constraint 4), and the set has none. Its score says nothing about them. (A) test the tone more than the list, and last year's messages have them too. (C) should be the biggest part of a set, but last year's messages have plenty of them. (D) are good awkward cases, but last year's messages are of every kind, so the set can already hold them. *Domain 1, The AI-Native Founder's Toolkit (1.3 Measuring and Costing an AI Worker).* Re-read: [What you will learn](#what-you-will-learn)

**6. B.** Improving against the same cases every day fits the prompt to them; held-out cases keep the score honest. (A) possible for one customer, but the jobs are of the same kinds, and a climb from 70 to 95 on the same twenty cases is the classic sign of tuning to them; held-out cases show it; (C) nothing says that the jobs are harder, and a score doesn't rise by waiting; (D) nothing points to a model change; the method explains the drop. *Domain 1, The AI-Native Founder's Toolkit (1.3 Measuring and Costing an AI Worker).* Re-read: [Key concepts](#key-concepts)

**7. B, D.** The judge fails at one kind of letter. The rubric has to say what counts there, and a new comparison shows if that has helped. (A) looks at the average only. On refusals the judge was wrong four times out of five. (C) makes the numbers agree, but the person's marks are what the judge is measured by. *Domain 1, The AI-Native Founder's Toolkit (1.3 Measuring and Costing an AI Worker).* Re-read: [Key concepts](#key-concepts)

**8. B.** The jobs cost 90 - 30 = 60 dollars, and 60 / 2,000 is 3 cents. A second run is part of what it takes to finish a job. (A) leaves out the second runs, but no customer would have got those jobs without them. (C) includes the evals. They are a cost of building, and no customer's job used them. (D) leaves out the second runs and keeps the evals. It should be the other way round. *Domain 1, The AI-Native Founder's Toolkit (1.3 Measuring and Costing an AI Worker).* Re-read: [Key concepts](#key-concepts)

**9. C.** The expert fixed the right answer before any run, and the file has a typing mistake. The correction brings back the expert's answer, and it must count for both models. (A) protects a set from changes that suit the result. Here the expert's own notes, from before the runs, say 8. (B) loses a good case, and its right answer is known. (D) helps one score only, so the two models are no longer compared on the same terms. *Domain 1, The AI-Native Founder's Toolkit (1.3 Measuring and Costing an AI Worker).* Re-read: [Key concepts](#key-concepts)

**10. D.** Only the held-out cases say how the worker does on new work, and five are too few for a percentage. The sentence gives both facts. (A) adds the 15 cases that the founder tuned the worker to, so the number looks better than it is. (B) turns five cases into a promise about all of the work. (C) is true, but an investor asks about new work, and these cases were used to improve the worker. *Domain 1, The AI-Native Founder's Toolkit (1.3 Measuring and Costing an AI Worker).* Re-read: [Key concepts](#key-concepts)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-06-measure-an-ai-worker/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] `golden/cases.jsonl` has twenty cases with answers set by you and your expert, five held out
- [ ] Code checks are used wherever the answer can be checked exactly; the judge only for the rest
- [ ] `eval-report.md` gives the score, each failure, and the cost per case and per job on two models
- [ ] `NOTES.md` says which model you would choose for this job, and why
- [ ] Defence 1 recorded and linked at the top of `NOTES.md`; a second AI reviewed the work without Claude's grades
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** any decision this step asked of you is in `venture/docs/decision-log.md`, with the options you weighed and who decided it, and the main one is yours
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-06-done` and pushed

## References

- [24.2 Golden sets](https://agentfactory.panaversity.org/building-ai-workers/evaluating-ai-workers/golden-sets/)
- [32.3 The model is the biggest bill](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/choosing-the-foundation/the-model-is-the-biggest-bill/)
- [Define success criteria and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests)

---

← [Step 5: The Cloud in an Afternoon](../step-05-the-cloud-in-an-afternoon/) · [Roadmap](../README.md#roadmap) · [Step 7: Choose Your Vertical](../step-07-choose-your-vertical/) →
