Done when: A reviewer can check a waiting bill's lines inside Claude or ChatGPT and flag the doubtful ones, and approving still happens only on the signed page.

Route: Fast track
Hours: approximately 5

# Step 22 notes: Your First MCP App

Every company, person, number and bill in the tests is made up.

## What was built (in `venture/product/`)

| Part | File |
| --- | --- |
| My design, and what the co-founder argued | `docs/screens.md` |
| The bill screen, used in the chat and on the signed page | `src/screens/bill-review.tsx` |
| Its bundle | `scripts/build-screens.mjs`, `npm run build:screens` |
| The four tools | `src/tools/review-waiting-bill.ts`, `src/tools/mark-bill-line.ts` |
| A person's half-finished checks | `src/review/draft-object.ts` |
| Server tests and browser tests | `test/screens/` |

## Test results, 26 December 2026

- Tests first: 15 of the 16 new server tests failed on the old code. The other checks that nothing gets approved, which was already true
- After the build: 239 tests passed, two of them for the step 21 sign-in fix. 49 were skipped: the Neon tests, which empty the database the live app uses
- In a real browser (Edge): 12 of 12 passed
- Typecheck and local build: clean
- Tool-selection eval: 22 of 23 with `gemini-3.5-flash-lite`. The miss: "let me approve bill-demo-1" looked up the waiting list first instead of getting the link at once. Harmless, but one extra step
- Claude and ChatGPT: the screen opens in both, and the flag set in one shows in the other (`claude.png`, `chatgpt.png`). The text version lists every line and flags by a short name (`text.png`)

### On the live Worker

Deployed on 26 December 2026 as `01884e14-c088-4500-9460-a83a116520c7`. The version before it is `02f892fa-e4f3-4556-966f-38ae142d013f`. This one adds a new kind of storage, so going back may not work, and the way out may be a new fix.

- **28 of 28 live checks passed** on the live Worker and database, with four made-up people in two made-up shops: the screen is the exact file we built; flags are saved and private; a viewer, the other shop and a reviewer on their own bill are refused; a 200-line bill came in 8 parts, the largest 24,508 of 24,576 bytes; checking a bill approved nothing.
- **All the made-up rows were deleted** and a search of every table found none left. Some objects outside the database keep a few made-up IDs and one rejected made-up return.
- **The live signed page** ran in Edge with made-up answers in place of the server. It showed the flag from the chat and sent every line when approved.
- **Approving a bill, live:** in another made-up shop, since deleted, a bill saved through the same checked door as a WhatsApp bill was opened from its signed link and approved with one missing quantity filled in. All four lines reached the stock. No photo was read and no WhatsApp message was sent.

### Checklist items and the tests that prove them

| Checklist item | Test |
| --- | --- |
| Standard MCP Apps API | `bill-review.test.ts`, "links the tool to a self-contained ui:// screen with the standard API only" |
| The same review by text | "gives the whole review as text: every line, and accept or flag by name" |
| Same component on the signed page | `screens.browser.mjs`, "the same screen on the signed page" |
| A click is a tool call, checked on the server | "turns a click into one tool call, and changes only after the server answers"; "applies a role change on the very next click" |
| A hidden tool called directly is refused | "hides the screen's own tool from the model, and still refuses a viewer who calls it directly" |
| Customer data never runs as code | "shows HTML and script from a bill as plain text, and asks the network for nothing" |
| Payload within budget | "never goes over the payload budget, and still reaches every line" |
| Tenant isolation | "does not let company B load or mark company A's bill, and answers as if it did not exist" |
| Half-finished review | "keeps a half-finished review for that person in another AI app, and from everyone else" |
| Keyboard, focus, labels and phone | "works with the keyboard alone, with a focus ring you can see"; "fits a phone, with buttons big enough for a thumb" |

The browser tests found one real fault: a long distributor name pushed the page sideways on a phone. Fixed.

### Two bugs found while taking the screenshots, 26 December 2026

Fixed and deployed on 26 December 2026 as `0830f585-4db2-4464-bcc6-cde6e815135a`. The version before it is `01884e14-c088-4500-9460-a83a116520c7`. **33 of 33 live checks passed** with made-up shops, and all their rows were deleted.

1. **Text instead of the screen failed in Claude.** The only tool that lists a bill's lines also opens the screen, so "don't open the screen" left Claude with no tool to use. And flagging needed the full stored name, so "DEMO Antacid" did not find "DEMO Antacid (made-up)". Now `list_bill_lines` gives every line as text with no screen, and a clear part of a name is enough. If it fits two lines, or only comes close, nothing is marked and the tool names the lines.
2. **ChatGPT answered with its own summary and a link.** It never fetched the screen: the one live fetch was Claude's. It still held the tool list from when I connected it at 12:38, before this step, so it could list the bill and get a link but did not know the screen existed. After I refreshed the connection, the screen opened (`chatgpt.png`). The screen's link and file type match OpenAI's documentation, so no setting was missing. I also made the tool texts say not to fetch the signed link just for looking at a bill.

After the fixes: 247 server tests and 12 browser tests pass, 49 Neon tests skipped as before. Tool-selection eval: 25 of 26, with three new requests. A first wording made "show me the lines" pick the text tool instead of the screen; the eval caught it and I corrected it.

### Live approval on the new signed page: tested

I approved the made-up demo bill DEMO-INV-22 on the live signed page on 26 December 2026, after flagging lines 2 and 4 in the chat. The app recorded the approval, and all four lines reached the stock, with the missing quantity as the 12 I typed. The bill had been saved through the same checked door as a WhatsApp bill, but no photo was read.

The bill, its four stock lines, its links and the request were then deleted. The history entries stay, because the case file can't be erased.

## Still open

- **Before the P-03 pilot starts on 4 January 2027:** the signed page must ask "Approve anyway?" when a flagged line has not been changed. Today it lets the approval through. It must also have a "Checked" tick on every line, already ticked for lines accepted in the chat, and ask about any line that isn't ticked.
- In the pilot: time a bill, and watch whether P-03 looks at the paper or just ticks.
- After a change to the tools, each AI app has to be refreshed or reconnected by hand before it sees them. Pilot users would have to do that too.
- The WhatsApp bill path was not tested live in this step: the Meta token has expired.
- An owner does not see the lines a reviewer flagged, because each person's checks are private. My decision for now; I will ask in the pilot who checks the bills.
- A photo whose lines hold about 64 KB of text or more gets "this photo does not look like a distributor bill" on WhatsApp. That is the step 18 worker, not this screen, and no real bill is close to that size.
- The signed page now downloads about 220 KB more, for React.
- The tests run with `npm test`, but the repo has no GitHub Actions workflow yet, so they don't run by themselves on a push.
- There is still no staging Worker, so a deploy reaches the live app at once.

## Dr. Gilsdorf rounds

Graded by Claude Code, which also wrote the code, so this is not an independent review.

### Round 1

Round 1: 8/10 (the lowest of the three areas), 26 December 2026.

| Area | Grade | Evidence | What was missing |
| --- | --- | --- | --- |
| Correctness | 8 | 237 server tests and 12 browser tests pass; typecheck and build are clean | Never run on the live database, or in Claude or ChatGPT |
| Safety, tenant isolation and privacy | 9 | Five safety checks were broken on purpose in a throwaway copy (role, own bill, private draft, size, escaping). The tests noticed all five | No live check that another shop is refused |
| Clarity | 8.5 | Every checklist item names its test; limits are written down | The co-founder talk is not done |

### Round 2, after the deploy

Round 2: 8.5/10 (the lowest of the three areas), 26 December 2026.

| Area | Grade | Evidence | What was missing |
| --- | --- | --- | --- |
| Correctness | 8.5 | 28 of 28 live checks; the live signed page works in Edge | Not seen in Claude or ChatGPT, and no bill sent on WhatsApp was tried |
| Safety, tenant isolation and privacy | 9.5 | Another shop, a viewer and a reviewer's own bill were refused on the live Worker, through all three tools | A reviewer's flags are not visible to the owner, which is still my decision to make |
| Clarity | 8.5 | These notes say what was and was not tested live | The co-founder talk is not done |

### Round 3, after the two bug fixes and the live approval

Round 3: 8.5/10 (the lowest of the three areas), 26 December 2026.

| Area | Grade | Evidence | What was missing |
| --- | --- | --- | --- |
| Correctness | 9 | The screen works in Claude and ChatGPT, and by text. A real approval on the live signed page put the right four lines in stock. 247 server tests, 12 browser tests, 33 of 33 live checks | No bill sent on WhatsApp was tried. My first screenshots found two bugs that every test had missed. The tests don't run by themselves on a push |
| Safety, tenant isolation and privacy | 9.5 | The new text tool is refused to a viewer and to another shop, on the live app too. A short name that fits two lines marks nothing. No secrets or personal details found | An owner does not see a reviewer's flags, still to be decided |
| Clarity | 8.5 | The academy's work checker found every screenshot. Its two complaints about the live connector were Cloudflare blocking its script: a normal client gets the correct 401 | Co-founder talk, practice score, hours and reflection. My fork is 12 commits behind the academy |

### Round 4, after the co-founder talk

Round 4: 8.5/10 (the lowest of the three areas), 26 December 2026.

| Area | Grade | Evidence | What was missing |
| --- | --- | --- | --- |
| Correctness | 8.5 | Everything from round 3 still holds. Lower than round 3 because the talk found a real gap | A flagged line can still be approved unchanged, and the signed page doesn't make sure every line is checked. Both to be built before 4 January 2027. No bill sent on WhatsApp was tried |
| Safety, tenant isolation and privacy | 9.5 | No change since round 3. The owner and reviewer question is decided and logged | Ask P-03 who checks the bills |
| Clarity | 9.5 | My answers, practice score, hours and five decision log rows are in | My fork is 12 commits behind the academy |

## Co-founder talk

**1. Should an owner see the lines a reviewer flagged?** Options: A. no, keep checks private; B. yes, automatically; C. yes, when the reviewer sends them. The AI's pick: A for now, then C once a pilot shop has a second person checking bills.

My answer: "A for now. In my stores the owner mostly checks bills himself, so a separate reviewer is a guess. I'll ask P-03 in the pilot who checks bills, and build C (send flags to owner) if a second person does."

**2. What should happen when someone approves a bill with a flagged line they haven't changed?** This happened with the demo bill: I flagged the cough syrup's expiry, then approved it unchanged. Options: A. nothing more; B. ask once, "Approve anyway?"; C. block it. The AI's pick: B.

My answer: "B. 2 of 5 owners missed a wrong expiry in my prototype test, so one extra 'Approve anyway?' is worth it. Still open for now. Build before the P-03 pilot starts Jan 4"

**3. Which decision does the chat screen help the owner make?** Options: A. "Is this bill right?", every line checked in the chat; B. "Which lines need fixing?"; C. "Do I need to deal with this now?". The AI's pick: B. I disagreed.

My answer: "A. In my prototype test 2 of 5 owners missed a wrong expiry, and the AI can be sure and still wrong, so every line gets checked. The signed page is only for fixing and approving"

**4. How should the signed page make sure every line gets checked?** The AI disagreed that the signed page is only for fixing and approving: an owner who comes from WhatsApp never sees the chat screen. Options: A. leave it; B. add unchecked lines to the "Approve anyway?" question, only for people who started in the chat; C. a "Checked" tick on every line of the signed page. The AI's pick: C.

My answer: "C. P-03 will come from WhatsApp straight to the signed page, so the check has to be there too. Build it with 'Approve anyway?' before Jan 4. In the pilot I'll time a bill and watch if P-03 really looks at the paper or just ticks."

## Practice questions

Practice: 10 of 10 (1 B, 2 D, 3 C, 4 A C, 5 B, 6 A, 7 D, 8 A, 9 D, 10 C)

Missed: none

## What I'd do differently

Test inside Claude and ChatGPT right after the first deploy, not at the end, and put the Worker next to the database from day one.

## Reflection

- What was hard, and how I got past it: Getting the screen to show up was harder than building it. Claude timed out because my server was far from my database, and ChatGPT kept an old tool list until I refreshed it.
- What I learned: The co-founder talk changed my plan. WhatsApp owners land straight on the signed page, so the line check has to happen there too, not only in the chat.
- What I learned: Real testing found what my tests didn't: there was no text-only way to read bill lines, and a flagged line could still be approved unchanged.
- What I will learn next on my own: Next I'll learn how MCP apps behave across clients, like caching tool lists and refreshing them, so my pilot users don't get stuck on an old version.
