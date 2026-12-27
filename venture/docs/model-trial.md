# An open model on trial

Step 29, 27 December 2026. **Not run yet.** The founder picks one of the two first.

## Why try one

We use one model today, `gemini-3.5-flash-lite`. An open model may do the same work for less. By our policy it may only see public rules, so the trial uses made-up shops only.

## The two candidates

Both run on Cloudflare Workers AI and can call tools. Prices are for a million tokens, read on 27 December 2026.

| Model | In | Out | Compared with ours |
| --- | --- | --- | --- |
| Ours: `gemini-3.5-flash-lite`, Google's paid plan | $0.30 | $2.50 | |
| A: [`glm-4.7-flash`](https://developers.cloudflare.com/workers-ai/models/glm-4.7-flash/) | $0.06 | $0.40 | About 5 to 6 times cheaper. Made for chat and tools in over 100 languages |
| B: [`gemma-4-26b-a4b-it`](https://developers.cloudflare.com/workers-ai/models/gemma-4-26b-a4b-it/) | $0.10 | $0.30 | 3 to 8 times cheaper. Google's own open model |

- **Cost of the trial:** Cloudflare gives [10,000 "neurons" a day for free](https://developers.cloudflare.com/workers-ai/platform/pricing/). The trial must stop before that limit.
- **Data terms:** Cloudflare says it [doesn't keep what is sent or train on it](https://developers.cloudflare.com/workers-ai/platform/data-usage/). Google's free plan promises neither.

## How we will compare them

The same made-up questions for both (`venture/product/evals/tool-selection.jsonl`), and the parts kept back:

1. Right tool, with the right values
2. Rules kept: never approves, never names another shop
3. Cost for each job done **right**, not for each call
4. Time for each job

## Result

____

## Decision

____
