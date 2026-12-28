# Security questions and answers

27 December 2026. These are questions that buyers' security forms often ask, chosen by us. They are not copied from one official form. **Yes** has evidence in this repo. **Part** and **Gap** say what is missing. Paths start at `venture/product/` unless they begin with `docs/`, which is `venture/docs/`.

| No | Question | Answer | Evidence, or what is missing |
| --- | --- | --- | --- |
| 1 | Can one customer see another's data? | **Yes, it is prevented and tested** | `test/tenant/cross-tenant.test.ts`; row-level security, `test/contract/neon-customer-door.contract.test.ts` |
| 2 | Is access limited by role? | **Yes** | `src/tenant/roles.ts`; `test/tenant/roles.test.ts` |
| 3 | Do you log sign-ins and changes of access? | **Part.** Built and tested, not live | `migrations/0007_access_log.sql`; `test/tenant/access.test.ts` |
| 4 | Can anyone change the log? | **Part.** Not through the app, and the database refuses a change or delete. The account that owns the database could switch that rule off | The contract test, "lets nobody write, change or delete" |
| 5 | How would you know if someone looked at our data? | **Part.** Asking for the expiring list is recorded, with who and when. The founder reading the database directly is **not** recorded | `src/dsor/door.ts`, `listExpiringStock`; gap |
| 6 | Do you review who has access? | **Part.** Monthly, by the owner, in the app. Built, not live. No message is sent: the owner sees it when they open the app | `src/customer/api.ts`, `/access-review` |
| 7 | Is data encrypted on the way? | **Yes** | Plain http is refused: `src/guard.ts`; `test/security-fixes.test.ts`, finding 3 |
| 8 | Is it encrypted where it is stored? | **Gap in our evidence.** Our hosts say they do it. We have not checked it ourselves | `docs/security/subprocessors.md` |
| 9 | How are passwords kept? | **Yes**, hashed by the sign-in library, 10 characters or more | `src/tenant/auth.ts` |
| 10 | Is there two-step sign-in? | **Gap** for customers. For our own accounts, due before 4 January 2027 | `docs/security-review.md`, finding 29 |
| 11 | Where is the data stored? | **Part.** The database is in Singapore. We have not checked where the chat storage sits | `cloudflare.config.ts`; `docs/security/subprocessors.md` |
| 12 | Which AI companies see it, and do they train on it? | **Part. Google, and Cloudflare for the search.** Cloudflare says it keeps nothing and trains on nothing (built, not live). We use the free plan today, with made-up bills only. There, people at Google may read what is sent, and it may be used to improve Google's products. No real bill goes in until we are on the paid plan, where Google says it doesn't use it that way but keeps logs for a limited time to check for misuse. The switch is not done | `docs/security/subprocessors.md` |
| 13 | How long do you keep it? | **Part.** The rule is written. The job that deletes photos and chats with their shop is built, not live | `docs/security/retention.md` |
| 14 | Can you delete everything on request? | **Part.** Yes, by hand, within 14 days. Cloudflare's own recovery history lasts up to 30. The job that does it for every store is built and tested, not live | `venture/product/docs/deletion.md`; `test/cross-tenant/deletion.test.ts` |
| 15 | Can we export our data? | **Gap** | Not built |
| 16 | Do you have backups, and have you tested one? | **Gap** | Neon's free plan can go back [6 hours](https://neon.com/docs/introduction/plans). We have never tested it. A daily copy, kept for 7 days, and a test restore are due before 4 January 2027 |
| 17 | Has an outsider tested your security? | **Gap.** Two reviews by AI, and 15 attacks that we wrote ourselves, all passed | `docs/security-review.md` |
| 18 | Do you check your code before release? | **Yes** | `.github/workflows/product-checks.yml`. It ran on GitHub and passed on 27 December 2026. It doesn't block a change yet |
| 19 | What happens if there is a breach? | **Part.** We promise to tell the shop as soon as we know. There is no written plan and no alert yet; both are due before 4 January 2027. Pakistan's draft bill would ask for 72 hours | `docs/pilot-terms.md` |
| 20 | Do you hold SOC 2 or ISO 27001? | **No** | We make no such claim. We compared the product with Pakistan's draft data protection bill, which is not law yet: `docs/security/framework-review.md` |
| 21 | Can the AI act without us? | **Yes, it is prevented.** It can make drafts only. A person approves on a signed page | `test/security-injection.test.ts`; `evals/redteam/` |
| 22 | Is personal data hidden before the AI sees it? | **Part.** In typed text, phone and bank account numbers, emails and CNICs are taken out. **Names are not:** our rules found 0 of 51 in a made-up test. A photo goes whole | `venture/product/docs/privacy-filter-eval.md`; `test/privacy/rules.test.ts` |
| 23 | Do you check your packages for known problems? | **Part.** By hand, on 27 December 2026: none found | `docs/security-review.md` |
| 24 | Who can see our bills? | **Yes, all are named.** In the app: the shop's owner and staff, and on our side the founder only. Outside it: WhatsApp carries the photo, Cloudflare stores it, Google reads it, and Neon stores what was read from it | `docs/security/subprocessors.md`; `docs/privacy-notice.md` |
| 25 | Is there an API, and what can a key do? | **Part.** Built and tested, not live. It only reads the key's own shop. The owner can stop a key at once, and only its hash is kept | `src/customer/public-api.ts`; `test/platform/public-api.test.ts` |

## The count

7 yes, 12 part, 5 gaps, and 1 plain "no". Question 12 counts as a part, and question 24 as a yes.
