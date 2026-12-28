# How well a filter finds people's details

Step 31, 27 and 28 December 2026. Our own rules run in the app. OpenAI's Privacy Filter was measured on the founder's computer and is **not** in the app.

## The test set

103 made-up texts in `evals/privacy/texts.mjs`: owner messages in English, Roman Urdu and Urdu script, text on a bill, and feedback notes. 44 of them hold nothing personal, but some look like it, such as a distributor called "Rahman Traders" or a medicine with a person's name. Every person is invented.

**A limit of this set:** the same AI wrote the texts and the rules. Two rules (bank accounts and landlines) were added after the first measurement showed the misses, so the numbers for those two are too kind. Real messages will be messier.

## Our own rules (`src/platform/context.ts`)

| Kind | Found |
| --- | --- |
| Phone numbers | 16 of 16 |
| Emails | 4 of 4 |
| Bank accounts | 3 of 3 |
| CNIC | 3 of 4. One without dashes is missed on purpose: 13 digits can be a barcode |
| **Names of people** | **0 of 51** |

Everything they marked was really personal: 26 of 26. They run in the app already, cost nothing and need no other company.

**What this means:** the rule "personal data goes to no AI" is kept for numbers in typed text, and not kept for names.

## OpenAI's Privacy Filter

Run on 28 December 2026 on the founder's computer only. It is not in the app.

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

The full output is in `step-31-keep-personal-data-in-its-place/privacy-filter-report.md`. How to run it: `../privacy-filter/README.md`.
