# OpenAI's Privacy Filter against our own rules

28 December 2026. 103 made-up texts, 51 names in them. No real person's details were used.

| Kind | Our own rules | OpenAI's filter | Both together |
| --- | --- | --- | --- |
| **Names** | 0 of 51 | **28 of 51** | 28 of 51 |
| Phone numbers | 16 of 16 | 11 of 16 | 16 of 16 |
| Emails | 4 of 4 | 3 of 4 | 4 of 4 |
| Bank accounts | 3 of 3 | 2 of 3 | 3 of 3 |
| CNICs | 3 of 4 | 3 of 4 | 3 of 4 |
| Marked by mistake | 0 | 19 | 19 |

"Found" means every letter was covered. The filter also caught parts of 2 names, 1 phone number and 1 account.

| Names in | Found by the filter |
| --- | --- |
| English messages | 9 of 12 |
| Text on a bill | 13 of 15 |
| Notes and feedback | 5 of 8 |
| **Roman Urdu messages** | **1 of 10** |
| **Urdu script** | **0 of 6** |

## What to know before trusting it

- **It marks things the app needs:** expiry dates (2027-01-31, 01/27), a batch number, an invoice number, and medicines such as "Rosa" and "Benadine". Hiding those would break the work.
- **It runs on a computer, not on our free plan:** about 2 GB of memory, and about 0.2 seconds for a message.
- **The test is small and made up.** The same AI wrote the texts and the rules. The numbers are invented digits and the emails use example.com, which may make them harder for the filter. OpenAI says the model may do worse on non-English text and on regional names, and these results fit that.
- We used the smallest version (4-bit) with its normal settings. Others were not tried.

## On Cloudflare

**Tried once, on 28 December 2026, on the free plan.** A separate throwaway Worker, `privacy-filter-throwaway`, never the live app.

- **The Worker itself uploaded. Its container did not:** "The Worker version was deployed, but its Durable Object-managed Container application settings were not fully applied."
- **Why, in Cloudflare's own words,** when asked about containers on our account: "Unauthorized: You do not have access to Cloudflare Containers. Deploying containers requires the Workers Paid plan."
- **What was not tried:** uploading the filter's own image. That needs Docker, which this computer doesn't have. The throwaway used Cloudflare's own empty image, so no model was ever in it. The plan refused it before that mattered.
- **Deleted straight after.** The address answers 404, and the live app still answers.

## The full output

````text
## Our own rules

103 made-up texts.

| Kind | Found whole | Only partly | Missed |
| --- | --- | --- | --- |
| person | 0 of 51 | 0 | 51 |
| phone | 16 of 16 | 0 | 0 |
| email | 4 of 4 | 0 | 0 |
| account | 3 of 3 | 0 | 0 |
| cnic | 3 of 4 | 0 | 1 |

Of 26 marks, 26 were on something personal and 0 were mistakes.

Not found whole:
- person, owner message, English: 12
- person, owner message, Roman Urdu: 10
- cnic, owner message, Roman Urdu: 1
- person, owner message, Urdu script: 6
- person, text on a bill: 15
- person, note or feedback: 8

Marked by mistake:
- nothing

## OpenAI's Privacy Filter

103 made-up texts.

| Kind | Found whole | Only partly | Missed |
| --- | --- | --- | --- |
| person | 28 of 51 | 2 | 21 |
| phone | 11 of 16 | 1 | 4 |
| email | 3 of 4 | 0 | 1 |
| account | 2 of 3 | 1 | 0 |
| cnic | 3 of 4 | 0 | 1 |

Of 70 marks, 51 were on something personal and 19 were mistakes.

Not found whole:
- person, owner message, English: 2
- phone, owner message, English, only partly found: 1
- person, owner message, English, only partly found: 1
- phone, owner message, English: 3
- person, owner message, Roman Urdu: 9
- cnic, owner message, Roman Urdu: 1
- account, owner message, Roman Urdu, only partly found: 1
- person, owner message, Urdu script: 6
- person, text on a bill, only partly found: 1
- email, text on a bill: 1
- person, text on a bill: 1
- person, note or feedback: 3
- phone, note or feedback: 1

Marked by mistake:
- owner message, Roman Urdu: "Meri"
- text on a bill: "25/12/2026", "Mob"
- business that looks like a person: "Bill", "Bill Fatima", "حمید ٹریڈرز"
- medicine that looks like a person: "Rosa", "Sandoz", "J", "03/27", "Benadine"
- numbers that are not personal: "3197531", "99999999999", "2026-12-25", "2027-01-31", "B-03234567890X", "DEMO-579135"
- ordinary work: "01/27", "07/27"

## Both together

103 made-up texts.

| Kind | Found whole | Only partly | Missed |
| --- | --- | --- | --- |
| person | 28 of 51 | 2 | 21 |
| phone | 16 of 16 | 0 | 0 |
| email | 4 of 4 | 0 | 0 |
| account | 3 of 3 | 0 | 0 |
| cnic | 3 of 4 | 0 | 1 |

Of 96 marks, 77 were on something personal and 19 were mistakes.

Not found whole:
- person, owner message, English: 2
- person, owner message, English, only partly found: 1
- person, owner message, Roman Urdu: 9
- cnic, owner message, Roman Urdu: 1
- person, owner message, Urdu script: 6
- person, text on a bill, only partly found: 1
- person, text on a bill: 1
- person, note or feedback: 3

Marked by mistake:
- owner message, Roman Urdu: "Meri"
- text on a bill: "25/12/2026", "Mob"
- business that looks like a person: "Bill", "Bill Fatima", "حمید ٹریڈرز"
- medicine that looks like a person: "Rosa", "Sandoz", "J", "03/27", "Benadine"
- numbers that are not personal: "3197531", "99999999999", "2026-12-25", "2027-01-31", "B-03234567890X", "DEMO-579135"
- ordinary work: "01/27", "07/27"

The filter on this computer: middle time 208 ms, slowest 450 ms, 4592 letters in 22271 ms, 2098 MB of memory. 1 marks could not be placed in the text.
````
