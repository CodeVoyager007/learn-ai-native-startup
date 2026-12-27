Done when: every buyer question has an honest answer tied to evidence or marked as a gap, and the access log works on real Neon.

Route: my AI co-founder built the access log, checks and documents. I read the buyer answers and chose the framework and photo rule.
Hours: about 1

# Step 33 notes: Security and Compliance as Product

**Order.** Steps 29 to 32 are not done. So the privacy filter (step 31) and full deletion (step 30) are marked as gaps, never claimed.

**No customer yet.** Everything here was tested with made-up shops. The parts that need a real shop are waiting for pilot P-03 from Jan 4.

## What I did

- **Access log:** sign-ins, invitations, role changes, people removed, phones linked, AI apps connected. The database writes it itself, so a change made by hand is written down too. Nobody can change or delete a line through the app.
- **"Who did what" for the owner:** the access log, beside the approvals and stock reads that the ledger already records. Those are not copied.
- **Monthly access check:** the owner sees who has which role and confirms it. If the list changed meanwhile, the app asks them to look again.
- **Daily clean-up:** deletes sign-ins, invitations, codes and network addresses that have run out.
- **Documents:** the security page, the companies that handle our data, how long we keep it, and 24 security questions with evidence or "gap", in `venture/docs/security/`.
- **Deploy checklist:** one new line, so these pages are checked before each release.
- **Not deployed.** The new tables exist only on Neon's `test` branch.

## What I did not build

- **A log of exports, deletions and administrator actions.** The app has no export, no delete button and no administrator screen. When step 30 builds deletion, it must write to this log.
- **A message to the owner each month.** We have no email service. The owner sees the check when they open the app.
- **Automatic deletion of bill photos and chats.** Step 30.

## My main decision: which framework

Pakistan's draft data protection bill. It is a draft, not law yet. I weighed it against GDPR and SOC 2. The mapping is in `venture/docs/security/framework-review.md`: 4 met, 12 part, 6 gaps, and 1 that can't be done yet.

I also kept the rule for bill photos: the pilot, and up to 30 days after it.

## Buyer role-play

Not done yet.

## Evidence

- All tests that need no key: 408 passed, run in three parts
- On Neon's `test` branch: 93 passed, none failed
- Screen tests in a real browser: 13 of 13. The production build works.
- The tests of the log on real Neon check who did each thing, that the other shop sees none of it, and that even the database's own account gets an error when it tries to change a line.

**Tenant isolation:** an owner sees only their own shop's log and access check. Reviewers and viewers are refused. Tested in the app with two made-up shops, and on real Neon. The cross-tenant suite still passes.

## Gilsdorf round 1

| Part | Grade | Evidence |
| --- | --- | --- |
| Access log | 8/10 | Written by the database, tested on real Neon. The account that owns the database could still switch the rule off |
| Access check | 6/10 | Refuses an old list. No message is sent, and no real owner has seen it |
| Clean-up | 6/10 | Covers sign-in data. Photos and chats are still deleted by hand |
| Questionnaire | 8/10 | 6 gaps and a plain "no" are written down |
| Framework review | 7/10 | Every section points to a file or a gap. The text is from 2023, and no lawyer has read it |

## Practice

Practice: ____
Missed: ____

## What I would do differently

I would write the security page before building, so the gaps show up early.

## Reflection

- What I learned: saying "no" or "gap" honestly is better than a fake "yes", because buyers check.
- What was hard, and how I got past it: picking a framework when no shop has asked for one yet.
- What I will learn next on my own: how two-step sign-in can work for shop owners who only use WhatsApp.
