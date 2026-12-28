Done when: Every place personal data can go has a clear rule and reason, our checks catch numbers, emails, and accounts, and no test secrets reach the AI or logs.

Route: My AI helper listed the paths and ran tests, and I chose the rule for each one.
Hours: about 1

# Step 31 notes: Keep Personal Data in Its Place

**The filter:** the step asks for OpenAI's Privacy Filter beside the app. I measured it on my own computer ([report](privacy-filter-report.md)) and do not run it live, for three reasons: it misses names in Roman Urdu and Urdu, it marks expiry dates and medicines, and it needs Cloudflare's paid plan.

## What is done

- **Every path text can take** is listed in `venture/product/docs/personal-data-flows.md`: ten of them. I chose the rule for each.
- **A made-up test set** of 103 texts, in English, Roman Urdu and Urdu script.
- **Our own rules, measured:** they find phone numbers, emails and bank accounts, and **no names at all** (0 of 51).
- **Planted details:** a test puts made-up numbers, an email, an account and a CNIC in a message and on a bill, and none reaches the AI or the logs.
- **OpenAI's Privacy Filter, measured on my computer:** 28 of 51 names, against 0 with our rules. It found 9 of 12 names in English messages, 1 of 10 in Roman Urdu and 0 of 6 in Urdu script. It also marked 19 things by mistake, expiry dates among them. The report: [privacy-filter-report.md](privacy-filter-report.md).
- **`privacy-check`,** a small script that looks for numbers, emails, CNICs and bank accounts in the staged files before a commit. How to run it: `venture/toolkit/privacy-check/README.md`. Its test found that the app counted some mobile numbers twice; that is fixed.

## My main decision

A person's name in a typed message goes through to Google for now. Shops are told, and asked to leave names out. It is a **known gap** in my own rule "no personal data to any AI". On the free plan, nothing from a real shop is sent at all.

## What is missing from this step

- The chat's quality with and without the filter's masking was not measured, because the filter does not run in the app.
- A test of whether the chat gets worse when the supplier's name is hidden.
- Finding and deleting one photo, or one person's details. Due before 4 January 2027.

## Evidence

- Our rules on 103 made-up texts: 16 of 16 phone numbers, 4 of 4 emails, 3 of 3 bank accounts, 3 of 4 CNICs, **0 of 51 names**. Nothing was marked by mistake.
- The filter used about 2 GB of memory and about 0.2 seconds for a message on my computer.
- **On Cloudflare's free plan, tried once** with a throwaway Worker: the Worker uploaded, its container was refused. Cloudflare said: "Deploying containers requires the Workers Paid plan." The filter's own image was never uploaded, because that needs Docker, which I don't have. The throwaway Worker was deleted and the live app was not touched.
- All tests that need no key: 444 passed, and 13 screen tests
- `privacy-check`: its 4 tests pass. On this commit: nothing found in 8 files

**Tenant isolation:** nothing new is stored, so there is no new wall to test.

## Privacy reviewer talk

My AI plays a privacy reviewer for a group that wants to offer the app to its shops. My answers are word for word.

**Question 1.** You let people's names go to Google, and your own test found 0 of 51. Why should I accept that, and what exactly do you tell the shop?

**My answer:** "Do not just ignore it, and I do not hide it. Numbers, emails, ID numbers, and bank accounts get removed before anything goes to Google. Names do not, because the free plan cannot run a name filter yet. So I list it as a known gap. The consent note tells the shop clearly that names in typed messages can reach Google, and asks them not to type names. A name by itself, with no number, is low risk here. I will add a name filter when I move to a paid plan."

**Question 2.** Your shops mostly send photos, not typed messages. A distributor's bill often has the salesman's name and mobile number printed on it. He never agreed to anything and has never heard of you. What happens to his details when that photo arrives: who gets them, how long are they kept, and what would you do if he called and asked you to delete them?

**My answer:** "First, a correction: bill photos go to Google whole, and ID numbers with no dashes aren't removed, so my last answer was too broad.

For the salesman: WhatsApp brings the photo in, Cloudflare keeps it, and Google reads it—only on the paid plan. Before that, no real photo goes to Google. We keep photos for the pilot plus up to 30 days, and Cloudflare can bring a deleted one back for 30 more days.

If he called to delete his photos: I can't delete one person yet, only a whole shop. So I'd look up the shop's photos using his details, delete them by hand, and tell him about the 30-day restore window. Deleting one person is next after this."

**Question 3.** In your list you marked the supplier's name as "Pass" (path 3). In small markets, a supplier is often one man using his own name, like "Haji Rafiq Traders". That is a person's name going to an AI. Why isn't it hidden like a phone number, and what would break if you did hide it?

**My answer:** "The supplier name is the business name on the bill, and the app needs it. Together with the invoice number, it's how we catch the same bill sent twice, and it tells the owner whose bill they're approving. If I hid it, duplicate checks would break and the owner couldn't tell bills apart. Also, my rules found 0 of 51 names, so I couldn't hide it reliably anyway. I haven't tested whether the AI works worse without it. That's a test I should run before deciding for sure"

**Question 4.** Is the shops' data anonymized before it goes to the AI? Yes or no? And which test or number proves your answer?

**My answer:** "No, not fully. Typed text is mostly cleaned—26 of 27 numbers, emails, bank accounts, and ID numbers get removed, and the one miss was an ID without dashes. Planted test details hit neither the AI nor the logs. Names aren't removed (0 of 51), though, and photos go to Google whole. So the honest answer is: numbers yes, names and photos no. Shops get that in the consent note."

**What the reviewer found by checking my answers against the code:**

- **Question 1** was too broad. I corrected it in question 2.
- **Question 2:** nothing can find or delete one photo yet, not even by hand. It is now on the before-pilot list.
- **Question 3:** duplicate checks would not break. Our own code does them from our stored copy, not the AI's. What nobody has tested is whether the chat gets worse without the supplier's name.
- **Question 4** holds. The consent note says it, but no shop has been sent it yet.

## Gilsdorf round 1

| Part | Grade | Evidence |
| --- | --- | --- |
| Every path, with a rule | 8/10 | Ten paths, each with my rule and reason. Two rules depend on people: no real names in notes, and running `privacy-check` by hand |
| Finding numbers, emails and accounts | 8/10 | 26 of 27 in 103 made-up texts, and nothing marked by mistake. The same AI wrote the texts and the rules |
| Finding names | 2/10 | In the app: 0 of 51. The filter found 28 of 51 on my computer, but 1 of 16 in Roman Urdu and Urdu. A known gap, not fixed |
| Keeping details from the AI and the logs | 7/10 | Planted numbers, email, account and CNIC reached neither, in a test. A bill photo still goes whole |
| The filter the step asks for | 5/10 | Measured on 103 texts, by kind and by language, with its mistakes. Not in the app, and masking was not tried on the chat |

## Practice

Practice: 9 of 10 (1 C, 2 A D, 3 B, 4 D, 5 A, 6 C, 7 B, 8 B, 9 A D, 10 B)
Missed: 8 (Domain 4, 4.14, re-read Key concepts)

## What I would do differently

Decide what personal data the app needs before building, not after.

## Reflection

- Learned: A rule can catch numbers and still miss all names (0 out of 51).
- Hard part: Picking between a free setup and strong privacy. I listed names as a known gap and wrote it in the message for shops.
- Next: Learn how a name filter like Privacy Filter works.
