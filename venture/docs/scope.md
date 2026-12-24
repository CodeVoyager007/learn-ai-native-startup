# MVP scope (step 17)

Date: 24 December 2026. Draft for the founder's review.

This page says what the MVP does, what it deliberately does not do, and the evidence rule for adding anything. It matches the slice A spec (`product/spec.md`) and the founder's decisions of 24 December 2026. The flag window is 30 days everywhere (changed from 90 on 23 December 2026).

## What the MVP does

One complete outcome for one shop: **distributor bill photo on WhatsApp -> read list -> owner confirms or corrects -> the shop's expiry ledger updates -> the list of batches expiring in the next 30 days.**

- The owner sends a distributor bill photo on WhatsApp from a number linked to the shop.
- The worker reads the bill (medicine, batch, expiry, quantity, price if shown) and sends the list back, with uncertain lines marked.
- The owner confirms or corrects each line on a single-use signed approval link; nothing is written to the ledger before that.
- On confirmation, the confirmed lines go into the shop's expiry ledger in Neon through the DSoR door, under the shop's own tenant wall. A batch already expired on arrival does not enter saleable stock; it is shown separately as "expired, not for sale" (KSoR Rule 1). A batch the owner says was returned to the distributor leaves stock only after the owner confirms it on a signed link.
- The owner gets back the list of batches expiring in the next 30 days: medicine, batch, expiry, quantity and worth in PKR, sorted by expiry, with the total. The list is computed in code from the ledger, not by the model.
- A bill sent twice is recorded once; a non-bill photo and a message from an unlinked number are refused with nothing recorded. All ten failure cases are in `product/spec.md` section 6.
- The free 4-week pilot with P-03 tests the habit of sending bill photos and the reading accuracy in week 1, with written data permission first (`data-permission.md`).

## What the MVP deliberately does not do

1. **Stockout warnings.** Refused, not just postponed. The evidence rule is not met: one owner (I-08) reported stockouts happening often, one (I-09) said they are very rare when the question sheet asked about them, and one unassigned interview note records a lost customer when stock ran out; no pilot shop has asked for stockout warnings unprompted yet. Logged in `decision-log.md` under "Step 17: stockout warnings refused".
2. **Reminders** (a nudge before a batch expires, or a custom reminder lead time). Only P-03 asked for a custom reminder earlier than 90 days in the prototype, and that was inside a prompted session. It is one owner and one request, not three pilot shops unprompted. The 30-day list is the reminder for now; wait for pilot evidence.
3. **Monthly profit close and expense-based books.** Parked since step 14 and still untested: the ten interviews do not record hours or a monthly bookkeeping close (synthesis notes say so plainly). It also needs sales data the slice does not read. The expiry-loss presentation that Rule 1 describes belongs to a month-end close and comes with it.
4. **Sales register reading (daily sales bills/photos).** Out of the slice: version 1 is expiry only. Mixing sales into this slice would add a second data source and a second set of failure cases before the bill-photo habit is tested.
5. **Auto-confirming the read list, or claiming messy handwriting is handled without the owner's check.** The prototype showed why the check stays: 2 of 5 owners missed a deliberately wrong expiry line, 4 of 5 asked about messy handwritten bills, and P-04 rejected a second job of overseeing while P-05 valued the check as governance. The slice marks uncertain lines instead of hiding them, and week 1 measures reading accuracy.
6. **Scanning a document with the phone camera instead of sending a photo.** One prototype owner (P-03) asked for scanning instead of photo upload. That is one owner in a prompted session; wait for the pilot to show whether photo quality is a real blocker.
7. **The Claude and ChatGPT MCP connector and MCP Apps (face 2).** Planned later in the same core and Worker (steps 21 to 23 and 38 to 40). The slice starts on WhatsApp because that is the channel the interviews and the signed letter of intent point to. Face 2 adds no feature until the core slice works.
8. **Payments and paid plans.** The pilot is free and no price is charged (step 37 builds the paid check). Rs 1,500 per shop per month stays the first-price guess until the pilot tests willingness to pay.
9. **Reports, exports, analytics, multi-user logins and accountant sign-off.** Extra screens were already left out of the prototype concept. Roles beyond the owner and accountant review come after the pilot shows who needs them.

Each of these waits for evidence. None of them is refused forever, except stockout warnings, which is refused and can return only through the evidence rule below. A failure case inside the slice (one of the ten) is not a new feature; fixing it does not need the evidence rule.

## The evidence rule

**Add a feature only when 3 pilot shops ask for it without being prompted.**

How the rule is applied:

- **Who counts:** three different pilot shops, each in the pilot (free or paid), recorded under its shop code.
- **Unprompted:** the owner brings it up in normal use or feedback. An answer to a question the founder asked, a wish from a prototype session, a founder's own idea and an AI suggestion do not count.
- **Written down:** each request is recorded in the pilot notes under its shop code with the date and the owner's words (anonymized), citing no real name.
- **Decided:** the founder checks the count and logs the decision in `decision-log.md` with the why and what would change it.
- **What it does not override:** the evidence rule adds or refuses features; it never bends a rail (tenant isolation, KSoR rules, data permission, privacy and evidence rules) or the failure cases already in the spec.
