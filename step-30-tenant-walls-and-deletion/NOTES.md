Done when: deleting a shop removes all its data from every store within 14 days (Cloudflare chats up to 30), keeps only the bare record for 6 months, and a neighbouring shop is untouched.

Route: my AI co-founder found the leak and built the deletion job; I chose what to keep and for how long.
Hours: about 1

# Step 30 notes: Tenant Walls and Deletion

**Not deployed.** The live app has neither the leak fix nor the deletion job yet. Step 29 is not done; this step uses nothing from it.

**No customer yet.** Everything was tested with two made-up shops.

## What I did

- **The list of stores:** every table, Cloudflare store and outside company, with its shop key and how it is deleted, in `venture/product/docs/stores.md`. A test fails if a new table or store is not on the list.
- **The cross-shop suite:** 9 new tests in `venture/product/test/cross-tenant/`, beside the older ones. They try the chat, photos, saved bill checks, the queue, the logs, a phone that moves, and a bill with hidden orders for another shop.
- **A leak found and fixed:** when a worker left shop A and linked the same phone at shop B, A's messages still reached that phone. The new test showed it on the old code.
- **Deleting a shop:** a job on Cloudflare that only I can start. It closes the shop, empties its chats, photos, checks and phone inboxes, deletes every database row and its people's accounts, then checks every store again. It keeps the bare record I chose, for 6 months. How it works and what it can't delete: `venture/product/docs/deletion.md`.
- **GitHub's checks** now run the whole cross-shop suite by name on every push.

## Connections made for a customer

None. Google and Meta run on our own keys. There is nothing to test until a shop connects its own service.

## My main decision: how long to keep each kind of record after a shop leaves

A bare record of approvals and dates for 6 months, with no names, medicines or prices. Everything else goes. My reason: a shop may need to show something was approved in a return dispute, without us keeping private details.

I also changed the promise from 7 days to 14, so it covers the daily copies.

## Evidence

- All tests that need no key: 423 passed, run in three parts. 14 of them are the new cross-shop and deletion tests.
- Two of the 9 failed first: the leak above, and a store missing from my list.
- Screen tests: 13 of 13. The production build works.
- On Neon's `test` branch: 99 passed, none failed. The new migration, `0008`, is on that branch only.
- **The proof of a deletion** (made-up shop): every database table with a shop ID was counted before and was empty after. The chats were empty too, also after a restart. The other shop's rows, chat and waiting bill were unchanged.
- **Not tested as one piece:** the chats were tested on my computer with a stand-in database, and the database part on real Neon. The first full run needs a deploy and a made-up shop.

**Tenant isolation:** the cross-shop suite covers every store in `stores.md` that our code can reach. Google and Meta can't be tested from here.

## What is missing from this step

- **Deleting one person or one chat** while the shop stays. It is still by hand.
- **The security reviewer talk** with my co-founder.

## Gilsdorf round 1

| Part | Grade | Evidence |
| --- | --- | --- |
| List of stores | 9/10 | A test fails if one is missing. It caught two that I had left out |
| Cross-shop suite | 8/10 | It found a real leak. Outside companies are not covered |
| Deletion | 7/10 | Proven in two halves, never live. It deletes whole shops only |
| Honest limits | 9/10 | It says that Cloudflare can restore a chat for up to 30 days |

## Practice

Practice: 11 of 11 (1 B, 2 C D, 3 A, 4 C, 5 B, 6 A, 7 D, 8 C, 9 A, 10 D, 11 D)
Missed: none

## What I would do differently

I would list every data store on day one, not at step 30.

## Reflection

- What I learned: a leak can hide in a simple check, like "is this phone linked to any shop" instead of "this shop".
- What was hard, and how I got past it: choosing between privacy and proof in a dispute.
- What I will learn next on my own: how to delete one person's data, not just a whole shop.
