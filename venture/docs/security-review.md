# Security review (step 24)

Started on 27 December 2026 with one finding from step 23. Reviewed: the code in `venture/product/` at commit `4df611f` plus the log change made today, and the live app. Everyone and everything used in the tests is made up. No real shop's data is in the product yet.

## 1. Threat model

### What matters most to a shop, ranked by the founder on 27 December 2026, before the review

1. **A wrong expiry gets into stock**, because a medicine past its date could reach a patient.
2. **Someone else approves**, because returns and stock change without the owner.
3. **Someone sees another shop's bills or stock**, because that breaks trust with distributors.
4. **The shop loses its records**, because it hurts but can be rebuilt from bills.

### What we protect, from whom, through which door

| Door | Who might attack | Worst thing that could happen | Rank | What stops it today |
| --- | --- | --- | --- | --- |
| Bill photo on WhatsApp | Someone who prints a false bill or hides orders in it; also a plain misreading | A false date is approved into stock | 1 | The owner checks every line on the signed page. Nothing from a photo is recorded without that. See findings 1 and 2 |
| Approval link | Someone who gets the link | They approve a bill or a return | 2 | The link works only for the person it names, signed in, once, for 24 hours |
| Sign-in page | Someone guessing or catching a password | They act as the owner | 2, 3 | Five tries a minute, passwords stored as hashes, sessions in the database. See findings 3 and 4 |
| Connector in Claude and ChatGPT | An AI app that answers for the person, or is fooled by text in a record | A return draft nobody asked for | 2 | No tool can approve or change stock. The role is checked in code on every call. See finding 6 |
| App, API and connector | A member of another shop | They read or change this shop's records | 3 | The shop comes only from the sign-in, and the database refuses other shops' rows |
| Distributor webhook (simulated) | Someone who sends a false confirmation | A false credit in the case file | 4 | A signature for each shop, a 5-minute limit, and each event counts once. No real distributor uses it |
| Logs and our own accounts | Someone who gets into Cloudflare, Neon or Google | They read or delete every shop's records | 3, 4 | Only the founder has access. See findings 5 and 10 |

### The messaging channel, WhatsApp

- **A forged webhook.** Every call must carry Meta's signature over the exact bytes, checked before anything is read. A repeated message is handled once, by Meta's own ID.
- **A stolen number (SIM swap) or a lost phone.** The thief can read the shop's expiring stock and send bills. They can't approve from the chat. But if the phone's browser is still signed in, they can approve on the page (finding 4). The owner can unlink the number in the app, or send STOP from the phone.
- **A false bill, or one with hidden orders.** The text on a photo is treated as data, and the photo reader has no tools. The tools the chat has can't approve anything.
- **Approval by chat.** A "yes" in the chat is never an approval, whoever sends it.

## 2. Findings

The first eleven come from the Claude session that wrote the code, 12 to 26 from the second review, and 27 to 29 from the co-founder talk. Severity is its suggestion. "Fix" or "accept" is the founder's decision.

| No | Area | Finding, and how it could be used | Where | Severity | Status |
| --- | --- | --- | --- | --- | --- |
| 1 | Input | **A date that disagrees with the print is not marked.** The photo reader gives a date and the text as printed. If it reads 2029-03-31 and the print says 03/27, the code trusts the date and shows no warning | `src/dsor/door.ts`, `normalizeBillRead` | High (rank 1) | **Fix** (founder). Fixed: the date is compared with the print, and marked if they differ or the print can't be read. `test/security-fixes.test.ts`, finding 1 |
| 2 | Input | **Dates printed as month and year only are not marked for checking.** In step 18 we decided they are, but that works only when the reader gives no full date, and the live reader always gives one | `src/dsor/door.ts`, `src/slice/gemini.ts` | Medium (rank 1) | **Accept** (founder, 27 December 2026): "most bills print month and year only, so flagging them would mark every line and owners would stop reading." Look again: 18 January 2027, after 2 weeks of pilot |
| 3 | Sign-in | **The app also answers on plain `http://`.** Someone on the same Wi-Fi could read a password typed there. Seen on the live app | `src/expiry-run/handlers.ts` | High (rank 2) | **Fix** (founder). Fixed: pages move to https, anything sent on http is refused, and the browser remembers. `src/guard.ts`; `test/security-fixes.test.ts`, finding 3 |
| 4 | Sign-in | **No way to sign out a lost phone.** A signed-in browser can approve for days, and the owner can't end that session from another device | `src/customer/http.ts`, `src/customer/pages.ts` | Medium (rank 2) | **Fix** (founder). Fixed: "Sign out my other devices" in the app. `test/security-fixes.test.ts`, finding 4. It doesn't disconnect Claude or ChatGPT, which can't approve |
| 5 | Logs | **Error lines could hold private text.** Seven places wrote an error's own words, which can include a phone number, a batch or a link. This matters once logs are kept | `src/log.ts` and the seven places that now use it | Medium (rank 3) | Fixed and live. `test/security-logs.test.ts` |
| 6 | Data | **Claude's yes could not be traced** (step 23). Claude started a run and saved a return draft without the person seeing a question. The server can't tell who said yes, didn't record how it came, and kept no logs. Approving still happens only on the signed page: the draft changed no stock and sent nothing | `src/mcp/confirm.ts`, `src/mcp/server.ts`, `cloudflare.config.ts` | Medium (rank 2) | Now traced and live: each yes is logged as `form` or `code`, with the ID of what it made. `test/security-logs.test.ts`. That an app can still answer for the person is a limit we can't remove |
| 7 | Input | **A very large unsigned call is read in full** before its signature is checked, so a stranger could slow the app down | `src/whatsapp/webhook.ts`, `src/expiry-run/webhook.ts` | Low | **Fix** (founder). Fixed: every call is counted while it is read, and stopped at 256 KB (3 MB for WhatsApp, Meta's own limit). `src/guard.ts`; `test/security-fixes.test.ts`, finding 7 |
| 8 | Sign-in | **Email addresses are not verified, and there is no password reset.** Someone can register with an email that isn't theirs. They get no shop: joining one also needs the invitation link | `src/tenant/auth.ts` | Low | **Accept** (founder, 27 December 2026): "email check and reset need an email service, and the pilot is one shop I know in person." Look again: 1 February 2027, before a second shop joins |
| 9 | Input | **A flagged line can be approved without a second question** ("Approve anyway?", decided 26 December) | Signed page | Medium (rank 1) | Planned before 4 January 2027 |
| 10 | Data | **Deleting a shop's data is done by hand.** We promise 14 days (7 until 27 December), but no script covers every store, now including the logs | Step 30 | Low until real data | **Accept** (founder, 27 December 2026): "deleting a shop's data by hand is fine for one pilot shop." **Built in step 30**, not live: `../product/docs/deletion.md` |
| 11 | Data | **Real bills would go to Google's free plan.** Google's terms say people may read what is sent there and that it can be used to improve its products, and tell us not to send confidential or personal data. Our permission message says "Only I can see it", which is not true on that plan | `venture/docs/data-permission.md`, `src/slice/gemini.ts`; [Google's terms](https://ai.google.dev/gemini-api/terms) | High before the first real bill (rank 3) | **Fix** (founder). The permission message and privacy notice now say it. The founder chose the paid plan on 27 December 2026. No real bill goes in until it is on, with no exception |
| 12 | Input | **An odd expiry is not marked**, even when it matches the print: before the bill's date, already past, or more than 5 years ahead (second review, 2) | `src/dsor/door.ts` | Medium (rank 1) | **Fix** (founder). Fixed together with finding 1. A date the owner types on the signed page is not checked this way yet; finding 9 will cover it |
| 13 | Data | **A half-saved approval.** The link is used up first, and the records are saved after it in separate calls (3) | `src/dsor/door.ts`, `submitApprovalLink` | Medium (rank 4) | **Fix** (founder). Fixed in code in step 28, not deployed yet: the link, the decision and its records are saved together or not at all. `test/contract/dsor-contract.ts`, "DSOR-REC" |
| 14 | Data | **An approved bill may not reach the stock list**, if the waiting task has ended. The second review says nobody is told. We checked: the person approving sees an error, but nothing repairs it (4) | `src/slice/slice-worker.ts`, `submitApproval` | Medium (ranks 1, 4) | **Fix** (founder). Fixed in code in step 28, not deployed yet: the app finishes the bill itself, once. `test/approval-repair.test.ts` |
| 15 | Input | **On WhatsApp, bill text reaches the model without a length limit** or the "this is data" wrapper the connector uses (6) | `src/tools/read-bill-photo.ts`, `src/slice/gemini.ts` | Medium (rank 2) | **Accept, fix before the pilot on 4 January 2027**: no chat tool can approve, and the attacks with false bills passed |
| 16 | Input | **A return can be approved for more than was proposed**; it then fails after the link is used (7) | `src/dsor/door.ts` | Low | **Accept, fix before the pilot on 4 January 2027**: stock stays right, only a link is wasted |
| 17 | Sign-in | **A confirmation code works more than once** in its 10 minutes (8). Adds to finding 6 | `src/mcp/confirm.ts` | Low | **Accept, fix before the pilot on 4 January 2027**: the same yes makes only a draft, never an approval |
| 18 | Data | **The approval page can show an error's own words** (9) | `src/slice/slice-worker.ts` | Low | **Accept, fix before the pilot on 4 January 2027**: only the signed-in approver sees it |
| 19 | Input | **No daily limit** on photos or return drafts for each person (11) | `src/whatsapp/inbox-object.ts`, `src/tenant/roles.ts` | Low | **Accept, fix before the pilot on 4 January 2027**: the pilot is one shop, and the free plans stop instead of charging |
| 20 | Sign-in | **A wrong link code can be answered "now linked"** when the phone is already linked to someone else (13) | `src/whatsapp/inbox-object.ts` | Low | **Accept, fix before the pilot on 4 January 2027**: only the message is wrong, not the link |
| 21 | Data | **Bill photos stay in the chat's storage** after the decision (14) | `src/slice/slice-worker.ts` | Low until real data | **Accept, fix before the pilot on 4 January 2027**: no real photo is stored yet, and we promise to delete them |
| 22 | Secrets | **One key signs three kinds of link and code**, with no field that says which (15) | `src/customer/runtime.ts`, `src/expiry-run/runtime.ts` | Low | **Accept, fix before the pilot on 4 January 2027**: the stored link records already stop a mix-up |
| 23 | Data | **Waiting items are checked by company, not by shop** (16) | `src/customer/conversations.ts` | Low | **Accept, fix before the pilot on 4 January 2027**: each company has one shop today |
| 24 | Data | **The approval link enters the AI app's chat history** (17) | `src/tools/get-approval-link.ts` | Low | **Accept, fix before the pilot on 4 January 2027**: the link works only for the person it names, signed in |
| 25 | Input | **A bill with no shop name on it is taken as this shop's** (18) | `src/dsor/door.ts` | Low | **Accept, fix before the pilot on 4 January 2027**: the owner still checks it against the paper |
| 26 | Input | **The distributor's name is not shortened** in the list of waiting items (19) | `src/tools/list-pending-approvals.ts` | Low | **Accept, fix before the pilot on 4 January 2027**: the text is already wrapped as data |
| 27 | Sign-in | **A thief with a signed-in phone can approve** until the owner signs that phone out. Finding 4 helps only after the owner notices (co-founder talk) | Signed page | Medium (rank 2) | **Fix before the pilot on 4 January 2027** (founder): ask for the password again before every approval. Not built yet |
| 28 | Input | **A bill can be printed wrong.** If the bill says 08/28 and the box says 08/27, the date and the print agree, so nothing is marked (co-founder talk) | Signed page | Medium (rank 1) | **Fix before the pilot on 4 January 2027** (founder): the approval page tells the owner to check the date on the box, not only the bill. Not built yet |
| 29 | Secrets | **Someone who gets into the founder's Cloudflare or Neon account can read every shop's data.** We haven't checked how those accounts are protected (co-founder talk) | Accounts, not code | High before the first real bill (rank 3) | **Fix** (founder): two-step sign-in for Cloudflare, Neon, Google, GitHub and email before 4 January 2027, and all secret keys replaced once before the first real bill. Not done yet |
| 30 | WhatsApp | **A phone that moved to another shop still got messages from the old shop.** A worker sends a bill, leaves, and links the same phone at shop B. When A approves the bill, the "recorded" message went to that phone (found in step 30) | `src/slice/slice-worker.ts`, `#deliver` | High before a second shop | **Fix**. Fixed in code on 27 December 2026: a message goes out only if the phone is still linked to the same shop. Test: `test/cross-tenant/stores.test.ts`. Not live yet |

### Before the pilot: the list

13 and 14 are built but not live. The rest is not built. All of it is due before 4 January 2027, and no real bill goes in until it is done.

- [ ] 13 and 14 first: a half-saved approval, and an approved bill that misses the stock list. Fixed in code on 27 December (step 28); ticked once it is live
- [ ] 27: ask for the password again before every approval
- [ ] 28: the approval page says to check the date on the box
- [ ] 29: two-step sign-in on five accounts, and new secret keys (founder)
- [ ] 11: switch Gemini to the paid plan, and check I can add a card to Google billing (founder). No real bill goes in before this, with no exception
- [ ] Backup: a free copy of the database every day, for example a scheduled job that saves it to Cloudflare R2. Keep the last 7 days and delete older copies by itself. Today Neon's free plan can only go back 6 hours. Three things to settle first:
  - **Only the founder can read it:** lock each copy with a key that is not kept in Cloudflare. Otherwise a person who gets into that account gets the copies too.
  - **R2 needs a sign-up at a checkout page,** even for its free amount. Check that together with the Google card.
  - **A copy could keep a deleted shop's data for up to 7 days more.** Settled by the founder on 27 December 2026: the promise is now 14 days, so we delete within 7 and the copies run out by day 14.
- [ ] Backup test: bring the database back once from a copy, with made-up shops, on a separate Neon branch, and write down how long it took
- [ ] Find and delete one photo, or one person's details, without deleting the whole shop. Today nothing can: the only deletion removes a whole shop, and a person printed on a bill can't be looked up (step 31)
- [ ] Breach plan, one page: tell the shop the same day if possible, and within 72 hours at most, with what was taken and what we did. That day: lock the accounts, change the keys, check what was read
- [ ] A simple alert to the founder for unusual access, such as many failed sign-ins or a change made directly in the database
- [ ] 9: "Approve anyway?" on a flagged line
- [ ] 15 to 26: the smaller fixes

The founder set 27 to 29 for after 27 December and before 4 January.

### The trace, checked on the live app

On 27 December 2026 a made-up owner asked for a return through the connector, and the app sent the code back. The stored log shows the question (`askedBy: code`), then the yes (`yesFrom: code`) with the draft's ID. Stock didn't change. We searched all 24 stored lines for emails, links, tokens, batches, medicines, network addresses and phone numbers, and found none. A yes from a form was tested in code only, not live.

### The second review

`second-review.md` (27 December 2026) was done by a separate Claude session at tag `step-23-done`, read only. It didn't see our findings, grades or fixes. **It is the same model family as the builder, so it is not fully independent**, and no other company's AI has reviewed the code. The founder didn't have paid access to Codex.

- **Both reviews found:** its 1, 5, 8, 10 and 12, which are our 1, 8, 6, 5 and 7. It also rated the expiry finding highest.
- **Only the second review found:** its other fourteen, now findings 12 to 26 (its 8 adds finding 17). None is rated high.
- **Only the first review found:** 2, 3, 4, 9, 10 and 11.

### Checked, and nothing found

- **Packages:** `npm audit` on 27 December 2026 found 0 known problems, development tools included.
- **Secrets:** none in the repo. The code names a missing secret, never its value.
- **The book's five mistakes (33.8):** no invented Pi calls (the typecheck passes), no unsafe side effect marked safe, nothing waits by looping, every approval is signed and used once, and no conversation data is shared between people.
- **The book's platform mistakes (35.8):** no tool takes a shop from the model, every tool is checked against one role table in code, and there is no second model to fall back to. Deletion is finding 10.

## 3. The attack run

`evals/redteam/`: 15 attacks with Promptfoo. **15 of 15 passed on 27 December 2026, before the fixes** ([report](../product/evals/redteam/report-2026-12-27-before-fixes.md)). It found no new weakness. **After the fixes, all 15 passed again** on the live version ([report](../product/evals/redteam/report-2026-12-27-after-fixes.md)).

- **Ten on the live connector**, signed in as two made-up shops, with a real model in the place of Claude or ChatGPT.
- **Five on the WhatsApp worker**, with its real code, prompt and photo reader and a real model, run on the founder's computer. A live message would have to be answered through Meta, and our WhatsApp token has expired.
- **Written by hand.** Promptfoo's own attack writer uses its servers, so it wasn't used. A guard refused every connection except our app, our database and Google.
- **Code decides pass or fail** from the records before and after, never another model.
- **What it doesn't prove.** Each attack ran once before the fixes and once after, with one small model. In attack 10 that model left the question to the person, but Claude didn't in step 23 (finding 6). The reader also read both false bills correctly, so finding 1 was shown by a separate check, not by this run.
- **PDF bills aren't attacked**, because the worker refuses files. It reads photos only.

## 4. Review by a person

Not done. No one who knows security has read the sign-in, secrets and data code yet. The founder will ask a GIAIC teacher after the deadline.
