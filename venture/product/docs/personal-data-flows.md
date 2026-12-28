# Where people's details can go

Step 31, started on 27 December 2026. Every path on which text from a shop leaves our control, or is kept. The last two columns are the founder's. All eleven are decided. Row 11 came with step 32. Nothing here is about patients: we ask for no patient data.

The five actions: **pass** (it is allowed there and needed), **mask** (replace it with a label such as `[PERSON]`), **mask and put back** (a placeholder goes out, our database puts the real value back), **send elsewhere** (another AI that is allowed it), **refuse**.

| No | Path | What it can carry about a person | Does it need that? | What happens today | Action | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | A typed WhatsApp message, to Google | A name, a phone number, an email, a CNIC | No. The work needs medicines, dates and batches | Mobile numbers, emails and CNICs with dashes are removed. **A name goes through** | Pass, for names only, for now. Numbers stay masked | The founder's decision of 27 December 2026: a known gap, told to the shop. No filter is installed |
| 2 | A bill photo, to Google | A salesman's name and number, the shop's address and phone | No, but it can't be cut out of a picture | On the paid plan only, the whole photo goes | Pass, as an exception | The founder's decision of 27 December 2026: told to the shop, and the owner covers a number when that is easy |
| 3 | What was read from a photo, back to Google in the same chat | A distributor's name that is a person's name, notes on the bill | The distributor's name, yes. Notes, no | Numbers, emails and CNICs are removed. **A name goes through** | Pass | OK. It only needs the supplier's name, and numbers are already hidden. |
| 4 | Stock and drafts, back to Google in the chat | Nearly nothing: medicines, batches, dates, prices | It carries none on purpose | The same removal runs on it | Pass | OK. There is no personal info. |
| 5 | The connector's answers, to the person's own Claude or ChatGPT | A distributor's name, notes on a bill | The distributor's name, yes | Everything the person may see is sent. It is their own AI account | Pass | OK. It is their own data going to their own AI account. |
| 6 | The read-only API, to the shop's own software | Nearly nothing: stock and values | It carries none on purpose | As it is | Pass | OK. It only shows stock and uses the shop's own key. |
| 7 | WhatsApp replies, through Meta | What we write back: medicines, batches, the approval link | Yes, to answer | As it is | Pass | OK. We only send medicine names, batch codes, and the link. |
| 8 | Our logs, 7 days | Nothing by design: IDs, times, results | No | A test checks that no name, number, email or medicine gets in | Refuse | No. Keep personal info out, and a test checks for it. |
| 9 | Our test questions and recorded answers | Nothing: all made up | No | Real text is never copied there. `venture/toolkit/privacy-check` looks at the staged files before a commit | Refuse | No. Use only fake data, and check files before every save. |
| 10 | Feedback notes, in our database | A name, if the founder types one | No | It refuses emails, links and phone numbers. It can't spot a name | Mask | Hide names. Never type real names; use a label like "owner P-03" instead. |
| 11 | A shop's documents and questions, to Cloudflare's `bge-m3` and into the search (step 32) | A name in a document, such as a salesman's | No | Phone numbers, emails, bank accounts and CNICs are removed before it is stored or sent. **A name goes through.** The page asks the owner to leave names out | Pass, for names only. Numbers stay masked | The founder's decision of 28 December 2026: a known gap, for the same reason as typed messages (row 1) |

**Not used:** traces are switched off, and there is no AI Gateway.

## If a filter can't answer

There is no filter that can fail today: our own rules are plain code in the app. Decide this if a filter is ever added.

## How long a placeholder is kept

No path uses "mask and put back", so nothing is kept.
