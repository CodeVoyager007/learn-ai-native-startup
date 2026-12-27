Done when: my four founder checks and my toolkit test results are in this file, and I know whether I start at step 1 or step 7.

Route: On my own

## Set-up
- Coding agent: OpenCode, opened on my fork. opencode.jsonc denies git commit and git push (kept local, not committed). Tested with git push --dry-run: refused.
- work-checker self-test: 47 of 51 on my Windows laptop (failed: venture/CLAUDE.md checklist check, git-ignored .dev.vars key, file inside venture/, --run typecheck).
- practice-questions self-test: crashed on Windows (FileNotFoundError on step-54 mock-c/my-answers.md).
- Both pass on Linux on the same commit (work-checker 51/51, practice-questions 33/33), checked by my AI. Reported to the academy.

# Step 00 notes: Readiness Check

## A. Time for real people
About 1 hour a day until Dec 22, then 3 to 4 hours a day max. Interviews in the mornings and at night, so I can catch shop owners after closing and people on late shifts.

## B. Accounts and money
Monthly budget: about $10.

## C. Your venture
Ledger Desk, the course default: an AI service that keeps the books for small businesses and shops. I want my own angle on it (maybe small suppliers who sell to many shops), which I'll pick after my interviews.

## D. Your partner or committed expert
I'm the builder and I work solo. My expert is a family member who studied Finance and Accounting (Masters) but isn't working as an accountant yet. A second family member with a BS in Finance can help too. I'm still looking for a practising accountant to sign high-stakes work, and I use AI as a backup expert for now.

## Test 1: Direct a coding agent from a spec and failure tests
Task: daysOverdue(dueDate, today), built by OpenCode in D:\step00-test1 (outside the repo).

### My spec (written by me)
1. Inputs: first the due date, then today's date, both as YYYY-MM-DD strings.
2. Output: a number of days.
3. If today is after the due date, the answer is how many days late it is.
4. If today is the due date, the answer is 0.
5. If today is before the due date, the answer is the days left with a negative sign, so the owner knows he still has time.

### My tests (written by me)
- due 2026-12-10, today 2026-12-15 → 5
- due 2026-12-10, today 2026-12-10 → 0
- due 2026-12-10, today 2026-12-07 → -3

### What happened
- OpenCode's first version used a globalThis trick so the tests ran without imports. I had it add imports to the test file instead and remove the trick. My 3 tests were not changed.
- vitest 5.1.2: 3 of 3 tests passed.

Result: pass.

## Test 2: Read a short TypeScript file
Module: the 40-line CSV "totals by month" module OpenCode wrote for this test (not saved in the repo).

### My answers (written without help)

1. What each function takes and returns
- parseCsvRow: It takes one CSV row as a string and returns an array of strings. It basically splits the row into cells while handling commas inside quotes.
- totalsByMonth: It takes the whole CSV file as a string and returns an object containing the total amount for each month.
2. What the 2 types do
- BankLine: Defines a bank transaction with date, description and amount.
- MonthlyTotals: Defines an object where the month is the key and the total amount is the value.
3. Which lines wait for something (await)
There is no await in this code. Everything is synchronous, so nothing is waiting for an async operation.
4. One way the code could go wrong
If the date format is different from what the code expects, it can group transactions under the wrong month because it just takes the first 7 characters of the date instead of validating it.

### AI check
- All four answers right.
- Extra: totalsByMonth skips the first row as a header. A row with no amount column would make amountText undefined and crash on .replace.

Result: pass.

## Test 3: Branch, commit and push in GitHub Desktop
Taken with this commit: I commit it as "step-00: readiness check", tag it step-00-done and push it myself in GitHub Desktop. The agent made neither.

## Test 4: Deploy a Worker that reads a Neon table
- Neon project step-00-test-4 with table bank_lines (3 rows), made by me in the console.
- Worker step00-test4 in D:\step00-test4 (outside the repo), TypeScript + @neondatabase/serverless, reads DATABASE_URL only.
- I put the connection string in .dev.vars and ran wrangler secret put myself. The agent never read it.
- Local: {"rows":3}. Live on workers.dev: {"rows":3}, HTTP 200.
- git status --ignored shows .dev.vars ignored.
- Cleanup: Worker deleted with wrangler delete, Neon project deleted by me.

Result: pass.

## Test 5: Explain an agent loop, a tool and an MCP server

### My answers (written without help)

**Model call:** A model call is the call sent to an AI or llm model usually with an API for data input like prompt  and the response it brings back with the result

**Token:** a token is a small chunk of text like a part of word if more then a sallyble or a whole word a punctuation a space that AI model break prompts into so it can read it

**Tool:** An AI tool is like external piece of software connected to an LLM like GPT or Claude that lets it perform actions beyond just text , like searching the web, doing exact math, or checking calendar.

**Agent loop:** ok so agent loop is more like a repeating cycle like loops means, where an ai model asks, our codebase runs the tool then take action  and when then model replies it stops or when the step limit hits

**MCP server:** An MCP (Model Context Protocol) server is a connector, like a plugin or bridge, that lets an AI safely read data and perform actions in external apps, files, or databases

**AI Worker:** an ai worker is a software who can do the entire job of a person with human governance

### AI check
- Model call: right. Missing: each call is separate, the model remembers nothing, so the whole conversation is sent every time.
- Token: right. Missing: you pay per token (input and output), and tokens set how much fits in one call.
- Tool: mostly right. Missing: the model never runs the tool, it only asks for it by name with inputs. My code runs it and sends the result back.
- Agent loop: right after 3 tries. Fix: the tool result goes back to the model and the model is called again; it stops when the model answers with no tool request, or the step limit hits.
- MCP server: right. Missing: it's a standard, so any MCP client (Claude, ChatGPT, Cursor) can use the same server. "Safely" isn't given by MCP itself, I add that.
- AI Worker: right core. Fix: it does one defined job (not a whole person's job), built from an agent loop and tools, with a human approving the important steps.

Result: pass after AI check, fixes above.

## Test 6: Write an Agent Skill that Claude picks at the right time
- Skill interview-debrief in D:\step00-test6 (outside the repo), at .agents/skills and .claude/skills. Turns rough customer interview notes into: What confirmed, What challenged, What surprised. Description says use only for raw customer interview notes, not for interview questions or other notes.
- Tested in OpenCode opened in that folder, 3 requests:
  1. Debrief fabric shop owner interview notes: skill used (1 tool call, 3 headings).
  2. Write 5 interview questions for a grocery shop owner: skill not used.
  3. Summarize team meeting notes: skill not used.

Result: pass.

## Test 7: Build a golden set and price a model call
Golden set (written by me): monthly shop rent → Rent; cash sale 3 suits → Sales; K-Electric bill → Utilities; bought fabric rolls from wholesaler → Supplies; paid helper December pay → Salary.
Model: DeepSeek V4.1 Flash (free in OpenCode), one run. Score: 5/5.
Tokens for the reply: input 190, cached input 23,680, output 21 + reasoning 19.
Cost at DeepSeek's published off-peak price ($0.15 input, $0.003 cached, $0.60 output per 1M): about $0.00012 per run. Most of it is the cached agent instructions.

Result: pass.

## Result
All seven toolkit tests passed (test 3 with this commit). I start at step 7.

## What I'd do differently

I would run the self-tests on Linux first, because they did not work on Windows.

## Reflection
- What I learned: a spec has to be a general rule not example and most of a model call's cost was the agent's own instrustions
- What was hard, and how I got past it: nothin was hard just writing the tests and all i got past it by being consistemn
- What I will learn next on my own: writing better test and edge cases
