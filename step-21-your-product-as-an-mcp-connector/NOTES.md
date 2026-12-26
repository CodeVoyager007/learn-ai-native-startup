Done when: a shop owner can ask Claude or ChatGPT about their expiring stock and get the right answer from their own shop only, and nothing gets approved in the chat.

Route: Fast track
Hours: about 2.5

# Step 21 notes: Your Product as an MCP Connector

Every company, person, number and bill in the tests is made up.

## What was built (in `venture/product/`)

| Part | File |
| --- | --- |
| My tool list, and what changed after the co-founder argued | `docs/mcp-tools.md` |
| The five tools, defined once | `src/tools/` |
| The MCP server at `/mcp`, stateless, with `createMcpHandler` | `src/mcp/server.ts` |
| Sign-in for AI apps (Better Auth) | `src/tenant/auth.ts` |
| From a token to a person, shop and role | `src/tenant/tenant.ts` |
| The "Connect an AI app?" page | `src/customer/pages.ts` |
| Eight sign-in tables | `migrations/0004_ai_app_sign_in.sql` |
| Tool-selection eval | `evals/tool-selection.jsonl`, `scripts/score-tool-selection.mjs` |

The WhatsApp tool `record_return` is now called `propose_return`, so both faces share one name. The WhatsApp worker and the connector share the definitions of `list_expiring_stock` and `propose_return`; the other three tools are only in the connector.

## Test results, 26 December 2026

- Without a database: 220 tests passed, 49 skipped (the Neon tests)
- Sign-in tests on the Neon dev branch: 7 of 7 passed. The other 42 Neon tests were not run, because they empty the database the live app uses
- Typecheck and `cf build`: clean
- Migration `0004` applied to the dev branch: all 39 tables have forced row-level security
- Claude and ChatGPT: **both connected**, 26 December 2026 (`claude.png`, `chatgpt.png`)

### On the live Worker

Deployed four times on 26 December 2026. The first version, `a5416053-6478-44c1-a8cf-b64e8ac958fe`, had the two faults below, and the second, `24ab0f05-f4c2-4465-b759-5bf3b8fd0e13`, fixed them. The third, `e39a5182-d627-45f2-8c4b-09b0a4a81c67`, had the new wording from the co-founder talk. The fourth, `02f892fa-e4f3-4556-966f-38ae142d013f`, let Claude connect. To go back one version: `e39a5182`. To go back to step 20: `99339e56-bb7e-49cb-906e-288da8aa5e53`. Never go back to `a5416053`.

A small script signed in the way an AI app does, with three made-up people in two made-up shops, since deleted. All 28 checks passed on the third version: the five tools, both resources and the prompt answered; the value at risk matched the ledger exactly; a return draft left the stock unchanged; the other shop, a viewer, a removed member and a changed token were refused where they should be; and ten calls at once all worked.

**MCP Inspector:** the official one, 2.21.0, in command-line mode against the second version, with a made-up shop since deleted. All 13 checks passed: the five tools, both resources, the prompt, their lists, a wrong input refused with a clear reason, and no answer without signing in. My script signed in and gave it the token, so the Inspector's own sign-in screen was not tried.

**Two faults found after the first deploy, both fixed in the second:**

- **The app's pages stopped loading.** A wrongly escaped quote mark in the new "Connect an AI app?" page broke the script that all pages share. The tests only checked the server side. Opening the page in Edge showed it. `test/tenant/pages.test.ts` now catches this kind of mistake, and the fixed page works in Edge with made-up data.
- **Calls at the same moment failed.** Of ten at once on the first version, four worked. Each answer adds a line to the shop's audit chain, and two at once picked the same next number. The database refused the later one, so nothing wrong was saved. These record-only writes now take the next number and try again; stock changes never do. The Neon test "answers many questions at the same moment, and keeps the audit chain whole" covers it.

**Claude could not connect at first; fixed in the fourth version.** ChatGPT connected, but Claude gave up after I pressed Allow. The Worker ran near Claude in the US and the database is in Singapore. One token call makes about 23 database trips, so it took 11.4 seconds, and Claude hung up. The Worker now runs next to the database, and the same call took 0.4 seconds. Two tests in `sign-in.test.ts` cover it.

### Checklist items and the tests that prove them

All in `venture/product/test/mcp/`.

| Checklist item | Test |
| --- | --- |
| Signed in through Better Auth | `sign-in.test.ts`, all eight, including "refuses an expired, changed or made-up token, and the app's own cookie" |
| Same shared tool layer as the worker | `shared-layer.test.ts` |
| Tight schema, structured output, correct annotations | `connector.test.ts`, "offers exactly the founder's five tools, with honest hints, tight inputs and structured output" and "refuses wrong input, and a company ID in any tool" |
| Totals match the ledger, with period, as-of date and entries | "computes the value at risk in code, matching the ledger exactly, with its period, date and entries" |
| A viewer can't see owner-only lines | "shows bill amounts to the owner and reviewer, and refuses a viewer" |
| Role checked on every call | "applies a role change on the next call" and "gives a link to nobody who may not approve: a viewer, or a reviewer for their own" |
| A record that gives orders is treated as data | "returns a planted instruction as data and approves nothing" |
| Tenant isolation | "reaches only the signed-in person's shop, through every tool, resource and the prompt" and "refuses a removed member on the next call, although the token is still good" |

## Tool-selection eval

**20 of 20** with `gemini-3.5-flash-lite`, 26 December 2026 (target: 18). Full result: `venture/product/evals/tool-selection-gemini-3.5-flash-lite.json`.

- Fifteen requests need one tool, three need none and two are ambiguous. One is in Roman Urdu.
- There were no misses. The co-founder talk later changed the description of `propose_return`, and a new run also gave 20 of 20.
- **Limits:** Claude Code wrote both the tool descriptions and the requests, so the requests may be too easy. The two ambiguous ones accept more than one answer. It is one model, and not the models inside Claude or ChatGPT. A second run on `gemini-3.6-flash` stopped at Google's free quota and has no score.

## Still open

- Nothing limits how often one person can call `/mcp`.
- Any AI app can register itself. It gets nothing until a signed-in person presses Allow, but registrations can pile up.
- A shop with very many expiring batches gets one very long answer.
- The approvals list does not show the monthly return drafts from step 19.
- Stock that was partly sold still counts in full, because sales are not recorded. Every money answer says so.
- The CPU limit on Workers Free (10 ms per request) is still open from step 20. None of about 200 live requests on 26 December hit it, but AI app sign-in could under load. Sign-in calls took up to 3.7 seconds, and ten calls at once up to 5.2 seconds.
- Sign-in CPU is still 114 to 143 ms per token call, against the 10 ms Workers Free limit. Cloudflare has not stopped one yet (26 December 2026).
- There is no staging Worker, so a mistake in a deploy reaches the live app at once, as it did today.

## Co-founder talk

Claude gave five requests a customer might type and the tool it would choose for each. Four had a clear tool. "Return all my expired medicines" had none, so `propose_return` was the description that confused it: it said "not for expired batches" but not what to do instead.

**Question 1: when an owner asks in Claude to return expired medicines, what should happen?** Claude's options were to point to Monthly return drafts in the app (A), let `propose_return` accept expired batches (B), or leave it until a pilot owner asks (C).

- **My decision:** A. Expired stock already has one route, the monthly return drafts. A second route could put the same batch in two drafts. So the tool should just point the owner there.
- **What changed:** the description of `propose_return`, and its answer when someone tries an expired batch anyway.

**Question 2: a helper who sent a bill asks Claude "Did my bill go through?", but a viewer can't see the approvals list. What should happen?** Claude's options were to keep it that way (A), let people see the status of bills they sent themselves, without amounts (B), or ask the pilot owner in week 1 (C).

- **My answer:** C. I don't know if helpers even ask this. I'll ask the pilot owner in week 1, and if they do, I'll let people see only their own bills' status, without amounts.
- **What changed:** no code.

## Dr. Gilsdorf rounds

Graded by Claude Code, which also wrote the code, so this is not an independent review.

### Round 1

Round 1: 7/10 (the lowest of the three areas), 26 December 2026.

| Area | Grade | Evidence | What was missing |
| --- | --- | --- | --- |
| Correctness | 7 | 219 tests pass, typecheck and build are clean, eval 20 of 20 | It has never run on the real database or answered in the Inspector, Claude or ChatGPT |
| Safety, tenant isolation and privacy | 8 | Six safety checks were broken on purpose in throwaway copies. The tests noticed five | They missed the closed `/token` address, which hands out a token without the person's yes. The route list blocked it anyway |
| Clarity | 8.5 | Every checklist item names its test; decisions and limits are written down | The co-founder talk is not done |

**Fixed after round 1:** `sign-in.test.ts` now asks the sign-in server directly and notices that sixth break. One connector test sometimes timed out. The likely cause is that all tests shared one made-up phone, so each now has its own.

## Practice questions

Practice: 11 of 11 (1 C, 2 B, 3 A, 4 D, 5 C, 6 A B, 7 D, 8 B, 9 A, 10 D, 11 A)

Missed: none

## What I'd do differently

I'd write the tool descriptions with someone who didn't build the tools, because Claude wrote both the questions and the descriptions for the eval, so 20 of 20 is probably too kind.

## Reflection

- What I learned: I learned that one shared tool layer lets WhatsApp and Claude use the same rules, so I don't have to build them twice.
- What was hard, and how I got past it: The hard part was choosing what the AI should NOT do. I got past it by checking each tool against my step 20 rules.
- What I will learn next on my own: Next on my own I'll learn how OAuth sign-in works for AI apps, and how to cut sign-in CPU under the free limit.
