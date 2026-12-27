# The made-up baseline

27 December 2026. **Nothing here is about a real shop.** Fifty invented jobs from five invented shops were written to the empty Neon `test` branch, to check that the weekly report adds up. No model was called: the tokens are invented too. The real baseline starts in step 26 and goes in its own file.

The expected totals were counted by hand first (`product/test/usage-report.test.ts`), and the report gave the same numbers.

To run it again, from `venture/product`:

```bash
node --env-file=$HOME/.expiry-test.env scripts/made-up-jobs.mjs
node --env-file=$HOME/.expiry-test.env scripts/weekly-report.mjs --test-shops none --as-of 2026-12-27
```

## The report as it was printed

**Made up.** These shops and jobs were invented to try the report. They say nothing about real shops.

| Measure | Result | Target |
| --- | --- | --- |
| Shops that sent a bill in the last 7 days | 3 of 5 | |
| Activated: 3 bills approved in the first 14 days | 3 of 5 | Every pilot shop |
| Day 7: sent a bill in the 7 days before | 4 of 5 | Every pilot shop |
| Day 30: the same | 1 of 2 | Every pilot shop |
| Bills accepted without correction | 18 of 24 | 80 percent |
| Jobs | 50 (8 requests from an AI app, 25 bills, 2 monthly runs, 15 questions on WhatsApp) | |
| Cost per job, paid | Rs 0.00 | |
| Cost per job, if we were on Google's paid plan | Rs 0.64 | |

- Bills: 25 sent, 0 made no draft. 18 accepted, 5 corrected, 1 rejected, 1 waiting.
- Time to decide on a bill, middle value: 2 minutes. Rough: from opening the page to deciding.
- Model calls: 115, 0 failed. 255000 tokens in, 16000 out.
- Stop rule: 1 past the second week sent no bill for 7 days. Go and talk to them.

### Did they come back?

Shops that sent a bill in each week after they started.

| Started in the week of | Shops | Week 1 | Week 2 | Week 3 | Week 4 | Week 5 |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-11-23 | 2 | 2 of 2 | 2 of 2 | 2 of 2 | 1 of 2 | too early |
| 2026-12-07 | 2 | 2 of 2 | 2 of 2 | too early | too early | too early |
| 2026-12-14 | 1 | 0 of 1 | too early | too early | too early | too early |

Rs 275.95 for a dollar. Reminders, money received and introductions are not in these rows: the founder writes them down.
