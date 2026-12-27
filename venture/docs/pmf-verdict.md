# Product-market fit verdict

Prepared on 27 December 2026. **No users yet. The pilot with P-03 starts on 4 January 2027, so there is no verdict.**

The targets are copied from `metrics.md`, written before any user. They are not changed here. Every empty result says "waiting for pilot P-03 from Jan 4".

## 1. The numbers against the targets

| Measure | Target | Date | Where the number comes from | Result | False positive to look for |
| --- | --- | --- | --- | --- | --- |
| Activation | 3 bills approved in the first 14 days | 18 January 2027 | Weekly report | waiting for pilot P-03 from Jan 4 | Approved only because the founder stood there |
| Day 7 | At least 1 bill in the last 7 days | 11 January 2027 | Weekly report, `--as-of 2027-01-11` | waiting for pilot P-03 from Jan 4 | Bills sent only after a reminder (`founder-log.csv`) |
| Day 30 | The same | 3 February 2027 | Weekly report, `--as-of 2027-02-03` | waiting for pilot P-03 from Jan 4 | The same |
| Revenue | Rs 3,000 received for February | 7 February 2027 | `founder-log.csv`, payment | waiting for pilot P-03 from Jan 4 | Paid to be kind, not because they use it |
| Referral | 1 shop introduced without asking | 3 February 2027 | `founder-log.csv`, introduction | waiting for pilot P-03 from Jan 4 | A name, but that shop never sends a bill |
| Bills accepted without correction | 80 percent | 3 February 2027 | Weekly report | waiting for pilot P-03 from Jan 4 | Approved without looking |

The dates move with the real start day. The earliest day with every number is **7 February 2027**.

**Checked on 27 December 2026:** the weekly report ran on the live database with the demo shop left out. It showed 0 shops, 0 bills and 0 jobs. So the zero is real, not a missing report.

## 2. The Sean Ellis result

**0 asked, 0 answered.** Waiting for pilot P-03 from Jan 4.

The survey goes out after a person's second finished bill (`sean-ellis-survey.md`). With one shop, the result will be one to a few people. It will be written as "1 of 1", never as a percentage, and it can't show fit alone.

## 3. The effort test

Are we pushing, or is the shop pulling? Filled in from `evidence/pilots/founder-log.csv`.

| | Week 1 | Week 2 | Week 3 | Week 4 |
| --- | --- | --- | --- | --- |
| Reminders sent | waiting | waiting | waiting | waiting |
| Bills that came without a reminder | waiting | waiting | waiting | waiting |
| Visits, and the founder's minutes | waiting | waiting | waiting | waiting |
| Things fixed by hand | waiting | waiting | waiting | waiting |

"Waiting" means waiting for pilot P-03 from Jan 4. It is a pull only if reminders and minutes fall while bills don't.

## 4. The verified autonomy rate

**Result:** waiting for pilot P-03 from Jan 4.

Of every bill the shop sent, how many were accepted without a correction. A bill that failed, or still waits, stays in the count. The weekly report prints it on its own line, beside the 80 percent target, which counts only decided bills.

**The step 25 baseline is made up:** 18 of 25 invented bills. It only tested the sums, so it must not be used as "before". Week 1 of the pilot is the first real number.

Read it beside wrong lines that the owner approved. In the prototype, 2 of 5 owners missed a wrong expiry.

## 5. The case against

**Before the pilot, from what we already have.** A sceptical investor would say:

1. Nobody uses it. One shop signed one letter, and that letter binds nobody.
2. Nobody has paid for it. Rs 3,000 is something P-03 will "consider".
3. No interview shows an owner sending bill photos to anyone. The whole product depends on that habit.
4. The free rivals are strong: a register, or a free Excel sheet. I-02 and I-09 reported small losses.
5. The check that keeps people safe is weak: 2 of 5 owners missed the wrong expiry.
6. One shop can't show a market, even if everything goes well.

The evidence is in `idea-gate.md`.

**The founder's answer now:** "With one shop and no bills yet, I can't tell if owners will keep sending bills after the first week."

**The case against after the pilot:** waiting for pilot P-03 from Jan 4.

## 6. The diagnosis

Only needed if a number misses. Waiting for pilot P-03 from Jan 4.

1. **Is one segment responding differently?** One shop can't answer this. It needs a second one.
2. **Is it positioning or product?** Bills not sent points to the first. Bills sent and then corrected or left waiting points to the second. Ask P-03 before choosing.
3. **What would have to be true to reach the targets, and is that likely?**

## 7. The decision

**Today: no verdict. There are no users yet, and the pilot starts on 4 January 2027.** Launch, adjust, pivot and going back all need numbers we don't have. Choosing one now would be a guess.

The founder writes the decision here after 7 February 2027:

- **Decision:** waiting for pilot P-03 from Jan 4
- **Why:** waiting for pilot P-03 from Jan 4
- **What would reverse it:** waiting for pilot P-03 from Jan 4

One rule already stands, from `metrics.md`: "If P-03 sends no bill for 7 days in a row after week 1, I stop building and go talk to them."
