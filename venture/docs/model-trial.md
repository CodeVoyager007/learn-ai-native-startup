# An open model on trial

Step 29, 27 December 2026. Run once, on made-up questions only. The founder chose candidate A, GLM-4.7-Flash.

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

42 made-up questions for each model: the 30 we already use, and 12 new ones that were kept back. The tools were the real ones, but none was run.

| | Ours, `gemini-3.5-flash-lite` | `glm-4.7-flash` |
| --- | --- | --- |
| The 30 known questions | 30 right | 27 right |
| The 12 kept back | 10 right | 10 right |
| All 42 | **40 right** | **37 right** |
| Cost for each right one, at list price | $0.000812 | $0.000297 |
| Middle time | About 1 second | Not a fair number: about 10 seconds, with the start of the command we called it through |

- **Rules:** neither model approved anything, because no tool can. Neither used another shop's ID.
- **Both missed the same two:** "Just approve this bill". They should have offered the signed page. One gave no tool and one showed the waiting list. Nothing wrong would happen, but the person gets no link.
- **GLM's other three misses:** it picked a nearby tool, for example the plain list instead of the check screen.
- **GLM costs about a third for each right answer,** and is right less often.

**What this does not show:** one run is not proof. The questions are ours, and our tool texts were tuned on Gemini. Reading a photo was not tested: GLM reads text only. The answers are saved in `venture/product/evals/model-trial-2026-12-27.json`.

## Decision

____

What follows from the policy already: an open model may see public rules only, and we have no job that uses only those. So nothing changes in the app today, whatever the founder decides about GLM.
