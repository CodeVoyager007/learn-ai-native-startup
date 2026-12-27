# Review against Pakistan's draft data protection bill

**The bill is a draft. It is not law yet.** Nobody can comply with it, and we don't claim to. **This is preparation. It is not a certificate or a legal opinion.** A qualified lawyer must check it before we say anything about it to a customer.

27 December 2026. The founder chose this framework that day.

## Which text, and why this one

- **The text:** the [Personal Data Protection Bill, 2023](https://www.moitt.gov.pk/SiteImage/Legislations/Final%20Draft%20Personal%20Data%20Protection%20Bill%20May%202023%20(1).pdf), the ministry's final draft of May 2023, read on 27 December 2026. It is the newest text we found. A later one may exist.
- **The status:** a [2026 legal guide](https://practiceguides.chambers.com/practice-guides/data-protection-privacy-2026/pakistan) says it was not passed. We did not check Parliament's own records.
- **The buyers:** our buyers are small medical shops in Pakistan. In the interviews, "owners asked about data privacy" (`../../evidence/interviews/synthesis-notes.md`). Nobody named a law or a standard.
- **Not chosen:** GDPR (we have no customers in Europe) and SOC 2 (larger companies ask for it, and it needs a paid audit).

## Whose data it is

The bill protects people, not shops (section 2). For us that means:

- **The owner and staff:** name, email, phone number, what they did and when.
- **People named on a bill,** such as a distributor's salesman. They have never heard of us.
- **Not patients.** We ask for no patient data.

**For a lawyer:** for bill data, is the shop the "controller" who decides, and are we the "processor" who works for it? The table below assumes that we carry the full duties.

## The mapping

**Met** means the code or a document does it today. **Part** says what is missing. Paths start at `venture/product/` unless they begin with `docs/`, which is `venture/docs/`.

| Section | What it would ask | Where we stand | Evidence, or the gap |
| --- | --- | --- | --- |
| 5(2) | Collect only what we need, for a stated purpose | **Met** | `docs/privacy-notice.md`, "What we collect, and why" |
| 5(3) | Register with the Commission | **Can't be done yet** | The Commission would be set up by this law |
| 6(1) to 6(3) | Consent, and proof of it | **Part** | The request is written: `docs/data-permission.md`, section 5. No reply yet: waiting for pilot P-03 from Jan 4. **Gap:** staff who join are not asked in the app, and a salesman on a bill is never asked |
| 6(4), 23 | Consent can be withdrawn, and then we stop | **Part** | `docs/pilot-terms.md`, "Ending it". We would stop by hand |
| 7(1) | A written notice: what, why, how long, where it goes, and their rights | **Part** | `docs/privacy-notice.md`. **Gap:** it doesn't say which details a person must give and what happens if they don't |
| 7(3) | The notice in English or Urdu, as the person chooses | **Gap** | The notice is in English only. Only the permission request is in Roman Urdu |
| 8 | No use for another purpose without consent | **Gap** | On Google's free plan, what we send may be used to improve Google's products. No real bill goes in until the paid plan is on: `docs/security/subprocessors.md` |
| 9(2) | Practical protection for stored data, and care over who can reach it | **Part** | One shop can't see another: `migrations/0001_native_neon_ledger.sql` and `test/tenant/cross-tenant.test.ts`. Roles: `src/tenant/roles.ts`. Access log: `migrations/0007_access_log.sql` (not live). **Gap:** two-step sign-in on our own accounts |
| 9(2)(d) | Safe transfer | **Met** | Only https is accepted: `src/guard.ts:37` |
| 9(3) | Make sure the companies we use protect the data too | **Part** | Their terms are linked in `docs/security/subprocessors.md`. Nobody qualified has read them for us |
| 10 | Keep data no longer than needed, then delete it | **Part** | Rules: `docs/security/retention.md`. Sign-in data: `forget_expired()` in `migrations/0007_access_log.sql:83` (not live). **Gap:** photos and chats are deleted by hand |
| 11 | Keep data accurate | **Met** | A person checks every line before it counts: `src/dsor/door.ts`; `test/dsor-door.test.ts` |
| 12(1) | A record of requests and notices about personal data | **Gap** | No list of "show me" or "delete me" requests |
| 13 | Report a breach within 72 hours where possible, and keep a record | **Gap** | We only promise "as soon as we know": `docs/pilot-terms.md`. No written plan |
| 14 | Children: check age, ask a parent | **Gap** | We don't ask for age. Shop accounts are for work, but nothing stops a person under 18 |
| 15 | Extra care for sensitive data, such as financial information, health records or CNIC numbers | **Part** | We ask for none. A bill photo could still show some, and it goes to Google's paid plan with the photo: the founder's exception, told to the shop (`docs/data-permission.md`) |
| 16, 17 | Show a person their data within 30 days | **Part** | Promised in `docs/privacy-notice.md`. By hand |
| 19, 20 | Correct it within 30 days | **Part** | Promised in the same notice. By hand |
| 26 | Erase it within 14 days | **Part** | We promise 14. The job is built and tested, not live: `docs/deletion.md` in the product folder |
| 28 | A way to complain in writing | **Part** | On WhatsApp: `docs/security/security-page.md`, a draft that is not published |
| 29(1) | Give a person their data in a form a computer can read | **Gap** | No export |
| 29(4) | No serious decision by a machine alone | **Met** | Nothing is recorded until a person approves: `test/security-injection.test.ts` |
| 31, 32 | Data that leaves Pakistan: a country with good protection, or clear consent, or a contract | **Part** | **Everything we keep leaves Pakistan.** The database is in Singapore (`cloudflare.config.ts:17` shows the app beside it). The notice says so. No consent is signed yet, and a lawyer has not judged the countries |

**The count:** 4 met, 12 part, 6 gaps, and 1 that can't be done yet.

## What to fix, in order

| Order | Fix | Sections | When |
| --- | --- | --- | --- |
| 1 | Switch to Google's paid plan, so bills are not used to improve its products. No exception | 8, 31 | Founder, before 4 January 2027 |
| 2 | Get P-03's written permission. It must say clearly that the data leaves Pakistan | 6, 31 | Before the first real bill |
| 3 | Two-step sign-in on our own accounts, and new keys | 9 | Before 4 January 2027 |
| 4 | Put the access log and daily clean-up live | 9, 10 | The next deploy, after a yes |
| 5 | A one-page breach plan with the 72 hours in it | 13 | Before the first real bill |
| 6 | The notice in Urdu, with what is required and what is optional | 7 | Before a second shop |
| 7 | Delete a whole shop from every store, and on a schedule | 10, 26 | Step 30 |
| 8 | Hide personal details before the AI reads a bill | 6, 15 | Step 31 |
| 9 | A list of requests, and an export | 12, 16, 29 | Before the first paid shop |
| 10 | A lawyer reads this page, the notice and the terms | All | Before any real shop's data arrives, as the notice says |

## When to look again

If the bill is passed or its text changes, if a buyer names another framework, or before we take a customer outside Pakistan.
