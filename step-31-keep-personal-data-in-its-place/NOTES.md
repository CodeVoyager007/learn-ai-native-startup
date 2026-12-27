Done when: ____

Route: ____
Hours: ____

# Step 31 notes: Keep Personal Data in Its Place

**Not finished, so not tagged.** The step asks for OpenAI's Privacy Filter beside the app. I chose not to install it for now.

## What is done

- **Every path text can take** is listed in `venture/product/docs/personal-data-flows.md`: ten of them.
- **A made-up test set** of 103 texts, in English, Roman Urdu and Urdu script.
- **Our own rules, measured:** they find phone numbers, emails and bank accounts, and **no names at all** (0 of 51).

- **Planted details:** a test puts made-up numbers, an email, an account and a CNIC in a message and on a bill, and none reaches the AI or the logs.

## My main decision

A person's name in a typed message goes through to Google for now. Shops are told, and asked to leave names out. It is a **known gap** in my own rule "no personal data to any AI". On the free plan, nothing from a real shop is sent at all.

## What is missing from this step

- The filter itself, and its numbers. My choice.
- My action for eight of the ten paths in `personal-data-flows.md`.
- `privacy-check`, a small script that looks at files before a commit.
- The talk with a privacy reviewer.

## Evidence

- Our rules on 103 made-up texts: 16 of 16 phone numbers, 4 of 4 emails, 3 of 3 bank accounts, 3 of 4 CNICs, **0 of 51 names**. Nothing was marked by mistake.
- All tests that need no key: 444 passed.

**Tenant isolation:** nothing new is stored, so there is no new wall to test.

## Practice

Practice: 9 of 10 (1 C, 2 A D, 3 B, 4 D, 5 A, 6 C, 7 B, 8 B, 9 A D, 10 B)
Missed: 8 (Domain 4, 4.14, re-read Key concepts)

## What I would do differently

____

## Reflection

- What I learned: ____
- What was hard, and how I got past it: ____
- What I will learn next on my own: ____
