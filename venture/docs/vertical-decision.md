# Vertical decision

Status: final, finalized at the Idea gate (step 15) on 23 December 2026. Started 2026-12-20.

## 1. The body of work

> Keeping the books of small independent medical stores (pharmacies) in Karachi: each day the owner sends a photo of the store's sales register and distributor bills on WhatsApp, and on the last day of the month sends a photo or voice note of the main items counted from a short list we send, including expired stock. By the 5th of the next month the owner gets the month's books closed, one clear profit figure, and expiry losses shown separately.

## 2. The eight tests

Score 0 (fails), 1 (unclear), 2 (passes). Total: 10 of 16. Rescored for medical stores on 20 December 2026: the two 2s are for the design of the work; no pharmacy owner has been interviewed yet, so the six 1s stay 1.

| # | Test | Score | Evidence | Open question (step that must answer) |
| --- | --- | --- | --- | --- |
| 1 | One body of work, not an industry | 2 | Names one buyer (small independent medical stores in Karachi), one repeating job (daily register and distributor-bill photos, month-end stock count including expired stock), one rhythm (daily and monthly) and one result (books closed, one profit figure and expiry losses shown separately by the 5th). | — |
| 2 | It recurs, often enough to matter | 1 | The work repeats every month; no pharmacy owner has yet said they want it done monthly. | Step 12: do medical store owners actually want their books closed every month? |
| 3 | It costs the buyer real time or money today | 1 | No number yet for hours spent or what a munshi charges. | Step 11/12: how many hours a month does the owner spend on the register and distributor bills, and what does a munshi charge? |
| 4 | A buyer with a budget can say yes without a committee | 1 | The owner decides alone, but I don't know whether a medical store owner will spend money on this (risk 1). | Step 12: what does the owner pay today for this, and would he pay our price? |
| 5 | You can reach at least twenty buyers in a month | 1 | Many medical stores on my road and nearby in Azam Town, Karachi; I can walk in. No named list of 20 yet. | Step 11: write the named list of 20 medical stores reachable in a month. |
| 6 | A person can check the output | 2 | Profit is simple arithmetic on sales, distributor bills, expenses and the stock count, with expiry losses shown separately. The owner or an accountant can check every line. | — |
| 7 | You can get the data, with rights to use it | 1 | The owner sends his own register and distributor bills, but there is no written consent from anyone yet. | Step 12: ask owners to agree in writing to share photos of their registers and distributor bills. |
| 8 | A committed domain expert on the team | 1 | Two family members studied finance but do not practise. AI is the backup expert: its rules must be verified against primary sources, and a practising accountant must sign before customers rely on the work. | Name the practising accountant who will sign off. |

## 3. The beachhead

**Small independent medical stores (pharmacies) on my road and nearby in Azam Town, Karachi.**

- *Reach 20 in a month:* I walk in myself on any day, with no gatekeeper. There are many medical stores on my road and nearby, so reaching 20 looks plausible; no named list yet.
- *Why they would buy first:* I'm local and can talk face to face with the owner at the store; many are close together, and expired stock is a loss the owner may want to track.
- *Why this narrowest cut:* one walkable neighbourhood with many stores, no permission needed to start.

## 4. Work or software

**Decision: sell finished work, not software.** The owner pays per month per store for the month's books closed, one clear profit figure, and expiry losses shown separately, done by our AI Worker with a qualified person signing what customers rely on. Software would leave the owner to run the tool himself; a busy medical store owner wants the result, not a tool to fill in daily.

Price per store is not set yet (step 13).

What would change my mind: interviews show medical store owners happily use an app daily and won't pay a monthly fee for done work.

## 5. Claude's case against, and my answer

Five strongest reasons the vertical fails, most serious first:

1. **They won't pay.** A medical store owner may think he already knows his profit from daily sales and distributor bills, or a local accountant (a munshi) may already do his books and taxes for a few thousand rupees a month. Expired stock may be seen as the distributor's problem to return. *What would prove me wrong:* three owners agreeing to my price in writing before I build — better still, paying a first month.
2. **The daily habit dies.** A photo every single day from a busy store counter; most people start and stop, and one missed week makes the month's numbers useless. *What would prove me wrong:* five owners still sending daily photos after 30 days without me chasing each of them.
3. **The photos are too messy to trust.** Handwritten registers, distributor bills, batches, expiry dates, mixed languages and numbers. A wrong profit or expiry figure is worse than none. *What would prove me wrong:* thirty days of real registers and distributor bills read accurately, and the owner agreeing the numbers match his store.
4. **"Enough" is the enemy.** The owner may only need a rough idea and already has one; I must be clearly better than his guess, his munshi or any software his distributor gives him, at my price. *What would prove me wrong:* owners saying today's way isn't good enough, especially for expiry losses, and naming what they'd pay to fix it.
5. **Reach and cost.** Many stores on my road do not prove twenty owners will talk to me or pay, and if every store needs a person to check its photos, it doesn't pay at a price a medical store can afford. *What would prove me wrong:* a list of 20 owners I can contact this month, and a cost per store low enough to make money at my price.

**My answer:** Objection 1 is my biggest risk. My interviews test this first: what owners pay today, whether they track profit and expiry losses at all, and what they would pay for monthly books with expiry losses shown separately. My reason for switching — more stores nearby, higher daily sales and real expiry losses — is a reason to test, not evidence yet.

## 6. The entry route

**Route: native first — our own records, with WhatsApp as the customer channel.** (My decision, changed after my co-founder flagged the mismatch.)

- *Why:* the buyers' work lives on paper, and no incumbent accounting system dominates their market, so there is no stable API or marketplace to work inside. We keep our own records and add adapters later if owners start using an accounting system.
- *WhatsApp is the channel, not the system of record:* the owner sends photos and voice notes there and gets the result there, so there is no new app to install. The records themselves live in our own database (Neon, from step 16).

The four PPP questions for the systems buyers already run (paper sales register, paper distributor bills, WhatsApp):

| Question | Answer so far |
| --- | --- |
| 1. API maturity — complete, stable APIs that do the work, including writes? | No incumbent accounting system named; the work is on paper, so there is no vendor API to build on. Open question: whether WhatsApp's business API can carry the daily photo, voice-note and reply flow, and on what terms. Verify in step 20. |
| 2. Marketplace presence — app stores where buyers look for add-ons? | Open question: no marketplace yet named where medical store owners look for bookkeeping add-ons. |
| 3. Fragmentation — several competing systems, no standard? | Many stores, paper registers, no standard between them. One contract over our own records is worth something. |
| 4. AI applicability — recurring, checkable work an AI Worker can do? | Yes: daily reading of register and bill photos, and the monthly profit sum (tests 1 and 6 scored 2). |

**Revisit at each gate.** If owners start using an accounting system, add an adapter for it behind the same port and the same contract tests (steps 18 and 45). The pivot is optional; the route is a decision on evidence.

## Step 15 check, 23 December 2026

Checks the recorded route (native first, our own records, WhatsApp as the customer channel, no new app for owners) against what the interviews found about the systems buyers already run.

**What the interviews found buyers run:**

- **Paper registers and distributor bills:** I-02 keeps a journal register; I-03 keeps a journal with dates and bills that "gets messy"; I-01 sends expired stock back to the distributor; I-10 keeps little record of expiry. ([INT-01.md](../evidence/interviews/INT-01.md), [INT-02.md](../evidence/interviews/INT-02.md), [INT-03.md](../evidence/interviews/INT-03.md), [INT-10.md](../evidence/interviews/INT-10.md))
- **Their own WhatsApp chat:** I-08 keeps records in the register or texts in their own WhatsApp chat ("abhi tu register ma hi krty hain ya whatsapp pr apni hi chat pr text kr deta hon") and has never tried software ("nahi try kia"). ([INT-08.md](../evidence/interviews/INT-08.md))
- **A free Excel sheet:** I-09 uses an Excel sheet ("abhi tu excel free ma hi chalta hy"). ([INT-09.md](../evidence/interviews/INT-09.md))
- **No pharmacy POS or accounting system with an API recorded:** no interview file records an owner using a pharmacy POS or an accounting system with a public API or partner marketplace. The notes for I-04, I-05 and I-06 say "Details not recorded" and the I-07 note is short, so this is what the notes record, not a complete tool survey. Desk research likewise found no incumbent pharmacy system in Pakistan publishing a write API or partner marketplace. ([INT-04.md](../evidence/interviews/INT-04.md), [INT-05.md](../evidence/interviews/INT-05.md), [INT-06.md](../evidence/interviews/INT-06.md), [INT-07.md](../evidence/interviews/INT-07.md), [market.md](market.md) "Systems our buyers already run")

**Does the route still hold?** **Yes, on the recorded evidence.** The buyers' work lives on paper and in their own WhatsApp chats, with no incumbent accounting system or API to build inside. Keeping our own records and using WhatsApp for the photo, voice-note and reply flow still fits what was found, with no new app for owners.

**What this check does not prove:** no interview records an owner photographing a distributor bill and sending it, and written consent to share register or bill photos was not asked; the WhatsApp Business API's capability and terms are still an open question for step 20. Separately, 4 of 5 prototype owners asked about messy handwritten bills, which tests the photo-reading risk, not the route. ([prototype-sessions.md](../evidence/prototype-sessions.md))

Revisit at the next gate if owners start using an accounting system: add an adapter behind the same port and contract tests (steps 18 and 45).

Marked final with the idea gate decision on 23 December 2026.
