# Architecture (step 17)

Date: 24 December 2026. Draft for the founder's review. Built from the founder's architecture choices of 24 December 2026 and `docs/universal-ai-application.md`.

Expiry tracking for small independent medical stores in Azam Town, Karachi. The MVP slice is **slice A** (`../spec.md`): a distributor bill photo on WhatsApp, a read list the owner confirms or corrects on a signed approval link, and the list of batches expiring in the next 30 days. The flag window is 30 days everywhere (changed from 90 on 23 December 2026).

Tags used below: **slice** means built in the MVP, with the step that builds it in brackets; **later** means after the MVP, with its step.

## 1. One core, two faces

Everything below the ownership line is ours: one Cloudflare Worker, one codebase, one core. Two faces call it:

- **Face 1, the standalone AI Worker (slice, step 18).** Runs on Pi Durable in Cloudflare Durable Objects, one object per conversation with SQLite storage. The shop owner talks to it on WhatsApp (slice, step 20) and confirms or corrects bills on a signed approval link (slice, steps 18 to 20).
- **Face 2, the MCP connector (step 21) and apps (step 22; later, steps 23, 38 to 40).** A stateless, multi-tenant remote MCP server in the same Worker, with OAuth sign-in and screens in Claude and ChatGPT, calling the same core. No rule, prompt logic or data access is copied into a face.

The host app owns the chat, the model choice and the screen on face 2. We own the tools, rules, records and approvals below the line.

## 2. The four layers, with channels above

### Channels (above the ownership line)

- **WhatsApp owner chat (slice, step 20):** bill photos in, read list and signed approval link out. Messaging limits, templates and opt-in are set up in step 20.
- **Signed approval link (slice, steps 18 to 20):** single-use page tied to one bill draft and one shop, expires after 24 hours.
- **Claude and ChatGPT MCP connector (step 21) and MCP Apps (step 22; later, steps 38, 39, 40):** the host AI apps; we own the connector and screens.
- **Schedules, email, own site and API (later, not in this slice):** reminders by schedule are out of scope (`../../docs/scope.md`).

### Layer 1: the two faces (ours)

- **Face 1 worker (slice, step 18):** Pi Durable worker, one Durable Object per conversation; Workflows for longer business processes (later, step 19); Queues and Cron Triggers (later, steps 19 and 29).
- **Face 2 MCP server (later):** `createMcpHandler`, stateless, multi-tenant, Better Auth OAuth (step 21); MCP Apps screens (steps 22 and 38); long work with Tasks, Events and confirmations (step 23); Skills over MCP (step 39); plugin and directories (step 40).

### Layer 2: the product core (ours)

- **One tool layer (slice, step 18; on face 2 since step 21):** `read_bill_photo`, `save_bill_draft`, `confirm_bill`, `propose_return` (called `record_return` until step 21), `list_expiring_stock` (`../spec.md` section 3), and for face 2 `get_stock_value_at_risk`, `list_pending_approvals` and `get_approval_link` (`mcp-tools.md`). Both faces use the same definitions; no face has its own copy.
- **Skills:** none in the slice. The domain rules live in the KSoR and reach code through DSoR controls. Skills over MCP are later (step 39).
- **Role contract and approvals (slice, step 20; extended later):** the owner confirms through the signed link; the worker cannot approve its own proposal; roles are owner, reviewer and viewer, in one table in code (`src/tenant/roles.ts`, step 20). Accountant sign-off on high-stakes output is later.
- **Memory that remembers but never decides (slice for conversation state, step 18):** per-conversation Durable Object state and Neon records. Semantic memory with pgvector is later (steps 32 and 43). Memory never authorizes, prices or decides.
- **Screens:** the signed approval page (slice, step 20) and the bill screen in Claude and ChatGPT (step 22), one React component for both (`screens.md`); more screens later (step 38).
- **Paid check:** pilot is free; the paid check is later (step 37).
- **Model router:** Google Gemini through Pi AI, economy default `google/gemini-3.5-flash-lite` from step 16 (slice, step 18); which data may go to it is decided in `src/platform/models.ts` (step 29, `platform-policy.md`). AI Gateway is not set up.
- **The three records:** KSoR knows, SSoR tracks, DSoR acts (section 4).

### Layer 3: trust (ours)

- **Sign-in, companies and roles (slice, step 20):** Better Auth with the organization plugin; on face 1 the shop is set by the linked WhatsApp number and the signed link; on face 2 it is set by the signed-in user. The enterprise SSO plugin is later.
- **Tenant module and forced row-level security (slice, steps 18 to 20):** every Neon transaction sets the shop and switches to a database role that cannot skip row-level security; the cross-tenant suite is later (step 30) and must keep passing in every later step.
- **Role and authority re-checked in the database (slice, step 18):** inside the DSoR door, permission denied by default.
- **Audit log, SSoR decisions and DSoR evidence (slice, steps 18 and 19):** every decision, refusal included, is recorded before any answer.
- **Usage rows (step 25):** what each job used and whether a person had to correct it, one correlation ID per job, under forced row-level security. The weekly report reads only these.
- **Security review before any user (step 24);** privacy filter for personal data if needed (later, step 31); evals in Vitest and Promptfoo (slice, steps 6, 16, 18 and 24; connector evals step 34); production readiness (step 35).

### Layer 4: data and infrastructure (ours)

- **Neon Postgres, founder's account (slice, steps 18 to 20):** our records: the shop's expiry ledger, the SSoR case files, auth and roles, all under forced row-level security. pgvector search is later (step 32).
- **Durable Objects with SQLite storage, founder's Cloudflare account (slice, step 18):** conversation state; in the slice also the bill photos kept as evidence. Moving photos to R2 is later if volume needs it.
- **Cloudflare Workflows, Queues and Cron Triggers (later, steps 19 and 29).**
- **One Cloudflare Worker (slice, step 18):** serves both faces.
- **Model access:** Google Gemini API for reading photos and text (slice, step 18); AI Gateway is not set up.
- **Payments:** none in the pilot; Stripe or a regional processor later (step 37).
- **Customer systems (later, step 45):** accounting software such as QuickBooks or Xero, or a distributor's system, reached only through a DSoR external adapter. The founder's own records always stay in Neon.

## 3. Map onto the book's six layers

| Book layer | Verb | Our product | Slice or later | Built in step |
| --- | --- | --- | --- | --- |
| Channels | connect | WhatsApp owner chat and signed approval links (face 1); Claude and ChatGPT through the MCP connector and apps (face 2) | WhatsApp and signed links: slice. MCP connector and apps: later | 20; 21, 22, 38 to 40 |
| Runtime | executes | Face 1: Pi Durable worker, one Durable Object per conversation, Workflows and Queues; Face 2: stateless MCP server in the same Worker | Worker: slice. Workflows, Queues and Face 2: later | 18; 19, 21, 29 |
| Memory | remembers | Durable Object conversation state; Neon records under row-level security; pgvector memory later. Memory never decides | DO state and Neon: slice. pgvector: later | 18; 32, 43 |
| KSoR | knows | The expert's approved rules in `venture/ksor/`; slice uses Rule 1, expired medicines removed from saleable stock | Rule 1 used: slice | 8 (rules); 18 (controls compiled in the DSoR door) |
| SSoR | tracks | Append-only case file per bill in Neon: origins, corrections, decisions before acting, KSoR version relied on, DSoR evidence by ID | Minimal case file per bill: slice | 19 (expanded in 33 and 43) |
| DSoR | acts | Governed door in `src/dsor/`: one port, `native-neon` and `fake` adapters, ordered pipeline checks, exact-decimal money, `OUTCOME_UNKNOWN` reconciled | Door defined and built: slice. External adapters: later | 17 (define), 18 (build), 45 (first external adapter) |

## 4. The three records

### KSoR (knows the rules)

- Stored in `venture/ksor/`, initialized in step 8. Only documents `ksor build` admitted reach the worker; drafts never do. Approval always belongs to the human expert.
- **Rule the slice uses:** Rule 1, "Remove expired medicines from saleable stock and show them as an expiry loss" (`venture/ksor/knowledge/rules/01-expired-medicines-removed-from-saleable-stock.md`), approved by human:founder on 21 December 2026.
  - **From the law:** Drugs Act 1976, section 23(1)(a)(vi) prohibits selling a drug after its expiry date.
  - **Working rule (not from the Act):** at the month-end stock count, expired medicines are removed from saleable stock and shown separately as an expiry loss.
  - **What the slice uses:** a batch whose expiry is before the as-of date never enters saleable stock. An expired-on-arrival batch on a confirmed bill goes to "expired, not for sale" and is excluded from the 30-day list. The month-end expiry loss presentation is out of the MVP with the monthly close (`../../docs/scope.md`); it is not built now.
- **Not in the KSoR yet:** how MM/YY is expanded to a day (`../spec.md` treats it as the last day of the month and shows it to the owner as "end of month" to confirm) and the 30-day window (founder decision of 23 December 2026). Both are draft working rules for the domain expert to verify; neither is presented as an approved KSoR rule.
- **Not used in the slice:** the other 19 rules (sales, cost, tax, pharmacy register) wait for later slices or the parked monthly close.
- Every control compiled from a rule cites the KSoR document and version (step 18 onwards).

### SSoR (tracks what happened)

One append-only case file per bill (matter) in Neon, in the `matters` and `case_records` tables built in step 19. In the slice it holds:

- **The bill as evidence:** shop code, distributor, invoice number, bill date, and the photo stored in our Cloudflare storage by reference, marked `observed`.
- **The AI read:** each line as `inferred`, with the uncertainty flag and times.
- **The owner's response:** confirmed lines marked `confirmed`; corrections marked `reported` then `confirmed`, with the old value kept and superseded by the new one; the signed link event.
- **Returns:** the owner's report as `reported`, then the confirmation.
- **Decisions before acting:** one record before each ledger write or refusal, with the KSoR version relied on (Rule 1) and the DSoR intent and evidence ID by reference.
- **Two times per claim:** when it happened and when it was recorded.

The case file never authorizes a DSoR action; authority lives in the DSoR door and the signed link. Procedures observed in cases reach the KSoR only as drafts the expert approves (later, step 43).

### DSoR (acts on records through one door)

- **Port:** one interface in `src/dsor/`, defined in this step and built in step 18 with two adapters: `native-neon` for our own Neon ledger and `fake` for tests. Every tool and face reads or writes customer records only through this port. The specification followed is DSoR v1.4.0; only the `@panaversity/dsor-spec` schemas exist, so there is no DSoR package to depend on.
- **Operations in the slice:**
  - `get_bill` and `list_stock`: reads of the bill and the shop's saleable and not-for-sale batches.
  - `post_confirmed_bill`: writes the owner-confirmed lines for a bill.
  - `apply_return`: reduces or removes returned stock.
  - `list_expiring_stock`: the 30-day list, computed in code from a fresh read.
- **Checks every operation passes, in order:**
  1. Identity: linked WhatsApp number, signed link token, or signed-in user (face 2 later).
  2. Tenant: shop from the link, signed link or session, never from input or the model.
  3. Authority: re-checked in the database against the role contract. The worker cannot confirm a bill or a return for the owner; permission is denied by default.
  4. Idempotency: the bill or return key is claimed before any write; a duplicate returns the first result and writes nothing.
  5. Fresh state: the ledger is read as it is now, not from chat or memory.
  6. Controls from KSoR policies: the Rule 1 expired-stock control compiles into this check; an expired batch cannot enter saleable stock.
  7. Decision recorded before any answer, refusals included.
  8. Approval: the owner's confirmation on the signed link, re-checked at execution.
  9. Intent record before any side effect.
  10. Outcome: success or failure recorded; `OUTCOME_UNKNOWN` is never reported as success or failure and is settled by reconciliation, never by the agent. The slice keeps the state and refuses to guess; full reconciliation is hardened in step 45.
  11. Money as exact decimals with a currency (PKR).
  12. Evidence kept: a DSoR evidence ID referenced from the SSoR case file.
- **Adapters and later customer systems:** the slice is served by `native-neon` on our own Neon store (plus `fake` in tests). Later, step 45 builds the first external adapter in a vendor sandbox; a candidate is accounting software such as QuickBooks or Xero, or a distributor's system. One adapter is chosen per company from its settings and held to one contract test suite. Door tests are named after DSoR requirement IDs (for example `DSOR-EXE-02`) and never claim full conformance.

## 5. Which accounts hold the data

| Data | Account | Slice or later |
| --- | --- | --- |
| Worker, Durable Objects (conversation state, bill photos in the slice) | The founder's Cloudflare account | Slice |
| Expiry ledger, case files, auth and roles | The founder's Neon account (row-level security) | Slice |
| Usage rows: counts, costs and IDs, no bill contents | The founder's Neon account (row-level security) | Step 25 |
| Bill photo and read text at processing time | Google Gemini API (key in the founder's terminal, not in files) | Slice |
| Messages and bill photos in transit | WhatsApp (Meta) | Slice |
| Code-to-shop mapping, original signed permissions | The founder's private folder outside the repo | Slice |
| R2 photo store, Workflows state, AI Gateway logs | The founder's Cloudflare account | Later |
| Chat content on face 2 | The host app (Claude or ChatGPT), under the host's terms | Later |

No real shop name, owner name, phone number or customer data goes in the repo or in AI coding chats (`../../docs/data-permission.md`).

## 6. Anti-patterns checked

- **A rule only in one face:** none. The expiry control lives in the DSoR door and core, so face 2 later gets the same rule; prompts and tool descriptions only explain it.
- **A rule anywhere but the KSoR:** none approved outside it. Rule 1 is cited from the KSoR. The MM/YY convention and the 30-day window are drafts or founder decisions, labelled as such in `../spec.md` and not quoted as approved rules.
- **Memory deciding anything:** none. Conversation state and records inform answers; authority, money and controls are code.
- **A customer record only inside a chat:** none. Confirmed lines live in Neon through the DSoR door and are linked from the SSoR case file; the chat is only a channel.
