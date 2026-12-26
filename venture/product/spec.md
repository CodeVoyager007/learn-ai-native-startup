# Spec: expiry tracking from distributor bill photos (slice A, step 17)

Status: draft for the founder's review, 24 December 2026. The founder made the choices below on 24 December 2026. Nothing in this slice is built yet; the worker, WhatsApp channel and ledger are built in steps 18 to 20. Made-up data only in tests. No real shop name, owner name, phone number or real bill belongs in this repo.

**Flag window: 30 days everywhere.** Step 14's solution concept and prototype used a 90-day flag. The founder changed the flag window to **30 days** on 23 December 2026. From then on it is 30 days everywhere: this spec, `venture/docs/scope.md` and `venture/product/docs/architecture.md`. The step 14 documents and prototype still say 90 days because they are the record of that day's work.

## 1. The job

One outcome a customer pays for: the owner of a small independent medical store sends a distributor bill photo on WhatsApp, checks the list the worker read from it and confirms or corrects it, and gets the shop's list of batches expiring in the next 30 days.

This is slice A. Reminders, stockout warnings and the monthly profit close are left out (`venture/docs/scope.md`).

## 2. Inputs

- A distributor bill photo sent on WhatsApp from a number linked to one shop by a one-time code. Linking is built in step 20; the rule that only a linked number reaches a shop applies from this slice.
- The owner's replies: confirm the list, correct a line, or say that a batch was returned to the distributor.
- Runtime context, never taken from the message or the model: the shop (from the linked number or the signed link), the as-of date (the shop's local date), and the flag window (30 days).
- Bill fields read from the photo: medicine, batch, expiry, quantity, and price if shown.
- Approval comes on a signed approval link (face 1). A screen in Claude or ChatGPT is face 2, later (steps 21 and 22); it will call the same core and the same approval rules.

## 3. Tools

| Tool | What it does | Side effect |
| --- | --- | --- |
| `read_bill_photo` | Reads a bill photo into draft lines: medicine, batch, expiry, quantity, price if shown, an uncertainty flag per line, and `is_bill`. No guessing of blank fields. | None |
| `save_bill_draft` | Saves the draft lines for the shop's bill and creates a single-use signed approval link to the linked number. Idempotency key: shop, distributor, invoice number and bill date (if the invoice number or date cannot be read, the worker asks the owner instead of guessing). If the key was already claimed, returns the recorded bill and writes nothing. | Draft and link only |
| `confirm_bill` | Applies the owner-confirmed lines through the DSoR door: claims the bill's idempotency key, writes only confirmed values to the shop's Neon ledger, and sends a batch already expired on the as-of date to "expired, not for sale" instead of saleable stock (KSoR Rule 1). Callable only from the owner's signed link or a role with authority; the worker cannot call it on its own. | Ledger write |
| `propose_return` (called `record_return` until step 21) | Removes or reduces a batch the owner says was returned to the distributor, through the DSoR door, with the owner's confirmation on a signed link and its own idempotency key. | Ledger write |
| `list_expiring_stock` | Read-only. Returns the shop's batches expiring from the as-of date through as-of + 30 days, inclusive, sorted by expiry, then medicine, then batch: medicine, batch, expiry, quantity, worth in PKR. Same computation as step 16's tool, now reading the ledger through the DSoR door. | None |

Rules for every tool: the shop and as-of date come from runtime context; money is exact decimal PKR; no tool queries the database or a vendor API except through `src/dsor/`; requests outside the job are refused plainly.

## 4. Approvals

- The worker never approves its own proposal. A read list is a draft until the owner confirms or corrects it on the signed link.
- The signed link is single-use, tied to one bill draft and one shop, and expires 24 hours after it is sent. A new link can be sent. Authority (shop and role) is re-checked in code when the link is opened and again when the bill is applied.
- Every line is editable: medicine, batch, expiry, quantity, price. A corrected value replaces the draft for the ledger, while the AI's original read stays in the case file. A line whose field is blank must be filled by the owner or left off the bill; the worker never guesses it silently.
- A return is a request until the owner confirms it on a signed link; only then does stock leave the ledger.
- On face 2 later, approval is on a screen in Claude or ChatGPT, with the same single-use proposal and the same checks in the core. The host's screen is not the authority.

## 5. Outputs

- **Read list message** (WhatsApp, face 1): each line as medicine, batch, expiry, quantity and price if read; uncertain lines marked clearly; a signed link to confirm or fix. If the photo is not a bill, a short refusal instead.
- **After confirmation**: the ledger updated, and the shop's list of batches expiring in the next 30 days: as-of date, through date, each batch (medicine, batch, expiry, quantity, worth in PKR) and the total worth, currency PKR, sorted by expiry ascending. Empty list: "No batches expire in the next 30 days", total 0.00.
- **Expired batches** are excluded from the 30-day list and listed separately as "expired, not for sale" (KSoR Rule 1).
- **Refusals**: for a non-bill photo, an unlinked number or a request outside the job, one short message saying what the worker can do, and that nothing was recorded.
- **Evidence**: an SSoR case file for each bill, and a DSoR evidence record referenced from it.

## 6. Failure cases (10)

| # | Failure | What the product must do |
| --- | --- | --- |
| 1 | Blurry or cut-off photo | Mark unread or partly read lines as uncertain in the read list; ask for a clearer photo or leave the lines for the owner to correct; never write an unread field to the ledger. If no line can be read, save no draft. |
| 2 | Messy handwritten bill | Read what is legible, mark every doubtful line uncertain, and require the owner's confirmation or correction before any write. The pilot's week 1 accuracy count measures these bills (4 of 5 prototype owners asked about messy handwriting). |
| 3 | Expiry written as MM/YY, not a full date | Treat MM/YY as the last day of that month (02/27 becomes 2027-02-28) and show it to the owner as "end of Feb 2027" to confirm; store the full date. This convention is not in the KSoR: it is a draft working rule for the domain expert to verify before a customer relies on it. |
| 4 | Same bill sent twice | Key the bill on shop, distributor, invoice number and bill date. If the key was already claimed, reply "this bill was already recorded on [date]" and write nothing again. If the new read differs, show the recorded lines and offer a correction on a signed link, not a second bill. If the invoice number or date cannot be read, ask the owner rather than guess a key. |
| 5 | Medicine name read wrong | Every line is editable on the signed link; nothing is written until the owner confirms. Store the corrected name and keep the AI's original read in the case file (inferred versus owner corrected), so the week 1 accuracy count records the miss honestly. |
| 6 | Owner confirms without checking | The product cannot force checking. Mark uncertain lines clearly and ask the owner to check them; the signed link covers only that bill; the case file keeps the photo, the AI read and what the owner confirmed, so a wrong confirmed line can be traced and corrected. Never auto-confirm, and never claim the ledger is error-free. (In the prototype, 3 of 5 owners caught a wrong expiry line and 2 missed it.) |
| 7 | Batch already expired on arrival | On confirmation, the batch does not enter saleable stock. It is recorded as "expired, not for sale" and shown separately to the owner (KSoR Rule 1: Drugs Act 1976, section 23(1)(a)(vi) prohibits sale after the expiry date). It is excluded from the 30-day list because its expiry is before the as-of date. |
| 8 | Item returned to distributor must leave stock | The owner's report creates a return proposal, not a write. On confirmation it leaves saleable stock through the DSoR door with its own idempotency key and case record; later 30-day lists do not include it; a batch already in "not for sale" state is not removed twice. |
| 9 | Photo that is not a bill | `read_bill_photo` returns `is_bill: false`. The worker says the photo does not look like a distributor bill and asks for the bill; no draft, no ledger entry, and the photo is not kept as evidence. |
| 10 | Message from a number not linked to the shop | The worker does not read the photo or open any shop record. It replies once that the number is not linked to a shop and how linking works (step 20), reveals nothing about any shop, and logs the refusal. |

## 7. Out of scope for this slice

Reminders; stockout warnings (refused, `venture/docs/decision-log.md`); monthly profit close and expiry loss reports; sales register; multi-user and accountant roles (later); face 2 MCP connector and apps (later, steps 21 to 23 and 38 to 40); payments (later, step 37); any real shop data until the written permission in `venture/docs/data-permission.md` is in hand.

## 8. Checks before the slice is called done

- Each failure case above has a failure test written before its code, using made-up bills and stock only.
- Golden path test: made-up bill read, owner corrects one line, ledger updated, 30-day list matches the confirmed values.
- The duplicate send writes once; an expired-on-arrival batch stays out of the 30-day list; a confirmed return leaves the list; an unlinked number and a non-bill photo are refused.
- Pilot week 1 measures lines read right per bill; timed reviews replace the guessed review minutes.
