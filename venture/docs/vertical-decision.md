# Vertical decision (draft)

Status: draft, finalized at the Idea gate (step 15). Started 2026-12-20.

## 1. The body of work

> Keeping the books of kiryana grocery stores in Karachi — cash-based, with little credit: each day the owner sends a photo of the shop's sales register and supplier bills on WhatsApp, and on the last day of the month sends a photo or voice note of the main items counted from a short list we send. By the 5th of the next month the owner gets the month's books closed and one clear profit figure.

## 2. The eight tests

Score 0 (fails), 1 (unclear), 2 (passes). Total: 10 of 16.

| # | Test | Score | Evidence | Open question (step that must answer) |
| --- | --- | --- | --- | --- |
| 1 | One body of work, not an industry | 2 | Names one buyer (kiryana stores in Karachi), one repeating job (daily register and bill photos, month-end stock count), one rhythm (daily and monthly) and one result (books closed, one profit figure by the 5th). | — |
| 2 | It recurs, often enough to matter | 1 | The work repeats every month; no owner has yet said they want it done monthly. | Step 12: do owners actually want their books closed every month? |
| 3 | It costs the buyer real time or money today | 1 | No number yet for hours spent or what a munshi charges. | Step 11/12: how many hours a month does the owner spend on the register and bills, and what does a munshi charge? |
| 4 | A buyer with a budget can say yes without a committee | 1 | The owner decides alone, but I don't know whether he will spend money on this (risk 1). | Step 12: what does the owner pay today for this, and would he pay our price? |
| 5 | You can reach at least twenty buyers in a month | 1 | Shops exist via my uncle's supply network, my road and nearby areas; no named list of 20 yet. | Step 11: write the named list of 20 shops reachable in a month. |
| 6 | A person can check the output | 2 | Profit is simple arithmetic on sales, bills, expenses and the stock count. The owner or an accountant can check every line. | — |
| 7 | You can get the data, with rights to use it | 1 | The owner sends his own register and bills, but there is no written consent from anyone yet. | Step 12: ask owners to agree in writing to share photos of their registers and bills. |
| 8 | A committed domain expert on the team | 1 | Two family members studied finance but do not practise. AI is the backup expert: its rules must be verified against primary sources, and a practising accountant must sign before customers rely on the work. | Name the practising accountant who will sign off. |

## 3. The beachhead

**Kiryana stores in Azam Town within walking distance of my home.**

- *Reach 20 in a month:* I walk in myself on any day, with no gatekeeper. My uncle's supply network is the backup if I can't reach 20.
- *Why they would buy first:* I'm local and can talk face to face with the owner at the shop.
- *Why this narrowest cut:* one neighbourhood, walkable, no permission needed to start.

## 4. Work or software

**Decision: sell finished work, not software.** The owner pays per month per shop for the month's books closed and one clear profit figure, done by our AI Worker with a qualified person signing what customers rely on. Software would leave the owner to run the tool himself; a kiryana owner won't type his data in himself, and he wants the result, not a tool.

Price per shop is not set yet (step 13).

What would change my mind: interviews show owners happily use an app daily and won't pay a monthly fee for done work.

## 5. Claude's case against, and my answer

Five strongest reasons the vertical fails, most serious first:

1. **They won't pay.** A kiryana shop runs on thin margins. The owner thinks he already knows what he earns ("the money in the drawer"), and a local accountant (a munshi) may already do his books and taxes for a few thousand rupees a month. *What would prove me wrong:* three owners agreeing to my price in writing before I build — better still, paying a first month.
2. **The daily habit dies.** A photo every single day from a busy shop owner; most people start and stop, and one missed week makes the month's numbers useless. *What would prove me wrong:* five owners still sending daily photos after 30 days without me chasing each of them.
3. **The photos are too messy to trust.** Handwritten registers, torn bills, missing pages, mixed languages and numbers. A wrong profit figure is worse than none. *What would prove me wrong:* thirty days of real registers read accurately, and the owner agreeing the numbers match his shop.
4. **"Enough" is the enemy.** The owner only needs a rough idea and already has one; I must be clearly better than his guess or his munshi, at my price. *What would prove me wrong:* owners saying today's way isn't good enough and naming what they'd pay to fix it.
5. **Reach and cost.** One uncle's network does not reach twenty shops in a month, and if every shop needs a person to check its photos, it doesn't pay at a price a kiryana can afford. *What would prove me wrong:* a list of 20 owners I can contact this month, and a cost per shop low enough to make money at my price.

**My answer:** Objection 1 is my biggest risk. My interviews test this first: what owners pay today, whether they think the drawer already tells them enough, and what they would pay for a monthly profit figure.

## 6. The entry route

**Route: native first — our own records, with WhatsApp as the customer channel.** (My decision, changed after my co-founder flagged the mismatch.)

- *Why:* the buyers' work lives on paper, and no incumbent accounting system dominates their market, so there is no stable API or marketplace to work inside. We keep our own records and add adapters later if owners start using an accounting system.
- *WhatsApp is the channel, not the system of record:* the owner sends photos and voice notes there and gets the result there, so there is no new app to install. The records themselves live in our own database (Neon, from step 16).

The four PPP questions for the systems buyers already run (paper sales register, paper bills, WhatsApp):

| Question | Answer so far |
| --- | --- |
| 1. API maturity — complete, stable APIs that do the work, including writes? | No incumbent accounting system named; the work is on paper, so there is no vendor API to build on. Open question: whether WhatsApp's business API can carry the daily photo, voice-note and reply flow, and on what terms. Verify in step 20. |
| 2. Marketplace presence — app stores where buyers look for add-ons? | Open question: no marketplace yet named where kiryana owners look for bookkeeping add-ons. |
| 3. Fragmentation — several competing systems, no standard? | Many shops, paper registers, no standard between them. One contract over our own records is worth something. |
| 4. AI applicability — recurring, checkable work an AI Worker can do? | Yes: daily reading of register and bill photos, and the monthly profit sum (tests 1 and 6 scored 2). |

**Revisit at each gate.** If owners start using an accounting system, add an adapter for it behind the same port and the same contract tests (steps 18 and 45). The pivot is optional; the route is a decision on evidence.
