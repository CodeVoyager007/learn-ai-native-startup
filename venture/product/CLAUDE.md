# Product instructions

Expiry tracking for small independent medical stores. The MVP slice is **slice A** (`spec.md`): the owner sends a distributor bill photo on WhatsApp, confirms or fixes the read list on a signed approval link, and gets the list of batches expiring in the next 30 days. Reminders, stockout warnings and the monthly profit close are out (`../docs/scope.md`). The flag window is 30 days everywhere (changed from 90 on 23 December 2026).

## Pinned versions

- `agents` 0.35.x (installed 0.35.1)
- `@earendil-works/pi-durable` 1.8.x (installed 1.8.0)
- `@earendil-works/pi-ai` 1.8.x (installed 1.8.0)
- `@openai/agents` 0.23.x (installed 0.23.2)
- `zod` 4.x (installed 4.6.7)
- `better-auth` 1.7.32, exact (founder approved, 25 December 2026)
- `@better-auth/mcp` 1.7.32, exact, and `@modelcontextprotocol/server` 2.4.0, exact (founder approved, 26 December 2026). Move `@better-auth/mcp` only together with `better-auth`
- `@modelcontextprotocol/ext-apps` 2.2.0, `react` and `react-dom` 19.3.1, exact; for development `@types/react` 19.3.4, `@types/react-dom` 19.3.0 and `playwright-core` 1.66.1, exact (founder approved, 26 December 2026)
- `cf` 1.0.x (installed 1.0.0)
- Node 24 (installed 24.22.1)

Do not upgrade or swap these versions without the founder's approval.

## Architecture (decided in step 17; details in `docs/architecture.md`)

- **One core, two faces, one Cloudflare Worker.** Face 1 (slice): standalone AI Worker on Pi Durable, one Durable Object per conversation, WhatsApp channel and signed approval link. Face 2: the MCP connector (step 21; apps come in steps 22, 23 and 38 to 40) in Claude and ChatGPT, calling the same core and never duplicating a rule.
- **Shared core:** one tool layer, the tenant module, Neon for our own records with forced row-level security, one Workflow per business process, the role contract and approvals, replay-safe side effects (idempotency key saved with `api.memo()` before any outside call), the audit log and evals.
- **Company and authority:** the shop comes from the linked number or the signed-in user, never from tool input, message text or the model. Authority is checked in code; the model never decides authority, and memory never decides anything.
- **KSoR** (`venture/ksor/`): the domain expert's approved rules are the only source of business rules. The slice uses Rule 1, expired medicines removed from saleable stock (`knowledge/rules/01-expired-medicines-removed-from-saleable-stock.md`; Drugs Act 1976, section 23(1)(a)(vi)). A rule not yet in the KSoR is a draft and is shown as a draft.
- **SSoR:** one append-only case file per bill in Neon; every claim carries an origin (observed, confirmed, reported, inferred) and times; corrections supersede; each decision is recorded before the action with the KSoR version relied on; DSoR evidence is referenced by ID; the case file never authorizes an action.
- **DSoR door** (`src/dsor/`): every read or write of customer records passes through this one port. Slice adapters: `native-neon` (our Neon ledger) and `fake` (tests). Each call passes, in order: identity, tenant, authority re-checked in the database, permission denied by default, idempotency claim, fresh state, controls compiled from KSoR policies, the decision recorded before any answer (refusals included), the owner's approval, an intent record before any side effect, `OUTCOME_UNKNOWN` settled by reconciliation and never by the agent, exact-decimal money with a currency. Door tests are named after DSoR requirement IDs and never claim full conformance. External adapters (for example accounting systems) come later in step 45.
- **Mechanism for each job (step 19, founder's decision of 24 December 2026; code in `src/expiry-run/`):**
  - **Durable Object, one per conversation:** the chat, bill intake and bill approval.
  - **Workflow:** the monthly expiry return run, one per company and month. Our ID is `company:<companyId>:expiry-return:<yyyy-mm>`; Cloudflare gets an underscore version. It waits up to 7 days for the owner, then ends as `expired_unreviewed`.
  - **Cron:** `0 0 1 * *` UTC (5am on the 1st in Karachi) only starts the runs.
  - **Outbox and Queue:** an event is written in the same Neon transaction as its change, relayed to a Queue and accepted once by event ID.
  - **Signed webhook:** distributor confirmation, simulated for now.
  - **Coordinator, one Durable Object:** a safety cap of Rs 500 a month and Rs 10 a run, a lock per company and month, and the stop switch. Only the founder uses the switch, through the `expiry-admin` Workflow, which has no web address.
  - **Limits of the run:** it is internal only and sends nothing. Approving a return draft records the approval and does not change stock.
- **Customer door (step 20):**
  - **Who is calling:** `src/tenant/tenant.ts` is the only place that works out the person, company and role, from the Better Auth session. Membership is read from the database on every request. No route, tool or prompt takes a company ID.
  - **Who may do what:** `src/tenant/roles.ts` is the only role table (founder's decision, 25 December 2026). All three roles may send a bill or propose a return. The owner approves anything, a reviewer only what someone else sent, a viewer nothing. An operation not in the table is refused.
  - **Approval links:** each names one person and works only while that person is signed in to that company. The sender and the model never see a link meant for someone else.
  - **WhatsApp (`src/whatsapp/`):** Meta's signature is checked first. One inbox object per phone handles each message ID once. A number is linked with a one-time code from the signed-in app. Free text goes only to someone who wrote in the last 24 hours. A send that cannot be confirmed is never repeated.
  - **Where it runs:** next to the Neon database in Singapore (`placement` in `cloudflare.config.ts`). One token call makes over 20 database trips, and Claude hangs up after about 10 seconds. If the database moves, move this too.
  - **Database roles:** the account in `DATABASE_URL` can skip row-level security, so every query first switches to `expiry_app` (company records) or `expiry_auth` (sign-in tables), see `src/neon-roles.ts`. Never query without that switch.
  - **Connector (step 21, `src/mcp/`):** a stateless MCP server at `/mcp` for Claude and ChatGPT. The founder's design is in `docs/mcp-tools.md`.
    - Its tools are defined once in `src/tools/` with `sharedTool`. The WhatsApp worker takes the name, description and input of `list_expiring_stock` and `propose_return` from the same definitions. Add a tool there, never in `src/mcp/`.
    - Each call checks the token, reads the membership from the database, then checks the role table. The token names a person, never a shop.
    - No tool can approve. `get_approval_link` only hands over the signed page.
    - Viewers see expiring-stock prices but not the approvals list or bill amounts (founder's decision, 26 December 2026).
    - Every call logs one line: company, tool, outcome, correlation ID. Never record contents.
  - **Bill screen (step 22, `src/screens/`, `src/review/`):** the founder's design is in `docs/screens.md`.
    - One React component, `bill-review.tsx`, is both the screen in Claude and ChatGPT and the bill part of the signed page. Standard MCP Apps API only, never a call that works in one app.
    - The screen accepts or flags lines. It never approves and never corrects a value. The same check works by text through `list_bill_lines`, which is linked to no screen, and `mark_bill_line`.
    - `save_bill_line_mark` is hidden from the model and checked like any other tool. Hidden is not protected.
    - A person's marks live in their own object, named `org:<companyId>:user:<userId>` from the sign-in. It holds item IDs, line numbers and marks, never bill contents.
    - One answer stays within 24 KB (`RESULT_BUDGET_BYTES`); a longer bill comes in parts.
    - After changing `src/screens/` or `src/review/lines.ts`, run `npm run build:screens`. Never edit `screens.generated.ts`.
  - **Long work (step 23, `src/mcp/confirm.ts`, `src/mcp/long-work.ts`, `src/expiry-run/job-status.ts`):** the founder's design is in `docs/long-work.md`.
    - A tool whose effect can't be undone has a `confirm` in its `sharedTool` definition, which names the shop and the effect. `confirm.ts` asks with a form, or with two calls and a code. Never act on a yes without the seal, and never let a tool skip it.
    - The seal ties the yes to one person, shop, tool and set of values for 10 minutes. The role is checked again on the second call.
    - `jobStatusOf` is the only place that says how a run is going. Tasks, `get_job_status` and the bill screen all use it.
    - An event holds a job ID and one short sentence, never record contents, and is served only after the Queue delivered it.
  - **Search by meaning (step 32, `src/search/`, `docs/search.md`, `migrations/0010_documents.sql`):** it quotes lines, or says that it is not sure they cover it. Selling and expiry (`sale.ts`) and who may approve (`approvers.ts`) are answered by code: never leave them to a model, and never give a model an approver's name on WhatsApp. Never lower `CUT_OFF`, and never let `test/search/retrieval.test.ts` accept an answer that no document gives, without the founder. Only `embedderFor` may send text to `bge-m3`. Rules get in only through `scripts/publish-knowledge.mjs`.
  - **Platform (step 29, `src/platform/`, `docs/platform-policy.md`, `migrations/0009_platform.sql`):** the founder's policy in code. A worker's tools, processes and data are in `workers.ts`; which model may see which data is in `models.ts`. Never add a second model as a fallback, never let `shop` data go to a free plan, and never add `personal` to a model. A new tool for the chat goes through `underContract`. The public API (`src/customer/public-api.ts`) only reads.
  - **Deleting a shop (step 30, `src/deletion/`, `migrations/0008_shop_deletion.sql`, `docs/deletion.md`):** a Workflow with no web address, started only by the founder. It is the one place that works as the account that owns the database. A new table or Cloudflare store must be added to `docs/stores.md` (a test checks), and a new Durable Object that holds customer data needs `wipe` and `holds` and a place in the job.
  - **Access log and checks (step 33, `migrations/0007_access_log.sql`, `src/tenant/access.ts`):** the database writes the log in triggers, in the same transaction as the change. The app only names the person first, with `actAs`. What people do with bills and stock stays in the door's decisions; never copy it here. No name, email or phone goes in the log.
  - **Usage rows (step 25, `src/usage.ts`, `src/usage-report.ts`):** what the words mean is in `../docs/metrics.md`.
    - One job has one correlation ID, on its usage rows, its log lines and its proposal. One row for each model call, one for a job that calls no model, one for a person's decision. Any new model call must write its row.
    - A row has a fixed ID, so writing it twice changes nothing. The product may add and read rows, never change or delete one.
    - A row never holds a medicine, batch, name, number or message ID.
    - Counting never breaks a job. The worker keeps rows it could not write and tries again; a row from the connector or the monthly run that fails is only logged.
    - The database tests and `scripts/made-up-jobs.mjs` run only on the Neon `test` branch, whose address is outside the repo. The tests empty the database they run on, so never give them `.dev.vars`.
    - The run checks that its starter still may, inside each step that matters. Put the same check in any new step that writes.
  - **Two membership tables:** Better Auth owns `auth_member`; database triggers copy each change to `memberships`. Change people only through Better Auth.
- **Accounts holding data:** the founder's Cloudflare account (Worker, Durable Objects, bill photos) and the founder's Neon account (ledger, case files, auth); Google Gemini processes photos and text; WhatsApp (Meta) carries messages. Retention and pilot codes: `../docs/data-permission.md`.

## Dependencies to avoid (and why)

- No other language, host, harness, auth library or database without the founder asking: one stack keeps the tenant and RLS guarantees in one place.
- No direct database or vendor API calls from tools: they would bypass the DSoR checks, idempotency and evidence.
- No new orchestration framework or queue service outside Pi Durable and Cloudflare Workflows/Queues: step 16's OpenAI Agents SDK worker stays only as the tested way out.
- No business rule duplicated in a face or a prompt: rules live in the KSoR or in core code; the step 16 `list_expiring_stock` computation stays the single core computation.
- No floating-point money, and no new package for something the pinned stack already does.

## Trade-offs accepted

- More structure on every tool (tenant module, DSoR door) so the two faces cannot drift.
- Pi Durable is young and its SQLite migration is one way; pinned versions, and upgrade on a dev branch first (step 16 memo).
- AI bill reading is not always right: the owner confirms every line and the pilot measures accuracy. No claim of pharmacy-law compliance or audit-grade records.
- Pilot is free on the Workers Free plan; paid check and pricing come later (step 37).

## Commands (run in WSL Ubuntu, from `venture/product/`)

- `npm test`: Vitest in the Workers runtime, recorded or scripted model answers, no key; then the screen tests.
- `npm run test:screens`: the bill screen in a real browser. In WSL it uses Windows' own Node and Edge; on Linux, Chromium.
- `npm run build:screens`: bundles the screens.
- Neon tests: `node --env-file=$HOME/.expiry-test.env node_modules/vitest/vitest.mjs run --no-file-parallelism test/contract`. They empty the Neon `test` branch. They refuse the address in `.dev.vars`, which is the live database.
- `node --env-file=.dev.vars scripts/score-tool-selection.mjs`: does the model pick the right connector tool? The requests are in `evals/tool-selection.jsonl`, about two minutes. Run it after changing a tool's description.
- `.github/workflows/product-checks.yml`: the same checks on GitHub, on every push and pull request, with no key. The Neon tests are not in it.
- `node --env-file=.dev.vars scripts/feedback.mjs week --test-shops demo-company`: a week of pilot feedback, shops numbered. `add` writes one item to the live database, so only the founder runs it, with no name in the note (`src/feedback.ts`).
- `npm run typecheck`: `cf workers types`, then `tsc` for the Worker and for the screens.
- `npm run types`: regenerate Worker types after a config change.
- `cf` commands: the agent runs them only with the founder's permission. Secrets are set by the founder in their own terminal.

## Rules

1. Read `node_modules/@earendil-works/pi-durable/README.md` before using any Pi API.
2. Never guess an API. Check the installed package's documentation and types first.
3. Tools with side effects save their idempotency key with `api.memo()` before the side effect.
4. Keys never go in files. The founder enters secrets in their own terminal; `.dev.vars` is gitignored.

## Never

- Never run `git commit` or `git push`; the founder commits in GitHub Desktop.
- Never write a real person's name, phone number, shop name or customer data; tests use made-up data only.
- Never take the shop from tool input, message text or the model; never serve an unlinked number.
- Never let a tool read or write the ledger except through the DSoR door, and never skip a door check.
- Never write unconfirmed lines, auto-confirm a draft, or let the agent approve its own proposal.
- Never let the model or memory decide a rule, an authority or a money value.
- Never show a credit amount a distributor reported as plain "confirmed". Show "distributor says Rs X, not checked" and ask the owner for the amount on the real credit note. Nothing shows the amount yet; whoever first does writes that test first (founder's decision, 25 December 2026).
- Never blindly retry a side effect, and never report `OUTCOME_UNKNOWN` as success or failure.
- Never put a rule in one face only or outside the KSoR, and never edit the KSoR to fit code.
- Never add a feature without meeting the evidence rule in `../docs/scope.md`.
- Never invent evidence, record an approval for the expert, or edit academy-owned files.
