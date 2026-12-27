# Data permission (step 17)

Date: 24 December 2026. Status: draft for the founder's review; retention confirmed by the founder on 24 December 2026; P-03's reply is pending.

Before the first real bill photo is processed, the pilot shop gives written permission for the specific data this slice touches, as step 17 asks and `docs/privacy-and-evidence.md` sets out. This page lists that data, why we need it, where it is stored, who can see it and how long it is kept. It then gives the short request to send pilot shops and the space for redacted replies. Pilot shops are codes only. A real shop name, owner name or phone number is never written here; originals stay in the founder's private folder outside the repo.

## 1. The slice this covers

Expiry tracking for small medical stores: the owner sends a distributor bill photo on WhatsApp, the worker reads the list of batches (medicine, batch, expiry, quantity) and sends it back, the owner confirms or corrects a line, and the confirmed list updates the shop's expiry ledger and flags batches expiring in the next 30 days. Version 1 is expiry only: no sales register, no stockout warnings, no reminders, no monthly profit close.

The only pilot shop so far is **P-03**. A non-binding letter of intent was signed on 23 December 2026 for a free 4-week pilot from about 4 January 2027, agreeing to send distributor bill photos and feedback (`../evidence/letter-of-intent.md`). That letter covers sending the bill photos; the request below adds the written permission for how the data is stored, who sees it and how long it is kept.

**No real bill goes through Google until the paid Gemini plan is on, with no exception** (founder, 27 December 2026). A shop's written yes doesn't change this. On the free Gemini plan we use today, Google's terms say people at Google may read what we send, that it may be used to improve Google's products, and that confidential or personal data should not be sent (https://ai.google.dev/gemini-api/terms, read on 27 December 2026).

As of 24 December 2026 no real bill photo has been processed: the step 16 worker runs on made-up fixture data only. Do not process the first real photo until the shop's written reply is in hand and a redacted copy is pasted in section 6.

## 2. What the slice touches

| Data | Why we need it | Where it is stored | Who can see it | How long we keep it (confirmed 24 December 2026) |
| --- | --- | --- | --- | --- |
| **Distributor bill photos** sent on WhatsApp. A bill typically shows the shop's name, address or phone, the distributor's name, invoice number and date, medicine names, batch numbers, expiry dates, quantities, prices, and possibly a salesman's name. | To read the batches, expiry dates and quantities into the list the owner checks; to re-read a line the owner corrects; as evidence of what the owner sent. | The WhatsApp chat; the copy our worker receives in the founder's Cloudflare account (Durable Object storage and our own storage); the photo is sent to the AI model provider (Google Gemini) to be read. | The founder. On Google's free plan, people at Google may also read the photo (27 December 2026). Google's Gemini API processes the photo to return the read lines, and WhatsApp (Meta) carries the message. Not the distributor, not the tax office, not other shops, not the founder's AI coding chats. | During the free pilot, deleted within 30 days after the pilot ends. Deleted within 7 days whenever the owner asks. |
| **Read lines (AI draft)**: medicine, batch, expiry, quantity, and price if read; which lines the AI is unsure about; the worker's message back. | To show the owner the list to confirm or correct; to count how many lines were read right in week 1. | The worker and our own database (Neon on the founder's account, row-level security); the model provider processes the text in the prompt. | The founder only. | Same as the bill photos. |
| **Owner's replies on WhatsApp**: confirmations, corrected lines, captions, and the shop's WhatsApp number. | The correction is what enters the ledger; the replies are the record of what the owner approved. | The WhatsApp chat; the worker and our database; anonymized counts in the founder's private pilot notes. | The founder only. | Same as the bill photos; the WhatsApp number only while the shop is in the pilot. |
| **The shop's expiry ledger**: confirmed lines per batch (medicine, batch, expiry, quantity, price if read, source bill date, confirm/correct state, near-expiry flag). | This is the product's record: which batches expire soon and what they are worth. A later bill updates it. | Our own database (Neon, row-level security), under the shop code only. The mapping from code to real shop is in the founder's private folder. | The founder only. | During the free pilot, deleted within 30 days after the pilot ends unless a paid plan is agreed in writing first. Deleted within 7 days whenever the owner asks. |
| **Pilot measurements**: lines read right per bill, time to review, notes on what failed. | The pilot's own goal: week 1 checks reading accuracy, and timed reviews replace the guessed review minutes. | Anonymized counts in `venture/` under the code; raw material in the founder's private folder. | The founder; anonymized counts may be shared with the academy's grader. | Anonymized counts stay as evidence; raw material is deleted with the pilot data. |

### What we do not collect

- The shop's sales register, customer or patient details, staff records, bank details or tax filings: not part of this slice.
- Payments: the pilot is free, so no fee, bank or card details are collected.
- Audio or video: this slice works from bill photos and text replies only.
- The owner's real name, shop name or phone number: never in the repo, in AI coding chats or in anything shared. They live only in the founder's private folder outside the repo (and on WhatsApp).

## 3. Where the data goes

1. The owner sends a bill photo on WhatsApp. WhatsApp (Meta) carries it to the worker.
2. The worker runs in the founder's Cloudflare account, one Durable Object per conversation. It sends the bill photo with the reading prompt to the AI model (Google Gemini; Gemini 3.5 Flash Lite is the economy default in `foundation-memo.md`).
3. The worker sends the read list back to the owner in the chat. The owner confirms or corrects a line.
4. Only the confirmed lines are written to the shop's expiry ledger in our own database (Neon, row-level security, the shop set from the signed-in link or job, never from the message or the model).
5. Near-expiry flags and answers are computed from the ledger in code, not from the chat.

The WhatsApp channel and the ledger database are built in the coming MVP steps, not yet built as of 24 December 2026. If the architecture in `venture/product/docs/architecture.md` moves any of this data, update this page and the request together before sending either.

## 4. Retention and deletion (confirmed by the founder, 24 December 2026)

- **Default:** keep the data while the shop is in the free 4-week pilot, then delete bill photos, read drafts, worker messages and the ledger within 30 days after the pilot ends. The 30 days let the founder finish the accuracy count and the gate evidence. Anonymized counts stay as evidence.
- **If the pilot becomes a paid service:** set retention in writing with the shop before the first paid month, and check record-retention duties with a qualified accountant before promising anything. (The KSoR rules mention six-year tax records and three-year pharmacy records, longer while a proceeding is pending; that is the shop's duty, not a reason for us to keep data by default.)
- **On request:** if the owner asks for deletion, delete our copies (worker storage, database, stored photos) within 14 days and confirm in writing (changed from 7 by the founder on 27 December 2026, to cover the daily copies). In practice: delete within 7 days, and the copies run out 7 days later. A bare record of approvals and dates stays for 6 months. The owner can also delete the chat on their own phone; the founder deletes the chat on the pilot number too.
- **End of pilot without continuing:** same deletion rule, confirmed to the owner in writing.

## 5. The permission request to send

**Don't send this until Google's paid plan is on.** It describes the paid plan, and it is not true before that.

Send this as a WhatsApp message and wait for a written reply. If the founder changes the retention numbers in section 4, change them here too.

**Roman Urdu**

```text
Assalam-o-Alaikum. Main Ayesha, Azam Town se. Woh 4 haftay ka free expiry-tracking pilot jo hum ne tay kiya tha, us ke liye aap ki likhit ijazat chahiye. Sirf is data ke liye:

1. Jo distributor bill ki tasveerein aap WhatsApp par bhejenge.
2. Jo AI bill se parhe: dawai ka naam, batch, expiry, quantity aur price.
3. Aap ke jawab, jab aap list confirm karein ya koi line theek karein.
4. Aap ki dukaan ka expiry ledger jo in confirm ki hui lines se banta hai.
5. App ke baare mein aap ki raaye ke chhotay notes, aap ke naam ke baghair.

Yeh data is liye hai ke bill parh kar list aap ko bhejun, aap use theek karein, aur qareeb khatam hone wali dawaiyan batayein. Pehle hafte mein main yeh bhi count karti hoon ke kitni lines sahi parhi gayin.

Data mere apne cloud accounts (Cloudflare aur ek database) mein rehta hai, aur tasveer ko parhne ke liye AI model (Google Gemini) ko di jaati hai. Main Google ka paid plan istemal karti hoon: Google kehta hai ke woh is data ko apni cheezein behtar karne ke liye istemal nahi karta, lekin ghalat istemal rokne ke liye thore waqt ka record rakhta hai. Tasveer WhatsApp ke zariye aati hai. Google poori tasveer parhta hai, is liye agar bill par kisi salesman ka naam ya number ho to woh bhi us ke saath jata hai. Asaan ho to number chhupa kar bhejein. Aap message mein kisi ka naam likhein to woh bhi Google ko jata hai, is liye naam na likhein. App mein sirf aap, aap ke log aur main dekh sakti hoon: na distributor, na tax office, na koi doosri dukaan. Jo main likhti hoon us mein aap ka naam ya dukaan ka naam nahi hota, aap ka ek code hota hai.

Pilot ke dauran data rehta hai aur pilot khatam hone ke 30 din baad delete kar diya jayega. Aap kabhi bhi keh sakte hain, main 14 din mein delete kar doon gi. Sirf yeh record 6 mahine rehta hai ke kya manzoor hua aur kab: is mein naam, dawai ya price nahi hoti.

Aap ka sales register, customer ki tafseel ya payment main nahi leti; pilot free hai. 

Ijazat dene ke liye yahi reply kar dein: "Haan, ijazat hai." Is se aap kisi cheez ke paband nahi hote; aap kabhi bhi rok sakte hain.
```

**English**

```text
Hello. I'm Ayesha from Azam Town. For the free 4-week expiry-tracking pilot we agreed on, I need your written permission for this data only:

1. The distributor bill photos you send me on WhatsApp.
2. What the AI reads from each bill: medicine, batch, expiry, quantity and price.
3. Your replies when you confirm the list or correct a line.
4. Your shop's expiry ledger, built from the lines you confirm.
5. Short notes of what you tell me about the app, without your name.

I use this data only to read the bill, send you the list to check, and tell you which batches are close to expiry. In the first week I also count how many lines were read right.

The data is kept in my own cloud accounts (Cloudflare and a database), and the photo is sent to an AI model (Google Gemini) to read it. I use Google's paid plan: Google says it doesn't use this data to improve its products, but it keeps logs for a limited time to check for misuse. The photo comes to me through WhatsApp. Google reads the whole photo, so if a salesman's name or number is on the bill, that goes with it. Please cover the number when that is easy. If you type a person's name in a message, that goes to Google too, so please leave names out. In the app, only you, your people and I can see it: not your distributor, not the tax office, not any other shop. In anything I write or share, your name and your shop's name are removed; you are a code.

I keep it during the pilot and delete it 30 days after the pilot ends. You can ask me at any time and I will delete it within 14 days. Only a bare record of what was approved, and when, stays for 6 months: no names, medicines or prices.

I do not take your sales register, customer details or payments; the pilot is free of charge.

To give permission, reply: "Yes, I agree." This does not commit you to anything, and you can stop at any time.
```

## 6. Redacted replies

Paste only the redacted reply: remove the owner's name, shop name, phone number and signature. The original stays in the founder's private folder outside the repo and on WhatsApp, never here. A verbal yes is not enough; ask for the reply in writing.

### P-03 (pilot shop)

- **Letter of intent:** signed 23 December 2026, non-binding, free 4-week pilot from about 4 January 2027 (`../evidence/letter-of-intent.md`; blurred copy in `../evidence/loi-signed-blurred.jpg`).
- **Request sent:** pending (date and channel to fill in when sent)
- **Reply received:** pending
- **Redacted reply:** paste below when it arrives

```text
PENDING: paste P-03's redacted reply here, with name, shop name, phone number and signature removed.
```

A further pilot shop gets the same subsection and the same request, with its own code.

## 7. Open items for the founder

- **Switch to Google's paid plan before the first real bill** (step 24, finding 11). Section 5 already describes the paid plan and names WhatsApp (27 December 2026). `privacy-notice.md` still describes the free plan: change it on the day of the switch, **before the request is sent**.
- Check section 3 against `venture/product/docs/architecture.md` (written 24 December 2026) and update this page and the request if the storage or model provider changes.
- Send the request to P-03 before the first real bill photo, then paste the redacted reply in section 6.
