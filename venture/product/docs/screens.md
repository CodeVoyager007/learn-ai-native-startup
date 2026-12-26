# Screens (step 22)

The first screen inside Claude and ChatGPT: checking one waiting bill.

## The founder's design, 26 December 2026

In the founder's own words, written before anything was built:

- Screen: A, one waiting bill.
- Clicks: B, accept or flag only. Approving stays on the signed page.
- Viewer refused, same as the list. A reviewer who sent the bill sees the lines read-only, no buttons.
- Doubtful lines first, clearly marked. Text version lists every line and lets them accept or flag each by name.
- Done when: A reviewer can check a waiting bill's lines inside Claude or ChatGPT and flag the doubtful ones, and approving still happens only on the signed page.

## How it was built

Written by Claude Code from the design above.

| What the person does | Tool called | Who may |
| --- | --- | --- |
| Opens the bill | `review_waiting_bill` | Owner and reviewer. A viewer is refused |
| Asks for the lines as text, or not to open the screen | `list_bill_lines`, linked to no screen | The same people |
| Presses Accept or Flag; pressing again undoes it | `save_bill_line_mark`, hidden from the model | Owner; a reviewer only if someone else sent the bill |
| Says "flag the ORS Sachet line" | `mark_bill_line` | The same people |
| Presses "Open the signed page to correct or approve" | `get_approval_link`, then the AI app opens the link | The same people |

Every call works out the person, shop and role again on the server.

- **Text answer:** every line, doubtful ones first, with its number on the paper bill, its values, what to check and its mark. A clear part of a name is enough: "DEMO Antacid" finds "DEMO Antacid (made-up)". If it fits two lines, or only comes close, nothing is marked and the tool names the lines to choose from. A different strength is never a match.
- **Half-finished checks:** kept for that person only, for up to 30 days, and usable in another AI app. They are removed when that person decides the bill.
- **Signed page:** the same component, with boxes to correct values. It shows the lines the person flagged in the chat.
- **Safety:** bill text is shown as text, and the screen loads nothing from the internet.
- **The monthly expiry run (step 23):** when one has started this month, one line says how it is going, on the screen and in the text answer. If that status can't be read, the bill still opens.
- **Size:** one answer is at most 24 KB, a number Claude Code chose. A longer bill comes in parts.

## What the co-founder argued, before the build

The founder kept all four picks.

| Pick | The other side |
| --- | --- |
| One waiting bill | It helps only when a bill is waiting; expiring stock is there every month |
| Accept or flag only | The person finds the mistake here, then has to find and type it again on the signed page |
| Private flags, as the step requires | An owner who approves a bill a reviewer flagged does not see those flags |
| Doubtful lines first | People may stop there. In the prototype, 2 of 5 owners missed a wrong expiry, so the screen also counts the lines not checked yet |
