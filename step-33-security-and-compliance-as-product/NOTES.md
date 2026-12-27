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

**Rule for real bills:** no real bill goes through Google until the paid Gemini plan is on, with no exception. My reason: the free plan lets Google's reviewers read what is sent, and a shop's yes can't cover a salesman named on the bill.

## Buyer role-play

My AI played a shop owner with two branches. It asked three questions.

1. **Who can see my bill, and can Google use it?** I was honest about the free plan. I left out that Google's people may read a bill, and I didn't name WhatsApp and Cloudflare. I first allowed a shop's written yes instead of the paid plan. After the challenge I chose the paid plan only.
2. **A worker left after a fight. How fast is he out, and what did he do?** The lockout part was right: at once, everywhere. The log part was not. Checking my answer showed two bugs: a removed person lost their name in the log, and an approval didn't say which bill it was. Both are fixed. Photos already on his phone stay there.
3. **Someone steals or deletes my data. What then?** I said there is no full plan yet, and promised the same day if possible, 72 hours at most. I didn't say how I would find out: today nothing alerts me. I said the backup window is short, but not how short. It is 6 hours, so data deleted at night could be gone by morning.

**The gaps, by the deals each could cost.** No buyer has told us this, so it is a guess. My AI suggested the order and I agreed.

| Rank | Gap | Small shop | Chain |
| --- | --- | --- | --- |
| 1 | Google's free plan | Might walk away | Would walk away |
| 2 | Only a 6-hour backup, never tested | Would hurt after one bad night | Would walk away |
| 3 | No breach plan and no alert | Would accept a promise | Would walk away |
| 4 | A removed worker's name disappears from the log (fixed) | Would lose trust | Would lose trust |
| 5 | No two-step sign-in | Would rarely ask | Would walk away |

**My choices:** the paid Google plan with no exception; a free daily copy of the database, kept for 7 days; one test restore, a breach plan and an alert before 4 January 2027. None of these is built yet. They are in the before-pilot list in `venture/docs/security-review.md`.

## Evidence

- All tests that need no key: 409 passed, run in three parts
- On Neon's `test` branch: 95 passed, none failed. The database connection dropped now and then during the runs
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

(Draft, to rewrite in my own words, after the role-play:

- What I learned: a buyer's simple question can find a bug that all our tests missed.
- What was hard, and how I got past it: I promised things from memory. Checking each promise against the code and the plan's limits showed which ones were not true yet.
- What I will learn next on my own: how to bring a database back from a copy, and how to keep that copy safe.)
