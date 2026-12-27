Done when (draft, to rewrite): two pilot shops have signed a contract of success and use the live app, and three changes are logged with what happened.

Route: my AI co-founder prepared the documents and tools, I checked them
Hours: about 1

# Step 26 notes: First Users

**This step is not finished. No real shop uses the product yet.** Every customer part waits for pilot P-03 from Jan 4.

## What is ready

- **Deploy checklist** in `venture/product/docs/deploy.md`: before, deploy, after and going back. It also lists what waits to go live.
- **Staging** is set up as a second Worker with its own storage, queue and keys, and its build passes. It is not deployed: it needs my new Neon branch.
- **Contract of success:** a one-page template, and a page of what is known and still open with P-03.
- **Onboarding:** each step from the first visit to the first finished bill, with who does it and when it is done.
- **Feedback table:** each item has a shop, a kind, the job's ID and a short note. It refuses emails, links and phone numbers. It can't spot a name, so I leave names out.
- **Pilot folder** in `venture/evidence/pilots/`: a log for my own time, reminders and payments, and an empty iteration log.

## What waits

| Part | Waits for |
| --- | --- |
| P-03's signed contract and written data permission | waiting for pilot P-03 from Jan 4 |
| First visit, first real bill | waiting for pilot P-03 from Jan 4 |
| Weekly notes and three cycles | waiting for pilot P-03 from Jan 4 |
| A second pilot shop. The step asks for two | Me: no second shop has agreed |
| Old stock: how it comes in | Me, after P-03 says what records they keep |
| Staging | Me: the Neon branch and five secrets |
| The cross-tenant check on the live app with two real shops | Both shops, using test users |

## My main decision

Staging gets its own Neon branch, because the database tests empty the `test` branch. It is in the decision log.

Still to decide: how old stock comes in. The three ways are in `venture/docs/onboarding.md`.

## Evidence

- All tests without a key: 403 passed. The 56 skipped ones need a database.
- Database tests on Neon's `test` branch: all 88 passed, over two runs. In the first, the connection to Neon dropped and 20 timed out. Both files with a timeout were run again, and all 23 tests in them passed.
- Production: https://expiry-tracking.ayeshamughal2162d.workers.dev (step 25's version). Staging has no address yet.
- The live weekly report on 27 December 2026, without the demo shop: 0 shops, 0 bills, 0 jobs.

**Tenant isolation:** the feedback table is under forced row-level security. On real Neon, a shop saw only its own feedback, a row for another shop was refused, and so was changing or deleting one. The check with two real shops waits.

## Gilsdorf round 1, for the preparation only

| Part | Grade | Evidence |
| --- | --- | --- |
| Deploy and staging | 6/10 | Clear steps and a way back, but staging has never run |
| Contract and onboarding | 7/10 | Each step has a "done when". No owner has read them |
| Feedback table | 8/10 | Tested on real Neon. Not in the live database yet |
| The pilot itself | Not graded | It has not started |

## Practice

Practice: 11 of 11 (1 C, 2 B D, 3 A, 4 D, 5 A, 6 B, 7 C, 8 D, 9 A, 10 C, 11 C)
Missed: none

## What I would do differently

Draft, to rewrite in my own words:

- I would look for the second shop in December, not wait until the pilot was close.
- I would ask P-03 how many bills they get, and where they write expiry dates, before setting targets.

## Reflection

Draft, to rewrite in my own words:

- What I learned: a pilot needs a written promise and a date, not only a shop that says yes.
- What was hard, and how I got past it: a lot had to be ready before any customer could start. I wrote down what I can finish now and what must wait.
- What I will learn next on my own: how to listen to an owner without explaining the product to them.
