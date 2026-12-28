# Step 2: How AI Workers Work

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts your next unfinished step by itself (or type `Teach me step 02` for this one) and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

Your company will sell work done by an AI Worker, so you need to know what one is under the hood. In this step you build a tiny worker for your venture, by hand, in TypeScript with Claude Code (or Codex): one model call, one tool, a loop that keeps going until the job is done or a cap is reached, and a trace of every call. Its test runs from a recorded model answer, so it needs no key and costs nothing. Along the way you learn the words every later step uses: model, token, tool, agent loop, MCP server and AI Worker.

> 🚀 **For your venture:** before you promise a customer that an AI Worker will do their work, see one do a small piece of it, and see exactly what it did and what it cost. For Ledger Desk: given a bank line, look up the business's categories with a tool and suggest one.

> 🎓 **In a class?** This step is part of **class 2 of 31**, with step 3. Open the [class 2 workspace](../docs/classes/class-02.md) for the day's plan and prompts. In class: instructions 1 to 4. At home: instructions 5 to 7, the practice questions and `NOTES.md`. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

**Time:** about 5 hours.

## Learn first

- [21.1 What is an agent, in code?](https://agentfactory.panaversity.org/building-ai-workers/agent-loop-by-hand/what-an-agent-is-in-code/). An agent is a loop around a model call: the model asks for a tool, your code runs it, and the result goes back.
- [21.8 The stops you add yourself](https://agentfactory.panaversity.org/building-ai-workers/agent-loop-by-hand/the-stops-you-add-yourself/). Why every loop needs a turn limit and a spending cap that you write.
- [17.1 MCP in one picture](https://agentfactory.panaversity.org/building-ai-workers/connectors-and-mcp/mcp-in-one-picture/). How the Model Context Protocol lets any AI app use your tools.

**Official docs:**

- [Messages API](https://platform.claude.com/docs/en/api/messages). The one call every worker makes.
- [Tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview). How a model asks for a tool, and how you send the result back.
- [MCP introduction](https://modelcontextprotocol.io/docs/getting-started/intro). What an MCP server is.
- [Workspaces](https://platform.claude.com/docs/en/manage-claude/workspaces). Keep this academy's key in its own workspace, with a spending limit.

## Why this step matters

Founders who don't understand the machine either promise too much ("it does the books on its own") or too little. After this step you can say exactly what a worker does in one turn, where it can go wrong, what stops it, and why each call costs money. Every product decision in this academy rests on that.

## Why this technology for a startup: an agent loop

- **What it is.** A model call in a loop. Each turn, the model either answers or asks for a tool; your code runs the tool and sends back the result; the loop stops when the model is done or a cap is hit.
- **Why a founder uses it.** It is the smallest true AI Worker. Everything later (durable workers, Workflows, the platform) is this loop made reliable, safe and cheap.
- **What it solves.** Work that needs judgment over several steps, with tools for facts the model doesn't have.
- **Alternatives.** A single prompt with no tools (it can't look anything up), or a framework that hides the loop (fine later, but you should see it once by hand).

**The six words, in one picture:**

```
 you ──task──▶ ┌──────────── agent loop (your code) ────────────┐
               │  model call ──"use tool X"──▶ your tool runs    │
               │      ▲                             │            │
               │      └──────── tool result ────────┘            │
               │  stops when: done · turn cap · dollar cap       │
               └──────────────────────────────┬──────────────────┘
                                              ▼
                                   answer + trace (tokens, cost)
```

A **model** reads text and writes text, counted in **tokens** (pieces of words, which you pay for). A **tool** is a function your code runs when the model asks. The **agent loop** is the code above. An **MCP server** offers tools in a standard way, so Claude, ChatGPT and your own worker can all use them (you build one in step 21). An **AI Worker**, or Digital FTE, is an agent loop made into a dependable employee: it has a job, tools, memory, limits, a reviewer and a cost per result.

## What you will learn

- What a model call sends and receives, and what a token costs
- How a model asks for a tool, and how your code answers
- Why the loop needs a turn cap and a dollar cap that you write
- How a trace shows what ran and what it cost
- How to test a worker from a recorded answer, with no key

## What you will build

`venture/toolkit/tiny-worker/`: a TypeScript project with one tool for your venture (for Ledger Desk, `lookupCategories`, which returns a made-up business's chart of accounts), a loop that stops on the model's answer, a five-turn cap or a five-cent cap, whichever comes first, and a trace file (`trace.json`) with each call's tokens and cost. A test runs the loop from a recorded model answer and checks that the tool was called and the loop stopped for the right reason. All data is made up.

## Key concepts

- **Token**: The unit a model reads and writes in, and is billed by.
- **Tool**: A function your code runs when the model asks for it.
- **Stop reason**: Why the model's turn ended: it answered, or it wants a tool.
- **Turn and dollar caps**: Limits your code enforces, so a confused loop can't run forever or spend without end.
- **Trace**: A record of each call in a run, with its tokens, cost and time.
- **Recorded answer**: A saved model response that lets a test run with no key and no cost.

## Outline

1. A model call, and what it costs
2. One tool for your venture
3. The loop, and the caps you write
4. A trace of every call
5. A test from a recorded answer
6. Where MCP fits

## Prerequisites

- [Step 1](../step-01-your-founder-workspace/)
- An Anthropic Console account with a workspace for this academy, a monthly spending limit, and an API key

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** Write your "Done when" sentence in `NOTES.md` before the first prompt.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks what you want the worker to do, and why. As your **developer**, it builds the first loop, runs it and tests it with no key. As your **domain expert**, it plays a professional in your field so the worker has a realistic task. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 2, and write your "Done when" sentence at the top of `step-02-how-ai-workers-work/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-02-how-ai-workers-work/README.md, venture/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Set the key and the limit first.** In the [Console](https://platform.claude.com/), create a workspace for this academy, set its monthly spending limit, and create a key in it.

```text
Set up venture/toolkit/tiny-worker/ as a small TypeScript project (strict mode, Node 24, Vitest for tests). Put ANTHROPIC_API_KEY in a git-ignored .env and add an .env.example with a placeholder. Check that .env is ignored before you do anything else. Explain each file you create in one line.
```

**3. Build the loop.**

```text
Read the Messages API and tool use docs. Build a tiny worker for my venture in venture/toolkit/tiny-worker/: one tool, [for Ledger Desk: lookupCategories, returning a made-up chart of accounts for a made-up bakery], and a loop that sends the task, runs the tool when the model asks, sends back the result, and stops on the model's answer, after five turns, or when the run's cost passes five cents, whichever comes first. Write each call's input tokens, output tokens, cost and time to trace.json. Keep the code short enough that I can read every line, with a comment on why each part exists. Plan first and show me the plan before writing.
```

**4. Run it once, for real.**

```text
Run the worker once on this task: [for Ledger Desk: "Suggest a category for the bank line 'METRO FLOUR SUPPLY 4,250.00 DR' and say why"]. Show me the trace: each call, whether the model asked for the tool, the stop reason, and the total cost. Then walk me through the loop line by line and ask me three questions to check I understood it.
```

**5. Test it with no key.**

```text
Save the model's answers from that run as a recorded fixture, and write tests that run the loop from the fixture with no key and no network: the tool is called once with the right input, the loop stops for the model's answer, and a fixture that keeps asking for the tool stops at the turn cap with a clear reason. Show me the tests failing first by breaking the cap, then passing.
```

**6. Talk it through with your co-founder.** Check that you can explain your own worker. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
Ask me five questions, one at a time, to check that I understand the agent loop, tools, MCP servers and AI Workers well enough to tell a customer what my venture's worker will and won't do on its own. Where my answer is shaky, explain it again with my venture as the example. Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md.
```

**7. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let Claude improve the work in rounds. Then, in GitHub Desktop, read the whole diff (no secrets, no personal details, no customer data), commit it as `step-02: <what you did>`, tag it `step-02-done` in **History**, and click **Push origin**.

## Testing targets

- One real run, with its trace and cost
- The fixture tests pass with no key, including the turn-cap test

## Practice questions

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-02.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Eleven questions written like the exam's, each at another startup's moment of decision. The first five are on one shared case: read the case, and look for the fact or the constraint that decides each question. The other six stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 2` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: The right part number

> Sana and Bilal, in Lahore, build a worker for car parts dealers. A mechanic writes to the dealer's phone number, and the worker answers with the right part numbers.
>
> Its one tool searches a supplier's catalogue of 90,000 parts, which changes daily. A search takes one part, and the loop runs one search in each turn. Most questions name one or two parts. One question in ten is a list of six to eight parts for a big repair.
>
> The loop stops after five turns, and has no dollar cap yet. One model call costs 1 cent at most, and usually much less. In a trial with no limit on turns or cost, the dearest question cost 4 cents.
>
> The file `brief.md` holds the text that goes to the model with every call. It includes the dealer's list of 12 engine oils, and the cars that each one fits. The tests run from recorded model answers.
>
> **Constraints**
>
> 1. The founders have promised the dealers that no question will ever cost more than 5 cents in model calls.
> 2. The supplier's contract allows the catalogue only inside the founders' own worker.
> 3. The tests run on a server that a partner company manages. No key may be there.

**1.** About one run in ten ends at the turn cap, with no answer. The dollar cap will come too. What else should the founders change? *Choose one.*

- **A.** The model: use one that needs fewer turns
- **B.** The tool: return more facts about each part
- **C.** The turn cap: let one run take ten turns
- **D.** The prompt: answer with what is found by turn five

**2.** Now the founders add the dollar cap. The loop adds up the cost so far, and makes the next call only if the sum is under the cap. Which cap should they set? *Choose one.*

- **A.** 5 cents, checked before every call
- **B.** 5 cents, checked when the run is over
- **C.** 4 cents, checked before every call
- **D.** 3 cents, checked before every call

**3.** A trace shows a question about engine oil. The model answered in its first call, and used no tool. What should the founders do? *Choose one.*

- **A.** Refuse, in code, an answer without a search
- **B.** Leave the worker as it is for such questions
- **C.** Tell the model to search before every answer
- **D.** Say in the tool's description that it finds oils

**4.** Sana rewrites two paragraphs of `brief.md`. All tests are green. What should show that the worker still answers well? *Choose one.*

- **A.** A few real calls, started from Sana's own computer
- **B.** The same tests, with the new text copied into them
- **C.** A few real calls, started by the test server
- **D.** The same tests, as they replay the model's answers

**5.** Before the launch, a friend asks where the catalogue search will live. What is the best place for it? *Choose one.*

- **A.** In the worker's code, as a plain function
- **B.** In a second agent loop that only does searches
- **C.** In an MCP server that Claude and ChatGPT can use
- **D.** In the text for the model, as a list of parts

#### Single questions

**6.** Customers of a worker in Lyon wait about 50 seconds for a travel plan. The founder looks at a trace of one run.

```text
Call  Model time  Then runs        Tool time
1     3 s         weather          2 s
2     4 s         train_prices     31 s
3     9 s         (final answer)   -
```

Which part should be changed first? *Choose one.*

- **A.** The model of the worker
- **B.** The cap on the turns
- **C.** The tool `train_prices`
- **D.** The length of the answer

**7.** A worker in Faisalabad works out prices for cloth orders. A typical run has six calls. Five of them each look up one cloth, and the last one answers in 40 words. Each look-up brings back a cloth's whole record of 3,000 tokens, but the worker uses only the price and the width. Input tokens make up 95 percent of the cost. Which TWO changes lower the cost of a run most? *Choose two.*

- **A.** Ask the model for an answer of 20 words
- **B.** Let one look-up take a list of cloths
- **C.** Stop every run after three calls
- **D.** Return only the price and the width

**8.** A startup in Leeds has a worker that answers questions on school buses. The trace of a typical job shows three calls, with 4,000, 5,000 and 6,000 input tokens. Each call has 300 output tokens. The model costs $2 for a million input tokens and $10 for a million output tokens. What does one job cost? *Choose one.*

- **A.** 1.5 cents
- **B.** 3.3 cents
- **C.** 3.9 cents
- **D.** 4.5 cents

**9.** A worker in Sialkot compares freight offers. Its loop ends as soon as the model writes any text. Yesterday the model wrote "I have the first offer, now I look up the second", and asked for the tool in the same response. The customer got this sentence as the answer. What should the founder have changed? *Choose one.*

- **A.** The turn cap: let the loop run for more turns
- **B.** The prompt: ask the model to write only the final text
- **C.** The tool: return all of the offers in one result
- **D.** The loop: end it when the stop reason is an answer

**10.** A founder's worker answers 1,000 questions a month, at 2 cents each. Customers are happy with the answers. A new model costs a quarter as much for each token. To compare the two on real questions, the founder would need four days, in the month when the first large customer starts. The volume won't change much. What should the founder decide now? *Choose one.*

- **A.** Compare the two models in these four days
- **B.** Keep the present model until the volume grows
- **C.** Move to the new model, and watch what customers say
- **D.** Use the new model for short questions only

**11.** A worker in Zadar answers questions about ferries. Its tool takes a port and a date, and returns a list of trips. Travellers often write a port's old name. The tool doesn't know it and returns an empty list, so the model tells them that no ferry goes. What should be changed first? *Choose one.*

- **A.** The tool: say that the port is unknown, and list the ports
- **B.** The prompt: ask the model to be careful with old port names
- **C.** The loop: allow more turns, so that the model tries again
- **D.** The loop: stop the run and show an error for an empty list

### Answers

<details>
<summary>Open the answers only after you have answered all eleven</summary>

**1. C.** These are the long lists of six to eight parts. Each part needs a search of its own, so five turns can't be enough. Eight searches and the answer fit into ten. The trial shows that even the dearest question costs only 4 cents, and the dollar cap will guard the promise. (A) doesn't change the tool, which still takes one part in each search. (B) helps when the model asks again because it can't use a result. Here each search looks for another part. (D) gives an answer that leaves out some of the parts for a big repair. *Domain 4, Building Universal AI Applications (4.2 How AI Workers, Skills and MCP Work).* Re-read: [Key concepts](#key-concepts)

**2. C.** The last call can add 1 cent after the check. With a cap of 4 cents, a run stays under 5 (constraint 1), and a question that costs 4 cents in all still gets its answer. (A) looks like the promise, but a run at 4.9 cents makes one more call and ends at almost 6. (B) finds out about the broken promise when the money is already spent. (D) keeps the promise too, but it stops the dearest honest question before its last call. *Domain 4, Building Universal AI Applications (4.2 How AI Workers, Skills and MCP Work).* Re-read: [Key concepts](#key-concepts)

**3. B.** The oils and their cars are in `brief.md`, so the model had the facts in front of it. A search would only cost more. (A) is a strong check for part numbers, but it would block right answers from the dealer's own list. (C) is right when every answer rests on the catalogue. For oils it pays for a search that adds nothing. (D) helps when the model skips a tool that it needs. Here it didn't need one. *Domain 4, Building Universal AI Applications (4.2 How AI Workers, Skills and MCP Work).* Re-read: [Why this technology for a startup: an agent loop](#why-this-technology-for-a-startup-an-agent-loop)

**4. A.** The recorded answers were made with the old text, so they come back the same whatever `brief.md` says. Only a real call reads the new text, and the key must stay off the partner's server (constraint 3). (B) looks up to date, but the model's answers in the tests are still the old ones. (C) reads the new text, but it needs a key on a server that the partner manages. (D) is right after a change in the loop's own code. It says nothing about a new text for the model. *Domain 4, Building Universal AI Applications (4.2 How AI Workers, Skills and MCP Work).* Re-read: [Key concepts](#key-concepts)

**5. A.** One worker is the only place where the catalogue may be used (constraint 2). A function in its code is enough, with nothing more to run. (B) adds model calls to a job that one lookup does, and each question may cost only 5 cents. (C) is the way to reach many AI apps with one tool. The contract forbids exactly that. (D) works for 12 oils. It can't hold 90,000 parts that change daily. *Domain 4, Building Universal AI Applications (4.2 How AI Workers, Skills and MCP Work).* Re-read: [Why this technology for a startup: an agent loop](#why-this-technology-for-a-startup-an-agent-loop)

**6. C.** `train_prices` alone takes 31 of the 49 seconds. No change to the model or the text can win back that much. (A) would save a part of 16 seconds. The two tools take 33. (B) stops runs that go on for too long. This one ends after three calls, with a good answer. (D) touches only the last call, which takes 9 of the 49 seconds. *Domain 4, Building Universal AI Applications (4.2 How AI Workers, Skills and MCP Work).* Re-read: [Key concepts](#key-concepts)

**7. B, D.** Every call sends the whole conversation again. One look-up for all the cloths means fewer calls, and short results make each call smaller. (A) saves only output tokens, and they are a very small part of this cost. (C) would cut the cost too, but a run with five cloths would end without an answer. *Domain 4, Building Universal AI Applications (4.2 How AI Workers, Skills and MCP Work).* Re-read: [Key concepts](#key-concepts)

**8. C.** All three calls count: 15,000 input tokens cost 3 cents, and 900 output tokens cost 0.9 cents. (A) counts the last call only. The first two were paid for as well. (B) takes the first call three times, but the input grows with each call. (D) takes the last call three times, though the first two were smaller. *Domain 1, The AI-Native Founder's Toolkit (1.3 Measuring and Costing an AI Worker).* Re-read: [Key concepts](#key-concepts)

**9. D.** The stop reason says why the model's turn ended. Here it asked for a tool, so the job wasn't done, whatever the text said. (A) helps when long jobs reach the cap. This run ended after one turn. (B) may make the fault rarer, but the loop would still end at the next sentence of this kind. (C) can save calls, but the first text beside a tool request would end the run as before. *Domain 4, Building Universal AI Applications (4.2 How AI Workers, Skills and MCP Work).* Re-read: [Key concepts](#key-concepts)

**10. B.** The whole bill is 1,000 x 2 cents, or 20 dollars a month. The new model saves at most 15 of them, and four days with the first large customer are worth more. (A) is right when the bill is large. Here it costs four days to save 15 dollars a month. (C) risks good answers for a small sum, and customers would find the mistakes first. (D) sounds careful, but nobody has checked the new model on short questions either. *Domain 1, The AI-Native Founder's Toolkit (1.3 Measuring and Costing an AI Worker).* Re-read: [What you will learn](#what-you-will-learn)

**11. A.** The model can only work with what the tool sends back. A clear result tells it what went wrong, and it can ask again with a name from the list. (B) may help with names that the model knows. An empty list would still look like "no ferry". (C) helps when a job needs more steps. Here the model has no reason to try again. (D) would also stop on days when really no ferry goes, and the traveller gets no help. *Domain 4, Building Universal AI Applications (4.2 How AI Workers, Skills and MCP Work).* Re-read: [What you will learn](#what-you-will-learn)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-02-how-ai-workers-work/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] `venture/toolkit/tiny-worker/` runs one tool in a loop with a turn cap and a dollar cap
- [ ] `trace.json` from one real run is committed, with no key in it
- [ ] The tests run from a recorded answer, with no key, and one proves the turn cap stops the loop
- [ ] Your Console workspace has a spending limit, and the key is only in a git-ignored `.env`
- [ ] `NOTES.md` explains the six words (model, token, tool, agent loop, MCP server, AI Worker) in your own words
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** any decision this step asked of you is in `venture/docs/decision-log.md`, with the options you weighed and who decided it, and the main one is yours
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-02-done` and pushed

## References

- [21.1 What is an agent, in code?](https://agentfactory.panaversity.org/building-ai-workers/agent-loop-by-hand/what-an-agent-is-in-code/)
- [Tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview)
- [MCP introduction](https://modelcontextprotocol.io/docs/getting-started/intro)

---

← [Step 1: Your Founder Workspace](../step-01-your-founder-workspace/) · [Roadmap](../README.md#roadmap) · [Step 3: Code You Can Direct](../step-03-code-you-can-direct/) →
