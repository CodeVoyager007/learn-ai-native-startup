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

I wrote 13, three of them without an answer. My AI wrote the made-up documents after that, matched each question to its line, and suggested 9 more to reach 22. **I still have to keep or drop those 9:** numbers 14 to 22 in `venture/product/evals/retrieval.jsonl`.

## What the search does with them

| Result | Questions |
| --- | --- |
| Right line shown | 11 of 16 |
| Refused, although a document answers it | 5 of 16: numbers 6, 10, 14, 15 and 20 |
| No answer in the documents, and refused | 6 of 6 |
| Only a wrong line shown | 0 |

- Of my own 13: 8 of 10 found, 2 refused, and all 3 without an answer refused.
- **Both Roman Urdu questions were refused.** Safe, but not useful yet.
- The cut-off, 0.54, was picked on these same questions. The closest wrong match was 0.528, so the gap is thin.

These are my targets in the build: it fails if any question without an answer gets one, if only a wrong line is shown, or if fewer of the 11 are found.

## What is missing from this step

- `claude.png` and `chatgpt.png`: a real try in Claude and ChatGPT. It needs a deploy.
- A test of whether the chat's own AI keeps to the quoted lines.
- The talk where my co-founder tries to break the search.
- My action for row 11 in `personal-data-flows.md`.
- My own words, and my grades.

## Evidence

- All tests that need no key: 463 passed, run in three parts with no Cloudflare login, as on GitHub. 13 screen tests passed too
- On Neon's `test` branch: 107 passed. After two late fixes I ran the 5 search tests there again, and they passed. The new migration, `0010`, is on that branch only.
- Does the AI pick the right tool? 34 of 34, with 4 new questions about documents.
- Everything sent to the model was made up or public: 18 of 10,000 free neurons for the last recording.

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
