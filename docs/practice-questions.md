# The practice-questions skill: practise one question at a time

The **practice-questions** skill is the academy's second skill (its source is in [`skills/practice-questions/`](../skills/practice-questions/)). It comes with your fork, so Claude Code and Codex find it when you open your fork's folder ([Step 00, instruction 2](../step-00-readiness-check/README.md#build-it-with-claude-code-or-codex)). Use it at home, in a new session:

```text
Practice questions for class 11.
Practice questions for step 18.
Use the practice-questions skill for the book's questions for step 18.
```

**Without an AI:** every step's questions also have [their own page](https://panaversity.github.io/learn-ai-native-startup/practice/), and so do Mock A and Mock B. A case stays on the screen beside its questions, and you see the answer and the reasons after each one (in a mock, only at the end). A step's page also gives you the two lines for `NOTES.md`. Use the page to answer, and the skill when you want an explanation, more questions or the book's quizzes.

## How a session goes

1. It finds the questions from your words: a class gives its steps in order, and a step gives its ten or more questions (steps 1 to 51).
2. It shows **one question at a time, word for word**, with any exhibit, and waits. If the question shares a case with others, it shows the case again above it, so you never scroll back. Before you answer it gives no help at all: no hints, no meanings. Choose your best answer first, even a guess; a choose-two question needs both letters.
3. Code checks your answer against the academy's key (your AI never decides it). Then your AI says if you were right, why the right answer is right, why your choice was wrong, and which section to re-read.
4. Now ask anything: what a word means, what the scenario said, what each option meant, how the calculation works, or an explanation in Urdu or Roman Urdu.
5. At the end you get your score by exam domain and the two lines for the step's `NOTES.md`: `Practice: 8 of 10 (1 A, 2 C, …)` and `Missed: 4 (Domain 2, 2.4, re-read Key concepts), …` ([the layout](notes-template.md)), which [step 52](../step-52-know-the-exam/README.md) gathers.

The practice questions aren't graded. Answer each on your own first: the point is to find what you don't know yet. In a class they are home work: no class time goes to them.

## More questions

- **The book's own quizzes.** Most lessons in the book end with *Check yourself*: short cases, each with a few questions. The skill copies the cases and questions of a step's *Learn first* lessons, with the book's answers, and runs them the same way.
- **New questions.** Ask for more ("write 10 more questions for step 18") and your AI writes a set on that step's topics only, about another startup at a moment of decision, with its key written first and checked by code before you see a question. They are AI-written, and their keys aren't checked by an expert.
- **A new mock.** Ask for one ("make me a new mock") and it writes 105 questions in the PCSF-F blueprint's domain weights, the same as Mock A and Mock B, and runs it as a timed 3-hour sitting with no help until the end. A generated mock never counts toward step 54's readiness gate.

## Mock A and Mock B

**It can run step 54's Mock A and Mock B as timed sittings** (step 54, instructions 3 and 5). Say `Mock A` in a new session when you are ready for 180 minutes in one go: the skill starts the clock, shows one question at a time, records your answer with no verdict and no help of any kind, and only when you finish gives your score by domain, then goes through each question you missed and answers your questions. Your answers (question numbers and letters only) are saved as `step-54-timed-practice/work/mock-a/my-answers.md` (and `work/mock-b/` for Mock B). Mock B starts only after you have written the readiness gate in `work/booking.md` and committed it. You can also sit a mock with every AI app closed, on its own page ([Mock A](https://panaversity.github.io/learn-ai-native-startup/practice/mock-a.html), [Mock B](https://panaversity.github.io/learn-ai-native-startup/practice/mock-b.html)) or on paper. Either way, never paste or copy a mock question into a chat or a file yourself ([SUBMITTING, section 9](../SUBMITTING.md#9-how-each-step-is-graded)).

## What it never does

**It never runs step 52's timed diagnostic or the PCSF-F guide's seven sample questions**, which you answer on your own, with every AI app closed. It never shows a mock question outside a timed sitting, and never gives an answer before you have given yours.

## Setting it up

The skill reads the book from its website, [agentfactory.panaversity.org](https://agentfactory.panaversity.org/). In Claude Code or Codex on your computer it can reach the site already. In the Claude chat tab (with `skills/practice-questions-skill.zip` uploaded under **Customize → Skills**), turn on code execution and allow network access for code in **Settings → Capabilities**, with `agentfactory.panaversity.org` among the allowed domains (or all domains), and attach the step's `README.md` when it asks. The first time in a session it runs its self-test (41 tests); if that fails, don't trust it.
