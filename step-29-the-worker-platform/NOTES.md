Done when: every worker is refused anything outside my rules, no real shop data goes to an AI I didn't approve, and the read-only API works with keys the owner controls.

Route: my AI co-founder built it; I set the rules for each worker and each kind of data.
Hours: about 1

# Step 29 notes: The Worker Platform

**Not deployed.** What I left out, and why, is listed below. I did this step after step 30.

## What I did

- **My policy** is in `venture/product/docs/platform-policy.md`, and the code now refuses anything outside it.
- **Two workers with written rules:** what each may use and spend. I can pause one for every shop, and it tells people so.
- **Which AI sees what:** a real shop's data is not sent to Google at all while we are on the free plan. Phone numbers, emails and CNICs are cut from text first.
- **When the AI is down,** the chat says so. A test found that it used to say "that is not a bill".
- **A read-only API** for a shop's own software, with keys the owner makes and stops.
- **The weekly report** now shows which worker sent what kind of data to which model.

## The open model trial

GLM-4.7-Flash against our Gemini, on 42 made-up questions: 37 right against 40. GLM costs about a third for each right answer. Both failed the same two questions, about approving without the page. Neither approved anything. My policy lets an open model see public rules only, so nothing changes in the app. Details: `venture/docs/model-trial.md`.

## What is missing from this step

| Part | Why |
| --- | --- |
| Personal details in a bill **photo** | My exception, on the paid plan only. The permission message says so, and the owner covers numbers when that is easy |
| A person's name in a typed message | Code can't find names. Step 31 |
| Webhooks and AI Gateway | Left out on purpose. Both could send or keep shop data outside my rules |
| A week's report on staging, and a routing change from it | Staging does not exist yet, and there is no real work to report. No numbers were made up |

## My main decision

A shop's data goes only to Google's paid plan, and personal data to no AI. If that AI is down, we wait and tell the shop. My reason: so data never goes to an AI I didn't approve.

## Evidence

- All tests that need no key: 441 passed, run in three parts. 18 of them are new
- On Neon's `test` branch: 102 passed, none failed. The new migration, `0009`, is on that branch only.
- Screen tests: 13 of 13. The production build works

**Tenant isolation:** a key for one shop gets nothing from another, whatever the request names. A stopped key is refused at once. A model never gets a kind of data it may not see, and there is no second model to fall back to.

## Gilsdorf round 1

| Part | Grade | Evidence |
| --- | --- | --- |
| Worker rules | 8/10 | Refused in code, with a test for each rule. Only two workers, both ours |
| AI and data rules | 6/10 | Text and plans are covered. A photo's personal details are not |
| Read-only API | 8/10 | Tested in the app and on real Neon. No shop's software has used it |
| Open model trial | 7/10 | Both models, the same questions, 12 of them kept back. One run only, and the time for GLM is not a fair number |

## Practice

Practice: 11 of 11 (1 B, 2 C, 3 D, 4 A, 5 B, 6 A D, 7 C, 8 D, 9 A, 10 B, 11 A)
Missed: none

## What I would do differently

I would write the data rules before choosing any AI.

## Reflection

Draft, to rewrite in my own words:

- What I learned: a rule written in a document is only a wish until the code refuses to break it.
- What was hard, and how I got past it: "no personal data to any AI" is easy to say, but a photo can hide a phone number. I wrote the gap down instead of hiding it.
- What I will learn next on my own: how to test two AI models fairly, by the cost of a job done right.
