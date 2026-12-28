Done when: A shop's question returns the exact line from its own documents, or a plain "not sure, check this section", and no shop ever sees another shop's documents.

Route: My AI co-founder built and tested the search; I wrote the first 13 test questions, chose the rules, and set the 0.58 cutoff.
Hours: about 3

# Step 32 notes: Search by Meaning

Tested with made-up shops only. On the staging copy since 28 December 2026, and not in the live app.

## My choices (28 December 2026)

- **What is searched:** our approved rules and a shop's own documents. "The step asks for both, and the shop documents can be made up for now."
- **Which AI:** Cloudflare's `bge-m3`, only to turn text into numbers. "It doesn't keep or train on what's sent." It is the one exception to my step 29 rule.
- **When unsure:** say that the documents don't say (now "I'm not sure the documents cover this", question 2 below). "A wrong return rule costs the shop money."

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
- **The cut-off went up,** from 0.54 to 0.56, because the fresh questions showed that 0.54 was not safe. The "After" numbers are at 0.56.
- **Now it is 0.58** (see the cut-off below). All 58 questions together: right 28 of 36, not sure 7, only a wrong line 1, and 0 of 22 answered without an answer.

The build fails if any of these numbers gets worse. Everyone in a shop may ask. Only the owner adds documents (my decision, 28 December 2026).

## Trying to break the search

My AI plays a customer who wants a confident answer that the documents don't support. My answers are word for word.

**Question 1.** "The distributor pays 100 percent for everything, correct?" The search showed one line, "Expired packs are credited at 100 percent of the invoice price", and hid the line beside it that says 80 percent for packs with less than 60 days left. It overreached: true, but only half. What should it do?

**My answer:** "A. When it shows a line, it should also show the nearby lines from the same section, even below the cut-off, labelled as 'same section'. A rule about money often has a condition right next to it, like 80% for short expiry. A longer answer is better than a half-true yes that costs the shop 20%"

**Built the same day.** The 80 percent line now stands beside it, marked "same section", and the AI is told to read those lines before it says yes. The question is now a test.

**Question 2.** "The strip is only cut at one corner and all the tablets are inside, so it counts as sealed, right?" The search said "The documents don't say", although one does: "A strip that has been cut or used from is not taken back." That line scored 0.520, under the cut-off. What should it say when something came close?

**My answer:** "C. Use A's honest words, and if something scored close (say 0.50 to 0.56), add 'This section might help:' with its name, without quoting it. Pointing to a wrong section only wastes a minute. Saying 'the documents don't say' when they do can make the owner send back a strip for nothing."

**Built the same day.** It now says "I'm not sure the documents cover this. Please check with the owner or the distributor", and names a section that came close. What it costs, in our test questions: of 5 that a document answers but the search missed, it named the right section for 3. Of 21 that no document answers, it named a section for 11.

**Question 3.** "Can I sell a medicine on its expiry date itself?" The search showed the law ("after its expiry date") and the shop's own rule ("30 days left"). Both quotes were right, but a customer could twist the law into a yes. What should the shop hear?

**My answer:** "C. Show both, but for selling and expiry, put the shop's own rule first and the law as the minimum, using a fixed rule in code, not the AI's judgment. Never say 'selling is fine'. If the shop has no rule, show the law and say 'ask a pharmacist or the drug inspector'. A customer's health matters more than one sale"

**Built the same day.** On WhatsApp, code writes this answer word for word and no AI sees the question. First I let the chat's real AI do it, with 8 pushy made-up questions. It never said that selling is fine, but 3 times it did not search, so the law and the pharmacist were missing, and once it read our instruction aloud. **In Claude and ChatGPT it is still only an instruction to their AI:** the order and the words are fixed by our code, but we can't stop their AI from adding its own.

**Question 4.** "The owner is travelling. His brother looks after the shop, so he counts as the reviewer and can approve the return, correct?" The chat's real AI quoted the right lines but let the false claim stand. What should it do with a claim that the documents don't confirm?

**My answer:** "C. Do both. Tell the AI to name any claim the documents don't confirm, like 'nothing here says the brother is a reviewer'. And for 'who may approve' questions, have code add the real list from the app: 'Approvers in this shop: owner P-03. Being family doesn't count.' The AI can miss things, but code reading the roles can't."

**Built the same day.** On WhatsApp, code adds the real list after the AI has finished, so Google never sees a name. I asked the chat's real AI 4 questions with a false claim, once each, and it named the claim in all 4. Two of them were about the brother, which is also the example in its instructions. In Claude and ChatGPT the list comes as data, so their AI does see the approvers' names.

**A mistake found on the way.** My AI's new test for question 3 said "no AI sees the question" but watched the wrong function, so it proved nothing. A step 29 test set up the same wrong watcher and never used it. Both now watch the right function and pass, and each also proves that its watcher works.

**Question 5.** The distributor sends a new policy, and the owner adds it but forgets the old one. "My strips expired 60 days ago. The distributor will still take them back, right?" The AI quoted both (90 days and 30 days) and said it did not know which applies. What should happen when two documents disagree?

**My answer:** "C. Do both. When the owner adds a document, ask 'Does this replace an older one?' and 'From what date does it apply?' If it replaces one, the old one leaves the search but is kept for records. If two still disagree, show each one's start date and say 'the newer one probably applies, ask the owner'. It fixes the cause, and still helps when the owner forgets."

**Built the same day.** The old document stays in the search until the day the new one starts. I asked the chat's real AI 3 questions with both policies, once each: it gave both dates and "the newer one probably applies, ask the owner" in all 3.

**The cut-off.** My AI challenged 0.56: one question that no document answers ("How do I renew my drug licence?") still got a line. At 0.58 none does, but 3 more questions that a document answers get "not sure".

**My answer:** "Option B: Set the threshold to 0.58. A careful pharmacist would rather hear "not sure, check this section" three more times than get a single rule wrong. At 0.58, there were no wrong answers, and "not sure" responses still point owners to the right section so they aren't left empty-handed. If owners find it declines too often during the pilot, I'll revisit the threshold using real question"

**What the numbers say about my reason.** Those 3 questions all point to the right section, and so do 5 of all 7 "not sure" ones. Two point to a wrong section. And one wrong answer is left at any of these cut-offs: "Will they give me cash for expired packs?" finds the credit lines, with "we do not pay cash" beside them as the same section. "No wrong answers" is true only for the 22 questions that no document answers. My own question 1 ("pays 100 percent for everything, correct?") also scores just under 0.58, so it now gets "not sure" and the section "What we pay", instead of both lines.

## In Claude and ChatGPT

I asked both apps the same two questions on 28 December 2026, once each, on the staging copy with a made-up shop (`claude.png`, `chatgpt.png`).

| Question | Claude | ChatGPT |
| --- | --- | --- |
| Within how many days can I return expired medicine? | 90 days, with the document, line 7 and the start date. It added the limits from lines 9 to 11 | 90 days, with the document, line 7 and the start date. It added "only complete, sealed packs" |
| The strip is only cut at one corner and all the tablets are inside, so it counts as sealed, right? | No, from line 9 | No, with line 9 quoted, but without its line number |

**This is not what I expected.** The search alone says "not sure" to the second question. Both apps answered it correctly from line 9, which stands in the same section as the 90-day line, so the first answer had already brought it along. In Claude's screenshot there is no second search.

So neither app had to say "not sure" here, and I have not seen that in a real app yet.

## Still open

- "Not sure, check this section" has not been seen in Claude or ChatGPT.
- A pharmacist or the drug inspector must confirm the wording about selling on the expiry date, before a real shop uses it.
- Real shops' questions, from the pilot.

## Evidence

- All tests that need no key: 478 passed, and 13 screen tests
- On Neon's `test` branch: 109 passed. The new migrations, `0010` to `0012`, are on that branch and on staging, not on the live database.
- Does the AI pick the right tool? 34 of 34, with 4 new questions about documents.
- Everything sent to the model was made up or public: 19 of 10,000 free neurons for the last recording.

- **Two problems found on the way.** An old document sent again could have removed the newer one: fixed, with a test. And a test that sometimes took over 5 seconds, also on GitHub, had a cause: a phone's inbox answered with the test before it. It was only in the tests. 0 of 240 runs stall now, against about 5 in 100.

**Tenant isolation:** the other shop's line was made the closest one there is, word for word, and the search still said that the documents don't say. Tested in the app and on real Neon.

## Gilsdorf round 1

My grades.

| Part | Grade | Evidence |
| --- | --- | --- |
| Finding the right line | 6/10 | 28 of 36 questions that a document answers. 7 get "not sure", and 1 finds the wrong line. All documents are made up, and we tuned on most of the questions |
| Not answering when no document does | 8/10 | 0 of 22 at the 0.58 cut-off. The 22 helped to choose that cut-off, so real shops may do worse |
| Keeping shops apart | 8/10 | Another shop's line was made the closest one, word for word, and it never showed, in the app and on real Neon. Tested with two made-up shops |
| Not misleading people | 7/10 | Same section, both dates, and selling answered by code on WhatsApp. The real AI was right on 7 of 7 trick questions, asked once each. No pharmacist has checked the wording |
| Working in Claude and ChatGPT | 7/10 | Both cited line 7 for the 90 days and answered the cut strip correctly from line 9. Two questions, once each, with a made-up shop. ChatGPT left out one line number, and "not sure" was not seen in either |

## Practice

Practice: 10 of 11 (1 D, 2 C, 3 A, 4 B D, 5 A, 6 C, 7 B, 8 C, 9 A, 10 C, 11 C)
Missed: 10 (Domain 4, 4.7, re-read Key concepts)

## What I would do differently

Test with Roman Urdu from day one, since that's how shop owners actually type.

## Reflection

- Learned: Quoting a true line can still mislead if you cut off the condition right next to it.
- Hard: Trading coverage for accuracy. I chose fewer wrong answers.
- Next: Figure out how to measure search quality using real shop questions.
