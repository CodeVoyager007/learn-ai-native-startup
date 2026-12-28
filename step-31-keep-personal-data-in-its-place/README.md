# Step 31: Keep Personal Data in Its Place

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts your next unfinished step by itself (or type `Teach me step 31` for this one) and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

Your customers' text is full of people: the owner's messages name staff, receipts carry phone numbers, bank lines carry account numbers and the names of the people who were paid. Step 30 listed every store and every copy. In this step you stop personal data reaching the places that don't need it: the model provider, logs and traces, AI Gateway's logs, eval sets and, from step 43, the worker's memory. You do it with **OpenAI Privacy Filter**, an open-weight model that finds personal data in text, run on your own infrastructure so the text never leaves it to be checked. You measure it on your own field's text before you trust it, decide yourself what each flow does with what it finds, and prove with tests that planted personal data never arrives where it shouldn't.

> 🚀 **For your venture:** an owner sends Ledger Desk a WhatsApp message: "Paid Ayesha Khan 45,000 for October, her account 0123-4567-8901, call her on 555 0142 if the bank asks." The categorizing worker needs to know this is a salary payment. It doesn't need Ayesha's account number, phone number or full name to know that, and none of them should land in a log line or a provider's request log. The close worker, which posts the entry, does need the real payee, and gets it back from your own database, never from the model.

> 🎓 **In a class?** This step is part of **class 19 of 31**, with steps 30 and 32. Open the [class 19 workspace](../docs/classes/class-19.md) for the day's plan and prompts. In class: instructions 1 and 2 (second meeting). At home: instructions 3 to 8, the practice questions and `NOTES.md`. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

**Time:** about 13 hours.

## Learn first

- [35.4 Model routing](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/model-routing/). Data classes, and why a model is allowed only the data its terms permit. This step adds the part that tells you which class a piece of text belongs to.
- [35.7 Tenants, connectors and deletion](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/tenants-connectors-and-deletion/). Every store and every copy: the fewer copies of personal data, the less there is to delete.
- [28.3 Layers of defense that keep the agent working](https://agentfactory.panaversity.org/building-ai-workers/guardrails-and-agent-security/layers-of-defense/). Every layer that is itself a model lowers the odds instead of guaranteeing anything, and costs something. A privacy filter is such a layer.
- [28.6 Fail closed](https://agentfactory.panaversity.org/building-ai-workers/guardrails-and-agent-security/fail-closed/). What a flow does when the filter can't answer.
- [25.5 Sanitizing input](https://agentfactory.panaversity.org/building-ai-workers/prompts-and-structured-output/sanitizing-input/). Cleaning text before a model reads it.

**Official docs:**

- [Introducing OpenAI Privacy Filter](https://openai.com/index/introducing-openai-privacy-filter/). What it is, the eight labels it finds, its benchmarks and its stated limits.
- [OpenAI Privacy Filter model card (PDF)](https://cdn.openai.com/pdf/c66281ed-b638-456a-8ce1-97e9f5264a90/OpenAI-Privacy-Filter-Model-Card.pdf). Architecture, label policy, decoding controls, evaluation and known failure modes. Read the limitations before you write a single prompt.
- [The model on Hugging Face](https://huggingface.co/openai/privacy-filter) and [its source repository](https://github.com/openai/privacy-filter). The weights (Apache 2.0), a Transformers.js example and the failure modes; the repository's own tools are in Python and are not used in this step.
- [Transformers.js](https://huggingface.co/docs/transformers.js/index). Runs the model from TypeScript; support for Privacy Filter arrived in release 4.2.0.
- [Cloudflare Containers](https://developers.cloudflare.com/containers/), its [limits and instance types](https://developers.cloudflare.com/containers/platform-details/limits/) and [pricing](https://developers.cloudflare.com/containers/platform/pricing/). Where the filter runs beside your Worker, and what that costs.
- [Workers limits](https://developers.cloudflare.com/workers/platform/limits/). Why the model can't run inside the Worker itself (128 MB of memory per isolate).

## Why this step matters

Every copy of personal data is something you must protect, list, explain to a buyer and delete on request. Most copies are accidents: a debug log that printed the whole message, a trace that recorded the prompt, a golden case pasted from a pilot. The cheapest copy to protect is the one you never made. An open-weight filter you run yourself finds names that regular expressions miss, without sending the text to another company to be checked. But it is a model: it misses some names and was trained mostly on English. Trusting it unmeasured swaps one risk for another.

## Why this technology for a startup: an open-weight privacy filter

- **What it is.** OpenAI Privacy Filter, released in April 2026 as a preview under the Apache 2.0 licence, is a small token-classification model (OpenAI reports 1.5 billion parameters, about 50 million active per token, and up to 128,000 tokens of context) that labels spans of text with eight categories: `private_person`, `private_address`, `private_email`, `private_phone`, `private_url`, `private_date`, `account_number` and `secret`. Its decoding controls trade recall (finding more) against precision (marking less that isn't personal).
- **Why a founder uses it.** It runs on your own infrastructure, so checking text doesn't create another copy at another company, and the Apache 2.0 licence allows commercial use. It turns "we try not to log personal data" into a measured control you can show a buyer.
- **Alternatives.** Regular expressions alone (good for emails, phone numbers and account formats, poor at names); a hosted detection API (another subprocessor, and another copy); other open-source detectors; or sending everything only to models whose terms allow personal data (simpler, but logs and traces still need cleaning). Rules for fixed formats plus the model for names, measured together, is a common mix.
- **Its limits, in OpenAI's words and yours.** OpenAI says it is not an anonymization tool, a compliance certification or a replacement for policy review, and that it can miss uncommon names, initials, regional naming conventions and new credential formats, and over-mark public entities and high-entropy strings. It is primarily English, and its accuracy may drop on other languages and scripts. Its label policy is fixed: changing what counts as personal means fine-tuning, which this step doesn't do. It cannot run inside a Worker: even the 4-bit weights are close to a gigabyte, far past a Worker's 128 MB, so on the reference stack it runs in a Cloudflare Container beside your Worker, which needs the Workers Paid plan. Memory decides the instance type: `lite` (256 MiB) and `basic` (1 GiB) can't hold the model and its runtime, so start from `standard-1` (4 GiB) and measure.

> ✨ **Your Universal AI Application:** both faces share the filter. Text that reaches your standalone worker on WhatsApp and text that reaches your MCP connector from Claude or ChatGPT pass through the same flows in your core. See [where this fits in the architecture](../docs/universal-ai-application.md#the-architecture).

## What you will learn

- Find every flow where text leaves your control or is kept longer than the job needs
- Run an open-weight model beside a Worker, in a Container, from TypeScript
- Measure a detector on your own field's text: precision, recall and misses per label
- Choose, per flow, whether to pass, mask, mask and restore, route or refuse
- Prove with planted canary values that personal data never arrives where it shouldn't
- Say honestly what the filter does and doesn't guarantee

## What you will build

In `venture/product/`:

- `docs/personal-data-flows.md`: every flow in which customer text goes somewhere (each model call by worker and activity, logs, OpenTelemetry traces, AI Gateway logs, the messaging webhook, eval sets, the search index, and from step 43 memory), what personal data it carries, whether the destination needs it, and the action you chose for it: **pass** (the destination is allowed it and needs it), **mask** (replace spans with a label such as `[PRIVATE_PERSON]`), **mask and restore** (replace with numbered placeholders, keep the mapping in your own database, put the real values back only where code needs them), **route** (send to a model whose data class allows it, through step 29's router) or **refuse**.
- `privacy-filter/`: a small Node 24 TypeScript service that loads Privacy Filter with Transformers.js and answers one request shape (text in, labelled spans out, validated with Zod), packaged as a container image and run as a Cloudflare Container beside your Worker, with the weights built into the image so a cold start never downloads them.
- `src/privacy/`: the one module the rest of the code calls (`detect`, `mask`, `maskAndRestore`), which applies the action from `personal-data-flows.md`, adds rules for fixed formats where your evaluation shows the model misses them, and fails closed when the filter can't answer. The placeholder mapping is itself personal data, so it is stored in Neon under row-level security with the company as its tenant key, kept only as long as your retention decision says (a scheduled job deletes older rows), and added to `docs/stores.md` and to step 30's deletion scripts.
- `evals/privacy/`: at least 100 synthetic, labelled texts in your field's shapes, with the names, scripts and number formats of your customers' regions, and `docs/privacy-filter-eval.md`: precision and recall per label, the misses by kind, the operating point per flow, the worker's accuracy with and without masking, and the filter's cost.
- `test/privacy/`: canary tests (unique made-up personal values planted in test inputs, then searched for in every recorded model request, log line and trace), a fail-closed test with the container stopped, and the placeholder mapping added to the cross-tenant suite.

In `venture/toolkit/`: a `privacy-check` script that lists anything personal-looking in the files you are about to commit, a second check beside reading your diff, never a replacement for it.

## Key concepts

- **Personal data flow**: A path along which customer text leaves your control or is kept, such as a model call, a log or an eval set.
- **Precision and recall**: Of what the filter marked, the share that was really personal; of what was really personal, the share the filter found.
- **Operating point**: The decoding setting that trades recall against precision, chosen per flow from your own measurements.
- **Mask and restore**: Replacing personal spans with placeholders before a model sees the text, and putting the real values back in code afterwards, from a mapping only your database holds.
- **Canary value**: A unique made-up personal value planted in a test, so that finding it anywhere it shouldn't be proves a leak.

## Outline

1. Every flow, and what it needs
2. The filter beside the Worker
3. Measure it on your own text
4. Decide each flow's action
5. Canaries, and failing closed
6. What it doesn't guarantee

## Prerequisites

- [Step 30](../step-30-tenant-walls-and-deletion/)
- The Workers Paid plan for the Container. On the free plan, run the filter service on your own computer for the evaluation and tests, and write down in `NOTES.md` that production needs the paid plan (see the [Quratulain Zero-Cost AI Workflow](../docs/quratulain-zero-cost-ai-workflow.md)).

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** Write the flows table and each flow's action yourself: they are policy, not code. Claude Code (or Codex) builds and measures; you decide.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks which copies of your customers' personal data you could defend to a buyer, and argues against one of your flow decisions. As your **developer**, it builds the filter service, the privacy module, the evaluation and the canary tests. As your **domain expert**, it explains which personal data your field's documents usually carry and which of it the work genuinely needs, for your expert to confirm. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 31, and write your "Done when" sentence at the top of `step-31-keep-personal-data-in-its-place/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-31-keep-personal-data-in-its-place/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md, venture/product/docs/stores.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Every flow, and what it needs.**

```text
Read venture/product/ and venture/product/docs/stores.md. List every flow in which customer text goes somewhere: each model call (by worker and activity, with the data classes step 29's router allows for it), every log line and trace that records message or document text, AI Gateway's logs, the messaging webhook, eval sets, and the search index. For each, say what personal data it can carry and what the destination does with it. Write the table into venture/product/docs/personal-data-flows.md with an empty "action" column, and don't fill that column: I will.
```

Now fill the action column yourself, flow by flow: pass, mask, mask and restore, route or refuse, with one line on why. Then decide how long the placeholder mapping is kept: it is personal data itself, so keep it no longer than the flows that restore from it need it, and write that retention under the table. Record the two hardest choices in `venture/docs/decision-log.md`.

**3. Read the limits, then run the filter beside the Worker.** Read the model card's limitations and write, in `NOTES.md`, three ways you expect it to fail on your field's text. Then:

```text
Read the Transformers.js documentation and the Privacy Filter model page, and the Cloudflare Containers docs, before writing code: these change between releases. Build venture/product/privacy-filter/ as a small Node 24 TypeScript service that loads openai/privacy-filter with @huggingface/transformers (4.2.0 or later) on the CPU, takes text and returns labelled spans with their positions and scores, and validates both with Zod. Build the weights into the container image. Run it locally first and show me it labels one made-up sentence correctly. Then bind it to the Worker as a Cloudflare Container on staging, starting from standard-1 or larger (lite and basic have too little memory for the model), and tell me the instance type you chose, why, its memory use, its cold-start time, its time per 1,000 characters, and its cost per 1,000 messages at my pilot's volume from the Containers pricing page. Don't deploy to production.
```

**4. Measure it on your own text.** Decide first, yourself, which mistake costs more in each flow (a missed name, or a business name masked as a person) and write it in `venture/docs/decision-log.md`.

```text
Write venture/product/evals/privacy/: at least 100 synthetic, labelled texts in the shapes of my field (for Ledger Desk: owner messages, receipt text, bank lines and invoices), with the names, scripts and number formats of the regions in my target customers list, business names that look like people's names, initials, and texts with no personal data. Use only made-up people. Run the filter on them and report precision and recall per label, every miss grouped by kind, and every false mark. Compare it with simple rules for the fixed formats (emails, phone numbers, account numbers) and with both together. Write venture/product/docs/privacy-filter-eval.md. Don't choose an operating point: show me the trade-off and I will.
```

Choose the operating point for each flow yourself from the report, and record it with the numbers that justified it.

**5. Build the privacy module.**

```text
Build venture/product/src/privacy/ as the only module that calls the filter: detect, mask and maskAndRestore, applying the action and operating point each flow has in personal-data-flows.md, plus the rules for fixed formats where my evaluation showed they help. Store the placeholder mapping in Neon under row-level security with the company as tenant key, with a scheduled job that deletes rows older than the retention I wrote in personal-data-flows.md (with a test), add it to stores.md and to scripts/delete-conversation.ts and delete-company.ts, and add it to the cross-tenant suite. When the filter can't answer, fail closed with the action I chose for each flow, never by sending the text unfiltered. Wire it into every flow in the table, then run the worker's golden set with and without masking and add the task accuracy, and the filter's cost per 1,000 messages, to privacy-filter-eval.md.
```

**6. Canaries, and failing closed.**

```text
Write venture/product/test/privacy/: plant unique made-up personal values (a person's name, a phone number, an account number, an email) in test inputs for every flow marked mask, mask and restore or refuse, run each flow with recorded model answers, and search every recorded model request, log line and trace for the canaries. Any canary found where the table says it mustn't be fails the test. Add a test with the filter container stopped that proves each flow fails closed as I chose. Add a test that the close worker posts the real payee from our database, not from the model. Add the suite to CI.
```

Then write `venture/toolkit/privacy-check` with your AI, run it on your own staged files before this step's commit, and note in `NOTES.md` what it found and what you did.

**7. Talk it through with your co-founder.** Defend your flows. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
Play a privacy reviewer at an accounting practice that wants to resell my product. Take one flow I marked "pass" and argue that it should be masked, and one I marked "mask" and argue that masking makes the worker worse; make me answer from privacy-filter-eval.md. Then ask me what I would say if they asked "is the data anonymized?". Accept only answers that point to a measurement or a test. Ask one question at a time, say plainly when you disagree, don't recommend a choice before I have made mine, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md with who decided it.
```

**8. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let Claude improve the work in rounds. Then, in GitHub Desktop, read the whole diff (no secrets, no personal details, no customer data), commit it as `step-31: <what you did>`, tag it `step-31-done` in **History**, and click **Push origin**.

## Testing targets

- `privacy-filter-eval.md` gives precision and recall per label on at least 100 synthetic texts in your field's shapes, with the misses by kind and the chosen operating point per flow
- Every flow in `personal-data-flows.md` has an action you chose, and the canary suite passes for every flow that masks or refuses
- With the filter stopped, every flow fails closed as you chose
- The worker's golden-set accuracy with masking is recorded beside its accuracy without it
- The placeholder mapping is covered by the cross-tenant suite, by deletion and by your retention job

## Practice questions

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-31.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Ten questions written like the exam's, each at another startup's moment of decision. The first five are on one shared case: read the case, and look for the fact or the constraint that decides each question. The other five stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 31` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: Helpers and families

> Nha Yen, a startup in Hanoi, builds an AI product for agencies that find home helpers for families.
>
> Matching: a family writes a free message, and a model picks three helpers. Proposal: Model A writes to the family about them. Code first replaces the helpers' names, which come from the database, with placeholders. It puts the names back before the family reads the proposal. A family then has five days to answer. Contract: Model B writes the contract with names and ID numbers. Advert: a model writes a public advert from a form. A family fills it only by picking from lists: district, tasks, hours and pay.
>
> Urgent messages: Model B reads what helpers write, and marks the urgent ones for the agency's duty person.
>
> The founder has tested the privacy filter on made-up messages in English. The families write in Vietnamese, often without tone marks.
>
> **Constraints**
>
> 1. Model A's terms allow no personal data. Model B's terms allow it, but B costs five times as much.
> 2. A helper in danger must reach the duty person within ten minutes. The duty person may read all messages.

**1.** These are the results of the founder's test of the privacy filter.

```text
                      precise    broad
names found           171        199    of 200
phone numbers found   198        200    of 200
marked by mistake       6         31
```

What should the matching flow do with a family's message today? *Choose one.*

- **A.** Mask it at broad, and send it to Model A
- **B.** Send it to Model B, without a mask
- **C.** Mask it at precise, and send it to Model A
- **D.** Refuse it, if the filter finds a name in it

**2.** Model B stops for an hour. What should happen to the helpers' messages in that time? *Choose one.*

- **A.** Show each one to the duty person, and use no model
- **B.** Send each one to Model A, and tell it to ignore names
- **C.** Hold each one, and let Model B read it an hour later
- **D.** Mask each one, and let Model A read it in this hour

**3.** The table with the placeholders and the helpers' real names holds personal data. When should a proposal's rows be deleted? *Choose one.*

- **A.** When 30 days have passed, as for other records
- **B.** When the agency stops using Nha Yen's product
- **C.** When the proposal is ready to be sent
- **D.** When the family has given its answer

**4.** Which way should the advert flow handle its text? *Choose one.*

- **A.** Mask it at the broad setting, then use Model A
- **B.** Mask it at the precise setting, then use Model B
- **C.** Pass it to Model B as it is, without the filter
- **D.** Pass it to Model A as it is, without the filter

**5.** A test plants made-up personal values in every flow, and then searches for them.

```text
1  ID number   request to Model B, contract
2  name        request to Model A, proposal
3  phone       request to Model B, urgent messages
4  name        agency's screen, finished contract
```

Which find shows a fault? *Choose one.*

- **A.** Number 2
- **B.** Number 1
- **C.** Number 4
- **D.** Number 3

#### Single questions

**6.** A startup in Lima writes notes for dentists from recorded calls. One company turns the calls into text. Next, a model that may not see names sorts the notes. The speech-to-text company also offers a service that masks names, and its contract covers names in both services. In a test, this service found as many names as a filter in the startup's own Container. The first dentist starts on Monday, and the startup's own filter needs three more weeks. What should the founder use? *Choose one.*

- **A.** The startup's own filter, so that no other company masks the text
- **B.** A masking service of a third company, with a slightly better score
- **C.** The masking service of the speech-to-text company
- **D.** No mask, as this company has seen the names already

**7.** A startup's product has five data flows. In two of them, a privacy filter that the startup runs itself checks the text before a model reads it. It has been tested on 120 made-up texts, and it missed some names. The other three flows go to models whose terms allow personal data. Which TWO statements can the founder honestly put on the security page? *Choose two.*

- **A.** In two flows, which we list here, our filter looks for personal data before a model reads the text
- **B.** Names and contact details are removed from all text before it reaches any of our providers
- **C.** Because we run the filter ourselves, our logs hold no personal data at all
- **D.** We publish how many names our filter found in a test on made-up texts, and how many it missed

**8.** A startup's product runs on Cloudflare Workers. It needs two checks for personal data: a small pattern that finds phone numbers, and an open-weight model whose files are close to a gigabyte. The contracts promise that no other company than those on today's list, Cloudflare and Neon, sees the text. Where should the checks run in production? *Choose one.*

- **A.** Both in the Worker, so that one place checks each text
- **B.** The pattern in the Worker, and the model with a hosted detection service
- **C.** The pattern in the Worker, and the model in a Container beside it
- **D.** The pattern in the Worker, and the model on the founder's computer

**9.** A bookkeeping worker posts a payment through the governed door. The door's record says why it was posted. It is kept for seven years, and no record is ever changed. The model saw only a placeholder for the payee. The table of placeholders is deleted after three days. The payee's name and account number are in a table where they can be erased on request. How should the record name the payee? *Choose one.*

- **A.** With the placeholder that the model saw
- **B.** With the name and the account number
- **C.** With the payee's ID in the company's table
- **D.** With a note that the payee is private

**10.** A startup in Hobart answers messages for vets, and masks names in them. Now owners can also send voice notes, which often hold street names. Nobody has tested the filter on such text. The founder has written a target: if the filter finds at least 99 of 100 street names, the notes are masked. If not, they go to a dearer model that may see them. Put these in order: (1) open voice notes to all vets; (2) plant made-up addresses, and search the logs for them; (3) choose what the flow does with a note; (4) measure the filter on made-up voice notes. *Choose one.*

- **A.** 4, 3, 2, 1
- **B.** 3, 4, 2, 1
- **C.** 4, 2, 3, 1
- **D.** 3, 2, 1, 4

### Answers

<details>
<summary>Open the answers only after you have answered all ten</summary>

**1. B.** The test was in English, and the families write in Vietnamese. So the 199 says nothing about their names, and Model A's terms allow none (constraint 1). Model B may see them, until there is a test in Vietnamese. (A) is the cheaper way, and it can be right after a good test on messages like the families' own. This test had another language. (C) makes fewer mistakes with ordinary words, but it misses more names, even in English. (D) turns families away for writing a normal message, and still lets through the names that it misses. *Domain 4, Building Universal AI Applications (4.12 Running Workers as a Platform with AI Gateway).* Re-read: [What you will build](#what-you-will-build)

**2. A.** A person has to see an urgent message within ten minutes (constraint 2), and the duty person may read all of them. No text goes where it isn't allowed. (B) gives an instruction to a model that has already received the names. (C) is the usual safe answer when work can wait. A helper in danger can't. (D) looks like a good fallback, but nobody knows how many Vietnamese names the filter misses, and Model A may see none. *Domain 5, Trust: Security, Compliance and Honest Evidence (5.1 Security Review and Threats).* Re-read: [What you will build](#what-you-will-build)

**3. C.** Code uses the rows for the last time when it puts the names back, and that happens before the family reads the proposal. The contract takes its names from the database. (A) keeps personal data for weeks after its last use. (B) keeps the rows for years, only because nobody chose a date. (D) is right when the names go back only after a yes. Here the rows would lie there for up to five days without a use. *Domain 4, Building Universal AI Applications (4.7 Multi-Tenant Data on Neon and Better Auth).* Re-read: [What you will build](#what-you-will-build)

**4. D.** The form offers only lists, so no name, number or address can get into it. A filter or a dearer model would protect against something that can't happen. (A) is a good habit for text that people type. Here it could only mark a harmless word by mistake. (B) pays twice, for the filter and for Model B, and there is nothing to find. (C) is right for text that may hold personal data. This text holds none, and B costs five times as much. *Domain 5, Trust: Security, Compliance and Honest Evidence (5.3 Real People, Privacy and Honest Evidence).* Re-read: [What you will build](#what-you-will-build)

**5. A.** Code should have replaced the name before the proposal went out, and Model A's terms allow no personal data (constraint 1). (B) looks the most serious, but the contract needs the ID number, and Model B's terms allow it. (C) is where the name belongs. A contract without the names is of no use to the agency. (D) is a helper's phone number at a model that may see it. *Domain 4, Building Universal AI Applications (4.14 Production Readiness and Release Gates).* Re-read: [Key concepts](#key-concepts)

**6. C.** This company has the same text already, and its contract covers names in both services. So nobody new sees it, and the test was good. (A) is right when a masking service would be one more company with the text. Here it brings a delay and no gain. (B) finds a few more names, but it gives every call to a new company. (D) forgets the model that sorts the notes, which may not see any names. *Domain 5, Trust: Security, Compliance and Honest Evidence (5.2 Compliance and Enterprise Readiness).* Re-read: [Why this technology for a startup](#why-this-technology-for-a-startup-an-open-weight-privacy-filter)

**7. A, D.** Both say what is done and what was measured. (B) claims more than is true: three flows aren't filtered, and the filter missed names in the test. (C) doesn't follow from who runs the filter. Logs need their own controls, and a test that searches them. *Domain 5, Trust: Security, Compliance and Honest Evidence (5.3 Real People, Privacy and Honest Evidence).* Re-read: [Why this technology for a startup](#why-this-technology-for-a-startup-an-open-weight-privacy-filter)

**8. C.** A Worker has 128 MB of memory, so the model doesn't fit there. A Container has room for it, and no new company sees the text. (A) is right for the pattern and for other small code. The model can't be loaded there. (B) is quick to set up, but it sends every text to a company that isn't on the list. (D) is fine for tests with made-up texts. In production, the check would stop when the computer is off. *Domain 4, Building Universal AI Applications (4.3 Foundation, Architecture and Scope on the Reference Stack).* Re-read: [Why this technology for a startup](#why-this-technology-for-a-startup-an-open-weight-privacy-filter)

**9. C.** The accountant can follow the ID to the payee, and the personal details stay in the one table where they can be erased. (A) means nothing after three days. (B) is easy to read, but it puts personal data for seven years where nobody can erase it. (D) protects the payee, but the accountant can't check whom the payment went to. *Domain 4, Building Universal AI Applications (4.6 The Three Governed Records).* Re-read: [What you will build](#what-you-will-build)

**10. A.** The choice depends on the measurement, the search proves the choice, and only then do real owners use it. (B) is right when the rules of the model already decide the action. Here the test result decides it. (C) tests a flow before anybody has said what it should do with an address. (D) opens the flow first, and real addresses are then part of the test. *Domain 4, Building Universal AI Applications (4.12 Running Workers as a Platform with AI Gateway).* Re-read: [Outline](#outline)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-31-keep-personal-data-in-its-place/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] `personal-data-flows.md` lists every flow, with an action you chose and a reason
- [ ] `privacy-filter-eval.md` gives precision and recall per label on at least 100 synthetic texts, including names and scripts from your customers' regions, with the operating point you chose per flow
- [ ] The filter runs beside the Worker on staging (or on your computer on the free plan, noted in `NOTES.md`), with its instance type, memory, timing and cost per 1,000 messages recorded
- [ ] The canary suite passes for every flow that masks or refuses, and runs in CI
- [ ] Every flow fails closed when the filter is down, with a test
- [ ] Your security page and `NOTES.md` describe the filter as a measured layer, never as anonymization or a guarantee
- [ ] Tenant isolation: the placeholder mapping carries the company, is in the cross-tenant suite, is erased by the deletion scripts, and is kept no longer than the retention you chose
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** this step's main decision is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the step's main decision is yours, made before your AI argued the other side
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-31-done` and pushed

## References

- [Introducing OpenAI Privacy Filter](https://openai.com/index/introducing-openai-privacy-filter/)
- [OpenAI Privacy Filter model card (PDF)](https://cdn.openai.com/pdf/c66281ed-b638-456a-8ce1-97e9f5264a90/OpenAI-Privacy-Filter-Model-Card.pdf)
- [openai/privacy-filter on Hugging Face](https://huggingface.co/openai/privacy-filter)
- [35.4 Model routing](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/the-worker-platform/model-routing/)
- [Cloudflare Containers](https://developers.cloudflare.com/containers/)

---

← [Step 30: Tenant Walls and Deletion](../step-30-tenant-walls-and-deletion/) · [Roadmap](../README.md#roadmap) · [Step 32: Search by Meaning: Answers That Cite or Abstain](../step-32-search-by-meaning/) →
