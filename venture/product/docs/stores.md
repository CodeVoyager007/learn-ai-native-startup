# Every place customer data lives

Step 30, 27 December 2026. No customer yet: everything stored so far is made up. `test/cross-tenant/stores.test.ts` fails if a table or a connected store is missing from this page.

**Shop key** means how the store knows whose data it is. **Deleted today** says what works now. The job that deletes a whole shop from every store is built but not live: `deletion.md`.

## 1. The database (Neon, Singapore)

Every table below has row-level security, switched on and forced. Tested on real Neon.

| Tables | What they hold | Shop key | Deleted today |
| --- | --- | --- | --- |
| `companies`, `company_shops`, `memberships` | The shop, and who may do what | `company_id` | With the shop |
| `linked_numbers`, `whatsapp_link_codes` | A phone number; a hashed linking code | `company_id` | When unlinked or removed. Old codes daily (not live) |
| `stock`, `bills`, `postings`, `proposals`, `approval_links`, `return_drafts` | Bills, stock, approvals and return drafts. A bill can name a salesman | `company_id` | With the shop |
| `decisions`, `intents`, `idempotency`, `evidence`, `audit_log`, `events` | The door's records: what was asked, allowed and done | `company_id` | With the shop. Never line by line |
| `matters`, `case_records` | The case file of each bill and month | `company_id` | With the shop. Never line by line |
| `expiry_runs`, `outbox`, `handled_events` | The monthly run and its messages | `company_id` | With the shop |
| `usage`, `feedback` | Counts, costs, and short notes without names | `company_id` | With the shop |
| `access_log`, `access_reviews` | Sign-ins, changes of access, monthly checks | `company_id` | With the shop. Never line by line |
| `shop_deletions` | After a shop is deleted: what was approved and when, and counts of what was deleted. No names | The deleted shop's random ID. The app can't read it at all | After 6 months, daily job (not live) |
| `refusals` | A refused action, from callers who may have no shop | **None for an unknown caller** | See "No shop key" |
| `documents`, `passages` | A shop's own documents, cut into lines, with numbers made from them. A name in a document stays in it | `company_id` | When the owner removes it, or with the shop |
| `knowledge_passages` | Our approved rules. No customer data | None needed. The app can only read it | Replaced when the founder publishes |
| `api_keys` | Keys for a shop's own software: a hash, a name, who made it and when it was used | `company_id` | With the shop |
| `worker_states` | Which of our own workers are on, and why. No customer data | None needed | Never |
| `auth_organization`, `auth_member`, `auth_invitation` | The shop and its people, for the sign-in. An invitation holds an email | `organizationId` | With the shop |
| `auth_user`, `auth_account`, `auth_session` | A person: name, email, hashed password, network address | **The person, not a shop** | Sessions daily (not live). The person: with their shop (not live) |
| `auth_oauth_client`, `auth_oauth_consent`, `auth_oauth_access_token`, `auth_oauth_refresh_token`, `auth_oauth_client_assertion`, `auth_oauth_client_resource`, `auth_oauth_resource` | AI apps that a person connected, and their tokens | **The person or the AI app** | Expired tokens daily (not live) |
| `auth_verification`, `auth_rate_limit`, `auth_jwks` | Short-lived checks, sign-in counts by network address, our signing keys | **None** | The first two daily (not live). Keys hold no customer data |

## 2. Cloudflare

| Store | What it holds | Shop key | Deleted today |
| --- | --- | --- | --- |
| `SLICE_WORKER`, one object for each member | The chat, **the bill photos**, what the AI read, messages waiting to go out | The object's name: `company:<id>:conversation:…` | With the shop (not live). After a delete, Cloudflare can still restore it for up to 30 days |
| `WHATSAPP_INBOX`, one object for each phone | A message until it is handled; message IDs for 8 days | **None.** The name is a hash of the phone | The message at once. IDs after 8 days, once another message arrives |
| `BILL_REVIEW`, one object for each member | Which lines of a bill were marked. No bill text | The object's name: `org:<id>:user:<id>` | After 30 days, by itself |
| `EXPIRY_COORDINATOR`, one object for all shops | Which shop's monthly run is on, and the budget. No records | The lock's name holds the shop's ID | When the month changes |
| `EXPIRY_RETURN`, the monthly workflow | Stock lines of that month, in the saved steps | The run's ID holds the shop's ID | By Cloudflare, [3 days after the run ends](https://developers.cloudflare.com/workflows/reference/limits/) on the free plan. A run can wait 7 days for its owner |
| `EXPIRY_OUTBOX`, a queue, and its "dead" queue | IDs of a run and a draft. A distributor's name and amount after a confirmation | `companyId` in each message, checked against the run's ID | When it is handled, or [after 24 hours](https://developers.cloudflare.com/queues/platform/limits/) on the free plan, the dead ones too |
| `EXPIRY_ADMIN`, the founder's stop switch | Why the monthly run was stopped, and the names of runs that are on | None needed. Only the founder can start it | By Cloudflare, after 3 days |
| `SHOP_DELETION`, the job that deletes a shop | The shop's ID, its people's random IDs, hashed phones, and counts | The shop's ID | By Cloudflare, after 3 days |
| `DOCUMENT_INGEST`, the job that reads a document | The IDs of a shop and a document, and a count | `companyId` | By Cloudflare, after 3 days |
| Workers AI, `bge-m3` | A line of a document or a question, while it is turned into numbers | None: one line at a time, no shop named | Cloudflare says it keeps nothing |
| `PI_WORKER`, `SDK_WORKER` | The step 16 trials, with made-up data | None needed. No customer can reach them | Not used |
| Logs | IDs, times and results | The shop's ID, where there is one | After 7 days |

**There is no cache and no R2.** Bill photos are in the chat's object.

## 3. Other companies

| Company | What it gets | Shop key | Deleted today |
| --- | --- | --- | --- |
| Google (Gemini) | The bill photo, the chat text, the stock lines for an answer | **None.** All shops share our one key | Not by us |
| Meta (WhatsApp) | Messages, photos, phone numbers | The phone number | Meta says at most 30 days. The chat on each phone stays |
| Claude or ChatGPT | What a person asks it to read, only if they connect it | Their own account there | Not by us |

We don't use AI Gateway.

## No shop key: is that a problem?

- **`WHATSAPP_INBOX`:** a phone writes before we know its shop. The shop is looked up in the ledger for each message, never taken from the text.
- **`refusals`:** a caller with no shop has no shop to file it under. The app can't show it to anyone.
- **A person's sign-in rows:** a person can exist without a shop. The deletion job deletes them with their shop, unless they work at another one.
- **Google:** our one key serves every shop. The separation there is ours: each request holds one shop's data only.

## Connections made for a customer

The step asks for each shop's own keys for services we use on its behalf, such as a bank feed. **We have none.** Google and Meta are our own suppliers, on our own keys. The day we connect a shop's own service, its keys are stored for each shop, and a test must show that shop A can't use shop B's.
