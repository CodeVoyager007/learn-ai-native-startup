# Platform policy

Decided by the founder on 27 December 2026 (step 29). The code follows it in `src/platform/`, and `test/platform/policy.test.ts` checks it.

## 1. The workers

| Worker | Its job | What it may use | What it must never do |
| --- | --- | --- | --- |
| Chat assistant, version 1 | Reads a bill photo, answers about expiring stock, drafts a bill or a return | Four tools. A person approves every bill and return on the signed page | Approve, change stock or message a distributor by itself |
| Monthly run, version 1 | On the 1st, finds what expires and drafts returns | One process. No AI model | Spend over Rs 10, or contact anyone outside the shop |

The founder can pause, resume or retire a worker for every shop: `scripts/worker.mjs`. A paused worker gets no new work and says so. A third one, `document-index` (step 32), only turns text into numbers. A job that is already running is left to finish.

## 2. Which AI may see which data

| Data | Which AI | How the code keeps to it |
| --- | --- | --- |
| Public rules | Google's paid plan, or an open model on Cloudflare | Cloudflare's `bge-m3` turns them into numbers for the search |
| A shop's data: medicines, prices, bills | Google's paid plan only | On the free plan, a real shop's message or photo is not sent. The chat says so |
| A shop's documents and questions, only to turn them into numbers | Cloudflare's `bge-m3`: one exception (founder, 28 December 2026) | It writes no answer. Numbers and emails are taken out first |
| Personal data: a person's name, number, email or CNIC | No AI. It is removed first | Mobile numbers, emails and CNICs with dashes are cut from text. **See the gap below** |
| A test shop's made-up data | Google, free or paid | Only shops named in the `TEST_SHOPS` setting. Every other shop counts as real |

**The exception: a bill photo** (founder, 27 December 2026). A photo can show a salesman's name or number, and nothing we have can remove it. On Google's paid plan the whole photo may be sent anyway. The shop is told this in the permission message, and covers a number when that is easy. On the free plan no real photo is sent at all.

**Known gap: a name in a typed message** (founder, 27 December 2026). Our rules can't find names: 0 of 51 in our test. OpenAI's filter found 28 of 51, but almost none in Roman Urdu or Urdu, and it can't run on our free plan (`privacy-filter-eval.md`). So a typed name goes to Google with the message, on the paid plan only. We accept this for now and tell the shop.

## 3. When the AI is down

We wait and tell the shop. Nothing is sent to another AI. There is no second choice in the code, on purpose.

## 4. What goes to the AI with a message

Our instructions, that person's own chat, and the message, cut at 2,000 letters. Stock comes only through a tool, for that shop.

## 5. The API for a shop's own software

- **Read only, for now.** Two answers: the expiring list, and the money at risk.
- The owner makes and stops keys in the app. A key is shown once, and only its hash is kept.
- A key has the rights its owner has now. It stops when they leave or lose the role.
- 60 calls a minute for each key, and 10 keys for each shop.
- The description for developers is at `/api/v1/openapi.json`. It is made from the tools themselves.

## Left out on purpose

The founder left out two things that step 29 asks for: both could send or keep shop data outside these rules.

- **Messages to a shop's software (webhooks).** They would send data out.
- **Cloudflare's AI Gateway.** It would be a new place that can keep what shops send.
