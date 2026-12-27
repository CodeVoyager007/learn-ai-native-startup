# Market and competitors (step 10)

Status: draft, 21 December 2026. Desk research only — no owner, munshi, distributor or
pharmacist has been interviewed yet, and no link in this file has been opened by the
founder. Written for the venture in `venture/docs/vertical-decision.md` (small
independent medical stores in Azam Town near Jamshed Town and Mehmoodabad, Karachi —
not Al Azam Town near Sohrab Goth; books closed monthly; expiry losses shown separately).

How to read this file:

- **Links.** Every number and every claim about a competitor carries a link. The links
  came from live web search on 21 December 2026. My tools could not open pages from this
  session (network was blocked), so **each link still has to be opened by the founder
  before commit** — see `step-10-market-and-competitors/NOTES.md`.
- **Guesses.** Anything I could not source is marked **GUESS** and must be tested in
  step 12.
- **Vendor claims.** Competitor counts, ratings and case studies published on a vendor's
  own site are marked *(vendor claim)*. They are not independent evidence.
- **No reviewer names.** Public reviews are grouped and linked; no reviewer's, owner's or
  shop's name is copied.

---

> 🔌 **PLUG-IN POINT — step 9's problem statement (copied verbatim from `venture/docs/problem.md` §1 on 21 December 2026).**
>
> > Owners of small independent medical stores (pharmacies) on my road and nearby in Azam
> > Town, Karachi keep a paper sales register and receive distributor bills every day, and
> > their books need closing once a month. **Assumption to test in step 12 — how badly:**
> > this costs an owner hours a month on the register and distributor bills (hours to be
> > measured in step 12; no number yet), and at least Rs 10,000 a month lost on expired
> > stock when not tracked (founder's guess, test in step 12). **Assumption to test in step
> > 12 — expiry:** expired stock is a real loss that is not shown separately today, and the
> > owner cannot simply return all of it to the distributor. **Assumption to test in step
> > 12 — what they do now:** they record sales in the paper register, keep distributor
> > bills, and at month-end either do the books by hand, pay a local munshi, use software or
> > an app from the distributor, or do nothing; expired stock is returned, binned, or left
> > on the shelf without being counted as a separate loss.
>
> This file is sized against that statement. The buyer stays small independent medical
> stores only (founder decision, 21 December 2026). The beachhead is Azam Town near
> Jamshed Town and Mehmoodabad, not Al Azam Town near Sohrab Goth (founder decision, 21
> December 2026).

---

## 1. Competitors in four tiers

### Tier 1 — Direct competitors (doing the same work for the same buyers)

"Same work" here means keeping a medical store's sales, purchases, stock, expiry and
profit. In Pakistan this is sold almost entirely as **software the shop must run
itself**. A second, newer group sells **bookkeeping as a service on WhatsApp**.

| # | Competitor (link) | Who they serve | How they charge (as published) | Strongest case for why they win and we don't | Public API / app marketplace |
| --- | --- | --- | --- | --- | --- |
| D1 | [Candela Pharmacy](https://www.candelapharmacy.com/) (LumenSoft, Lahore) | Pharmacies from single stores to chains; *(vendor claim)* 2,400+ pharmacies, 25 years | Not published; quoted per business | 25 years in the market, a 35,000+ medicine database, multi-branch stock transfer, Urdu, supplier ordering, audit and pilferage reports. A chain or a busy store trusts it because other chains use it | None found. No public partner API or add-on marketplace advertised |
| D2 | [WASEELA / Abuzar Consultancy](https://www.productlisto.com/l/abuzar-consultancy-qfpc) | Established medical stores, mainly twin cities and Lahore; *(competitor's claim)* 12,000+ active users since 1994 | Quoted per business; demo on request | 30 years of trust and a large installed base; offline desktop; a known local supplier; staff already trained on it | None found |
| D3 | [Ailaaj One](https://ailaaj.com/one/) | Independent pharmacies and chains; *(vendor claim)* 1,000+ pharmacies, 887+ live | From PKR 3,000/month ([TCO page](https://one.ailaaj.com/one/tco)) | Cloud, AI demand forecasting, expiry alerts 3–6 months ahead, FBR integration, **inventory financing**, free training, 48-hour setup. It is the best-funded-looking product in the tier and it attacks expiry directly | API access is listed for customers on the [TCO page](https://one.ailaaj.com/one/tco); no partner marketplace found |
| D4 | [Pharma Khata](https://pharmakhata.pk/best-pharmacy-software-pakistan) | Small medical stores, phone-first | Rs 1,000/month or Rs 9,000/year | Cheapest credible option; works offline on Android and Windows; 15,000+ preloaded medicines; Urdu receipts; phone-to-PC sync. Its whole pitch is "no computer yet? no problem" | None found |
| D5 | [HisabMate](https://hisabmate.pk/software/pharmacy) | Small stores and 2–3 branch shops | From Rs 4,000/month for up to 2 users | Cloud + Android, English and Urdu, owner's phone alerted when a bill is deleted or a price changed, expired batches refused by the server | None found |
| D6 | [JPharmaPlus](https://jantrah.com/pharmacy-management-software) ([jpharmaplus.com](https://jpharmaplus.com/)) | Small stores | Rs 1,500/month (Starter, 3 users) to Rs 3,000/month (Business); [from Rs 950/month](https://jpharmaplus.com/) on the product site | Cheap, cloud, web + Android + Windows, 14-day trial, batch/expiry and FEFO | None found |
| D7 | [MedTill](https://www.medtill.pk/) | Single-counter Windows shops | Not captured (site does not show a price on the pages read) | 100% offline Windows POS, 30,000+ medicine catalogue, expiry buckets at 30/60/90 days, supplier claims, P&L with rent and salaries | None found |
| D8 | [MediPOS](https://innobrains.pk/products/medipos) ([medipos.pk](https://medipos.pk/)) | Single shops and small chains | Offline lifetime licence Rs 23,750 (Basic, 3 users) or Rs 38,000 (Standard); cloud Rs 23,750/year (Basic), Rs 52,500/year (Standard), Rs 142,500/year (Chain) | One-time licence with no yearly fee; works offline; FBR POS integration for Tier-1 pharmacies; balance sheet and trial balance | None found |
| D9 | [PharmaPro](https://codepro.com.pk/pharmapro.php) (CodePro) | Small pharmacies and drug stores | Not captured | Desktop, fully offline, FBR invoicing, FEFO, 30/60/90 expiry buckets, one-click write-off, English + Urdu | None found |
| D10 | [Doxcels](https://www.doxcels.com/pharmacy-management-software) | Pharmacy chains and hospital dispensaries | Not captured | Built for chains and in-hospital dispensaries; generic salt substitutes, rack locator, supplier return management, FBR POS integration | None found |
| D11 | [ZantaSoft](https://zantasoft.com/pharmacy-software-pakistan) | Small pharmacies | Not captured | Urdu/English, FBR IRN-ready invoices, WhatsApp support, founder trains staff in person | None found |
| D12 | [PharNix](https://pharnix.com/blog/best-pharmacy-management-software-pakistan) | Small pharmacies | Not captured | Roman Urdu guide; FBR-ready; multi-branch | None found |
| D13 | [Moneypex](https://ailaaj.com/one/blog/moneypex-vs-ailaaj-one-pharmacy-software) | Pharmacies | Licence-based tiers, support sold separately *(per a competitor's comparison)* | Traditional POS with pharmacy features; established licence model | None found |
| D14 | [Accountio "AI Munshi"](https://accountio.ai/en/pricing) | Pakistani SMEs generally (not pharmacy-specific) | Free Personal; Business Rs 9,600/month; Business+ Rs 19,999/month; 14-day trial | **The closest model to ours.** WhatsApp bookkeeping: photo, voice and text capture in Urdu, English and Roman Urdu; P&L, trial balance, stock (Business+); an accountant seat. It already owns the channel we plan to use | Works on WhatsApp and web; no partner marketplace found |
| D15 | [Alahdeen Khata](https://alahdeen.com/khata) | Small shops generally | Rs 2,500/month, Rs 25,000/year list (promo Rs 1,000/month, Rs 10,000/year) | AI accountant on WhatsApp in Roman Urdu/Urdu/English, voice entry, cloud sync, very cheap | None found |
| D16 | [FirsTax](https://firstaxconsultants.com/services/bookkeeping-payroll/) | SMEs and retailers across Pakistan | From Rs 8,000/month (Starter, up to 50 transactions); Rs 10,000/month (Growth); Rs 25,000/month (Full compliance) | A human consultant does the books on WhatsApp, QuickBooks/Xero/Excel, payroll, FBR-ready year-end accounts | Uses QuickBooks/Xero; no marketplace of its own |
| D17 | [TaxHouse](https://www.taxhouse.pk/services/small-business-bookkeeping) | Shops and traders in Lahore | From Rs 15,000/month for a single shop | Full month-end close, supplier accounts matched to invoices, stock record with counts, P&L, tax filings from the same books | No |
| D18 | The local munshi / accountant (no single link) | Most small shops | **GUESS: Rs 3,000–8,000/month** (not sourced; the published firms above charge Rs 8,000–15,000/month). Test in step 12 | Cheap, local, trusted, speaks the owner's language, already handles the tax return, and asks nothing to be changed at the counter | No |

**What the direct tier means for us.** There are at least **13 pharmacy POS products
sold in Pakistan**, priced from **Rs 950 to Rs 4,000 a month** (or Rs 23,750 once), and
two WhatsApp bookkeeping services priced at **Rs 1,000–9,600 a month**. "Nobody else is
doing this" is false. The opening is not features; it is that almost every one of them
asks the owner or his counter staff to do the daily entry, and none of them sells a
signed month-end close with expiry losses shown separately.

> 🧑‍💼 **Founder's call (21 December 2026): the real competitor is the status quo.**
>
> Asked which competitor is the real threat, the founder answered, in their own words:
>
> > none cuz in my area no one uses this, they are still doing old writing in generals and printing bills way
>
> Recorded as: **the real competitor is the status quo — the paper register and printed
> bills.** No pharmacy POS or bookkeeping service is in use on the founder's road.
>
> **The risk this carries:** cheap apps at **Rs 1,000/month exist** (e.g. [Pharma Khata
> at Rs 1,000/month](https://pharmakhata.pk/best-pharmacy-software-pakistan), [Alahdeen
> Khata promo Rs 1,000/month](https://alahdeen.com/khata)) **and still aren't used on the
> founder's road.** Step 12 must find out why — price, habit, trust, English screens, no
> computer, or not knowing they exist.

### Tier 2 — Indirect competitors (solving the same problem another way, including doing nothing)

| # | Alternative | Who uses it | Cost | Strongest case for why it wins |
| --- | --- | --- | --- | --- |
| I1 | Paper sales register + distributor bills + a calculator | The default. The pharmacy licence already asks for a retail-sale register and printed cash memo ([Rule 20](../ksor/knowledge/rules/20-pharmacy-retail-sale-register-and-records.md)) | Free; the register is already bought | Legal, familiar, no training, no power or internet needed, and the owner already trusts it |
| I2 | The owner's memory and the daily cash drawer | Many small stores | Free | "I know what I sold today." Zero effort, zero cost, zero habit to keep |
| I3 | Doing nothing — no monthly close at all | Stores that only file tax once a year | Free | The pain is not felt until the tax return is due |
| I4 | Returning expired stock to the distributor | [46.8% of Karachi pharmacies in a 2020 study](https://doi.org/10.46663/ajsmu.v6i2.54-59) had a regular system of returning expired or unused drugs to distributors | Free | If the distributor takes it back, the expiry loss never reaches the owner's P&L, so why track it? |
| I5 | WhatsApp with the distributor or order booker | Almost every store | Free | The distributor's order booker already visits, counts and orders; WhatsApp already carries the bills and claims |
| I6 | Excel or a notebook spreadsheet | Stores with a computer and a son or daughter who helps | Free | Flexible and familiar to the younger generation |
| I7 | A tax consultant at year-end only | Registered stores | Rs 50,000–150,000/year for annual filings ([PFOC guide](https://pfoc.com.pk/bookkeeping-vs-accounting-in-pakistan-guide/)) | The only time books are actually needed is the return |
| I8 | Easypaisa / JazzCash / bank statement | Stores that take digital payments | Free | A rough record of money in and out without any bookkeeping |

### Tier 3 — Possible acquirers (who would buy this business or the product)

| # | Acquirer | Why they would buy | Source |
| --- | --- | --- | --- |
| A1 | LumenSoft (Candela) | Add a done-for-you books layer to 2,400+ pharmacies | [candelapharmacy.com](https://www.candelapharmacy.com/) *(vendor claim)* |
| A2 | Abuzar Consultancy (WASEELA) | Move a 30-year desktop base to cloud and AI | [ailaaj comparison](https://ailaaj.com/one/compare/waseela) *(competitor's claim of 12,000+ users)* |
| A3 | Ailaaj | Already sells AI, FBR integration and inventory financing; a bookkeeping service completes the loop | [ailaaj.com/one](https://ailaaj.com/one/) *(vendor claim of 1,000+ pharmacies)* |
| A4 | Bazaar Technologies (Easy Khata, Keenu) | Wants merchant records and payments: Easy Khata had *(2022 claim)* 2.4 million registered businesses, and Bazaar bought the licensed payment company Keenu in 2025 | [Frontier Edit](https://www.frontieredit.com/stories/bazaar-technologies-from-kiryana-app-to-payments-company), [Profit](https://profit.pakistantoday.com.pk/2024/02/12/b2b-startups-shut-shop-or-iscale-down-bazaar-too-struggles-to-tide-over-current-crisis) |
| A5 | Dukan.pk | Retailer super-app with POS, khata and stock ordering | [dukan.pk/retailers](https://www.dukan.pk/retailers) |
| A6 | Pharmaceutical distributors | They own the supply relationship and the order bookers; big distributors "hold massive sway" | [Profit](https://profit.pakistantoday.com.pk/2024/02/12/b2b-startups-shut-shop-or-iscale-down-bazaar-too-struggles-to-tide-over-current-crisis) |
| A7 | Accounting firms (FirsTax, TaxHouse) | Buy a customer list and a data pipeline that feeds their filings | [FirsTax](https://firstaxconsultants.com/services/bookkeeping-payroll/), [TaxHouse](https://www.taxhouse.pk/services/small-business-bookkeeping) |
| A8 | Payment companies (Keenu, Easypaisa, JazzCash) | Merchant transaction data and a reason to be the shop's financial app | [Frontier Edit](https://www.frontieredit.com/stories/bazaar-technologies-from-kiryana-app-to-payments-company) |

**Caution on this tier.** Bazaar **shut its pharma vertical in 2024** and laid off
hundreds, and Tajir — the Y Combinator-backed wholesaler for kiryana stores — is now
listed as inactive. A possible acquirer is not a strategy, and the B2B retail wave in
Pakistan has already retrenched:
[Bazaar/Profit](https://profit.pakistantoday.com.pk/2024/02/12/b2b-startups-shut-shop-or-iscale-down-bazaar-too-struggles-to-tide-over-current-crisis),
[Tajir/TechJuice](https://www.techjuice.pk/y-combinator-lists-pakistans-tajir-app-as-inactive-amid-shutdown-reports/).

**Founder decision (21 December 2026): ignore acquirers for now.** The table stays as
research only; no plan is built around a sale.

### Tier 4 — Adjacent players who could move in

| # | Player | Why they could move in | Source |
| --- | --- | --- | --- |
| X1 | FBR-licensed e-invoicing integrators and POS vendors | Electronic invoicing is mandatory for registered persons, and PRAL offers free integration; a compliance vendor is already at the counter | [FBR FAQ](https://www.fbr.gov.pk/faqs/173967/173969) |
| X2 | Cloud accounting through local firms (QuickBooks, Xero, Zoho) | FirsTax and TaxHouse already run these tools; moving downmarket into small shops is a small step | [FirsTax](https://firstaxconsultants.com/services/bookkeeping-payroll/) |
| X3 | AI bookkeeping startups (Accountio, Alahdeen) | They already have WhatsApp capture and AI; adding a pharmacy template is cheap | [Accountio](https://accountio.ai/en/pricing), [Alahdeen](https://alahdeen.com/khata) |
| X4 | WhatsApp / Meta | Owns the channel; business accounts were [21.7% of Pakistani WhatsApp accounts](https://arxiv.org/html/2511.20252v1) in 2025 | [arXiv census](https://arxiv.org/html/2511.20252v1) |
| X5 | Pharmacy wholesalers' ordering software | Order bookers already capture purchase data at the point of order | [Profit](https://profit.pakistantoday.com.pk/2024/02/12/b2b-startups-shut-shop-or-iscale-down-bazaar-too-struggles-to-tide-over-current-crisis) |

### Systems our buyers already run: API, marketplace and the piggyback question

The academy's entry route is **native first** (`vertical-decision.md` §6). This table
checks whether that still holds.

| System the buyer runs | What it holds | Public API | App marketplace | Piggyback verdict |
| --- | --- | --- | --- | --- |
| Paper sales register + distributor bills | Everything, on paper | None | None | The work lives here; we read photos, we don't integrate |
| WhatsApp | The daily messages, photos, voice notes | WhatsApp Business Platform (Cloud API) exists; terms and pricing to verify in step 20 | None for this job | Channel, not a system of record |
| Candela (D1) | Stock, sales, batches | None found | None found | No |
| WASEELA (D2) | Stock, sales, accounts (desktop) | None found | None found | No |
| Cloud POS (D3–D6, D14, D15) | Sales, stock, batches | None found; Ailaaj lists API access for customers, not a partner program | None found | No, unless a vendor opens writes |
| FBR e-invoicing | Tax invoices | Licensed integrators integrate notified registered persons; PRAL free | A list of licensed integrators, not an app store | Compliance layer to keep in view, not the core work |
| Excel / notebook | Whatever the owner typed | n/a | n/a | Possible import source |

**Conclusion:** no incumbent pharmacy system in Pakistan publishes a write API or a
partner marketplace, so there is nothing to ride. Native first still holds. Revisit if
owners start using a cloud POS (D3–D6) **and** that vendor opens an API. **Founder
decision (21 December 2026): keep native first.**

---

## 2. What their customers complain about

**How this was gathered, and its limits.** Pakistani pharmacy software sites publish
only 5-star testimonials and their own comparison pages. There is **no independent
review corpus for Pakistani pharmacy POS** that I could find. The complaints below come
from (a) third-party software directories whose reviewers are mostly Indian pharmacies
(marked *adjacent market*), (b) vendors' own comparison pages (marked *vendor*), and (c)
news reporting. This is the weakest section of the file and the founder should replace
half of it with Google Play 1-star reviews and step 12 interviews.

Grouped complaints:

1. **Too complex for a small store; staff can't or won't learn it.**
   - A store owner on a vendor comparison page says the big-name software was "very heavy
     and complex for our small store" and needed someone called in to train
     ([Pharma Khata comparison](https://pharmakhata.pk/best-pharmacy-software-pakistan),
     *vendor*).
   - The maker of a rival pharmacy product admits the "most sold pharmacy software in the
     market is also the most complex to use"
     ([SoftwareSuggest](https://www.softwaresuggest.com/localwell), *vendor listing*).
   - A Lahore case study describes a billing operator who had used paper registers for
     8 years and took about a week to adapt
     ([Ailaaj case study](https://ailaaj.com/one/blog/case-study-lahore-pharmacy-digital-transformation),
     *vendor*).
2. **Bugs, wrong numbers and weak support.**
   - A reviewer of LocalWell reports unreliable code, different values for the same
     number on different screens, a poor accounting add-on, and unresponsive support
     ([SoftwareSuggest](https://www.softwaresuggest.com/localwell), *adjacent market*).
   - A reviewer of eVitalRx reports ledger calculation errors, no bonus-deal entry, no
     balance sheet, no stock valuation report and four months of unanswered complaints
     ([Capterra](https://www.capterra.com/p/237227/eVitalRx/),
     [SoftwareAdvice](https://www.softwareadvice.com/medical/evitalrx-profile/),
     *adjacent market*).
   - At chain scale: a failed ERP rollout at a national pharmacy chain lost visibility of
     stock, and shortages of Rs 8.68 crore were written off in 2022
     ([Profit](https://profit.pakistantoday.com.pk/2024/04/15/servaids-rich-saudi-investors-have-backed-out-what-will-become-of-pakistans-premier-pharmacy-retail-chain)).
3. **It stops working when the internet or power does.**
   - The same LocalWell reviewer: "if you lose internet, it stops working"
     ([SoftwareSuggest](https://www.softwaresuggest.com/localwell), *adjacent market*).
   - Vendors now sell "offline" as the headline feature, which tells you what buyers
     complained about before: [MedTill](https://www.medtill.pk/), [Pharma Khata offline
     page](https://pharmakhata.pk/offline-pharmacy-software), [MediPOS](https://medipos.pk/).
4. **Hidden costs: big upfront licences, yearly maintenance, data locked behind fees.**
   - A store owner describes paying about Rs 50,000 for CD-installed software, then
     yearly maintenance, and it "died on a Windows update"
     ([Pharma Khata comparison](https://pharmakhata.pk/best-pharmacy-software-pakistan),
     *vendor*).
   - A competitor's TCO page prices legacy desktop software at Rs 35,000–65,000 licence
     plus Rs 16,800/year support plus up to Rs 50,000 training
     ([Ailaaj TCO](https://one.ailaaj.com/one/tco), *vendor*).
5. **English-only screens for Urdu-speaking counter staff.**
   - MedTill says plainly that its screens are in English and its tutorials are in Urdu
     ([MedTill buyer's guide](https://www.medtill.pk/pharmacy-software-pakistan/)).
   - Software houses say the same: staff "are not always comfortable working in English"
     ([CDL](https://cdl.com.pk/blog/how-we-built-a-pharmacy-management-system-that-handles-500-prescriptions-daily)).
6. **The software assumes the shop already has clean data and a computer.**
   - A pharmacy's starting point in a vendor case study: sales in a register, stock
     checked by walking the shelves, purchasing by memory, expiry "checked sometimes"
     ([Ailaaj case study](https://ailaaj.com/one/blog/case-study-lahore-pharmacy-digital-transformation)).
   - A software house's client was "managing their pharmacy entirely on paper and
     WhatsApp", with expiry found late during monthly audits
     ([CDL](https://cdl.com.pk/blog/how-we-built-a-pharmacy-management-system-that-handles-500-prescriptions-daily)).
7. **Expiry is an alert, not a number the owner can trust.**
   - Feature lists sell "expiry alerts" and "write-off with owner approval"
     ([MedTill](https://www.medtill.pk/), [HisabMate](https://hisabmate.pk/software/pharmacy)),
     but none sells a monthly expiry loss reconciled to a stock count and signed by an
     accountant.
   - Meanwhile nearly half of Karachi pharmacies return expired stock to distributors and
     about 62% throw it in the rubbish bin
     ([JSMU study](https://doi.org/10.46663/ajsmu.v6i2.54-59)); returns from retail are
     driven by expiry and by inventory and storage practice
     ([CIBGP 2021](https://cibgp.com/index.php/1323-6903/article/download/590/557/1098)).

### What they miss (the opening, stated plainly)

| What competitors leave undone | Evidence |
| --- | --- |
| **The daily entry.** Every POS needs a sale, batch and expiry typed at the counter; if the counter is on paper, the software is empty | Feature lists in §1; [CDL](https://cdl.com.pk/blog/how-we-built-a-pharmacy-management-system-that-handles-500-prescriptions-daily) |
| **A human who closes the month.** Reports exist; someone still has to read them, match distributor bills, count stock and explain the profit figure | [MedTill](https://www.medtill.pk/), [HisabMate](https://hisabmate.pk/software/pharmacy) |
| **Expiry loss as a separate, reconciled line.** Alerts tell you what is expiring; nobody produces "this month's expiry loss was Rs X, here is the stock and the distributor claim behind it" | [MedTill](https://www.medtill.pk/), [HisabMate](https://hisabmate.pk/software/pharmacy) |
| **A qualified signature.** No vendor says an accountant reviews and signs the output; our [review contract](review-contract.md) requires it | `venture/docs/review-contract.md` |
| **A service, not a tool, for an owner who won't use a tool.** The closest thing is a generic WhatsApp bookkeeping service, not one built for pharmacy stock and expiry | [Accountio](https://accountio.ai/en/pricing), [Alahdeen](https://alahdeen.com/khata) |

---

## 3. Market size: TAM, SAM and SOM, built bottom-up

**Method.** Count buyers, multiply by an annual price, state every assumption, then
attack it. The headline is the **smallest defensible SOM**, not the largest number.

### 3.1 The buyer counts (the facts)

| # | Fact | Number | Source | Note |
| --- | --- | --- | --- | --- |
| F1 | Retail pharmacies in Pakistan | 45,000–50,000 | [SMIU paper](https://www.smiu.edu.pk/pdf/Vol-2-Issue-1/04.pdf) | Older estimate; use the low end (45,000) |
| F2 | Medical stores in Sindh | ~30,000 | [Tribune, Mar 2026](https://tribune.com.pk/story/2598910/unlicensed-pharmacists-operate-medical-stores) | Conflicts with 15,000 for Sindh in the SMIU paper; both are estimates |
| F3 | Registered pharmacies in Karachi | 2,847 | [JCHM 2025 study](https://journalchm.com/jchm/index.php/jchm/article/view/17) | Most recent peer-reviewed figure; the headline count |
| F4 | Retail pharmacies in Karachi (all) | 4,000–5,000 | [CIBGP 2021](https://cibgp.com/index.php/1323-6903/article/download/590/557/1098) | Older, wider |
| F5 | Registered vs unregistered in Karachi | 4,500 registered; 10,000–15,000 unregistered | [Business Recorder, 2017](https://www.brecorder.com/news/4512894) | 2017 official estimate; shows how many stores are off the register |
| F6 | Karachi Division population | 20,382,881 | [PBS Census 2023](https://www.pbs.gov.pk/wp-content/uploads/2020/07/Provincial-Census-Report-2023-Sindh.pdf) | |
| F7 | Independent share of pharmacies | 70% independent (20% small chains, 10% larger chains) | [JCHM 2025 study](https://journalchm.com/jchm/index.php/jchm/article/view/8) | Karachi sample; applying it to other areas is an assumption |
| F8 | Pakistan retail medicine sales, FY26 | Rs 1.251 trillion (~$4.45bn) | [Vitals News](https://vitalsnews.com/top-story/pakistan-medicine-market-hits-rs-1-25tr-but-medicine-unit-sales-rise-only-0-93/), [The News](https://www.thenews.pk/print/1440323-pharma-sales-hit-rs-1-25tr-outpace-volumes) | Context only; used for the implied exchange rate (~Rs 281/$) |
| F9 | Unit growth FY26 | +0.93% to 3.80bn units | [The News](https://www.thenews.pk/print/1440323-pharma-sales-hit-rs-1-25tr-outpace-volumes) | Growth is price-led, not volume-led |

### 3.2 What each buyer spends today

| Option | Monthly | Source |
| --- | --- | --- |
| A pharmacy POS | Rs 950–4,000, or Rs 23,750 once | §1, D3–D8 |
| A generic WhatsApp AI bookkeeping service | Rs 1,000–9,600 | [Accountio](https://accountio.ai/en/pricing), [Alahdeen](https://alahdeen.com/khata) |
| Outsourced bookkeeping for a small business | Rs 8,000–15,000 | [FirsTax](https://firstaxconsultants.com/services/bookkeeping-payroll/), [TaxHouse](https://www.taxhouse.pk/services/small-business-bookkeeping) |
| A local munshi | **GUESS: Rs 3,000–8,000** | Not sourced; test in step 12 |
| Doing nothing / the register | Rs 0 | §1, I1–I3 |

**The uncomfortable finding.** No public source says what share of small independent
medical stores pay *anything* for bookkeeping today. My prior — **GUESS** — is that most
pay a munshi a few thousand rupees only at tax time, and many pay nothing monthly. If
that is true, this is not a market of buyers switching an existing budget; it is a market
of owners who must be persuaded to spend **new** money. Step 12 tests this first.

**Founder decisions (21 December 2026):** size the market at **Rs 3,000/month**; step 13
sets the real price. **Willingness to pay is the first thing to test in step 12.**
**Fear of tax / digital records** is the second thing to test in step 12.

### 3.3 The assumptions, and the sceptic's attack on each

| # | Assumption | Value used | Why | Sceptic's attack | What would change it |
| --- | --- | --- | --- | --- | --- |
| A1 | Pakistan retail pharmacies | 45,000 | Low end of F1 | The real count may be far higher (unregistered) or lower (the 45–50k figure is old) | A current DRAP or provincial health count |
| A2 | Independent share | 70% | F7 | Chains are growing; independents may be less than 70% | A national ownership breakdown |
| A3 | Karachi independent registered pharmacies | 2,847 × 70% = **1,993** | F3 × F7 | Understates the true base (F4, F5) and overstates reach (many are tiny, closed or in areas we can't serve) | Step 11's walk and a DRAP list |
| A4 | Our price | **Rs 3,000/month** = Rs 36,000/year | Founder decision (21 December 2026): size at Rs 3,000/month; **step 13 sets the real price**. It is below the cheapest published bookkeeping service (Rs 8,000/month) and inside the POS range | Owners may pay Rs 1,000 or Rs 0; or the service may justify Rs 8,000–10,000 if it replaces a munshi | Step 12 willingness-to-pay; step 13 price |
| A5 | What one human checker can serve | **GUESS: 25 stores** each at ~1.5 hours a store per month | No data; depends on how messy the photos are | Photos may take 5 hours a store, capping the business at a few dozen customers | Step 12/14 time trials |
| A6 | Azam Town population | **GUESS: 50,000–100,000** | Azam Basti is one of 13 union committees in a town of ~734,000 ([Jamshed Town list](https://en.wikipedia.org/wiki/List_of_Union_Councils_of_Karachi)); exact population not found | The name is ambiguous in sources, but settled by founder (21 December 2026): this is **Azam Town near Jamshed Town and Mehmoodabad, not Al Azam Town near Sohrab Goth** | Walk the area and fix the boundary (step 11) |
| A7 | Stores in Azam Town | **GUESS: 22–60** | 2,847 registered / 20.38m people = 1 registered pharmacy per ~7,160 people → 7–14 registered in 50k–100k people; scaled by the 2017 registered-to-total ratio (F5) | Low-income dense areas may have more stores per head; many are unregistered | Count them by walking (step 11) |

### 3.4 TAM, SAM and SOM

All figures at the assumption price of Rs 3,000/month (Rs 36,000/year, ~$128 at
Rs 281/$). **None of these is a forecast.**

| Layer | Definition | Buyers | Annual value (Rs) | Annual value (US$, ~Rs 281/$) |
| --- | --- | --- | --- | --- |
| **TAM** | All independent retail pharmacies in Pakistan | 45,000 × 70% = 31,500 | Rs 1.134 billion | ~$4.0 million |
| **SAM** | Independent registered pharmacies in Karachi | 2,847 × 70% = 1,993 | Rs 71.7 million | ~$255,000 |
| **SOM (headline)** | Stores we can realistically win in the beachhead in the first 12 months | **20** (step 11's list of 20) | **Rs 720,000** | **~$2,560** |
| SOM (stretch, year 3) | Karachi South, served by founder + 2 checkers | ~150 (A5: 25 × 6 checkers, at most) | Rs 5.4 million | ~$19,200 |

**Headline: the smallest defensible SOM is about Rs 720,000 a year (~$2,560) — 20 stores
at Rs 3,000 a month.** That is roughly one part-time salary. It is honest, and it says
the beachhead is a place to learn, not a business.

**Sensitivity (same counts, different price):**

| Price per store/month | TAM (Pakistan) | SAM (Karachi) | SOM (20 stores) |
| --- | --- | --- | --- |
| Rs 1,500 | Rs 567m (~$2.0m) | Rs 35.9m (~$128k) | Rs 360,000 (~$1,280) |
| Rs 3,000 | Rs 1.134bn (~$4.0m) | Rs 71.7m (~$255k) | Rs 720,000 (~$2,560) |
| Rs 6,000 | Rs 2.268bn (~$8.1m) | Rs 143.5m (~$511k) | Rs 1.44m (~$5,120) |
| Rs 10,000 | Rs 3.78bn (~$13.5m) | Rs 239.2m (~$851k) | Rs 2.4m (~$8,540) |

**What this size means.** Even at Rs 10,000 a month — the top of the bookkeeping range —
the whole of Karachi's registered independent pharmacies is under $1 million a year. The
national independent market is roughly $4m at Rs 3,000/month and ~$13.5m at
Rs 10,000/month. **That is the single most important number in this step**, and it points
to one of the three honest verdicts in §6: a strong profitable company in a smaller
market, unless the price is much higher or the expansion path is wide.

**What would make the market bigger (each is a decision for §6, not a fact):**

- Higher price by replacing a munshi and adding tax filing (Rs 8,000–15,000/month is what
  published firms charge).
- More revenue per store: distributor reconciliation, purchasing, tax filing.
- Wider buyer: small clinics, veterinary pharmacies, general retail (the original
  kiryana vertical). **Not chosen:** founder decision (21 December 2026) — the buyer stays
  medical stores only.

---

## 4. Who decides

| Role | Who it is | What they control | Can they block? | Evidence / status |
| --- | --- | --- | --- | --- |
| **Budget holder** | The owner (usually the sole proprietor) | The money and the signature | Yes | `vertical-decision.md` test 4 = 1: "the owner decides alone, but I don't know whether he will spend money on this" |
| Influencer — the counter | The salesman or register writer | Whether the daily register is written and photographed | **Yes, in practice** | Design depends on a daily photo (`vertical-decision.md` §1); staff turnover and untrained staff are documented ([Tribune](https://tribune.com.pk/story/2598910/unlicensed-pharmacists-operate-medical-stores)) |
| Influencer — the munshi / accountant | The person who already does the books and tax | The owner's trust in "how books are done" | Yes | `problem.md` §4: "a local munshi may already do the books and tax work for a few thousand rupees a month" |
| Influencer — the distributor's order booker | Visits weekly, takes orders, handles claims | What software or habit the owner already uses | No, but strong sway | Distributors "hold massive sway" ([Profit](https://profit.pakistantoday.com.pk/2024/02/12/b2b-startups-shut-shop-or-iscale-down-bazaar-too-struggles-to-tide-over-current-crisis)) |
| Influencer — family | Spouse, son or daughter, partner | Help with the phone or the computer; may keep the accounts | Sometimes | **GUESS**; common in family shops; test in step 12 |
| Blocker — fear of tax exposure | The owner himself | Refusal to put sales on a system | **Possibly the biggest blocker** | No source; **hypothesis to test in step 12**: "if your sales were all written down, would that worry you for tax?" |
| Blocker — no smartphone or computer at the counter | The shop | Cannot send photos or read a report | Yes, if the channel needs one | 43% of individuals do not use the internet ([PTA/PBS](https://pta.gov.pk/category/hies-2024%E2%80%9325-highlights-pakistan-records-significant-gains-in-digital-connectivity-and-internet-use-1348181068-2026-01-05)) |
| Blocker — the pharmacist (if any) | A qualified pharmacist, rarely present | Professional sign-off on dispensing | Rarely for bookkeeping | Sindh has ~20,000 registered pharmacists for ~30,000 stores ([Tribune](https://tribune.com.pk/story/2598910/unlicensed-pharmacists-operate-medical-stores)) |

**Read:** the owner pays and decides, but the counter staff and the existing munshi decide
whether the daily habit survives and whether the owner trusts the number. The pitch goes
to the owner; the design has to survive the salesman and the munshi.

**Founder decision (21 December 2026) — two things to test first in step 12:**
1. **Willingness to pay first** — before anything else, does the owner pay anything for
   this job today, and would he pay a monthly fee for it?
2. **Fear of tax / digital records** — ask directly whether putting all sales on a
   digital record would worry the owner for tax reasons.

---

## 5. Three trends

| # | Type | Trend | Direction | Source | So what for us |
| --- | --- | --- | --- | --- | --- |
| T1 | Regulatory | **DRAP 2D barcode + serialisation (track and trace)** mandatory for locally made and imported medicines from **9 October 2026** (SRO 963(I)/2026; guidelines published June 2026). Each pack's DataMatrix carries GTIN, expiry date, batch and a unique serial number | **Tailwind**, with a cost caveat | [DRAP notice](https://www.dra.gov.pk/news_updates/regulatory_updates/general/compliance-of-2d-barcoding-and-serialization-track-trace-system-for-all-manufactured-and-imported-pharmaceutical-products-w-e-f-9th-october-2026/), [DRAP guidelines](https://www.dra.gov.pk/wp-content/uploads/2026/06/Guideline-TT_v2.2.pdf), [Business Recorder](https://www.brecorder.com/news/40443866) | Expiry and batch become machine-readable on more packs, which makes expiry tracking cheaper and more credible; it also pushes stores toward scanners and digital records. Caveat: old stock is exempt, and small stores won't buy scanners for this alone |
| T2 | Regulatory (supporting) | **FBR electronic invoicing and Tier-1 POS integration.** Electronic invoicing is mandatory for registered persons from 2025 ([FBR FAQ](https://www.fbr.gov.pk/faqs/173967/173969)); a Tier-1 retailer includes one whose 12-month electricity bill exceeds Rs 1.2 million ([FBR POS booklet](https://download1.fbr.gov.pk/Docs/202551615541769POSBooklet.pdf)) | **Tailwind**, with a fear caveat | [FBR FAQ](https://www.fbr.gov.pk/faqs/173967/173969), [FBR POS booklet](https://download1.fbr.gov.pk/Docs/202551615541769POSBooklet.pdf) | A store with air-conditioning may already be Tier-1 and need digital invoices; compliance is a reason to pay for clean records. Caveat: the same rules make some owners **afraid** of digital records (see §4) |
| T3 | Technological | **AI can read messy photos and voice notes, and WhatsApp is where Pakistan's small business already talks.** Pakistan had 98.3 million WhatsApp accounts (40 per 100 people; 21.7% business accounts) in 2025 ([arXiv](https://arxiv.org/html/2511.20252v1)); 117 million internet users ([DataReportal](https://datareportal.com/reports/digital-2026-pakistan)); generic WhatsApp bookkeeping is already sold at Rs 1,000–9,600/month ([Accountio](https://accountio.ai/en/pricing), [Alahdeen](https://alahdeen.com/khata)) | **Tailwind**, with an offline caveat | [arXiv](https://arxiv.org/html/2511.20252v1), [DataReportal](https://datareportal.com/reports/digital-2026-pakistan) | The photo-and-voice channel is now normal and cheap to build on. Caveat: 54% of Pakistanis were offline in late 2025 and power cuts are real, so the service must tolerate missed days |
| T4 | About the people we serve | **The people who keep the daily register are often untrained, low-paid and transient.** Sindh has ~30,000 medical stores but only ~20,000 registered pharmacists, and most stores are run by unqualified staff ([Tribune, Mar 2026](https://tribune.com.pk/story/2598910/unlicensed-pharmacists-operate-medical-stores)); the industry lacks people who understand pharmacy retail ([Profit](https://profit.pakistantoday.com.pk/2024/04/15/servaids-rich-saudi-investors-have-backed-out-what-will-become-of-pakistans-premier-pharmacy-retail-chain)) | **Headwind** | [Tribune](https://tribune.com.pk/story/2598910/unlicensed-pharmacists-operate-medical-stores), [Profit](https://profit.pakistantoday.com.pk/2024/04/15/servaids-rich-saudi-investors-have-backed-out-what-will-become-of-pakistans-premier-pharmacy-retail-chain) | The daily photo habit depends on exactly the person most likely to leave or to write an unreadable register. This is the founder's risk 2 ("the daily habit dies") and it is a people problem, not a technology one. It argues for the service being forgiving of gaps and for the owner, not the salesman, being the one who sends |

Counter-trend to watch: household digital access is rising fast — 96% of households have
a mobile or smartphone and 70% use the internet, against 34% in 2019
([PTA/PBS HIES 2024–25](https://pta.gov.pk/category/hies-2024%E2%80%9325-highlights-pakistan-records-significant-gains-in-digital-connectivity-and-internet-use-1348181068-2026-01-05)).
That softens T4 over time but does not remove it today.

**Founder decision (21 December 2026): the trend markings above are accepted as
drafted** (T1, T2 and T3 tailwinds with caveats; T4 headwind).

---

## 6. The road to scale

> ✍️ **Founder decision — written in `step-10-market-and-competitors/NOTES.md` first
> (21 December 2026).**
>
> The founder's guess, in their own words: "1 coror would be enough if i spread it more
> then just karachi". The arithmetic below works it back, then shows illustrations at
> other targets. The verdict is the founder's.

### 6.1 The inputs

| Input | Value | Status |
| --- | --- | --- |
| Target valuation / yearly revenue | **Rs 1 crore a year** (founder's words: "1 coror would be enough if i spread it more then just karachi") | Founder decision, 21 December 2026 |
| Revenue multiple | **[not chosen — the founder's target is stated as yearly revenue]** | Assumption; multiples move with growth, margins, retention and the market of the day |
| Price per store per month | Rs 3,000 (sizing assumption; **step 13 sets the real price**) and Rs 10,000 (illustration) | Founder decision to size at Rs 3,000/month, 21 December 2026 |
| SAM (Karachi independent registered pharmacies) | 1,993 | §3 |
| TAM (Pakistan independent pharmacies) | 31,500 | §3 |

### 6.2 The arithmetic (the founder's target first, then illustrations)

Formula: `revenue needed = target valuation ÷ multiple`; `customers needed = revenue ÷
(price × 12)`; `share of SAM = customers ÷ 1,993`; `share of TAM = customers ÷ 31,500`.

**The founder's target, worked back (21 December 2026): "1 coror would be enough if i
spread it more then just karachi"**

- Rs 1 crore a year = Rs 10,000,000 a year = Rs 833,333 a month.
- At Rs 3,000/month per store (Rs 36,000/year): Rs 10,000,000 ÷ Rs 36,000 = 277.8, **about
  280 stores**.
- Share of Karachi SAM (1,993): 277.8 ÷ 1,993 = **14%**.
- Share of Pakistan TAM (31,500): 277.8 ÷ 31,500 = **0.9%**.
- 280 stores is more than the Azam Town beachhead (22–60, **GUESS**) can hold, so it
  needs spreading beyond Karachi — other cities in Sindh and Pakistan, as the founder
  said. Rs 1 crore is about **$35,600 a year** at Rs 281/$.
- No revenue multiple is used because the founder stated the target as yearly revenue,
  not as a valuation.

**At Rs 3,000/month (Rs 36,000/year, ~$128):**

| Target valuation | Multiple (assumed) | Revenue needed | Customers needed | Share of Karachi SAM (1,993) | Share of Pakistan TAM (31,500) |
| --- | --- | --- | --- | --- | --- |
| $1 million | 4× | $250,000 | ~1,950 | 98% | 6.2% |
| $10 million | 4× | $2.5 million | ~19,500 | 978% (impossible) | 62% |
| $100 million | 4× | $25 million | ~195,000 | 9,800% (impossible) | 619% (impossible) |

**At Rs 10,000/month (Rs 120,000/year, ~$427):**

| Target valuation | Multiple (assumed) | Revenue needed | Customers needed | Share of Karachi SAM (1,993) | Share of Pakistan TAM (31,500) |
| --- | --- | --- | --- | --- | --- |
| $1 million | 4× | $250,000 | ~585 | 29% | 1.9% |
| $10 million | 4× | $2.5 million | ~5,855 | 294% (impossible) | 18.6% |
| $100 million | 4× | $25 million | ~58,550 | 2,938% (impossible) | 186% (impossible) |

The multiple is an **assumption** in every row, not a benchmark. Change it and the
customer counts change proportionally.

**What the arithmetic says before any verdict:**

- A **$1m company is possible inside Karachi only at the higher price** (Rs 10,000/month,
  29% of SAM) — and even then it takes roughly a third of every independent pharmacy in
  the city.
- A **$10m company cannot be built in Karachi at any price in this range**; it needs
  about a fifth of every independent pharmacy in Pakistan, or a much larger revenue per
  customer.
- A **$100m company is not reachable in this vertical at these prices** without new
  markets or new revenue per customer.

### 6.3 Expansion path (only if one market can't carry the target)

Sized the same way as §3. The order is the founder's choice; this is one honest ordering.

| Step | Market | Buyer count | Basis | Price (illustration) | Annual value |
| --- | --- | --- | --- | --- | --- |
| 1 | **Beachhead:** Azam Town near Jamshed Town and Mehmoodabad and nearby streets | 22–60 (**GUESS**; 20 named in step 11) | §3.3 A6–A7 | Rs 3,000 | Rs 0.72m–2.16m (at 20–60) |
| 2 | **Karachi:** independent registered pharmacies | 1,993 | F3 × F7 | Rs 3,000 | Rs 71.7m (~$255k) |
| 3 | **Same buyer, new job:** tax filing + distributor reconciliation + purchasing on top of the monthly close | 1,993 in Karachi | Raised price, not new buyers | Rs 10,000 | Rs 239.2m (~$851k) |
| 4 | **Sindh's other cities** (Hyderabad, Sukkur, etc.) | Unknown; Sindh has ~30,000 medical stores, Karachi's share not published | F2 | Rs 3,000 | Upper bound if all Sindh: 30,000 × 70% × 36,000 = Rs 756m (~$2.7m) |
| 5 | **Same job, new buyer:** small clinics, veterinary pharmacies, general retail (kiryana) | Unknown | Original vertical in the decision log | Not sized | Not sized — **not chosen:** founder decision (21 December 2026), the buyer stays medical stores only |

**Founder's expansion direction (21 December 2026):** "1 coror would be enough if i spread
it more then just karachi". The 280 stores that Rs 1 crore a year needs at Rs 3,000/month
is 14% of Karachi's SAM, so reaching it means spreading beyond Karachi to other cities in
Sindh and Pakistan — the same buyer (medical stores), not a new buyer type.

**Honest note on step 4:** the Sindh figure (~30,000) and the Pakistan figure
(45,000–50,000) are close enough to be suspicious — if Sindh really has 30,000 stores,
the national total is probably much larger than 45–50k. That is a data-quality finding,
not a reason to inflate the market: use the smallest number you can defend.

### 6.4 Verdict — the founder's, in the founder's words

**Founder decision (21 December 2026):**

> **My verdict:** a strong profitable company in a smaller market, not venture scale.
>
> **The evidence that decided it:** (drafted from my interviews and this file, 27 December
> 2026) I decided on 21 December from the size: Rs 1 crore a year needs about 280 stores, and
> all of Karachi is only about Rs 7 crore. The interviews came after and point the same way.
> No owner I spoke to was recorded using a pharmacy app. They use a register, WhatsApp, Excel
> or memory. Two of ten paid me, Rs 500 and Rs 600, and both came through my uncle's friend.
> No stranger has paid.
>
> **What would change my mind:** (from my decision log, 21 December 2026) Owners on my road
> already use a cheap app, or they will not pay, or fear of tax and digital records stops the
> daily photos, or a real competitor appears on my road.

**The sceptical investor's case against this verdict (my co-founder's argument, not the
founder's).** The verdict is conservative, and a sceptical investor would push on three
points. (1) The target is modest: Rs 1 crore a year is about 280 stores at Rs 3,000/month,
only 14% of Karachi's registered independent pharmacies and 0.9% of Pakistan's
independent pharmacies, so the market has room for more than this. (2) The price is an
assumption, not evidence: if the service replaces a munshi and adds tax filing
(Rs 8,000–15,000/month is what published firms charge), the same customer count is worth
3–5× more. (3) The real constraint is not the size of the market but whether owners on
the road will pay anything at all today, and whether the daily photo habit survives; both
are untested until step 12. The verdict holds until step 12 evidence says otherwise, and
should be revisited after step 12 rather than treated as settled forever.
