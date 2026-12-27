# Where people's details can go

Step 31, started on 27 December 2026. Every path on which text from a shop leaves our control, or is kept. **The last two columns are the founder's to fill.** Rows 1 and 2 are decided; the others are open. Nothing here is about patients: we ask for no patient data.

The five actions: **pass** (it is allowed there and needed), **mask** (replace it with a label such as `[PERSON]`), **mask and put back** (a placeholder goes out, our database puts the real value back), **send elsewhere** (another AI that is allowed it), **refuse**.

| No | Path | What it can carry about a person | Does it need that? | What happens today | Action | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | A typed WhatsApp message, to Google | A name, a phone number, an email, a CNIC | No. The work needs medicines, dates and batches | Mobile numbers, emails and CNICs with dashes are removed. **A name goes through** | Pass, for names only, for now. Numbers stay masked | The founder's decision of 27 December 2026: a known gap, told to the shop. No filter is installed |
| 2 | A bill photo, to Google | A salesman's name and number, the shop's address and phone | No, but it can't be cut out of a picture | On the paid plan only, the whole photo goes | Pass, as an exception | The founder's decision of 27 December 2026: told to the shop, and the owner covers a number when that is easy |
| 3 | What was read from a photo, back to Google in the same chat | A distributor's name that is a person's name, notes on the bill | The distributor's name, yes. Notes, no | Numbers, emails and CNICs are removed. **A name goes through** | ____ | ____ |
| 4 | Stock and drafts, back to Google in the chat | Nearly nothing: medicines, batches, dates, prices | It carries none on purpose | The same removal runs on it | ____ | ____ |
| 5 | The connector's answers, to the person's own Claude or ChatGPT | A distributor's name, notes on a bill | The distributor's name, yes | Everything the person may see is sent. It is their own AI account | ____ | ____ |
| 6 | The read-only API, to the shop's own software | Nearly nothing: stock and values | It carries none on purpose | As it is | ____ | ____ |
| 7 | WhatsApp replies, through Meta | What we write back: medicines, batches, the approval link | Yes, to answer | As it is | ____ | ____ |
| 8 | Our logs, 7 days | Nothing by design: IDs, times, results | No | A test checks that no name, number, email or medicine gets in | ____ | ____ |
| 9 | Our test questions and recorded answers | Nothing: all made up | No | Real text is never copied there. Nothing checks a file before a commit except the reader | ____ | ____ |
| 10 | Feedback notes, in our database | A name, if the founder types one | No | It refuses emails, links and phone numbers. It can't spot a name | ____ | ____ |

**Not used:** traces are switched off, there is no AI Gateway, and there is no search index yet (step 32).

## If a filter can't answer

There is no filter that can fail today: our own rules are plain code in the app. Decide this if a filter is ever added.

## How long a placeholder is kept

No path uses "mask and put back", so nothing is kept.
