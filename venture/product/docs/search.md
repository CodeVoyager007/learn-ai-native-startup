# Search by meaning

Step 32, 28 December 2026. Built and tested with made-up shops. **Not live.**

## What it does

A person asks "can I return an opened strip?" in the chat, Claude or ChatGPT. The search finds the lines closest in meaning and quotes them with the document and line number. If nothing is close enough, it says: "I'm not sure the documents cover this. Please check with the owner or the distributor."

If a line came close, between 0.50 and 0.58, it adds "This section might help:" with the section's name, and never quotes it (founder, 28 December 2026). In our tests it named the right section for 5 of 7 questions that a document answers but the search was not sure of. It also named one for 12 of 22 that no document answers. That wastes a minute. The old words, "the documents don't say", were sometimes false.

It looks in two places and always says which one it quotes:

- **This shop's own documents,** which the owner adds in the app. No other shop can find them.
- **Our approved rules,** the same for every shop, with their version. Only rules the ksor build admitted get in. A draft never does.

**Selling and expiry follow a fixed rule in code** (founder, 28 December 2026; `src/search/sale.ts`). The shop's own rule comes first, then the law as the minimum. If the shop has no rule, the answer gives the law and says: ask a pharmacist or the drug inspector. It never says that selling is fine.

- **On WhatsApp** code writes the whole answer, in English with a line of Roman Urdu. No AI sees the question, so it can't be talked round.
- **In Claude and ChatGPT** code fixes the quotes, their order and the instruction. Their AI still writes the sentence, so we can't promise its words.
- **It is a list of words.** A question that asks it in other words goes to the chat's AI. A pharmacist has not checked the wording.

**A claim that no line confirms is named** (founder, 28 December 2026). "His brother counts as the reviewer, correct?" gets "Nothing here says that the brother is a reviewer." This is an instruction to the AI, so it can miss one.

**"Who may approve?" is answered from the roles in the app** (`src/search/approvers.ts`, `migrations/0011_approvers.sql`). Code adds: "Approvers in this shop: owner …. Nobody else can approve. Being family doesn't count."

- **On WhatsApp** it is added after the AI has finished, so Google never sees a name.
- **In Claude and ChatGPT** the names go to that person's own AI app, as data. Everyone in the shop may ask, viewers too. The page where a person connects an AI app says that it can read the shop's documents and these names.

**Old and new documents** (founder, 28 December 2026; `src/search/in-force.ts`, `migrations/0012_document_dates.sql`). When the owner adds a document, the page asks "Does this replace an older one?" and "From what date does it apply?"

- **A document enters the search on its start date,** and only then does the old one leave. If the owner doesn't know the date, it applies at once.
- **The old one is kept** for the shop's records until the owner deletes it. It counts toward the 50 documents.
- **The same name again** is always a new version, even if the owner forgets to say so.
- **If the owner deletes the new one,** the one it replaced is used again. The page says this first.
- **If two still disagree,** the answer gives both dates and says: "The newer one probably applies, ask the owner." Code works out which is newer. The AI decides whether they disagree, so it can miss it.
- **Two distributors** can both be right with different rules. The AI is told to compare only the same distributor.

**Each line comes with its neighbours** (founder, 28 December 2026). Up to five lines nearest to it in the same section are shown too, marked "same section", even below the cut-off. "Credited at 100 percent" alone is a half-true yes when the next line says 80. The AI is told to read them before it says yes.

If the two disagree, the AI is told to say what each one says and send the person to the owner. It must not choose.

## The founder's choices (28 December 2026)

- **Both places are searched.**
- **One exception to the data rule:** Cloudflare's `bge-m3` may read a shop's documents and questions, only to turn them into numbers. [Cloudflare says](https://developers.cloudflare.com/workers-ai/platform/data-usage/) it keeps nothing and trains on nothing.
- **When unsure, say so.** A wrong return rule costs the shop money.

## How sure is sure

Every match gets a number from 0 to 1. Below **0.58** nothing is shown (founder, 28 December 2026). It was 0.54 at first and then 0.56. All 58 questions together:

| Cut-off | Right, of 36 that a document answers | Not sure, though a document answers | Only a wrong line | Answered, though no document does, of 22 |
| --- | --- | --- | --- | --- |
| 0.54 | 32 | 3 | 1 | 5 |
| 0.56 | 31 | 4 | 1 | 1 |
| **0.58** | **28** | **7** | **1** | **0** |
| 0.60 | 24 | 11 | 1 | 0 |

These questions were used to choose the cut-off, so real shops will probably do worse. **If owners hear "not sure" too often in the pilot, the founder looks at it again with their real questions.**

The table below is older. It shows what the other changes did, with "after" at 0.56.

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
3. **A higher cut-off,** 0.56 then, 0.58 now.

**Tried and dropped:** numbering each line or sentence in more than one way. It found one more answer, and answered one or two that no document gives.

**What is still wrong:**

- **"Will they give me cash for expired packs?"** finds the credit lines. The line that says "we do not pay cash" comes fourth, so it is not counted as found, but it is now shown as the same section.
- **Not sure, although a document answers them:** 6, 9, 10, 20, f12, f16 and u3. For f12 and u3 it also points to the wrong section.
- One AI wrote the documents, the word list and most of the questions. Real shops will ask differently.
- Whether the chat's own AI keeps to the quoted lines was tested only on selling and expiry (`scripts/check-sale-answers.mjs`), false claims and two policies that disagree (`scripts/check-claim-answers.mjs`), a few questions each.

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
