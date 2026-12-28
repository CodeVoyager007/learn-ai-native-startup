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

Every match gets a number from 0 to 1. Below **0.56** nothing is shown. It was 0.54 at first. We **raised** it, because fresh questions without an answer came as close as 0.553.

| Questions | | Before | After |
| --- | --- | --- | --- |
| **The 22 known ones.** We tuned on these | Right line | 11 of 16 | 15 of 16 |
| | Answered, though no document does | 0 of 6 | 0 of 6 |
| **20 fresh ones.** Written before the change; the cut-off was raised after seeing them | Right line | 6 of 12 | 9 of 12 |
| | Only a wrong line | 1 of 12 | 1 of 12 |
| | Answered, though no document does | 1 of 8 | 0 of 8 |
| **16 unseen ones.** Run once, after everything was fixed: the fairest number | Right line | 4 of 8 | **7 of 8** |
| | Answered, though no document does | 2 of 8 | **1 of 8** |

**What changed between before and after (28 December 2026):**

1. **Roman Urdu is asked in English.** The AI in the chat, Claude or ChatGPT must give an English version of the question beside the person's own words. All eleven Roman Urdu questions that a document answers, and that the AI searched for, came out right. No extra AI is used.
2. **Trade words.** A line that says "liquids" is numbered with "syrup" beside it, "credited at 80 percent" with "discount", and so on. Seven pairs, in `src/search/passages.ts`.
3. **A higher cut-off.**

**Tried and dropped:** numbering each line or sentence in more than one way. It found one more answer, and answered one or two that no document gives.

**What is still wrong:**

- **"How do I renew my drug licence?"** gets a line from our record-keeping rules, although no document answers it. In our test the AI did not search for that question at all, but it could.
- **"Will they give me cash for expired packs?"** shows the credit lines, and the line that says "we do not pay cash" comes fourth. Only three are shown.
- **Refused, although a document answers them:** 20, f12, f16 and u3.
- One AI wrote the documents, the word list and most of the questions. Real shops will ask differently.
- Whether the chat's own AI keeps to the quoted lines was not tested with a real model.

## How it is built

- One line of a document is one passage, kept with its headings. That is why a line can be cited.
- Phone numbers, emails, bank accounts and CNICs are taken out before a line is stored or sent. Names are not (step 31).
- Every line of the shop is compared, with no shortcut index. A shortcut can miss lines when each shop sees only its own.
- A batch number has no meaning, so it is also searched as a word.
- A document is read in the background. The same document twice is read once, and a new version with the same title replaces the old one, whichever is read first. One that failed can be sent again.
- Limits: 50 documents for each shop, 50,000 letters each.

## Cost

146 made-up lines and questions used 19 of Cloudflare's 10,000 free neurons a day.

## Commands

- After changing the made-up documents, questions or rules: `node scripts/record-embeddings.mjs`. The tests then replay the recording, with no model.
- After an admitted ksor build, the founder publishes the rules: `node --env-file=.dev.vars scripts/publish-knowledge.mjs`.
