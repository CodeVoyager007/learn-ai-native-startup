# Fleet and price (step 49)

Date: 24 December 2026. Draft for the founder to edit.

Labels: **measured** means counted or seen in our own work. **Assumed** means a guess, a quoted rate times guessed usage, or a founder decision that real numbers have not tested yet. The numbers come from `venture/docs/first-price.md` (step 13), `venture/docs/foundation-memo.md` (step 16) and `venture/product/reports/financial-model.ts`.

Step 36's contribution statements are not written yet (the founder is building steps in order from step 18). Until they are, the cost per shop comes from the step 13 and step 16 estimates below, and every one is **assumed**. Step 36 replaces them with real pilot numbers.

## 1. The fleet

One worker for now: the **expiry worker** (slice A, `venture/product/spec.md`). It runs on Pi Durable in a Cloudflare Durable Object, one per shop conversation.

| Activity in one shop-month | How many | Model | Label |
| --- | ---: | --- | --- |
| Read a distributor bill photo | 4 bills (about 120 lines) | Gemini 3.5 Flash Lite (economy) | assumed (step 13 job mix) |
| Match a medicine name it could not match | 12 | economy | assumed |
| Reply to the owner | 15 | economy | assumed |
| Send the 30-day expiry list / monthly report | 1 | economy | assumed |
| Human review of the month | 54 minutes | none | assumed (not timed yet) |

Left out of the fleet on purpose (`venture/docs/scope.md`): reminders, stockout warnings and the monthly profit close. Each would be its own worker or activity later, priced the same way.

## 2. Variable cost per shop-month

| Cost line | Rs per shop-month | Label and source |
| --- | ---: | --- |
| Review: 54 minutes at Rs 1,000/hour | 900.00 | assumed: both guessed in step 13 |
| Runtime and storage share | 100.00 | assumed: step 13 placeholder, kept in step 16 for Neon and other infrastructure |
| Model tokens (Gemini economy) | 8.82 | assumed: quoted catalog rate x guessed tokens (foundation-memo.md §5) |
| WhatsApp Business Cloud API messages | 0.00 | assumed: the owner starts each chat, so replies fall in the free service window; check Meta's current prices before the pilot |
| **Total** | **1,008.82** | |

Review is 89% of the cost. Model tokens are under 1%. Until I hire a reviewer, the Rs 900 review line is paid to me for my own review time.

## 3. The price, worked out as 37.6 does

Lesson 37.6: **price floor = variable cost ÷ (1 − target margin)**. The margin is contribution margin, so fixed costs still come out of it.

| Target contribution margin | Price floor |
| --- | ---: |
| 50% | Rs 1,008.82 ÷ 0.5 = **Rs 2,017.64** |
| 70% | Rs 1,008.82 ÷ 0.3 = **Rs 3,362.73** |

The floor is the lowest I can charge, not the price. The price comes from the owner's value:

- **Price: Rs 2,500 per shop per month** (assumed; my decision on 24 December 2026). It clears the 50% floor by Rs 482.36 and gives a contribution of **Rs 1,491.18 per shop (59.6%)**.
- Step 13's first price was Rs 1,500. At Rs 1,500 the contribution is only Rs 491.18 (32.7%), below my 50% goal, so I moved the price up.
- P-03 named about **Rs 3,000 a month** himself in the letter of intent (23 December 2026). At Rs 3,000 the contribution is 66.4%.
- Owners' losses from expiry: I-08 "12 15 hazar ka", I-09 "zyada sy zyada 5K ka" (quoted in step 12). Rs 2,500 is below both.
- No shop has paid yet. The price is a guess until the pilot converts.

**A new shop's first month** is a free pilot month (as in P-03's letter), so it carries the whole Rs 1,008.82 with no revenue. Book lesson 37.6 also says a new worker needs more review in month 1; my 54 minutes is a guess for every month, so the first month may cost more.

**Fixed costs spread across the fleet.** Fixed costs are Rs 1,000 a month (a SIM and mobile package for the WhatsApp number, assumed). With 1 shop that is Rs 1,000 per shop; with 50 shops it is Rs 20 per shop. Founder pay is Rs 0 until break-even, so fixed costs are small and break-even is **1 paying shop**. With founder pay added, break-even moves: Rs 25,000 pay needs 18 shops, Rs 50,000 needs 35, Rs 100,000 needs 68 (Rs 1,491.18 contribution each).

## 4. Build or rent, as 37.7 does

- **Rent:** Claude Managed Agents. Model and platform cost Rs 30.17 to Rs 50.41 per shop-month (assumed; Claude tokens plus 5 to 60 guessed active minutes at $0.08 per session-hour, foundation-memo.md §5).
- **Build (what I run):** Pi Durable on Cloudflare Workers with Gemini economy. Rs 8.82 per shop-month (assumed). Extra fixed cost: $0 on Workers Free; $5 a month (Rs 1,379.75) if I have to move to Workers Paid.
- **Extra investment to build:** already spent. Steps 16 to 18 built the Pi worker with my own time (Rs 0 cash). Maintenance time is not measured.

Lesson 37.7's break-even volume = extra fixed cost ÷ extra contribution per shop:

| Case | Extra fixed cost | Extra contribution per shop (rent − build) | Break-even |
| --- | ---: | ---: | ---: |
| Workers Free | Rs 0 | Rs 21.35 to Rs 41.59 | **0 shops**: building is cheaper from the first shop |
| Workers Paid, low rent estimate | Rs 1,379.75 | Rs 21.35 | **65 shops** |
| Workers Paid, high rent estimate | Rs 1,379.75 | Rs 41.59 | **34 shops** |

**Decision: keep building on Pi Durable** (decided in step 16, and the numbers agree). On Workers Free it is cheaper at any volume. If I had to move to Workers Paid before about 34 to 65 shops, renting would cost less in cash, by at most Rs 1,379.75 a month. Non-cost reasons also point to building: the Gemini economy route (Managed Agents is Claude only) and the course's next steps run on Pi Durable.

The money at stake is small either way: about Rs 21 to Rs 42 per shop, next to Rs 900 of review. Cutting review time matters far more than the platform.

**What would change it:** being forced onto Workers Paid while under about 34 shops; pilot token counts far above step 13's guess; or Pi Durable maintenance eating hours I don't have.
