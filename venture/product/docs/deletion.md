# Deleting a shop

Step 30, 27 December 2026. Built and tested with made-up shops. **Not live yet**, so today a deletion is still by hand.

## How a shop asks

On WhatsApp or in writing. The founder checks that the person is the shop's owner before starting.

**We promise 14 days.** Start the job within 7 days, because our daily copies, once we make them, last 7 days more.

## How the founder does it

It is a job on Cloudflare called `shop-deletion`. A script on a laptop could not reach the chats. It has no web address: only someone signed in to our Cloudflare account can start it. **It can't be undone.**

1. Find the shop's ID. Tell the shop in writing that this is its reference.
2. Ask your AI to start the job `shop-deletion` with `{"companyId":"<id>","confirm":"delete <id>"}`, and check the ID twice.
3. Read the answer: it lists how much was deleted from each store, and what could not be.
4. Tell the shop in writing: what was deleted, what stays, and until when.
5. Delete the chat on the pilot phone.

## What the job does

1. Closes the shop, so nobody can use it.
2. Stops its monthly runs.
3. Empties each person's chat, with the bill photos, their half-finished checks, and the inbox of each linked phone.
4. Deletes every database row of the shop at once, and the sign-in accounts of its people. A person who now works at another shop keeps their account.
5. Checks every store again. If anything is left, it tries again, and says so if it can't finish.

A crash in the middle is safe: the job goes on from the last finished step.

## What stays, and for how long

| What | How long | Why |
| --- | --- | --- |
| A bare record: "bill" or "return", "approved" or "rejected", and when | 6 months | The founder's choice: a shop may need it in a return dispute |
| The deletion record: the shop's random ID, the date, and counts by store | 6 months | The proof |
| Chats and photos in Cloudflare's own recovery history | Up to 30 days | We can't shorten it |
| Saved steps of a monthly run | Up to 3 days | The same |
| Logs: IDs, times and results | 7 days | The same |
| Neon's own history | Up to 6 hours | The same |
| Our daily copies, once we make them | 7 days | They run out by themselves |
| What Google, WhatsApp, Claude or ChatGPT keep | Their own rules | They are not ours to delete |
| The chat on each person's phone | Until they delete it | The same |

**The bare record is weak evidence on its own.** It shows that a bill or a return was approved at a time, not which one or by whom. That is the price of keeping no private details.

## What it does not do yet

- **One person or one chat only.** The job deletes a whole shop. If one person asks, we can't do it yet, not even by hand: nothing can find or delete one photo. Due before 4 January 2027.
- **Photos on a schedule.** During the pilot, photos stay in the chat until the shop is deleted.
- **A person who left before the shop did:** their account goes with the shop, unless they work at another one. Until then it stays.
- **Records that a law makes us keep.** We know of none for us. A lawyer should confirm it.

## The case files

The case files and the door's records can't be changed line by line, by anyone in the app. When a shop leaves, they are deleted as a whole, not rewritten, and the deletion record takes their place.
