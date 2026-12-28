# Companies that handle shop data for us

Draft, 27 December 2026. We have no customer yet, so no real shop's data has gone to any of them. Links were opened on that day. A qualified person has not checked this page.

| Company | What it does for us | What it sees | Where | Terms |
| --- | --- | --- | --- | --- |
| **Cloudflare** | Runs the app; keeps chats, bill photos and 7 days of logs. Its AI turns documents and questions into numbers for the search (built, not live) | Everything that passes through the app | The app runs next to our database, in Singapore. **Not checked:** where the chat storage itself sits | [Data processing addendum](https://www.cloudflare.com/cloudflare-customer-dpa/), [its own subprocessors](https://www.cloudflare.com/gdpr/subprocessors/cloudflare-services/) |
| **Neon** (part of Databricks) | Keeps the database | Accounts, linked phone numbers, bills, stock, approvals, the access log | Singapore | [Data processing terms](https://neon.com/dpa), [security](https://neon.com/security), [trust center](https://trust.neon.com/) |
| **Google (Gemini API)** | Reads bill photos and helps answer WhatsApp messages | Each bill photo, the chat text, and the stock lines needed for an answer | Not checked | [Gemini API terms](https://ai.google.dev/gemini-api/terms). See the warning below |
| **Meta (WhatsApp)** | Carries messages, if the shop links a phone | Messages, bill photos and the phone number | Not checked. Meta says it keeps messages for at most 30 days | [Data privacy and security](https://developers.facebook.com/documentation/business-messaging/whatsapp/data-privacy-and-security/), [data processing terms](https://www.whatsapp.com/legal/business-data-processing-terms) |

**Warning about Google.** We use the free plan today. Google's terms say that on it people may read what is sent, that Google uses it to improve its products, and "Do not submit sensitive, confidential, or personal information". A bill can hold a phone number or an address. **No real bill goes through Google until the paid Gemini plan is on, with no exception** (founder, 27 December 2026).

On the paid plan, the same terms say Google doesn't use what is sent to improve its products. It keeps logs for a limited time, to find misuse and to meet legal duties, and may hold them in any country where it works.

## Not on the list, and why

- **Claude and ChatGPT:** only if a shop connects one itself. It then has its own agreement with that company. What it can read is on the connect page.
- **A payment company:** none yet (step 37).
- **A privacy filter host:** we have no privacy filter yet (step 31).
- **GitHub** holds our code, never shop data.

## When this list changes

Add the company here and in `../privacy-notice.md`, and tell each shop, before any of its data goes there.
