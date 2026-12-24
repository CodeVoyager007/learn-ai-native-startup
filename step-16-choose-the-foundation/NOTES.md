Done when the expiry worker runs on both foundations, survives a kill, and my memo picks one with my own numbers.

## What I did

Draft from the 24 December 2026 session; founder to edit.

- Set up `venture/product/` with the pinned versions in `CLAUDE.md` (`agents` 0.35.1, `@earendil-works/pi-durable` 1.8.0, `@earendil-works/pi-ai` 1.8.0, `@openai/agents` 0.23.2, Node 24) and `AGENTS.md` pointing Codex to it.
- Wrote `venture/product/spec.md` (since moved to `venture/product/docs/foundation-test-spec.md` in step 17) for one read-only expiry worker with one tool, `list_expiring_stock`, made-up stock only, and the three failure tests.
- Built the worker twice: Pi Durable in `src/pi-worker.ts` and OpenAI Agents SDK in `src/sdk-worker.ts`, using the same prompt, tool description, fixture and tests.
- Ran `npm test` in WSL Ubuntu: **4 files, 10 tests passed**. `npm run typecheck` came back clean.
- Ran the kill test with a real `evictDurableObject(stub)` between `start()` and resume:
  - **PiWorker:** resumed from its saved SQLite transcript through the Durable Object alarm, finished with the golden answer (DEMO-C03, DEMO-A11, DEMO-B07; Rs 3,370.00), 2 model turns, 1 user message, 1 tool result, fixture unchanged.
  - **SdkWorker:** resumed by loading the saved `RunState` string from Durable Object storage into a fresh agent, finished with the same golden answer, 2 model turns, 1 user message, 1 tool result, fixture unchanged.
  - Limit: the model was scripted and the tool read-only, so this proves saved-state resume after eviction, not exactly-once side effects on an external service.
- Scored the economy model `google/gemini-3.5-flash-lite` in Promptfoo on the golden question and the out-of-scope question with code checks: 2 of 2 cases passed, 7 of 7 assertions passed; golden question cost $0.0010167 (Rs 0.28), out-of-scope $0.0001461 (Rs 0.04), total $0.0011628 (Rs 0.32), catalog-estimated. Results are in `venture/product/evals/economy-results.json`.
- Wrote `venture/docs/foundation-memo.md` with test results, kill results, economy score, and per-shop-month costs for Pi Durable, the OpenAI Agents SDK and Claude Managed Agents; decision line left blank for me.
- Added a draft foundation row to `venture/docs/decision-log.md`; who decided is left for me.

## Gilsdorf grades

AI-graded (Claude, 24 December 2026), not graded by Dr. Gilsdorf.

Round 1: evidence 8/10, trade-offs 8/10, decision follows 6/10. The economy 6/6 wasn't rerun, the cost table used Claude rates for the Gemini setups, and the memo had no decision criteria.

Round 2 (after fixes):
- Evidence is real: 9/10. Clean economy rerun 6/6, strong model 6/6, real eviction on both workers, every number labelled measured, quoted or estimated. Lost a point: no real bills yet, Managed Agents priced but not built.
- Trade-offs are fair: 9/10. One cost table of the real setups, beta and data risks named. Lost a point: maintenance effort still not measured, and the memo says so.
- Decision follows: 8/10. Criteria stated in order with the step 18 quote, and the memo admits cost doesn't separate the three, so fit and durability decide. Lost points: the SDK also survived the kill, so "built-in" is a preference, not a proven win.
## Second AI review (ChatGPT)

ChatGPT scored the memo 7/10 for evidence, 8/10 for trade-offs, 6.5/10 for the decision. What I fixed: reran the economy eval cleanly (6 of 6), added decision criteria with the step 18 quote, made one cost table of the real setups, and listed the limits the pilot will test. Not fixed yet: real bills and maintenance cost, which need the pilot.


## What I'd do differently

i would write the kill test as a real eviction from day one not a soft one

## Practice:

Practice: 10 of 11 (1 C, 2 B, 3 D, 4 A, 5 B C, 6 B, 7 D, 8 B, 9 C, 10 A, 11 D)
Missed: 6 (Domain 4, 4.3, re-read Key concepts)

## Reflection

1. What I learned: i leanred that passing tests isnt enough, a worker have to survive a real kill
2. What was hard and how I got past it: windows blocking clouflare run time was hard but not much as i have wsl and experience using it in Learn MCP hackathon
3. What I'll learn next on my own: i will learn how Pi Durable resumes after a crash so i can build step 18 on it