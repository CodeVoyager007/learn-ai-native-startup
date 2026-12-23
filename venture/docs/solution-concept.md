# Solution concept (step 14)

Date: 23 December 2026

Status: version 1 was drafted before the sessions. Version 2 after the five sessions is at the end.

## The solution in one paragraph

Small independent medical store owners on my road and nearby in Azam Town, Karachi send a photo of a distributor bill on WhatsApp. The service reads the bill and sends back a list of each medicine, batch, expiry and quantity. The owner confirms the list or fixes a line, and the ledger updates, flagging anything that expires within 90 days. This first version tracks expiry only; stockout warnings and the monthly profit close are parked. The interviews do not yet show that owners will send bill photos or pay for this, so the first step is a small prop, not the finished product.

## The one core interaction

**Bill photo → read list → owner confirms or fixes → ledger with 90-day flag.**

The owner sends one distributor bill photo on WhatsApp and gets back the list read from it: medicine, batch, expiry and quantity. The owner confirms the list or corrects a line. The ledger then updates, and every item within 90 days of expiry is flagged.

### Why this is the riskiest interaction

1. **The first step is an unproven habit.** No interview file records an owner photographing a distributor bill and sending it to anyone. I-08 keeps records in a register or texts in their own WhatsApp chat ("whatsapp pr apni hi chat pr text kr deta hon"), not shared bill photos. Daily photo sharing and written photo consent were not asked in the ten interviews, so the interaction starts on a habit none of them showed.
2. **The AI read may be wrong.** The owner's confirmation is the only check before a wrong expiry enters the ledger. The prop therefore includes one deliberately wrong line, to see whether owners really check and correct it or confirm without looking.
3. **The interviews do not show strong pull for the result.** I-09 already keeps an expiry register checked every 3 weeks and a free Excel sheet, and reports a loss of "zyada sy zyada 5K ka"; I-01 returns expired stock to the distributor and gets new stock with "little or no money lost on expiry"; I-02 reports "little loss" and was "not interested"; I-10 "didn't care much" and does not keep track of the loss. I-08 reports an expiry loss of "12 15 hazar ka" and that "distributor ly lyta hy kuch meds kuch nahi leta", but pays nothing monthly and never tried software.
4. **The channel is not yet a buying signal.** The only payments in the ten interviews came from warm intros: I-04 paid Rs 500 and I-06 paid Rs 600, both with "Details not recorded". No stranger paid; I-03, I-05 and I-07 gave conditional interest only.

If owners will not send a bill photo, or will not check and correct the read list, the rest of the product does not matter. That is why this is the one interaction the prop tests first.

## What the prop leaves out on purpose

The prop is one web page styled like a WhatsApp chat, using synthetic data only. It leaves out:

- real WhatsApp
- real AI reading
- sign-in
- a database
- stockout warnings
- monthly profit close
- reminders
- payments

The "sent" bill is a fixed synthetic bill photo and the ledger updates only in the page for the session; it is not saved. No real register, bill or customer data is used.

## What the prop must prove

From what people do in the sessions:

- The owner can complete the whole loop unaided on one synthetic bill: send the bill photo, see the read list (medicine, batch, expiry, quantity), confirm or fix a line, see the updated ledger, and see the 90-day flag.
- The owner understands what the 90-day flag means and what they would do next, without a pitch or explanation.
- Confirmation is real, not a tap-through: whether they read the lines, catch the deliberately wrong line, or accept everything blindly; where they hesitate, make errors, or try something the prop does not support.
- Only that the interaction is understandable and usable in a session. It does not prove that owners want it, will repeat it, or will pay.

## What the prop must not promise

- A real WhatsApp connection, live bill uploads, real AI or OCR accuracy, or that any real distributor bill will be parsed correctly. The prop uses synthetic data and a simulated ledger.
- Sign-in, a database, persistent records, multi-user sync, deployment, or MVP architecture. No real register, bill or customer data is used.
- Stockout warnings or monthly profit close, which are parked. No claim of pharmacy-law compliance or audit-grade records.
- Money saved, recovery of any quoted loss such as I-08's "12 15 hazar ka", or validation of the Rs 1,500 per shop per month price in `first-price.md` (guessed). A flag does not prevent every expiry loss or replace distributor returns.
- Extra screens or features beyond this one interaction, such as reports, reminder schedules, analytics or exports.

## Sources

- `venture/docs/problem.md` (step 12 update and the narrowed stock and expiry scope)
- `venture/evidence/interviews/INT-01.md` to `INT-10.md`, `synthesis-1.md` and `synthesis-2.md`
- `venture/docs/first-price.md`
- `venture/docs/decision-log.md` (22 December 2026 entries, including the step 14 core interaction row)

## Version 2 after the five sessions

Date: 23 December 2026

Sources: `venture/evidence/prototype-sessions.md` and `step-14-the-prototype-as-a-prop/NOTES.md`.

- Version 1 stays expiry only: bill photo → read list → owner confirms or fixes → ledger with 90-day flag.
- 3 of 5 owners caught the wrong expiry line (P-02, P-03, P-05); 2 missed it (P-01, P-04).
- 4 of 5 owners asked about messy handwritten bills (P-01, P-02, P-04, P-05). Reading messy, dirty handwritten bills is now the riskiest assumption to test.
- P-03 asked for a custom reminder earlier than 90 days. The 90-day flag stays in version 1; a custom reminder lead time is a later request from P-03.
- The confirm step split owners: P-04 sees no point if he has to oversee again; P-05 values the check as governance.
- Stockout warnings and the monthly profit close stay parked.
