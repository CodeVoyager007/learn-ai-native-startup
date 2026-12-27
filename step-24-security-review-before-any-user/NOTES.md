Defence video: will be added before submission (new -v2 tag).

Defence 3: not recorded yet. I will record it together with Defence 2, and add the link here.

Done when: Every problem is either fixed (with a test) or accepted (with my reason and a date). All 15 attacks must pass in real life, and no real bills go in until I choose a Google plan.

Route: Fast track
Hours: about 5

# Step 24 notes: Security Review Before Any User

Every shop, person, bill and number in the tests and the attack run is made up.

## What was done

- **Threat model and 26 findings:** `venture/docs/security-review.md`. I ranked the risks before the review started.
- **Fixed, and live:** findings 1, 3, 4, 5, 6, 7 and 12. Finding 6 is now traced; an AI app can still answer for a person. Finding 11 is fixed in the permission message and the privacy notice.
- **Accepted by me, with a reason and a date:** 2, 8, 10, and 13 to 26. Finding 9 is planned before 4 January 2027.
- **Tests:** `venture/product/test/security-fixes.test.ts`, `security-logs.test.ts` and `security-injection.test.ts`. The tests for each fix failed on the old code first.
- **Attack run:** `venture/product/evals/redteam/`. 15 of 15 passed before the fixes, and 15 of 15 again on the fixed live version. Cost: Rs 0.
- **Second review:** `venture/docs/second-review.md`, by a separate Claude session. It is the same model family as the one that wrote the code, so it is not fully independent. No other company's AI reviewed it, because I don't have paid access to Codex.
- **For pilot shops:** `venture/docs/privacy-notice.md` and `venture/docs/pilot-terms.md`. A lawyer should read both.
- **Packages:** `npm audit` found 0 known problems on 27 December 2026.
- **Full test run before the deploy:** 311 server tests and 13 screen tests passed. 50 database tests were skipped, because they would empty the live database.

## Tenant isolation

The cross-tenant tests from steps 20 and 21 pass. On the live app, a made-up owner was refused another shop's bill and job by their real IDs.

## Still open

- **Defence 3 is not recorded.** The script is ready in `defence-3-script.md`. I will record it later, together with Defence 2.
- **My own pass over the code is not done.** So far only AI sessions have read it.
- **This step is not tagged** until both are done.
- **No person who knows security has reviewed the sign-in, secrets and data code.** I'll ask a GIAIC teacher after the deadline.
- **Which Google plan to use.** No real bill goes in until I decide.
- **Findings 9 and 13 to 28**, before the pilot on 4 January 2027.
- **Finding 29:** two-step sign-in on five accounts, and new secret keys once before the first real bill. I do this myself.
- **The five WhatsApp attacks ran on my computer, not live**, because the WhatsApp token has expired.
- **The 50 database tests** have not been run on this version.

## Dr. Gilsdorf rounds

Graded by Claude Code, which also wrote the code, so this is not an independent review.

Round 1: 7.5/10 (the lowest of the three areas), before the fixes, 27 December 2026.

| Area | Grade | Evidence | What was missing |
| --- | --- | --- | --- |
| Correctness | 7.5 | 280 server tests | A wrong expiry was not marked, and the first attack run lost its connection |
| Safety, tenant isolation and privacy | 7.5 | 15 of 15 attacks | Plain http, no way to sign out a lost phone, and a permission message that wasn't true |
| Clarity | 8 | Each finding names its file | No second review yet |

Round 2: 8/10 (the lowest of the three areas), after the deploy, 27 December 2026.

| Area | Grade | Evidence | What was missing |
| --- | --- | --- | --- |
| Correctness | 8.5 | 311 server tests, 13 screen tests, and each fix checked live | 50 database tests not run |
| Safety, tenant isolation and privacy | 8 | 15 of 15 attacks on the fixed version, and no private data in 24 stored log lines | No person has reviewed it, and 14 of the second review's findings wait until before the pilot |
| Clarity | 8.5 | Every finding from both reviews is fixed with a test, accepted with a reason and a date, or planned | My own pass, the talk and the defence

## My own pass

Not done yet. I will read `src/guard.ts` and `src/customer/http.ts` myself and write here what I found.

## Co-founder talk

My AI played an attacker and asked three questions, each with options.

1. **A thief has my signed-in phone for an hour. They could approve anything waiting.** I chose to ask for the password again before every approval, "because approvals happen only a few times a month, so asking for the password again costs the owner little and stops a thief in that hour. Build before Jan 4." The review found the lost phone (finding 4), but not this hour. Now finding 27.
2. **The bill itself is printed wrong, so our date check sees no problem.** I chose that the owner checks the box, "because only the owner can see the box. The approval page tells them to check the date on the box, not only the bill." The review missed this. The page says only "paper bill" today. Now finding 28.
3. **Someone gets into my Cloudflare or Neon account.** "I'll turn on two-step sign-in for Cloudflare, Neon, Google, GitHub and email, and replace all secret keys once before the first real bill." The review named this risk but never checked those accounts. Now finding 29.

None of these three is built or done yet.

## What I would do differently

Set up a second reviewer tool on day one. I lost time trying four tools that didn't work.

## Practice

Practice: 11 of 11 (1 B, 2 D, 3 C, 4 A, 5 D, 6 A C, 7 B, 8 D, 9 A, 10 C, 11 C)

Missed: none

## Reflection

- What I learned: A date can look right and still be wrong, so the code needs to check it against the printed copy.
- What was hard, and how I got past it: Choosing what to fix now and what to leave for later. I looked at my list and fixed the things that could affect a patient first.
- What I will learn next on my own: Learning how to read the sign-in code on my own.
