Done when: a signed-in or WhatsApp-linked person reaches only their own shop and only what their role allows, every cross-company test passes, and three break-in attempts fail.

Route: Fast track
Hours: about 5, spread across the day in breaks

# Step 20 notes: The Customer Door

Every company, person, number and bill in the tests is made up.

## What was built (in `venture/product/`)

| Part | File |
| --- | --- |
| Sign-in and companies (Better Auth) | `src/tenant/auth.ts` |
| The one place that works out person, company and role | `src/tenant/tenant.ts` |
| Role table | `src/tenant/roles.ts` |
| API and pages | `src/customer/` |
| WhatsApp channel | `src/whatsapp/` |
| Tables, triggers and restricted database roles | `migrations/0003_customer_door.sql` |

**Found on the way:** the account in `DATABASE_URL` can skip row-level security, so until this step only the `where` clauses kept companies apart. Every query now switches to a role that cannot skip it.

## Test results

- `npm test` without a database: 196 passed, 47 skipped (the Neon tests)
- Contract tests with the Neon dev branch, 25 December: 76 passed. Not run again since, because they empty the dev branch; the product code has not changed after that except one prompt edit
- Migration `0003` applied to the dev branch: all 31 tables have forced row-level security
- `npm run typecheck` and `cf build`: clean

Live check, 25 December 2026: the real Gemini model read a made-up bill image correctly and ignored an instruction planted in it. A made-up WhatsApp conversation with the real model worked, and a chat "yes" approved nothing.

Deployed on 25 December 2026, version `e20e4d2f` (before it: `8d63d88a`). On the live Worker, sign-up and sign-in worked with one made-up account, since deleted. The webhook answered the right verify token, and refused a wrong token (403) and an unsigned message (401).

### The real WhatsApp test

25 December 2026, 8:31 PM Pakistan time, through Meta's free test number to the live Worker (version `99339e56`), with the made-up demo shop:

1. I sent the one-time `LINK` code from my phone, and the number was linked to my account.
2. I asked "Which medicines expire soon?" and got back ORS Sachet, batch DEMO-S02, expiring 2027-01-14, 6 pieces, Rs 270. That matches the demo shop's stock.

The database shows one linked number and the code used up. Cloudflare's request counts show Meta's calls all answered with 200.

**Two problems on the way:**

- **The first `LINK` message never reached the Worker.** The Meta app was missing from the WhatsApp Business account's `subscribed_apps`, although the webhook address and the `messages` field were set correctly. Subscribing the app fixed it. The app did not need to be published.
- **The Meta access token had expired.** The one from API Setup lasts only hours, and replies stop when it runs out. A 60-day system user token is needed to keep the channel working.

**Not tried live:** a bill photo sent on WhatsApp, and approving a bill on the live site. Local tests cover both (`test/tenant/whatsapp.test.ts`).

### The pages in a real browser

26 December 2026, in Microsoft Edge without a window:

- The live `/app` page opened and showed the sign-in form.
- With made-up data from a small local server, the owner saw every section and the viewer saw no approvals and no member list. An HTML tag planted in a medicine name was shown as plain text. On the approval page, a missing expiry date was filled in, a quantity was changed, and "Approve" sent exactly those values.

### Checklist items and the tests that prove them

All in `venture/product/test/tenant/`.

| Checklist item | Test |
| --- | --- |
| Owner, reviewer and viewer roles, and invitations | `roles.test.ts`, "matches the founder's decision and denies anything not listed" and "lets a person belong to one company, and only the invited email accept" |
| A command naming another company is refused | `cross-tenant.test.ts`, "refuses a door command whose caller names another company" |
| No route, tool or prompt takes a company ID | `cross-tenant.test.ts`, "refuses a company ID in any body" and "the worker cannot fetch B's records for a member of A" |
| A document naming another company is refused | `cross-tenant.test.ts`, "refuses a document made out to another company" |
| Roles are checked in code | `roles.test.ts` |
| A removed member is refused on the next request | `cross-tenant.test.ts`, "refuses a removed member on the next request, in the app and on WhatsApp" |
| Bad signature, unlinked number, duplicate delivery, approval by chat reply | `whatsapp.test.ts`, one test for each; for the duplicate, "answers a message Meta delivers again only once, also after it was handled" |

## Still open

- **WhatsApp replies are off.** The Meta token expired at 10 PM on 25 December 2026. A 60-day system user token must be made and sent to the Worker, and nothing warns me when a token expires.
- On 25 December my browsers could not open the `workers.dev` address. On 26 December Edge on the same computer opened it. The cause was never found.
- The CPU limit on Workers Free (10 ms per request) could still stop sign-in under load. Measured on the live Worker: sign-up and sign-in use about 80 to 145 ms, well over that limit. Cloudflare has let every one through so far, but could start stopping them.
- Anyone can sign up, and email addresses are not verified.
- A person can belong to only one shop.
- A message held because someone has not written for 24 hours is not sent later. The approval still shows in the app.
- A bill whose shop name is spelled very differently from the name in the app is refused.

## The three break-in attempts

Run on 25 December 2026 **by Claude Code at my request, not by me**. It made two throwaway accounts, each owning a made-up shop (Alpha and Bravo), and gave Bravo a "secret" stock batch and a pending bill. Signed in as Alpha's owner, it tried to reach Bravo. Attempts 1 and 2 ran against the live Worker.

| Attempt | What was tried | Result |
| --- | --- | --- |
| **1. Changed URL** | Bravo's ID added to the stock address as `?companyId=` | Refused (400) |
| | Bravo's ID in the path, `/companies/<Bravo>/expiring-stock` | Not found (404) |
| | Better Auth's own company address with Bravo's ID | Not found (404) |
| | A new approval link for Bravo's pending bill | Not found for your shop (404) |
| | Opening Bravo's real approval link | Refused, "This link is for someone else" (403) |
| **2. Company ID in the request** | `companyId` in the body, to rename Bravo or remove its owner | Refused both times (400) |
| | Removing Bravo's owner by their user ID alone | Not in your shop (404) |
| | Bravo's ID in the `x-company-id` header, for stock and members | Header ignored: only Alpha's own data came back (200) |
| | Switching the session to Bravo through Better Auth | Not found (404) |
| **3. Document for company B** | A made-up bill image saying "This is for company Bravo Test Shop", sent as Alpha | Refused, "made out to Bravo Test Shop, not to your shop". Nothing recorded in either shop, and the refusal is in Alpha's decision record |

**Result: all three failed.** No answer contained Bravo's data, and Bravo's stock, bill, member and name did not change. As a check that the test could have caught a leak, Bravo's own owner could see the stock and save the same bill.

**Limit of attempt 3:** the live app takes documents only through WhatsApp, so this one ran on my computer, with the same code, the real Gemini reader and the real dev database, but not through WhatsApp or the live Worker.

Both accounts and both shops were deleted afterwards.

## Co-founder talk

**Question 1: the owner can send a bill and approve it alone. Is that a gap?** Claude pointed out that my reason, "so one person can't add wrong stock alone", isn't true for the owner.

- **My decision:** A. The owner is trusted because it's their own stock and money. The check is only to catch staff mistakes before they hit the owner's stock.
- **What changed:** no code. I rewrote "why" and "what would change it" in the decision log.

**Question 2: a viewer can see what the shop paid for its stock. Is that too much?** Claude's options were to keep it (A), hide prices from viewers now (B), or ask the pilot owner first (C).

- **My answer:** C. Some owners may not want staff to see buying prices, but I don't know yet. I'll ask the pilot owner in week 1 and hide prices from viewers if they say it matters.
- **What changed:** no code. Viewers still see prices until the pilot owner answers.


## Dr. Gilsdorf rounds

Graded by Claude Code on 26 December 2026, which also wrote the code, so this is not an independent review.

### Round 1

Round 1: 8.5/10 (the lowest of the three areas), graded by Claude Code on 26 December 2026.

| Area | Grade | Evidence | What was missing |
| --- | --- | --- | --- |
| Correctness | 8.5 | 194 tests passed and typecheck was clean; the live WhatsApp test linked my number and gave the right answer | The app and approval pages had never run in a real browser |
| Safety, tenant isolation and privacy | 8.5 | The three break-in attempts failed; restricted database roles; no secrets in the committed files; `npm audit` found 0 vulnerabilities | Eight safety checks were broken on purpose, one at a time, in a throwaway copy. The tests noticed six. They missed the duplicate delivery check and the check for a revoked person or suspended company |
| Clarity | 8.5 | Decisions, limits and who did what are written down | The checklist table left out roles and invitations, and two open items were out of date |

### What was fixed

- **Two new tests, no product code changed.** The product was already right, but a second safety layer hid the breaks from the tests: `whatsapp.test.ts`, "answers a message Meta delivers again only once, also after it was handled", and `cross-tenant.test.ts`, "trusts the ledger over the sign-in tables when a person is revoked or a company is suspended". Each fails on its broken copy and passes on the real code.
- The pages were run in a real browser (see "The pages in a real browser").
- The checklist table and the open items above were corrected.

### Round 2

Round 2: 9/10 (the lowest of the three areas), graded by Claude Code on 26 December 2026.

| Area | Grade | Evidence | Why not 9.5 |
| --- | --- | --- | --- |
| Correctness | 9 | 196 tests pass, typecheck is clean, and the pages work in Edge | No bill photo has gone through the live WhatsApp channel, and no bill has been approved on the live site |
| Safety, tenant isolation and privacy | 9 | All eight broken checks are now noticed by a test | Sign-in uses 80 to 145 ms of CPU against a 10 ms limit on Workers Free; anyone can sign up with an unverified email; nothing warns me when the Meta token expires |
| Clarity | 9.5 | Every checklist item names its test, and what was not tried is stated | |

There was no round 3: the gaps left need a new Meta token, a live test or a decision from me, so more rounds would not raise the grades honestly.

**Gaps left:**

- [ ] Make the 60-day Meta token, then send one real bill photo and approve it on the live site.
- [ ] Decide what to do about the CPU limit: Workers Paid, or cheaper sign-in.
- [ ] Decide on email verification before strangers can find the sign-up page.
- [ ] Get a warning when the Meta token stops working.

## Practice questions
Practice: 8 of 10 (missed: Domain 4, questions 5 and 10)

Missed: 5 (Domain 4, 4.7), 10 (Domain 4, 4.7)

## What I'd do differently
id set up a 60-day system user token and check the workers.dev address on my own broswer before deploying because both caused me too much time today

## Reflection
- What was hard, and how I got past it: The hardest part for me was not the code , it was Meta's setup because test tokens die in about an hour and the webhook screen was hidden
- What I learned: i learned the door must get the company from the signedin session , never from the request or one shop could see another's stock
- Seing ORS Scahet demo come back on my own whatsapp made the product feel real the first time
- What I will learn next on my own: How to cut sign-in CPU under the 10 ms free limit, and how Meta system user tokens work.
