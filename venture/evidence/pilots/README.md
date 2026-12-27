# Pilot evidence

No pilot has started. **Waiting for pilot P-03 from Jan 4.**

Shop codes and roles only. No name, shop name, phone number, bill photo or screenshot comes into this folder.

| File | What goes in it | Status |
| --- | --- | --- |
| `p-03-contract.md` | A redacted copy of the signed contract of success | Waiting for pilot P-03 from Jan 4 |
| `week-01.md` to `week-04.md` | The founder's own view of the week first, then what the co-founder found missing | Waiting for pilot P-03 from Jan 4 |
| `iteration-log.md` | At least three cycles: heard, changed, happened | Ready, empty |
| `founder-log.csv` | Every reminder, visit, fix by hand, payment and introduction | Ready, empty |
| `../sean-ellis-answers.csv` | Survey answers, one line for each person | Waiting for pilot P-03 from Jan 4 |

## The founder log

The weekly report can't see these things, so the founder writes them down the same day.

| Column | Meaning |
| --- | --- |
| `date` | Such as 2027-01-06 |
| `shop` | The code |
| `kind` | reminder, visit, fix_by_hand, payment or introduction |
| `minutes` | The founder's time |
| `amount_pkr` | Payments only: what really arrived |
| `unasked` | Introductions only: yes, if nobody asked for it |
| `note` | A few words, with no name |

## Each week

1. Run `scripts/weekly-report.mjs` and `scripts/feedback.mjs week`, from `venture/product`.
2. The founder writes `week-NN.md` before showing it to anyone: what happened, what surprised me, what I did by hand, the one change I want.
3. The co-founder reads the same reports and says what is missing or given too much weight.
4. The founder picks one change. It goes in `iteration-log.md`.
