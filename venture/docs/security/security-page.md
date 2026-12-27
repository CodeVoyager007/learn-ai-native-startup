# Security at Expiry Tracking

**Draft, 27 December 2026. Not published.** It describes the code as it is now. Points marked "not live yet" wait for a deploy. We hold no security certificate, and no outside expert has checked us.

## Your shop's data stays apart

- Every person belongs to one shop, and the app works out the shop from the sign-in. Nobody can type or ask for another shop.
- The database refuses to show one shop's rows to another.
- We test this with two made-up shops on every change.

## Who can do what

| | Owner | Reviewer | Viewer |
| --- | --- | --- | --- |
| See expiring stock, send a bill | Yes | Yes | Yes |
| Approve a bill or a return | Yes | Only what someone else sent | No |
| Invite, remove or change people | Yes | No | No |
| See who did what | Yes | No | No |

- Nothing enters your stock list until a person approves it on our own signed page. A "yes" in a chat never approves anything.
- The owner can see who signed in, who changed access, and who approved what. *Not live yet.*
- Each month the owner is asked to check who has access. *Not live yet.*

## How it is protected

- Everything travels over https. Plain http is refused.
- Passwords are stored in a form nobody can read back. After five wrong tries in a minute, you have to wait.
- Approval links work once, for one person, for 24 hours.
- You can sign out your other devices if you lose a phone.

## Where it is kept, and for how long

- The database is in Singapore. `subprocessors.md` lists every company that handles your data.
- `retention.md` says how long we keep each kind of data.
- Ask us to delete your data at any time. We do it within 14 days and confirm it in writing. Cloudflare's own recovery history of the chats can last up to 30 days. We keep only a bare record of approvals and dates, for 6 months.

## Who sees a bill

- **You and the people you invite** to your shop.
- **The founder of Expiry Tracking,** to check a reading or fix a problem.
- **WhatsApp (Meta)** carries the photo.
- **Cloudflare** stores it.
- **Neon,** our database company, stores what was read from it, not the photo.
- **Google (Gemini)** reads it and helps answer your messages.

Nobody else: not your distributor, not the tax office, not another shop. If you connect Claude or ChatGPT yourself, that company sees what you ask it to read.

**About Google.** We use the free plan today, with made-up bills only. On that plan people at Google may read what is sent, and Google may use it to improve its products. **We will not take a real bill until we are on the paid plan.** There, Google says it doesn't use the bill to improve its products. It still keeps logs for a limited time, to check for misuse.

**A salesman's name or number on a bill goes to Google with the photo.** We can't remove it from a picture. Please cover a number when that is easy. From typed messages we take out phone and bank account numbers, emails and CNICs with dashes before the AI sees them. **We can't take out a person's name yet.**

## What we don't have yet

- A second step at sign-in, such as a code on your phone
- A password reset, or a check that your email is yours
- A filter that hides personal details before the AI reads a bill
- A tested way to bring the database back after a disaster. Today we can go back 6 hours at most
- An alert that tells us when someone breaks in
- An outside security test

## Report a problem

Write to the founder on WhatsApp, on the number you use for the pilot. If something goes wrong with your data, we tell you as soon as we know.
