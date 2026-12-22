# First price (step 13)

Date: 22 December 2026

Nothing here is **measured** yet: no product has run. Every number is labelled **measured**, **quoted** or **guessed**.

## The result and the first price

- **One result:** one month of expiry tracking for one small independent medical store (v1 expiry only; stockout warnings are parked).
- **First price per result:** **Rs 1,500 per shop per month** — **guessed** (founder's words: "yes 1500"; why: "because its not a huge number and its saving more money").
- **First test price:** **Rs 5,000 per shop per month** — **guessed** (founder's words: "idk i feel around 5k-10k based on their detailed database of meds"). I lowered it from Rs 5,000 to Rs 1,500 after Claude argued the buyer's side from the interviews (below).

## What interviewees spend today (quoted)

- I-04 paid **Rs 500** — **quoted** (warm intro; "Details not recorded", so not known to be a monthly fee).
- I-06 paid **Rs 600** — **quoted** (warm intro; "Details not recorded", so not known to be a monthly fee).
- I-08 pays **nothing** monthly now: "abhi tu nahi dyty" — **quoted**; never tried software: "nahi try kia" — **quoted**.
- I-09 uses a free Excel sheet: "abhi tu excel free ma hi chalta hy" — **quoted**.
- No stranger has paid. I-03, I-05 and I-07 gave conditional interest only: I-03 "agreed to pay after seeing a demo"; I-05 "wants to see the demo too"; I-07 "would see the product first, then pay".
- No interview recorded a monthly tracking or bookkeeping fee. The only money seen is Rs 500 and Rs 600 (both warm intros); Rs 1,500 per month is above both and above zero for the shops that pay nothing today.

## Cost of one job (PKR)

**Model prices and rate — quoted, read 22 December 2026:**
- Vision model **Claude Sonnet 5.6**: $2 per MTok input, $10 per MTok output. Source: https://platform.claude.com/docs/en/about-claude/pricing — **quoted**.
- Text model **Claude Haiku 5.5** (prompts up to 100,000 tokens): $0.10 per MTok input, $0.50 per MTok output. Source: same page — **quoted**.
- USD-to-PKR rate: **275.95 PKR per USD**. Source: goldpricez.com/currency-rates/pakistan, 22 December 2026 — **quoted**.

Token counts and runtime are not in SPEC.md; they are guessed placeholders: bill photo 5,000 in / 1,500 out tokens; unmatched name 500 / 100; owner reply 300 / 100; report wording 1,000 / 300; runtime Rs 100/month — all **guessed**.

| Cost line | Items/month | Basis | Cost/month (PKR) | Label |
|---|---:|---|---:|---|
| Read bill photo (Sonnet 5.6) | 4 bills | $0.025/bill × 275.95 | Rs 27.60 | guessed tokens, quoted price |
| Match unmatched names (Haiku 5.5) | 12 names | $0.0001/name × 275.95 | Rs 0.33 | guessed tokens, quoted price |
| Owner replies (Haiku 5.5) | 15 messages | $0.00008/message × 275.95 | Rs 0.33 | guessed tokens, quoted price |
| Monthly report wording (Haiku 5.5) | 1 report | $0.00025/report × 275.95 | Rs 0.07 | guessed tokens, quoted price |
| **Model subtotal** | | | **Rs 28.33** | guessed (quoted prices × guessed tokens) |
| Runtime (hosting share) | 1 job | placeholder | Rs 100.00 | guessed |
| Review: 24 + 12 + 15 + 3 = 54 min at Rs 1,000/hour | 54 min | 54 ÷ 60 × 1,000 | Rs 900.00 | guessed |
| **Total cost per job** | | | **Rs 1,028.33** | |
| **Price per result** (one shop, one month) | | | **Rs 1,500.00** | guessed (founder's words: "yes 1500") |
| **Contribution I** | | | **Rs 471.67** | derived from the guessed price and cost |

**Contribution I at Rs 1,500 = Rs 1,500 − Rs 1,028.33 = Rs 471.67 per shop per month.** Review is Rs 900 of the Rs 1,028.33 cost (87.5%, derived from guessed figures); model calls are Rs 28.33.

## Sensitivity table

Base case: total cost Rs 1,028.33; Contribution I Rs 471.67 at a price of Rs 1,500. Each input is changed alone, to half and to double its base value.

| Input changed (label) | Half | Base | Double |
|---|---:|---:|---:|
| Review minutes (54 → 27 / 108) — guessed | Cost Rs 578.33; Contribution I Rs 921.67 | Cost Rs 1,028.33; Contribution I Rs 471.67 | Cost Rs 1,928.33; Contribution I −Rs 428.33 |
| Bills per month (4 → 2 / 8) — guessed | Cost Rs 1,014.53; Contribution I Rs 485.47 | Cost Rs 1,028.33; Contribution I Rs 471.67 | Cost Rs 1,055.92; Contribution I Rs 444.08 |
| Reviewer rate (Rs 1,000 → Rs 500 / Rs 2,000 per hour) — guessed | Cost Rs 578.33; Contribution I Rs 921.67 | Cost Rs 1,028.33; Contribution I Rs 471.67 | Cost Rs 1,928.33; Contribution I −Rs 428.33 |
| USD-to-PKR rate (275.95 → 137.975 / 551.90) — quoted | Cost Rs 1,014.16; Contribution I Rs 485.84 | Cost Rs 1,028.33; Contribution I Rs 471.67 | Cost Rs 1,056.65; Contribution I Rs 443.35 |
| Model price (vision and text, both half / both double) — quoted | Cost Rs 1,014.16; Contribution I Rs 485.84 | Cost Rs 1,028.33; Contribution I Rs 471.67 | Cost Rs 1,056.65; Contribution I Rs 443.35 |

**The input that matters most is review time (54 review minutes a month at Rs 1,000/hour, both guessed):** halving or doubling review minutes (or the reviewer rate) moves Contribution I between Rs 921.67 and −Rs 428.33, while model price, the USD-to-PKR rate and bills per month move it by less than Rs 30 (derived from the sensitivity rows above). How to test it: time the review of real bill photos in the prototype and see whether the review minutes can be cut without losing quality.

## The buyer's argument — why an owner would say Rs 5,000 is too high

- I-08 pays nothing monthly today ("abhi tu nahi dyty") and never tried software ("nahi try kia"); Rs 5,000 is a new fee starting from zero.
- I-09 already uses an expiry register and a free Excel sheet ("abhi tu excel free ma hi chalta hy"), checks every 3 weeks, and reports a loss of "zyada sy zyada 5K ka" — **quoted**; a Rs 5,000 monthly fee is Rs 60,000 a year (derived: Rs 5,000 × 12) against that.
- I-01 reports "little or no money lost on expiry" and sends expired stock back for new stock; the only cost named is "Lost time doing it", so there is no Rs 5,000 loss to recover. I-02 reports "little loss" and was "not interested".
- I-10 keeps little record, "don't keep track of the loss", and "didn't care much" — the pain is not felt as a monthly rupee loss.
- The only money in 10 interviews is Rs 500 (I-04) and Rs 600 (I-06), both warm intros with "Details not recorded"; no stranger paid. Rs 5,000 is 8–10× those amounts (derived: Rs 5,000 ÷ Rs 500 and Rs 5,000 ÷ Rs 600), and I-03, I-05 and I-07 gave conditional interest only ("after seeing a demo", "would see the product first, then pay").

After these arguments I lowered the first price from **Rs 5,000** to **Rs 1,500 per shop per month** — **guessed** (founder's words: "yes 1500").
