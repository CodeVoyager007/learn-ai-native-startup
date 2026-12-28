Done when: ____

Route: ____
Hours: ____

# Step 32 notes: Search by Meaning

**In progress, and not deployed.** Tested with two made-up shops.

## My choices (28 December 2026)

- **What is searched:** our approved rules and a shop's own documents. "The step asks for both, and the shop documents can be made up for now."
- **Which AI:** Cloudflare's `bge-m3`, only to turn text into numbers. "It doesn't keep or train on what's sent." It is the one exception to my step 29 rule.
- **When unsure:** say that the documents don't say. "A wrong return rule costs the shop money."

## My questions

I wrote 13, three of them without an answer. My AI wrote the made-up documents after that, matched each question to its line, and suggested 9 more. I kept all 9, so there are 22 in `venture/product/evals/retrieval.jsonl`.

## What the search does with them

The first version missed both Roman Urdu questions and two of mine (6 and 10). I asked for a fix that does not lower the cut-off. To check it fairly, two more sets were written that nothing was tuned on.

| Questions | | Before | After |
| --- | --- | --- | --- |
| **The 22 known ones.** We tuned on these | Right line | 11 of 16 | 15 of 16 |
| | Answered, though no document does | 0 of 6 | 0 of 6 |
| **20 fresh ones.** Written before the change; the cut-off was raised after seeing them | Right line | 6 of 12 | 9 of 12 |
| | Only a wrong line | 1 of 12 | 1 of 12 |
| | Answered, though no document does | 1 of 8 | 0 of 8 |
| **16 unseen ones.** Run once, after everything was fixed: the fairest number | Right line | 4 of 8 | **7 of 8** |
| | Answered, though no document does | 2 of 8 | **1 of 8** |

- **What helped:** the AI that asks must also give the question in English, and seven pairs of trade words, such as "liquids" and "syrup".
- **The cut-off went up,** from 0.54 to 0.56, because the fresh questions showed that 0.54 was not safe.
- **Still wrong:** 1 of 8 unseen questions without an answer gets a line anyway, about renewing a drug licence.

The build fails if any of these numbers gets worse. Everyone in a shop may ask. Only the owner adds documents (my decision, 28 December 2026).

## What is missing from this step

- `claude.png` and `chatgpt.png`: a real try in Claude and ChatGPT. It needs a deploy.
- A test of whether the chat's own AI keeps to the quoted lines.
- The talk where my co-founder tries to break the search.
- My own words, and my grades.

## Evidence

- All tests that need no key: 463 passed, and 13 screen tests
- On Neon's `test` branch: 107 passed. After later changes to the search I ran its 5 tests there again, and they passed. The new migration, `0010`, is on that branch only.
- Does the AI pick the right tool? 34 of 34, with 4 new questions about documents.
- Everything sent to the model was made up or public: 19 of 10,000 free neurons for the last recording.

- **Two problems found on the way.** An old document sent again could have removed the newer one: fixed, with a test. And a test that sometimes took over 5 seconds, also on GitHub, had a cause: a phone's inbox answered with the test before it. It was only in the tests. 0 of 240 runs stall now, against about 5 in 100.

**Tenant isolation:** the other shop's line was made the closest one there is, word for word, and the search still said that the documents don't say. Tested in the app and on real Neon.

## Practice

Practice: 10 of 11 (1 D, 2 C, 3 A, 4 B D, 5 A, 6 C, 7 B, 8 C, 9 A, 10 C, 11 C)
Missed: 10 (Domain 4, 4.7, re-read Key concepts)

## What I would do differently

____

## Reflection

- What I learned: ____
- What was hard, and how I got past it: ____
- What I will learn next on my own: ____
