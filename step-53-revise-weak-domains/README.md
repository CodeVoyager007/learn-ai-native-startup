# Step 53: Revise Your Weak Domains

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts your next unfinished step by itself (or type `Teach me step 53` for this one) and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

The second exam-preparation step. Step 52 measured where you start; this step moves the domains that held you back. You revise by objective, not by re-reading everything: for each objective in your plan you diagnose a made-up startup's hidden flaw without AI, find a fault your co-founder planted in a throwaway copy of your own product, explain the objective to a skeptical examiner, and build one missing piece of evidence for real. Then you drill your pace and measure what moved. Step 54 takes you to the two full mock exams.

> 🚀 **For your venture:** your weakest domain might be one you built well but never had to explain, such as why Ledger Desk reconciles an unknown bank outcome instead of retrying. Finding that fault on a `drill/` branch of your own product, from its logs alone, is the fastest way to make the rule yours.

> 🎓 **In a class?** This step is part of **class 31 of 31**, with steps 52 and 54. Open the [class 31 workspace](../docs/classes/class-31.md) for the day's plan and prompts. In class: instructions 1 and 2 (second meeting). At home: instructions 3 to 10 and `NOTES.md`. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

**Time:** about 10 to 14 hours, depending on how many objectives your plan holds. Spread it over at least a week: revision that sleeps on it sticks.

> 🧭 **This step deploys nothing.** Fault drills run on throwaway `drill/<objective>` branches that are never merged and never deployed, and the gap you build goes through your normal review. Your work goes in this step's `exam/` folder.

## Learn first

- [The PCSF-F exam guide](../docs/pcsf-f-exam-guide.md), section 4, for the exact wording of each objective in your plan, and section 9's tips from the question writers.
- Your own `step-52-know-the-exam/exam/baseline.md`, `missed` objectives in `readiness.md`, and `patterns.md`. Your plan starts from them.
- For each objective in your plan, the **Key concepts** and **The trap to avoid** sections of the steps the [skills map](../docs/pcsf-f-skills-map.md) names. Re-read them before you drill, not after.

## Why this step matters

A wrong answer on a practice question usually has one of three causes: you didn't know the rule, you knew it but didn't recognise it in a stranger's situation, or you recognised it but ran out of time. Re-reading fixes only the first. Diagnosing a stranger's case fixes the second, and pace drills fix the third. Teaching it to a skeptic shows which one you really had.

## The trap to avoid

The trap is revising what feels comfortable: re-reading the steps you enjoyed, re-answering questions you already got right, or letting your co-founder explain the objective so well that you nod along. Recognition feels like knowledge and isn't. Every drill in this step ends with you producing an answer before any AI shows you one.

## What you will learn

- How to turn a weak domain into a short list of objectives, each with a drill and a self-test
- How to diagnose a stranger's startup decision without help, and check your diagnosis against a sealed answer
- How to find a planted fault in your own product from tests and logs alone
- How to explain an objective under hostile questions, in your own words
- Make your own design call (which objectives to revise, in what order, and how you will know each is done), and record who decided it

## What you will build

In this step's `exam/` folder:

- `exam/plan.md`: your revision plan, objective by objective, with the drill and the self-test for each and your "done when" line
- `exam/drills/case-<objective>.md`: for each objective, a case drill: a made-up startup with a hidden flaw, your diagnosis written before you opened the sealed answer, and what you got right or missed
- `exam/drills/fault-<objective>.md`: for each technical objective in your plan (most of Domain 4), a fault drill on a throwaway `drill/<objective>` branch: the symptom you were given, how you found the fault, how long it took, and the branch's deletion
- `exam/examiner.md`: your notes from the skeptical examiner sessions: the question that hurt most for each objective, and your better answer
- `exam/gap.md`: one objective your blueprint marked "none found" or "not practised", and the evidence you built for it in `venture/`
- `exam/diagnostic-2.md` and `exam/progress.md`: a second timed diagnostic, and each objective's evidence before and after

## Key concepts

- **Case drill**: A short made-up startup situation with one planted flaw tied to an objective, which you diagnose on your own before reading the answer.
- **Sealed answer**: The flaw and its explanation, written by your co-founder to a file you open only after writing your diagnosis.
- **Fault drill**: A real fault planted in a throwaway branch of your own product, found from its tests, logs or traces without AI help.
- **Skeptical examiner**: Your co-founder playing an examiner who doubts every answer and asks for the reason behind it.
- **Pace drill**: A timed set of questions sat at exam speed, to find whether time, not knowledge, costs you marks.

## Outline

1. The revision plan, by objective
2. Case drills: other founders' mistakes
3. Fault drills: your own product, broken on purpose
4. The skeptical examiner
5. Build one gap for real
6. The pace drill, and what moved

## Prerequisites

- [Step 52](../step-52-know-the-exam/), with `exam/baseline.md` and your design call in the decision log
- A clean working copy of your fork, so a drill branch can be created and deleted safely

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** Your co-founder writes cases and plants faults; you diagnose them. It never answers a practice question for you and never sees a mock question.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it plays the skeptical examiner and challenges your plan. As your **developer**, it plants faults on throwaway branches and cleans them up. As your **domain expert**, it writes realistic cases about startups in other fields, each with one flaw tied to an objective. Its cases are drafts: if a case's sealed answer contradicts the exam guide or the step it names, the guide and the step win, and you note it.

**1. Start a new session for this step.** Sync your fork in GitHub Desktop, open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 53, and write your "Done when" sentence at the top of `step-53-revise-weak-domains/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-53-revise-weak-domains/README.md, docs/pcsf-f-exam-guide.md and my step-52-know-the-exam/exam/ folder. Tell me in a few lines what this step asks of me and of you, and which commands you will need my permission to run (creating and deleting drill branches, running tests). Don't suggest which objectives to revise: that is my call. Don't change any files yet.
```

**2. Your design call: the revision plan.** The rails: you revise by objective; every objective in your plan gets at least a case drill and an examiner session, and a fault drill if it is about how the product is built; no mock question is ever used. Yours: which objectives go in the plan (start from the domains your step 52 design call chose, and add any objective with two or more misses anywhere), their order, and what "done" means for each. Write `exam/plan.md` yourself, record the plan as a decision in `venture/docs/decision-log.md`, and commit it in GitHub Desktop (`step-53: design call`) before you ask for anything.

**3. Case drills.** For each objective in your plan, in order:

```text
For objective [number and name from the guide], write a case drill in step-53-revise-weak-domains/exam/drills/case-[objective].md: a made-up startup in a field other than bookkeeping, at a moment of decision, in about 150 words, with one exhibit (a short table, log, memo extract or interview note) and exactly one serious flaw tied to that objective, plus one harmless detail that looks suspicious. End it with "What is wrong, and what should the founder do?" Write the flaw, why it matters, the fix, and the step whose Key concepts it rests on in a separate file, exam/drills/answers/case-[objective]-answer.md, and don't show me its contents. Never commit or push.
```

Close the session's view of the answer file. Write your diagnosis under the case, on your own, before you open the answer. Then open it and note what you got right, what you missed, and whether you fell for the harmless detail. If you missed the flaw, re-read the step section the answer names and ask for a second case on the same objective.

**4. Fault drills.** For each objective in your plan that is about how the product is built (for example 4.4 durable workers, 4.5 Workflows and Queues, 4.6 the three records, 4.7 tenant isolation on Neon, 4.8 the connector, 5.1 threats), have a fault planted in a throwaway copy of your own product.

```text
Create a branch named drill/[objective] from my current main. On it, plant one realistic fault in venture/product/ tied to objective [number and name], the kind a hurried coding session could introduce (for example a tool that takes the company from its input, a retry that uses a new idempotency key, a policy that isn't forced, a case-file entry updated in place). Don't tell me what or where it is. Don't change the tests that would catch it. Write what you changed in exam/drills/answers/fault-[objective]-answer.md, then give me only a one-line symptom, the way a customer or an alert would report it. Never push this branch, never merge it and never deploy it. Never commit or push anything else.
```

Then, **without AI**, find the fault from the symptom, the tests, the logs and the diff against main. Write in `exam/drills/fault-[objective].md` how you found it, how long it took, and the fix you would make. Open the answer file and compare. Finally, switch back to main and delete the drill branch in GitHub Desktop (**Branch**, **Delete…**), and note the deletion.

**5. The skeptical examiner.** For each objective, in a fresh session, have your understanding attacked.

```text
Play a skeptical PCSF-F examiner for objective [number and name]. Ask me to explain the objective in my own words, then ask hard follow-up questions one at a time: why the rule exists, what goes wrong without it, where the obvious alternative fails, and how I would spot a breach of it in a stranger's startup from one paragraph. Doubt every vague answer and ask for the reason behind it. Don't teach me the answer and don't write multiple-choice questions. After eight questions, tell me which of my answers were weakest and why. Don't change any files.
```

Answer from memory, with no notes open. In `exam/examiner.md`, write the question that hurt most for each objective, and your better answer, in your own words.

**6. Build one gap for real.** Pick one objective that your blueprint marked "none found" or "not practised" and build the evidence it asks for in `venture/`, the way the step that teaches it would: for example a missing cross-tenant test for one store, a scope rule with its evidence threshold, a contribution statement for one customer, or a written escalation path. Work on a normal branch, with the step's own tests, and merge it through your usual review. Write `exam/gap.md`: the objective, what was missing, what you built, and the file that now proves it. Update its row in step 52's `blueprint.md`.

**7. The pace drill.** On another day, run step 52's scorer for a new diagnostic with a different seed, close every AI app, and sit the 35 questions in 55 minutes, five fewer than before, at exam pace. Write `exam/diagnostic-2.md` with your score by domain and how long you took. If you ran out of time, note which questions slowed you, and practise reading the question's last line first.

**8. Decide what moved.** Write `exam/progress.md` yourself: for each objective in your plan, the evidence before (step 52's rating, misses, diagnostic) and after (case drills, fault drills, examiner session, diagnostic 2), and whether it is done by the "done when" line you set in instruction 2. An objective that isn't done goes back into the plan with a new drill. Update your decision in the decision log if the plan changed.

**9. Talk it through with your co-founder.** Have your progress claim challenged before you sit a full mock.

```text
Read step-53-revise-weak-domains/exam/plan.md, progress.md and diagnostic-2.md, and step-52-know-the-exam/exam/baseline.md. Don't tell me whether I'm ready. Check my before-and-after evidence for each objective, point out any objective I marked done on weak evidence (for example a case drill I passed only after a hint), and ask me the one question most likely to change my view of my weakest domain. Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md, marked as mine.
```

**10. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let your AI improve your plan and notes (never a question or an answer). Then, in GitHub Desktop, check that no `drill/` branch is left, read the whole diff, commit it as `step-53: <what you did>`, tag it `step-53-done` in **History**, and click **Push origin**.

## Testing targets

- Every objective in `plan.md` has a case drill, an examiner note and, where it is about the build, a fault drill
- Every diagnosis was written before its sealed answer was opened
- No `drill/` branch remains, on your machine or in your fork
- The gap you built has a test or evidence file that passes review
- `diagnostic-2.md` was sat with no AI app open, in 55 minutes

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `step-53-revise-weak-domains/exam/`, with your notes in `step-53-revise-weak-domains/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] `exam/plan.md`: your objectives, their order, and a "done when" line for each
- [ ] `exam/drills/`: a case drill for each objective with your diagnosis written before its sealed answer, and a fault drill for each objective about the build, with the branch deleted
- [ ] `exam/examiner.md`: the hardest question for each objective and your better answer
- [ ] `exam/gap.md` and the evidence you built in `venture/`, with step 52's `blueprint.md` row updated
- [ ] `exam/diagnostic-2.md` and `exam/progress.md`: the second timed diagnostic by domain, and each objective's evidence before and after
- [ ] **Tenant isolation:** if the gap you built touched the product, the cross-tenant suite still passes
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what moved, your Gilsdorf grades and how many hours the step took you
- [ ] **Decision log:** your revision plan is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the decision is yours, committed before your AI argued the other side
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-53-done` and pushed

## References

- [The PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) and [skills map](../docs/pcsf-f-skills-map.md)
- [Take charge of your own learning](../docs/take-charge-of-your-own-learning.md)
- [The Panaversity AI Method](../docs/panaversity-ai-method.md)

---

← [Step 52: Know the Exam](../step-52-know-the-exam/) · [Roadmap](../README.md#roadmap) · [Step 54: Timed Practice and Booking](../step-54-timed-practice/) →
