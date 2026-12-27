Done when: every fix-now item in my debt plan has a test that failed first, all tests pass, and GitHub stops a merge to main when a check fails.

Route: my AI co-founder wrote the audit, the plan, the fixes and the tests. I chose what to fix first.
Hours: ____

# Step 28 notes: Pay Down the Debt

**Order.** This step comes after step 27's launch decision. I have not made that decision: the pilot starts on 4 January 2027. I did step 28 first because two security findings had to be fixed before a real bill goes in.

## What I did

- **Audit:** 21 findings with file, line and evidence, in `venture/product/docs/debt-audit.md`. The load is counted from the code. No load test was run and no customer exists yet.
- **Plan:** fix now, fix in parallel, or keep, over three sprints, in `venture/product/docs/debt-plan.md`.
- **Security findings 13 and 14:** an approval is now saved whole or not at all, and an approved bill always reaches the stock list, once.
- **Also in sprint 1:** time limits on calls to Google and Meta, a chat that sleeps when it has nothing to do, tests that refuse the live database, and checks on GitHub.
- **Not deployed.** The live app still runs the version from step 25.

## Findings I rejected

None so far. I have not argued against any finding yet.

## My main decision

Fix security findings 13 and 14 first: an approval that was only half saved, and an approved bill that never reached the stock list. Both had to be fixed before a real bill goes in. I parked step 49 to do this.

## Evidence

- The new tests ran on the old code first: 9 failed for findings 13, 14 and the alarm, and 3 for the time limits. All pass now.
- All tests on a clean copy: 391 passed, 55 skipped. The skipped ones need a database.
- On Neon's `test` branch: 87 of 87.
- Screen tests in a real browser: 13 of 13.
- The checks on GitHub: passed on their first run, on 27 December 2026, on commit `66ecba8`. They don't block a merge yet.
- During step 33, one of this step's tests failed now and then on a busy computer. The test used a made-up time in the past, so the alarm rang before the test looked. I corrected the test, not the product. It then passed 12 times out of 12.

**Tenant isolation:** the cross-tenant suite has its own line in the GitHub checks. It also passes on real Neon, where the GitHub checks do not go, because they have no key.

## Gilsdorf round 1

| Part | Grade | Evidence |
| --- | --- | --- |
| Audit | 7/10 | Every finding has a line and evidence, but nothing was measured under load |
| Fixes 13 and 14 | 9/10 | Every write was lost once, in turn, in a test, and Postgres took a half-saved decision back. Not live yet |
| Plan | 7/10 | Each kept debt has a date and an event that makes it urgent. Not yet argued through |
| GitHub checks | 6/10 | Each step passes on a clean copy, and all of them passed on GitHub. They don't block a merge yet |

## Still open

- **My "Done when" is not fully met:** GitHub runs the checks, but it doesn't stop a merge yet.
- Deploy, after my yes. Then tick 13 and 14 in the security list.
- Block merges to main in my fork's settings.
- The database tests are not in the GitHub checks. I run them by hand before a deploy.

## Practice

Practice: 10 of 10 (1 D, 2 B C, 3 A, 4 D, 5 A, 6 C, 7 B, 8 A, 9 D, 10 B)
Missed: none

## What I would do differently

(Draft, to rewrite in my own words: I would set up the checks on GitHub in step 18, before there was so much code to check.)

## Reflection

(Draft, to rewrite in my own words)

- What I learned: code can pass its tests and still lose half of an approval when the connection drops.
- What was hard, and how I got past it: choosing what to leave alone. A date and a reason for each kept debt made it easier.
- What I will learn next on my own: how to make GitHub block a merge when a check fails.
