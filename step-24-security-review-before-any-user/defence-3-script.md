# Defence 3 script (about 4 minutes 30 seconds)

**DO** = what to do. **SAY** = what to read aloud. Files are in `venture/product/` unless the path says more.

## Before you record

- Open these tabs, in this order:
  1. The app, signed in to your demo shop
  2. Claude, connected to Expiry Tracking, in a new chat
  3. Your editor: `src/tools/propose-return.ts`, `src/mcp/confirm.ts`, `src/dsor/door.ts`, `src/dates.ts`, `../docs/security-review.md`
  4. Cloudflare, Workers, expiry-tracking, Logs
  5. An Ubuntu terminal, with the test command pasted but not run
- Close `.dev.vars` and all other tabs. Turn off notifications.
- The top of the app shows your name, and the People box near the bottom shows your email. Zoom in, and don't scroll down to People.
- Cloudflare can show your email at the top. Hide it or crop it.
- For a practice run, stop at Claude's question and say no.

Test command:

    cd ~/.cache/expiry-test-copy/product && npx vitest run test/security-fixes.test.ts -t "finding 1" --reporter=verbose

---

## 1. The product (0:00 to 0:30)

**DO:** Show the app. Point at the list of expiring medicines.

**SAY:** "This is Expiry Tracking. It helps small medical shops see which medicines will expire soon, so they can return them in time. Everything you see today is made up. No real shop's data is in it."

## 2. One job, from the chat (0:30 to 1:15)

**DO:** In Claude, type: `Return 1 of batch DEMO-S02.` Wait for the question.

**SAY:** "I'm asking Claude to return one item. It must ask me first. The question says this only saves a draft, and the stock does not change."

**DO:** Type `yes`. Wait for the answer.

**SAY:** "I said yes. Now there is a draft. Nothing went to the distributor."

*If Claude doesn't ask and saves the draft, SAY:* "Claude didn't show me the question. We know this limit. It still made only a draft, and the log shows how the yes came."

## 3. The same job, in the code (1:15 to 2:10)

**DO:** Show `src/tools/propose-return.ts`.

**SAY:** "This is the tool Claude called. It takes a batch and a quantity. It never takes a shop name. The shop comes from my sign-in."

**DO:** Show `src/mcp/confirm.ts`, line 94.

**SAY:** "This is where the server asks the question. Nothing is done before the yes."

**DO:** Show the Cloudflare logs. Open the newest `propose_return` line that has `yesFrom`.

**SAY:** "This is the log of that job. It has the draft's ID, and it says how the yes came. 'Code' means the yes came through the AI app, so it doesn't prove that I said it. The log has no medicine names and no phone numbers."

## 4. The approval decision (2:10 to 2:50)

**DO:** In the app, reload. Under "Waiting for approval", click **Check it**, then **Approve**.

**SAY:** "Approving happens only here, on the signed page. A yes in the chat never approves anything."

**DO:** Show `src/dsor/door.ts`, line 1212.

**SAY:** "This line checks two things: the same shop, and the same person the link was made for. If someone else opens my link, it is refused."

## 5. The finding I fixed (2:50 to 4:00)

**DO:** Show finding 1 in `venture/docs/security-review.md`.

**SAY:** "Before the review, I ranked my risks. Number one is a wrong expiry date, because a medicine past its date could reach a patient. The review found this problem. The AI could read 2029 when the bill says March 2027, and the owner got no warning."

**DO:** Show `src/dates.ts`, line 102.

**SAY:** "This is the fix. The code now compares the AI's date with the text printed on the bill. If they are different, it marks the date for checking. It also marks a date that has passed, is before the bill, or is more than five years ahead."

**DO:** Run the test command. It takes about 17 seconds.

**SAY:** "This is the test. The first case is that example: the AI says 2029, the bill says March 27. The tests for this problem failed on the old code. Now they pass."

## 6. What is not finished (4:00 to 4:30)

**SAY:** "Some things are still open. An owner can still approve a marked date. I will add a second question before the pilot. No security person has reviewed this code yet. My second review was another Claude session, so it is not fully independent. And no real bill goes in until I decide on the Google plan. Thank you."

**DO:** Stop recording.
