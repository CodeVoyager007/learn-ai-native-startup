# Step 54: Timed Practice and Booking

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts your next unfinished step by itself (or type `Teach me step 54` for this one) and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

The last exam-preparation step. You plan exam day, then sit two unseen, full-length mock exams written for this academy, **Mock A** and **Mock B**, each 105 questions in 180 minutes on **Domains 1 to 8**, the part of PCSF-F this academy teaches, in the guide's domain counts. Between them you revise what Mock A finds. Then you check yourself against a readiness gate set in advance, and make your booking decision with evidence, as you made every gate decision in this academy. If you don't meet the gate, you go back to step 53 for the objectives that held you back.

> 🚀 **For your venture:** you never launched Ledger Desk on a feeling; you set targets before the pilot and read the verdict honestly. Book the exam the same way: the gate is set before you see your Mock B score, and a good day can't move it.

> 🎓 **In a class?** This step is part of **class 31 of 31**, with steps 52 and 53. Open the [class 31 workspace](../docs/classes/class-31.md) for the day's plan and prompts. In class: instructions 1 and 2 (second meeting). At home: instructions 3 to 8, Mock A and Mock B (timed, on their own pages, in the practice-questions skill or on paper) and `NOTES.md`. Then submit milestone 8. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

**Time:** about 10 to 12 hours, including two 3-hour sittings on different days, with revision between them.

> 🧭 **This step deploys nothing.** Your work goes in this step's `work/` folder. The mocks live in [`mock-a/`](mock-a/questions.md) and [`mock-b/`](mock-b/questions.md); never edit them. Both are Version 2 (27 December 2026), with about half of the questions on shared cases, so don't compare a score with one from the first version. If you sat the first version, use only your Version 2 score for the gate.

> ⚠️ **About the mocks.** Mock A and Mock B were written for this academy by Claude, and other AI readers answered every question without seeing the keys, but a human expert has not yet reviewed them. They are not the real exam or a copy of it. If you think a key is wrong, check the section it names, and [create an issue](https://github.com/panaversity/learn-ai-native-startup/issues) with the mock, the question number and the section, never the question's text.

## Learn first

- [The PCSF-F exam guide](../docs/pcsf-f-exam-guide.md), sections 8 to 10: scoring, how to prepare, and registration, exam day and retakes.
- Your `step-52-know-the-exam/exam/patterns.md` and `step-53-revise-weak-domains/exam/progress.md`, read the day before each sitting.

## Why this step matters

Practice questions answered one step at a time, with the step fresh in your mind, flatter you. The exam mixes its domains in no order, with nothing to lean on. These mocks recreate that for the eight domains this academy teaches: a stranger's startup every ninety seconds, from discovery to the financial model and back, and a clock. Two unseen sittings, with revision between them, show whether your readiness holds on questions you have never met.

## The trap to avoid

The trap is booking on hope: "I got 77 on Mock A, that's a pass, I'll book." A single score near the pass mark is one good day, and the exam is another. The academy's answer is the one you used at every gate: decide the bar before you see the result, need more than the minimum, and don't move the goalposts afterwards.

> 🎯 **These mocks cover Part I; the full exam is in Part II.** PCSF-F has 125 questions in 210 minutes, and its Domain 9, *Ambient Workers and Model Independence* (20 questions), is taught in the academy's [Part II](https://github.com/panaversity/learn-ambient-ai-workers). Part II's last step holds the two **full 125-question PCSF-F mocks**, covering all nine domains, and the final readiness gate before you book. The gate below tells you whether Domains 1 to 8 are ready.

## The readiness gate for Part I

Set before you sit Mock B. Meet every line before you move on to Part II, or before you book if you choose to sit the exam without it.

| Part of the gate | Target |
| --- | --- |
| Mock A, first sitting | 75 percent or better (79 of 105) |
| Mock B, first sitting, after revising Mock A's misses | 80 percent or better (84 of 105) |
| Every domain on Mock B | 70 percent or better |
| Pace | Both mocks finished inside 180 minutes, with every question answered |

These are study targets, above the exam's pass mark of 72 percent on purpose: they leave room for a harder form of the exam and a worse day. If you miss the gate, go back to step 53 for the objectives behind your misses, then take a fresh 35-question diagnostic from step 52's scorer at exam pace, and re-sit Mock B no sooner than two weeks later, knowing that a second sitting of a seen mock counts for less than the first.

## What you will learn

- How to plan and rehearse exam day, from identification to pacing checkpoints
- How to read a full-length sitting by domain and objective, and learn from misses without memorising questions
- How to revise between two sittings and measure whether it worked
- Make your own design call (book now, and for when, or revise more), against a gate you set in advance, and record who decided it

## What you will build

In this step's `work/` folder, written by you:

- `work/exam-day.md`: your exam-day plan, checked against the guide
- `work/sittings.md`: every timed sitting so far (your two diagnostics, Mock A and Mock B), with date, total, time taken and the score in every domain
- `work/missed-a.md` and `work/missed-b.md`: for each question you missed, its number, domain and objective, the section to re-read, and why the option you chose was tempting; never the question's text
- `work/booking.md`: your result against each line of the gate, and your booking decision

## Key concepts

- **Mock exam**: A full 105-question, 180-minute sitting in the exam's domain counts, with questions you haven't seen.
- **Readiness gate**: The scores you must reach before you book, set in advance so a good day can't talk you into booking early.
- **Pacing checkpoint**: A point in a sitting where you check the clock, such as question 35 at about 60 minutes.
- **Miss log**: A record of each missed question by number, domain, objective and the reason the wrong option tempted you, never its text.

## Outline

1. Plan exam day
2. Sit Mock A
3. Learn from Mock A's misses
4. Sit Mock B
5. The readiness gate, and your booking decision

## Prerequisites

- [Step 53](../step-53-revise-weak-domains/), with `exam/progress.md` showing each objective in your plan done
- Two free, quiet blocks of three and a half hours on different days, at least three days apart

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** No AI sees a mock question outside the practice-questions skill's timed mode: if you don't use the skill, close every AI app before you open `questions.md`, and never paste a question, an option or an explanation into a chat. Your AI helps with your plan and your evidence only.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it challenges your booking decision against the gate. As your **developer**, it tallies your sittings from your own logs. As your **domain expert**, it points to the sections behind your missed objectives, from your miss logs alone. It never sees a mock question, so everything it says comes from your numbers and notes.

**1. Start a new session for this step.** Sync your fork in GitHub Desktop, open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 54, and write your "Done when" sentence at the top of `step-54-timed-practice/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-54-timed-practice/README.md (but never open the mock-a or mock-b folders), docs/pcsf-f-exam-guide.md, and my step-52 and step-53 exam folders. Tell me in a few lines what this step asks of me and of you. You will never read, quote or discuss a mock question. Don't change any files yet.
```

**2. Plan exam day.** Write `work/exam-day.md` yourself, **without AI**: the identification you will bring, what must be closed and put away, where you will sit and what could interrupt you, your pacing checkpoints (question 35 by about 60 minutes, 70 by 120, all answered by 165 with fifteen minutes to review flags), how you will handle a question you can't answer (eliminate, choose, flag, move on), and what you will do in the last ten minutes. Then check it against section 10 of the guide and fix anything that differs. Use this plan for both sittings, so exam day is a rehearsal you have already run twice.

**3. Sit Mock A.** On a day you have kept clear, close every AI app and every other browser tab, and sit it in one go, following your plan. **On its own page** ([Mock A](https://panaversity.github.io/learn-ai-native-startup/practice/mock-a.html)): the page runs the 180-minute clock, keeps each case on the screen beside its questions, and shows no answer before the end, then your score by domain and the reasons. Copy the lines it gives you into `work/mock-a/my-answers.md`. **On paper:** set a 180-minute timer and open [`mock-a/questions.md`](mock-a/questions.md). Write your answers on paper or in a plain text file as you go. When the timer ends, stop, then score yourself with [`mock-a/answers.md`](mock-a/answers.md), filling in its domain table. **With the skill:** sit it in the [practice-questions skill](../docs/practice-questions.md)'s timed mode: in a new session, say `Mock A`; it keeps the 180 minutes, shows one question at a time, saves your answers in `work/mock-a/my-answers.md` and gives no verdict and no help of any kind until you finish, then scores it by domain. Whichever you choose, sit it once, and never paste a mock question into a chat yourself. Start `work/sittings.md` with your two diagnostics from steps 52 and 53 and this sitting: date, total, time taken and the score in each domain.

**4. Learn from Mock A's misses.** For each question you missed, write a line in `work/missed-a.md`: the number, domain and objective, the section the explanation names, and, in a few words of your own, why the option you chose was tempting (which pattern from your `patterns.md` you didn't apply). Never copy the question or its options. Then, for each domain under 70 percent and each objective with two or more misses, go back to step 53's method: re-read the section, do a new case drill, and explain the objective to the skeptical examiner again. Add what you did to `missed-a.md`. Don't re-read Mock A's questions to memorise them.

```text
Read step-54-timed-practice/work/missed-a.md and sittings.md (and nothing in mock-a or mock-b). Group my misses by objective and by the reason I gave for each, and tell me which reasons repeat (for example "trusted a compliment" or "rule in the prompt"). Don't suggest what to revise: ask me which objective I think explains the most misses, and why. Don't change any files.
```

**5. Sit Mock B.** At least three days after Mock A, with your revision done, write the readiness gate's targets at the top of `work/booking.md`, commit it in GitHub Desktop (`step-54: gate set`), and only then sit [`mock-b/questions.md`](mock-b/questions.md) exactly as you sat Mock A (on [its own page](https://panaversity.github.io/learn-ai-native-startup/practice/mock-b.html), on paper, or in the skill's timed mode: `Mock B`). Score it the same way (on paper, with [`mock-b/answers.md`](mock-b/answers.md)), add it to `sittings.md`, and write `work/missed-b.md` the same way.

**6. Your design call: go on, book, or revise more.** The rails: the readiness gate, committed before you sat Mock B, and the guide's rules on booking and retakes. Yours: whether to go on to Part II and book after its full mocks, to book now and sit Domain 9 without having built it (20 of the 125 questions), or to go back to step 53 first, for which objectives and for how long. Write the rest of `work/booking.md` yourself: your result against each line of the gate, at least two options (for example, book the next sitting Panaversity publishes, or revise two more weeks and re-sit Mock B), the one you chose and why, and what you will do if you don't pass (the retake wait in the guide). Look up the current schedule, fee and delivery where the guide says Panaversity publishes them, and link it. Record the decision in `venture/docs/decision-log.md`, marked as yours, and commit it in GitHub Desktop (`step-54: design call`) before you ask your co-founder.

**7. Talk it through with your co-founder.** Have your booking decision tested before you pay for it.

```text
Read step-54-timed-practice/work/sittings.md, booking.md, missed-a.md and missed-b.md, and my decision in venture/docs/decision-log.md (and nothing in mock-a or mock-b). Don't make the decision for me. Check my scores against each line of the gate, tell me where my evidence is weakest (for example a domain that passed on Mock B with only two questions in it), and ask me the one question most likely to change my decision. Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record my final choice in the decision log, marked as mine.
```

**8. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) on your plan, logs and booking file (never on a mock question). Then, in GitHub Desktop, read the whole diff (no mock question copied anywhere), commit it as `step-54: <what you did>`, tag it `step-54-done` in **History**, and click **Push origin**.

## Testing targets

- Both mocks sat in one sitting each, with no help from an AI, inside 180 minutes
- `sittings.md` has every sitting with a score in every domain
- `missed-a.md` and `missed-b.md` hold no question text, and every miss names an objective and a section
- The gate was committed before Mock B was sat, and `booking.md` reports against every line of it

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `step-54-timed-practice/work/`, with your notes in `step-54-timed-practice/NOTES.md`, and the `mock-a/` and `mock-b/` folders unchanged
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] `work/exam-day.md`, written by you and checked against the guide
- [ ] `work/sittings.md`: your diagnostics, Mock A and Mock B, each with date, total, time taken and every domain's score
- [ ] `work/missed-a.md` and `work/missed-b.md`: every miss by number, domain, objective, section and reason, with no question text, and what you revised after Mock A
- [ ] Each mock sat once, timed, with every AI app closed, on its own page or on paper, or in the practice-questions skill's timed mode (its answers in `work/mock-a/` and `work/mock-b/`)
- [ ] `work/booking.md`: the gate, committed before Mock B, your result against each line, and your decision with its date or the revision it waits for
- [ ] `NOTES.md` starts with your "Done when" sentence, and records your two mock scores, your Gilsdorf grades and how many hours the step took you
- [ ] **Decision log:** your booking decision is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the decision is yours, committed before your AI argued the other side
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-54-done` and pushed

## References

- [The PCSF-F exam guide](../docs/pcsf-f-exam-guide.md)
- [PCSF-F Mock A](mock-a/questions.md) and [Mock B](mock-b/questions.md)
- [The Panaversity AI Method](../docs/panaversity-ai-method.md)

---

← [Step 53: Revise Your Weak Domains](../step-53-revise-weak-domains/) · [Roadmap](../README.md#roadmap) · [Next: Part II, Ambient AI Workers →](https://github.com/panaversity/learn-ambient-ai-workers)
