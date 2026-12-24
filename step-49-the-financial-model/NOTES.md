Done when: my twelve-month money model has passing tests, three scenarios with runway, and my fleet, plan, raising and reference worker docs are written from labelled assumptions, with the bootstrap decision logged.

## What I did

Draft from the 24 December 2026 session; founder to edit.

- Gave my co-founder my money answers on 24 December 2026: founder pay Rs 0 until break-even ("myself ?i would have to see how much i am earning pr month to know that"), starting money Rs 0 on free tiers, about 50 paying shops by month 12, bootstrap with no raise, and a 50%+ profit milestone ("i want almost like 50%+ profit for a big win"). I agreed to model the price at Rs 2,500 because Rs 1,500 gives only a 33% contribution margin.
- Wrote `venture/product/reports/financial-model.ts`: twelve months from January 2027 (P-03's pilot month), shops with a free first month and churn, revenue by the three earning routes, contribution, fixed costs, break-even, founder top-ups, cash and runway, a cap table with dilution, and build-or-rent break-even. Every input is labelled measured or assumed with its source. Its output tables are in `venture/product/reports/financial-model-output.md`.
- Wrote the tests first in `venture/product/test/financial-model.test.ts`: 20 tests on contribution, price floor, break-even, runway, the projection, labels, dilution (one round and two more) and build or rent. Added `reports` to `venture/product/tsconfig.json` so the typecheck covers the model.
- Wrote `venture/docs/finance/fleet-and-price.md`: one worker; variable cost Rs 1,008.82 per shop-month (review Rs 900 of it); 50% price floor Rs 2,017.64; price Rs 2,500 gives Rs 1,491.18 contribution (59.6%); build or rent: building is cheaper from the first shop on Workers Free, and break-even is 34 to 65 shops if forced onto Workers Paid.
- Wrote `venture/docs/finance/plan.md`: expected case reaches 50 paying shops, Rs 125,000 revenue and Rs 63,471 profit (50.8%) in December 2027; first profit in April 2027; about Rs 2,562 of my own money over the year. Slow case: 14 shops and 48.1%. Fast case: 67 shops and 51.8%. The model rests on review time: if it doubles, the expected December margin falls to 7.6%.
- Wrote `venture/docs/finance/raising.md`: cap tables before and after one round and after two more (illustration only; I'd own 46.93% after three rounds), the milestone money would buy, and the three signs I shouldn't raise.
- Wrote `venture/docs/finance/reference-worker.md`: the expiry worker assembled from steps 16 to 18, with its limits.
- Added "Step 49: bootstrap, no raise" to `venture/docs/decision-log.md`, who decided: me.
- Not verified: no number here is measured from a paying shop yet; review minutes, tokens and the signing rate are guesses until P-03's pilot. Tax is not in the model; a qualified adviser checks it.

## My raising answer (written before the AI worked the numbers)

Milestone I would raise for, and the share I'd give up: "idk i dont want to cuz i am gonna park it after i submit and get graded"

Share I would accept giving up: [founder to fill in]

## Gilsdorf grades

AI-graded draft (Claude, 24 December 2026), not graded by Dr. Gilsdorf. Rerun the end-of-step prompt if you want your own round.

- Model and tests: 9/10. Twelve months, three scenarios, runway, dilution and build or rent, 20 tests passing, every input labelled. Lost a point: no input is measured yet.
- Fleet, price and build or rent: 9/10. Price floor worked as 37.6 does, build or rent as 37.7 does, with my numbers. Lost a point: step 36's contribution statements don't exist yet, so the cost comes from step 13 and 16 estimates.
- Plan and raising: 8/10. Three scenarios, the assumption the model rests on, routes and timing, cap tables, signs not to raise. Lost points: the share I'd give up is still blank, and only one earning route pays in year 1.
- Reference worker: 9/10. Assembled from real steps with its limits stated plainly. Lost a point: the Neon adapter isn't finished.

## What I'd do differently

[founder to write in your own words]

## Practice:
Practice: __ of 12 ([founder: your answers])
Missed: [founder: domain of each miss and the section you re-read, or "none"]

## Reflection

1. What I learned: [founder to write]
2. What was hard and how I got past it: [founder to write]
3. What I'll learn next on my own: [founder to write]
