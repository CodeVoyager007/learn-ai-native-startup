# How long we keep each kind of data

27 December 2026. The pilot rule was confirmed by the founder on 24 December 2026 (`../data-permission.md`, section 4).

| Data | Kept for | How it is deleted | Works today? |
| --- | --- | --- | --- |
| Bill photos, and what the AI read from them | The pilot, and up to 30 days after it ends | The founder starts the deletion job | Built (step 30), not live. Nothing starts it by itself on day 30 |
| Chats with the worker | The same | The same job | Built, not live |
| Bills, stock, approvals, feedback, usage rows | The same | The same job | Built, not live. Tested on the test database |
| Documents a shop adds | Until the owner removes them, or with the shop | At once | Built, not live |
| Access log and monthly checks | As long as the shop | Together with the shop. Nobody can delete one line | Yes, tested |
| Linked phone number | Until it is unlinked, or the person leaves | At once | Yes, tested |
| A signed-in device: network address and browser | Until the sign-in ends, or 7 days without use | Daily job | Built, not live |
| Invitations, which hold an email | Until they run out | Daily job | Built, not live |
| Sign-ins of AI apps | Until they run out | Daily job | Built, not live |
| Sign-in attempt counts, which hold a network address | 1 day | Daily job | Built, not live |
| WhatsApp linking codes (hashed) | 10 minutes to use | Daily job | Built, not live |
| WhatsApp message IDs | 8 days | The phone's inbox, after its next message | Yes |
| Half-finished bill checks | 30 days | By itself | Yes |
| Logs | 7 days | Cloudflare | Yes |
| Daily copies of the database | 7 days | By themselves | **Planned**, due before 4 January 2027. A deleted shop could stay in them for up to 7 days more. The promise is 14 days, which covers it |
| Cloudflare's recovery history of chats and photos | Up to 30 days | By itself. We can't shorten it | Cloudflare [can restore](https://developers.cloudflare.com/durable-objects/api/sqlite-storage-api/) a chat for up to 30 days |
| A bare record of approvals after a shop leaves: what, approved or rejected, and when | 6 months | Daily job | Built, not live |

The daily job is `forget_expired()` in `product/migrations/0008_shop_deletion.sql`. It runs at 1:30 at night in Karachi and writes only counts to the log.

**Decided by the founder on 27 December 2026:** bill photos keep the pilot rule. A photo is kept for the pilot and up to 30 days after it, so we can look back at a mistake.
