# How well a filter finds people's details

Step 31, 27 December 2026. **Only our own rules are measured so far.** OpenAI's Privacy Filter was not installed: the founder said no for now.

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

Everything they marked was really personal: 34 of 34. They run in the app already, cost nothing and need no other company.

**What this means:** the rule "personal data goes to no AI" is kept for numbers in typed text, and not kept for names.

## OpenAI's Privacy Filter

Not installed and not measured, by the founder's choice of 27 December 2026. In the live app it would need Cloudflare's paid plan. The test set is ready if that changes.
