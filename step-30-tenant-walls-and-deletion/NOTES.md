Done when: ____

(Draft, to rewrite in my own words: Done when a test tries to cross between two shops in every place we keep data and fails every time, and I can delete one made-up shop from every place and show the proof.)

Route: ____
Hours: ____

# Step 30 notes: Tenant Walls and Deletion

**In progress.** The walls are tested. Deletion is not built: it comes next, now that my decision below is made. Step 29 is not done; this step uses nothing from it.

**No customer yet.** Everything was tested with two made-up shops.

## What I did

- **The list of stores:** every table, Cloudflare store and outside company, with its shop key and how it is deleted, in `venture/product/docs/stores.md`. A test fails if a new table or store is not on the list.
- **The cross-shop suite:** 9 new tests in `venture/product/test/cross-tenant/`, beside the older ones. They try the chat, photos, saved bill checks, the queue, the logs, a phone that moves, and a bill with hidden orders for another shop.
- **A leak found and fixed:** when a worker left shop A and linked the same phone at shop B, A's messages still reached that phone. The new test showed it on the old code.
- **GitHub's checks** now run the whole cross-shop suite by name on every push.

## Connections made for a customer

None. Google and Meta run on our own keys. There is nothing to test until a shop connects its own service.

## My main decision: how long to keep each kind of record after a shop leaves

A bare record of approvals and dates for 6 months, with no names, medicines or prices. Everything else goes. My reason: a shop may need to show something was approved in a return dispute, without us keeping private details.

I also changed the promise from 7 days to 14, so it covers the daily copies.

## Evidence

- All tests that need no key: 418 passed, run in three parts. The 9 new ones also passed 3 times in a row, side by side.
- Two of the 9 failed first: the leak above, and a store missing from my list.
- Screen tests: 13 of 13. The production build works.
- Not run again on Neon: no table or query was changed.

## Practice

Practice: 11 of 11 (1 B, 2 C D, 3 A, 4 C, 5 B, 6 A, 7 D, 8 C, 9 A, 10 D, 11 D)
Missed: none

## What I would do differently

____

## Reflection

- What I learned: ____
- What was hard, and how I got past it: ____
- What I will learn next on my own: ____
