# Second security review: expiry tracking product (venture/product)

Done by a separate Claude session that did not write this code. It is the same model family as the builder, so it is not a fully independent review. Reviewed at tag `step-23-done` (commit 4df611f) of the public fork. The step 24 fixes that are only on the laptop were not seen. `venture/docs/security-review.md` and the step 24 notes were not read, so this list was made without them. Read only: nothing was deployed, run against a live service or pushed.

What held up well: the company always comes from the sign-in or the linked number, never from input; every company table has forced row-level security; the app's API refuses unknown fields and checks Origin on POST; approval links are HMAC signed, stored only as a hash, single use, tied to one person and re-checked against their current role; `save_bill_draft` takes no arguments, so the chat model cannot change what gets saved; the WhatsApp webhook checks Meta's signature on the raw bytes before reading anything; connector tool inputs all have limits; no secrets or real phone numbers were found in the code.

## Findings

1. `src/dsor/door.ts:132` | When Gemini returns a valid YYYY-MM-DD expiry, it is taken as certain and never compared with `expiryRaw`, so a month/year print like 01/27 that was turned into the wrong date is not marked doubtful and sits lower in the review list. | **High** | If `expiryRaw` is present, parse it with `normalizeExpiry` and mark the line's expiry doubtful when the two dates differ.

2. `src/dsor/door.ts:234` | An expiry only has to be a real calendar date, so a misread year (2062 instead of 2026), a date before the bill date, or an already expired date goes in without any warning, and the batch can quietly never show up as "expiring soon". | **Medium** | Flag expiry as doubtful when it is before the bill date, already past, or more than about 5 years ahead, both in `normalizeBillRead` and on the signed page.

3. `src/dsor/door.ts:1521` | On approval the link is used up first, then evidence, case records and the proposal are written in separate calls; if any later write fails, the link is spent but the proposal stays pending or is approved without its records. | **Medium** | Do the link use, decision, records and proposal save in one database transaction, or add a repair step that finds used links whose proposal is still pending.

4. `src/slice/slice-worker.ts:706` | After the door approves a bill, if the waiting approval task cannot be signalled (`closed` or `not_found`) the proposal stays "approved" but `confirm_bill` never runs, so stock is never updated and nobody is told. | **Medium** | When the signal fails, run `confirm_bill` directly or queue a retry, and show the owner that the stock update is still pending.

5. `src/tenant/auth.ts:63` and `src/customer/api.ts:258` | Sign-up has no email verification, so anyone who gets an invitation link can create an account with the invited email address and join the shop with the invited role. | **Medium** | Turn on email verification (or Better Auth's `requireEmailVerificationOnInvitation`) before an invitation can be accepted.

6. `src/tools/read-bill-photo.ts:167` and `src/slice/gemini.ts:19` | In WhatsApp, the bill text from the photo reaches the chat model as plain JSON with no length limit and no "this is data" wrapper (the connector side clips and wraps it, WhatsApp does not), so text printed on a bill can steer replies or push the model to call `propose_return`. | **Medium** | Cap each text field (for example 120 to 300 characters) and the notes list in `PhotoAnswer`, and wrap the tool output with the same `asRecords` wrapper used for the connector.

7. `src/dsor/door.ts:1476` | On the signed page the return quantity only has to be 1 or more, so it can be raised above what was proposed or what is in stock; the approval is recorded and the link used, then applying it fails. | **Low** | Refuse a return quantity above the proposed quantity (or above saleable stock) before the link is used.

8. `src/mcp/confirm.ts:239` | For AI apps without forms, the confirmation code goes to the AI model itself and can be reused for 10 minutes, so the "ask the person first" step depends on the model being honest. | **Low** | Make each code single use (store its hash when used) and say in the docs that this path is a soft check, not a real human approval.

9. `src/slice/slice-worker.ts:664` | When the ledger call throws, the raw `error.message` is sent back to the approval page, which can show internal database or library text to the user. | **Low** | Return a fixed message and log only an error name plus a reference id.

10. `src/customer/api.ts:294` and `src/whatsapp/inbox-object.ts:61` | Logs print `error.message` from any failure, and some database or parser errors include the value that failed, which could be bill text or a phone number. | **Low** | Log `error.name` and a correlation id, as `src/mcp/server.ts:81` already does.

11. `src/whatsapp/inbox-object.ts:255` and `src/tenant/roles.ts:17` | There is no limit on how many photos a linked number can send or how many return drafts any member (viewer included) can make, and each one costs a Gemini call or sends the owner a WhatsApp message. | **Low** | Add a small per-number and per-member daily limit (for example 30 photos and 30 drafts a day).

12. `src/whatsapp/webhook.ts:50` and `src/expiry-run/webhook.ts:260` | Both webhooks read the whole request body into memory before checking the signature, with no size limit, and inbound WhatsApp text has no length cap (`webhook.ts:21`). | **Low** | Refuse bodies over a set size (for example 256 KB) using the Content-Length header first, and cap message text at 4,096 characters.

13. `src/whatsapp/inbox-object.ts:235` | On a retry, an invalid code is reported as "now linked to your shop" if the phone has any linked row, even one for a different person. | **Low** | Only say linked when `phoneOf` for the code's member matches this phone.

14. `src/slice/slice-worker.ts:283` | Bill photos and their AI reads are kept in the conversation's storage with no deletion, so business data piles up forever. | **Low** | Delete photo parts and reads once the bill is approved or rejected, or after 30 days.

15. `src/customer/runtime.ts:90` and `src/expiry-run/runtime.ts:53` | One key (`EXPIRY_APPROVAL_KEY`) signs bill approval links and monthly return draft links and seeds the confirmation key, and the token has no field saying which use it is for; today the stored hash checks stop mixing them up, but one future change could break that. | **Low** | Add a purpose field (for example `use: "proposal"` or `use: "return_draft"`) to the signed payload and check it on each page.

16. `src/customer/conversations.ts:146` | `waitingConversation` checks the company but not the shop; with one shop per company this is fine, but a second shop would let a member reach another shop's approval items. | **Low** | Also check `proposal.shopId === tenant.shopId`.

17. `src/tools/get-approval-link.ts:25` | The signed approval link is given to the AI app, so it ends up in that company's chat history; it still needs the right person signed in, so the risk is small. | **Low** | Keep it as is, or have the tool say "open the app to approve" and skip the link.

18. `src/dsor/door.ts:845` | A bill with no readable "billed to" name, or a name that cleans down to empty (`door.ts:1026`), is accepted as this shop's bill. | **Low** | Mark the bill as needing the owner's check when `billedTo` is missing, instead of passing it silently.

19. `src/tools/list-pending-approvals.ts:51` | The distributor name from the photo is passed to the AI app without the 120 character clip used in `review-waiting-bill.ts`. | **Low** | Run it through `clip` and `oneLine` like the other tools.

## Top 3 to fix

1. Finding 1 with 2: cross-check expiry against the printed text and flag impossible or odd dates, because a wrong expiry that nobody notices defeats the whole point of the product.
2. Findings 3 and 4: make approval and the stock update one safe unit, so an approved bill can never be left half done or never applied.
3. Finding 5: add email verification before invitations can be accepted, so an invite link alone cannot put a stranger into a shop.
