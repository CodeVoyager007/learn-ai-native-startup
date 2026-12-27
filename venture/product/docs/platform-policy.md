# Platform policy

Decided by the founder on 27 December 2026 (step 29). The code follows it in `src/platform/`, and `test/platform/policy.test.ts` checks it.

## 1. The workers

| Worker | Its job | What it may use | What it must never do |
| --- | --- | --- | --- |
| Chat assistant, version 1 | Reads a bill photo, answers about expiring stock, drafts a bill or a return | Four tools. A person approves every bill and return on the signed page | Approve, change stock or message a distributor by itself |
| Monthly run, version 1 | On the 1st, finds what expires and drafts returns | One process. No AI model | Spend over Rs 10, or contact anyone outside the shop |

The founder can pause, resume or retire a worker for every shop: `scripts/worker.mjs`. A paused worker gets no new work and says so. A job that is already running is left to finish.

## 2. Which AI may see which data

| Data | Which AI | How the code keeps to it |
| --- | --- | --- |
| Public rules | Google's paid plan, or an open model on Cloudflare | No open model is connected yet |
| A shop's data: medicines, prices, bills | Google's paid plan only | On the free plan, a real shop's message or photo is not sent. The chat says so |
| Personal data: a person's name, number, email or CNIC | No AI. It is removed first | Mobile numbers, emails and CNICs with dashes are cut from text. **See the gap below** |
| A test shop's made-up data | Google, free or paid | Only shops named in the `TEST_SHOPS` setting. Every other shop counts as real |

**The gap: a photo.** A bill photo can show a salesman's name or number. The code can't see that, and Google reads the whole photo. Names in a text are not found either. So the rule "remove it first" is **not fully kept** yet. No real photo goes to any AI today, because we are on the free plan. Before we switch to the paid plan, the founder must choose what happens to photos.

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

## Not decided

- **Messages to a shop's software (webhooks).** The step asks for them. They send data out, and the founder chose read only, so they are not built.
- **AI Gateway.** The step asks that every AI call goes through Cloudflare's gateway. It is not set up: it would be a new place that can keep what shops send, unless its log is off.
