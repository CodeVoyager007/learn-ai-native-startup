# Cost model spec (step 13): v1 expiry tracking

Status: draft for founder approval. Date: 22 December 2026.

## The job

One job = **one month of expiry tracking for one small independent medical store** in Azam Town, Karachi.

- **v1 is expiry only.** Stockout warnings are parked, because bill photos show what came in, not what was sold. Founder's words: "agree".
- **Monthly profit close is parked** and untested (step 12 decision).
- The owner sends WhatsApp photos of distributor bills. The worker reads medicine, batch, expiry date and quantity, keeps a batch and stock ledger, sends expiry warnings, and produces one monthly expiry-loss figure and report.

## Labels

Every number in the cost model carries one label:

- **measured**: timed or counted by you or the product (nothing is measured yet; there is no product).
- **quoted**: given by an interviewee or an official source, with the interview ID or source and the date read.
- **guessed**: a placeholder approved by the founder on 22 December 2026.

**No item count below is measured or quoted.** All item counts are guessed. Model token counts and model prices are not set in this spec; they must be added in `model.ts` with a source and date read, each labelled.

## Kinds of work in one job

| # | Kind of work | Items per month (typical shop) | Model or plain code | Person reviews? | Label |
| --- | --- | --- | --- | --- | --- |
| 1 | Receive and store bill photos from WhatsApp | 4 bills/month (1 distributor, weekly delivery; founder's words: "each shop have 1 distributor mostly"; prompted by I-09 saying new stock arrives weekly, not asked in interviews) | Plain code | No | guessed |
| 2 | Read each bill photo into line items (medicine, batch, expiry, qty, price) | 4 photos/month; 120 line items/month (4 × 30, derived) | Vision model, once per bill | Yes: flagged or low-confidence lines, 3 per bill = 12 lines/month | guessed |
| 3 | Match each read medicine to the shop's medicine list | 120 line items/month (derived); 12 unmatched names/month (about 10% of 120) | Plain code for exact matches; model only for unmatched or messy names | Yes: founder confirms unmatched names, 1 min each = 12 min/month | guessed |
| 4 | Update the batch and stock ledger (add quantities by expiry date) | 120 line items/month (derived) | Plain code | No | guessed |
| 5 | Expiry warnings: first alert at 90 days before expiry, then a reminder every 10 days listing every batch not yet marked off, grouped into one message (not one message per batch) | 10 first alerts/month (one per batch crossing the 90-day line; from I-08's "2 4 daby" expired, which were the ones missed, so flagged batches should be more); 3 reminder messages/month (30 days ÷ 10-day interval, derived from the founder's rule); 15 batches listed per reminder message (10 new batches/month stay in the 90-day window about 3 months, ~30 in window, roughly half sold or marked off before each reminder) | Plain code (schedule, 90-day check, collect unmarked batches into one message) | No review before sending; owner marks batches off in WhatsApp | guessed |
| 7 | Monthly expiry-loss figure and report | 1 report/month | Plain code for the number; model or template for the WhatsApp wording | Yes: founder checks the figure against the ledger, 15 min/month | quoted (founder's rule: one expiry-loss report per month); 15 min guessed |
| 8 | Handle the owner's replies: "owner marks off" a batch, corrections to a wrong read, free-text questions | 15 messages/month (10 mark-offs, one per flagged batch + 3 corrections + 2 questions) | Model for free-text replies (to understand "this one is done" and match it to a batch); templates where possible | Yes: founder reviews unmatched replies, 3 replies/month × 1 min = 3 min/month | guessed |

**Parked:** row 6, stockout warnings. Not in v1 and not in the cost model.

## Reviewer

- **Who reviews:** you, the founder, for v1.
- **Reviewer hourly cost:** Rs 1,000/hour, guessed placeholder for your time.
- **Review lines (all guessed):**

| Review line | Minutes per month |
| --- | --- |
| Flagged bill lines (12 lines × 2 min) | 24 |
| Unmatched medicine names (12 names × 1 min) | 12 |
| Monthly expiry-loss report | 15 |
| Unmatched owner replies (3 replies × 1 min) | 3 |
| **Total review time** | **54** |

## Inputs the cost model must hold

- **Kinds of work** from the table above, each with items per month, tokens in and out per item, and the model it runs on.
- **Runtime per job** (per shop per month), labelled.
- **Review minutes per job** (54 guessed, from the four lines above) and the reviewer's hourly cost (Rs 1,000/hour guessed).
- **Model prices** in one object with the date read; labelled quoted or guessed.
- **Price per result** (one month of expiry tracking for one store), labelled; set later from what interviewees spend today.
- **A label on every input:** measured, quoted or guessed.

## Three tests to write first in `model.test.ts`

1. **Sum of parts.** One job with known, hand-worked inputs gives the expected cost per part, total cost per job and Contribution I; every input carries a label of measured, quoted or guessed.
2. **Price below cost.** A price per result below the cost of one job shows a negative Contribution I.
3. **One assumption changes.** Changing one assumption (for example review minutes or bills per month) changes only the lines it should and leaves every other line unchanged.

## Not in this spec

- Stockout warnings (parked, row 6).
- Monthly profit close (parked in step 12).
- Token counts, model prices, runtime and the price per result: these are inputs for `model.ts`, to be added and labelled there, not invented in this spec.
