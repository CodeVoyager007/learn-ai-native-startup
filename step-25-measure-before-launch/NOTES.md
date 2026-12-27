Done when: my targets are committed before the pilot starts, every job writes its usage rows with one ID, and the weekly report runs on 50 made-up jobs.

Route: Fast track
Hours: about 2

# Step 25 notes: Measure Before Launch

## What was built

- **Targets first.** `venture/docs/metrics.md` was committed and pushed alone (`aed69f6`), before any product code and before any user.
- **Usage rows.** One row for each call to the AI model, one for a job that calls no model, and one for each decision. The product can add and read rows but never change or delete one.
- **One ID for each job**, through the worker, the monthly Workflow, the connector for Claude and ChatGPT, the logs, and the owner's decision.
- **Weekly report** from those rows only. It writes "2 of 4", and test shops must be named so they never count.
- **Survey** in `venture/docs/sean-ellis-survey.md`. Nobody has been asked yet.
- **Made-up baseline** in `venture/docs/made-up-baseline.md`: 50 invented jobs. It says nothing about real shops.

## My main decision

What counts as a correct bill: no change to any medicine name, expiry, batch or quantity, and 80 percent of bills. "A wrong medicine is a safety risk, not spelling."

I also chose 3 bills in 14 days as activation, Rs 3,000 by 7 February 2027, and when to stop. All are in the decision log.

## What my co-founder challenged

- I chose 3 bills in 7 days. Our price model guesses only 4 bills a month, so I moved it to 14 days.
- I first left the medicine name out of what counts as a correction. I added it.
- I kept Rs 3,000, although I predict they will bargain down.

## Evidence

| Check | Result |
| --- | --- |
| All tests, with made-up data | 337 passed. The screen tests pass too |
| Database tests, on the Neon `test` branch for the first time | 51 of 51: the 50 that were always skipped before, and 1 new one |
| Weekly report on 50 made-up jobs | The same totals as counted by hand |
| Live check, 27 December 2026 (version `3b6b7412`) | One read-only request on the demo shop wrote exactly one row, with the same ID as its log line. Strangers were still refused |
| Live weekly report, demo shop left out | 0 jobs, and "too early" everywhere, which is right |
| Cost of this step | Rs 0 |

**Tenant isolation:** the usage table is under forced row-level security. On real Neon, a shop saw only its own rows, a row for another shop was refused, and so was changing or deleting one.

## Gilsdorf round 1

| Part | Grade | Evidence |
| --- | --- | --- |
| Targets | 8/10 | Written before any user, each with a false positive. How often a shop gets bills is still a guess |
| Usage rows | 9/10 | One row per call, also when the call fails, the message comes twice or the database is down |
| Report | 8/10 | Right on made-up jobs. No real job has been counted yet |
| Survey | 7/10 | Ready, but no shop owner has read it |

## Still open

- P-03's answer on how many bills they get: to ask this week, and write here.
- A row from the connector or the monthly run is lost if the database fails at that moment. The log shows it. The WhatsApp worker keeps its rows and tries again.
- Review minutes are rough: from opening the page to deciding, at most an hour.
- Costs on Google's paid plan use the price list that came with our software. I have not checked them on Google's own page.
- No made-up bill has gone through live WhatsApp in this version: my Meta token is expired. The full path from photo to approval is tested in code only.
- Reminders, money and introductions are written down by hand.

## My predictions, before any data

Written on 27 December 2026.

| Question | My prediction |
| --- | --- |
| First bill approved | 5 January 2027 |
| Bills sent | Week 1: 4. Week 4: 2 |
| Still sending bills on 3 February 2027 | Yes, 60 percent sure |
| Pays for February | "Probably, but I expect them to bargain down to Rs 1,500" |
| Shops introduced | 0 |
| Bills that need no correction | 70 percent |

I expect to miss three targets: revenue (Rs 3,000), referral (1 shop) and bills without correction (80 percent).

## Practice

Practice: 11 of 11 (1 A, 2 C D, 3 B, 4 C, 5 D, 6 B, 7 A, 8 B, 9 D, 10 C, 11 A)

Missed: none

## What I would do differently

Make a test database on day one, not at step 25.

## Reflection

- What I learned: When you only have one shop, percentages don't mean much. I should just write "1 of 1" instead.
- What was hard, and how I got past it: my only database was also the live one, so the 50 DB tests were always skipped. I made a separate Neon test branch and they all passed for the first time.
- What I will learn next on my own: Figuring out how to ask a shop for honest feedback without telling them what to say.
