Done when: Every place personal data can go has a clear rule and reason, our checks catch numbers, emails, and accounts, and no test secrets reach the AI or logs.

Route: My AI helper listed the paths and ran tests, and I chose the rule for each one.
Hours: about 1

# Step 31 notes: Keep Personal Data in Its Place

**Not finished, so not tagged.** The step asks for OpenAI's Privacy Filter beside the app. I chose not to install it for now.

## What is done

- **Every path text can take** is listed in `venture/product/docs/personal-data-flows.md`: ten of them. I chose the rule for each.
- **A made-up test set** of 103 texts, in English, Roman Urdu and Urdu script.
- **Our own rules, measured:** they find phone numbers, emails and bank accounts, and **no names at all** (0 of 51).
- **Planted details:** a test puts made-up numbers, an email, an account and a CNIC in a message and on a bill, and none reaches the AI or the logs.
- **`privacy-check`,** a small script that looks for numbers, emails, CNICs and bank accounts in the staged files before a commit. How to run it: `venture/toolkit/privacy-check/README.md`. Its test found that the app counted some mobile numbers twice; that is fixed.

## My main decision

A person's name in a typed message goes through to Google for now. Shops are told, and asked to leave names out. It is a **known gap** in my own rule "no personal data to any AI". On the free plan, nothing from a real shop is sent at all.

## What is missing from this step

- The filter itself, and its numbers. My choice.
- The talk with a privacy reviewer: started, not finished.

## Evidence

- Our rules on 103 made-up texts: 16 of 16 phone numbers, 4 of 4 emails, 3 of 3 bank accounts, 3 of 4 CNICs, **0 of 51 names**. Nothing was marked by mistake.
- All tests that need no key: 444 passed, and 13 screen tests
- `privacy-check`: its 4 tests pass. On this commit: nothing found in 8 files

**Tenant isolation:** nothing new is stored, so there is no new wall to test.

## Privacy reviewer talk

My AI plays a privacy reviewer for a group that wants to offer the app to its shops. My answers are word for word.

**Question 1.** You let people's names go to Google, and your own test found 0 of 51. Why should I accept that, and what exactly do you tell the shop?

**My answer:** "Do not just ignore it, and I do not hide it. Numbers, emails, ID numbers, and bank accounts get removed before anything goes to Google. Names do not, because the free plan cannot run a name filter yet. So I list it as a known gap. The consent note tells the shop clearly that names in typed messages can reach Google, and asks them not to type names. A name by itself, with no number, is low risk here. I will add a name filter when I move to a paid plan."

## Gilsdorf round 1

**Draft, for me to check. These are not my grades yet.**

| Part | Grade | Evidence |
| --- | --- | --- |
| Every path, with a rule | 8/10 | Ten paths, each with my rule and reason. Two rules depend on people: no real names in notes, and running `privacy-check` by hand |
| Finding numbers, emails and accounts | 8/10 | 26 of 27 in 103 made-up texts, and nothing marked by mistake. The same AI wrote the texts and the rules |
| Finding names | 1/10 | 0 of 51. Written down as a known gap, not fixed |
| Keeping details from the AI and the logs | 7/10 | Planted numbers, email, account and CNIC reached neither, in a test. A bill photo still goes whole |
| The filter the step asks for | 0/10 | Not installed. My choice |

## Practice

Practice: 9 of 10 (1 C, 2 A D, 3 B, 4 D, 5 A, 6 C, 7 B, 8 B, 9 A D, 10 B)
Missed: 8 (Domain 4, 4.14, re-read Key concepts)

## What I would do differently

Decide what personal data the app needs before building, not after.

## Reflection

- Learned: A rule can catch numbers and still miss all names (0 out of 51).
- Hard part: Picking between a free setup and strong privacy. I listed names as a known gap and wrote it in the message for shops.
- Next: Learn how a name filter like Privacy Filter works.
