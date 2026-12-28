# Search by meaning

Step 32, 28 December 2026. Built and tested with made-up shops. **Not live.**

## What it does

A person asks "can I return an opened strip?" in the chat, Claude or ChatGPT. The search finds the lines closest in meaning and quotes them with the document and line number. If nothing is close enough, it says: "The documents don't say. Ask the shop's owner, or the distributor."

It looks in two places and always says which one it quotes:

- **This shop's own documents,** which the owner adds in the app. No other shop can find them.
- **Our approved rules,** the same for every shop, with their version. Only rules the ksor build admitted get in. A draft never does.

If the two disagree, the AI is told to say what each one says and send the person to the owner. It must not choose.

## The founder's choices (28 December 2026)

- **Both places are searched.**
- **One exception to the data rule:** Cloudflare's `bge-m3` may read a shop's documents and questions, only to turn them into numbers. [Cloudflare says](https://developers.cloudflare.com/workers-ai/platform/data-usage/) it keeps nothing and trains on nothing.
- **When unsure, say so.** A wrong return rule costs the shop money.

## How sure is sure

Every match gets a number from 0 to 1. Below **0.54** nothing is shown. The founder's 13 questions and 9 suggested ones, with the real model:

| Result | Questions |
| --- | --- |
| Right line shown | 11 of 16 that a document answers |
| Refused, although a document answers it | 5: numbers 6, 10, 14, 15 and 20 |
| Refused, and no document answers it | 6 of 6 |
| Shown a wrong line only | 0 |

Of the founder's own 13: 8 of 10 found, 2 refused (short-expiry discount, and syrup against tablets), and all 3 without an answer refused.

**What this does not prove:**

- **The cut-off was picked on these same questions,** and the gap is thin: the closest wrong match was 0.528. New questions can slip through.
- **Roman Urdu fails.** Both Roman Urdu questions were refused. That is safe, but not useful to a shop that writes that way.
- The documents were written after the questions, by the same AI. Real ones will be messier.
- The check is on the search. Whether the chat's own AI keeps to the quoted lines was not tested with a real model.

## How it is built

- One line of a document is one passage, kept with its headings. That is why a line can be cited.
- Phone numbers, emails, bank accounts and CNICs are taken out before a line is stored or sent. Names are not (step 31).
- Every line of the shop is compared, with no shortcut index. A shortcut can miss lines when each shop sees only its own.
- A batch number has no meaning, so it is also searched as a word.
- A document is read in the background. The same document twice is read once, and a new version with the same title replaces the old one, whichever is read first. One that failed can be sent again.
- Limits: 50 documents for each shop, 50,000 letters each.

## Cost

110 made-up lines and questions used 18 of Cloudflare's 10,000 free neurons a day.

## Commands

- After changing the made-up documents, questions or rules: `node scripts/record-embeddings.mjs`. The tests then replay the recording, with no model.
- After an admitted ksor build, the founder publishes the rules: `node --env-file=.dev.vars scripts/publish-knowledge.mjs`.
