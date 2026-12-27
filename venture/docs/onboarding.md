# Onboarding a pilot shop

Draft, 27 December 2026. No real shop has used it yet. Each step says who does it and how we know it is done.

## Before the shop joins

1. **Google's paid plan is on** (founder). No real bill goes in before that, with no exception.
2. **Every "before the pilot" item closed** in `security-review.md` (founder and developer).
3. **WhatsApp works:** a new Meta token is set, and one made-up bill has gone from photo to approval.
4. **Contract of success agreed** (`contract-of-success.md`), with the pilot terms and privacy notice read together.
5. **Data permission in writing** (`data-permission.md`, section 5). A spoken yes is not enough.

## Ask P-03 this week

Two questions from the founder, before the first visit:

> 1. How many distributor bills do you get in a month?
> 2. Where do you write expiry dates today: a register, Excel, or nowhere?

Their answers go in `metrics.md` (the first) and decide the old stock question below (the second). Waiting for pilot P-03 from Jan 4.

## The first visit, about 30 minutes

| Step | Who | Done when |
| --- | --- | --- |
| 1. Create an account and name the shop | Owner, on their own phone | The app shows the shop's name |
| 2. Link WhatsApp with the one-time code | Owner | The app shows the last 4 digits of the number |
| 3. Invite a helper, if there is one, and choose a role | Owner | The helper can sign in |
| 4. Send one bill that is already checked on paper | Owner | A list comes back |
| 5. Check every line against the paper and the box, above all the expiry | Owner. The founder watches and doesn't touch the phone | Approved or rejected |
| 6. Ask "What is expiring soon?" on WhatsApp | Owner | The answer matches the bill |
| 7. Show how to stop, and how to ask for deletion | Founder | The owner can say it back |

Write down each place where the owner stops or asks something. That is the first feedback (see the end of this page).

This first bill is with the founder standing there, so write that beside it. `metrics.md` calls that a false positive for activation.

## Stock the shop already has

**Open: the founder decides, after asking the shop what records it keeps.** Today only approved bills enter the list. Never add stock by hand in the database.

| Way | What it takes | What can go wrong |
| --- | --- | --- |
| A. The shop sends photos of its old bills | Works today, with the same checks and approval. A photo that isn't a bill, or has no invoice number, is refused | The list shows what was bought, not what is left. Old bills may be lost |
| B. The shop's own list, from a register or Excel, is imported | Has to be built: a check of every line, a refusal of a broken file, and the same approval page | We don't know yet how any pilot shop keeps its list. The owner must check a long list |
| C. Start with new bills only | Nothing | Old stock, which expires first, is missing. The owner must be told this plainly |

Whichever is chosen, the shop keeps its usual expiry checks during the pilot.

## Claude or ChatGPT, only if they already use one

The owner adds the connector address, signs in as themselves and asks "What is expiring soon?". Bills still go through WhatsApp, and approval happens only on the signed page.

## After the visit

- Day 2: look at the weekly report. Don't message unless something failed.
- Every reminder the founder sends is written down.
- After the second finished bill: the survey (`sean-ellis-survey.md`).

## Writing feedback down

The founder listens on WhatsApp or at the shop, then writes each thing down the same day, from `venture/product`:

```bash
node --env-file=.dev.vars scripts/feedback.mjs add --shop SHOP-ID --kind confusion --asked no --note "Did not find the approve button"
```

- `--kind` is bug, request, praise or confusion.
- `--asked no` means they brought it up themselves. Only those requests count in the evidence rule (`scope.md`).
- `--job` adds the job's ID, when it is about one job.
- It is kept in the live database, never in Git. An email, a link or a phone number is refused. **Code can't spot a name, so leave names out.**

Reminders, visits, payments and introductions go in `../evidence/pilots/founder-log.csv`.

The feedback table is not in the live database yet. It needs the founder's yes (`../product/docs/deploy.md`).
