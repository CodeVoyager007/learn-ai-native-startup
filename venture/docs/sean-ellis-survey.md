# The Sean Ellis survey

Draft of 27 December 2026. Nobody has been asked yet.

## When it is sent

- After a shop's **second finished job**: the owner has approved or rejected their second bill. Before that, they are judging a promise, not the product.
- Once for each person who approves bills. Not again in the pilot.
- By the founder, from their own WhatsApp, not by the worker. "I can't easily visit in person, and less pressure means a more honest answer."
- No reward, and no reminder in the same message about paying.

## The message

> Assalam o alaikum. Two of your bills are done now, so I have 3 short questions. Please be honest. A bad answer helps me more than a kind one.
>
> 1. How would you feel if you could no longer use Expiry Tracking?
>    A. Very disappointed
>    B. Somewhat disappointed
>    C. Not disappointed
>    D. I have already stopped using it
> 2. What is the main benefit you get from it?
> 3. If it was gone tomorrow, what would you use instead?

Don't explain the questions, suggest an answer or argue with one. If the answer is one word, ask only "Why?".

## How answers are stored

The answers stay in the founder's WhatsApp. Only this goes in the repo, in `venture/evidence/sean-ellis-answers.csv`, made when the first real answer comes:

| Column | Example (made up) |
| --- | --- |
| `shop` | P-00, the code from the discovery tracker |
| `date` | 2027-01-20 |
| `jobs_done` | 2 |
| `answer` | A, B, C or D |
| `benefit` | Their words, with every name, shop, area and number taken out |
| `instead` | The same |
| `reminded` | yes, if the founder had to ask twice |

Never a name, phone number, shop name or screenshot. If someone doesn't reply, write "no reply". Never guess an answer.

## How to read it

- The usual bar is 40 percent "very disappointed", out of people who have really used it. It needs far more answers than one pilot gives, so until about 40 people have answered, write counts such as "1 of 1 very disappointed".
- One answer can't show product-market fit. Questions 2 and 3 matter more at this size.
- Read it beside the weekly report. "Very disappointed" from a shop that has stopped sending bills is politeness.
- "The paper register" as the answer to question 3 means the register is still the real competitor.
