# Step 32: Search by Meaning: Answers That Cite or Abstain

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts your next unfinished step by itself (or type `Teach me step 32` for this one) and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

Your customers' questions are often about their documents, not their tables: "can the van's fuel go to the business?", "what did we decide about refunds last spring?", "is this supplier on our approved list?". A search for the same words misses most of them, because people don't use the document's exact words. In this step your product searches by **meaning** with **pgvector**, the Postgres add-on for embeddings, inside the same Neon database, the same tables and the same row-level security as everything else. The search tool, used by your worker and by customers through your connector in Claude and ChatGPT, cites the document and line it relied on, or says plainly that the documents don't answer. A fixed question set in CI keeps it honest.

> 🚀 **For your venture:** each shop uploads its expense policy and its accountant's past rulings. When the owner asks Claude "can I put my phone bill through the business?", Ledger Desk answers from that shop's policy, quotes the line, and links it. When the policy is silent, it says so and asks the accountant, instead of guessing.

> 🎓 **In a class?** This step is part of **class 19 of 31**, with steps 30 and 31. Open the [class 19 workspace](../docs/classes/class-19.md) for the day's plan and prompts. In class: instructions 1 to 3 (second meeting). At home: instructions 4 to 7, the practice questions and `NOTES.md`. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

> ✨ **Your Universal AI Application:** one search serves both channels: your standalone AI Worker uses it while it works, and customers use it through your MCP connector and apps inside Claude and ChatGPT. See [where this fits in the architecture](../docs/universal-ai-application.md#the-architecture).

**Time:** about 10 hours.

## Learn first

- [19.13 How does a search find a rule by its meaning?](https://agentfactory.panaversity.org/building-ai-workers/business-data-and-retrieval/retrieval-from-zero/). Passages, embeddings, vectors, similarity search and an index, with every search kept inside one company.
- [19.14 Where does a search by meaning go wrong?](https://agentfactory.panaversity.org/building-ai-workers/business-data-and-retrieval/embeddings-and-pgvector-in-depth/). Cosine distance, what embeddings miss, search by words beside search by meaning, and what a vector costs.
- [19.15 What if the policies do not answer the question?](https://agentfactory.panaversity.org/building-ai-workers/business-data-and-retrieval/answers-that-cite-or-abstain/). Citations, a threshold, and saying plainly when the documents don't answer.
- [19.16 How do you know the search still works?](https://agentfactory.panaversity.org/building-ai-workers/business-data-and-retrieval/measuring-retrieval/). A fixed question set that fails the build before a customer sees a wrong citation.
- [Field guide F4, Embeddings and vectors from zero](https://agentfactory.panaversity.org/building-ai-workers/business-data-and-retrieval/field-guide-business-data-and-retrieval/#f4-embeddings-and-vectors-from-zero). The book's model (`bge-m3` on Workers AI, 1,024 dimensions), its free allowance, and a test embedder for CI.
- *Refresh:* [19.8 What if a query forgets its company filter?](https://agentfactory.panaversity.org/building-ai-workers/business-data-and-retrieval/row-level-security/). Passages and embeddings live under the same rules as every other row.

**Official docs:**

- [Neon: the pgvector extension](https://neon.com/docs/extensions/pgvector). Enabling pgvector, the `vector` type, distance operators and indexes on Neon.
- [Cloudflare Workers AI: bge-m3](https://developers.cloudflare.com/workers-ai/models/bge-m3/). The embeddings model the book uses, called from the Worker.
- [Cloudflare Workers AI: pricing](https://developers.cloudflare.com/workers-ai/platform/pricing/). The daily free allowance and what embedding costs beyond it.
- [PostgreSQL: full-text search](https://www.postgresql.org/docs/current/textsearch.html). Search by words, for codes and names that embeddings miss.

## Why this step matters

A wrong answer with a confident tone is the fastest way to lose a professional customer. An answer that quotes the customer's own document, and says "the policy doesn't cover this" when it doesn't, is one they can rely on and check. This step also tests your tenant walls (step 30) in a new place: a search that finds the closest passage in the whole database, instead of in one company's documents, leaks one customer's policy to another.

## Why this technology for a startup: pgvector in Neon

- **What it is.** An embedding turns a passage into a list of numbers that places similar meanings close together. pgvector stores those lists in Postgres and finds the closest ones.
- **Why a founder uses it.** Search by meaning in the database you already run, under the row-level security you already prove, with no second system to secure, pay for and keep in step.
- **What it solves.** Questions phrased differently from the documents; answers that can't be traced to a source.
- **Alternatives.** A separate vector database (another store to secure and pay for), search by words only (misses paraphrases), or pasting whole documents into the prompt (expensive, and no citation).

**In the Agent Factory Stack.** Passages and embeddings live in Neon tables with `org_id` and forced row-level security, set per transaction like every other business row. Embeddings come from `bge-m3` on Workers AI through the `AI` binding (1,024 dimensions), with a test embedder in CI.

## What you will learn

- Split documents into passages and embed them with `bge-m3` on Workers AI
- Store and search vectors with pgvector in Neon, under row-level security
- Combine search by meaning with search by words
- Cite the document and line, and abstain below a threshold
- Measure retrieval with a fixed question set that fails the build

## What you will build

In `venture/product/`:

- A migration adding pgvector, a `documents` table and a `passages` table (with `org_id`, document, line range, text and a 1,024-dimension `embedding`), under forced row-level security, with an index.
- An **ingest** path: a customer uploads a document (for Ledger Desk, an expense policy or an accountant's ruling), it is split into passages and embedded in the background through your step 19 Workflow, idempotently.
- A **`search_documents` tool** on your connector and in your worker: search by meaning and by words, results above a threshold only, each with document, line and a short quote; below the threshold, a plain "the documents don't answer this" with an offer to ask the reviewer.
- `evals/retrieval.jsonl`: at least twenty questions with the passage that should be found (including five the documents don't answer), and a Vitest check, run in CI, that fails the build if recall or abstention falls below your target (retrieval is checked by code, so no judge is needed).
- Your own approved knowledge searched the same way: a publish job that takes only the documents `ksor build` admitted in `venture/ksor/` and indexes them in a read-only `knowledge_passages` table, the same for every company, which no tool can write. A result says whose words it quotes: your expert's rule (document and version) or the customer's own policy. Where the two conflict, the worker tells the reviewer instead of choosing.
- The cost of embedding a typical customer's documents, added to your step 36 numbers later.

## Key concepts

- **Embedding**: A list of numbers that places a passage near others with a similar meaning.
- **Passage**: A short piece of a document, the unit that is embedded, searched and cited.
- **Similarity search**: Finding the passages whose embeddings are closest to the question's.
- **Hybrid search**: Search by meaning combined with search by words, for names and codes embeddings miss.
- **Abstain**: Saying the documents don't answer, instead of guessing.
- **Retrieval question set**: A fixed list of questions with the right passages, run on every change.

## Outline

1. Why search by words misses
2. Passages and embeddings
3. pgvector under row-level security
4. Hybrid search
5. Cite or abstain
6. Ingest in the background
7. The retrieval question set
8. Claude and ChatGPT

## Prerequisites

- [Step 31](../step-31-keep-personal-data-in-its-place/)

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** Write the question set before the search: it is the spec.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks which questions customers really ask that your tables can't answer. As your **developer**, it builds the passages, the search and the CI check. As your **domain expert**, it drafts realistic questions and the passages that should answer them, including the trick ones. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 32, and write your "Done when" sentence at the top of `step-32-search-by-meaning/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-32-search-by-meaning/README.md, venture/CLAUDE.md, venture/product/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Write the question set first.** With made-up documents for two made-up companies, write `venture/product/evals/retrieval.jsonl` yourself: at least twenty questions, each with the document and line that should answer it, five the documents don't answer, and two that only the other company's documents answer. Then:

```text
Read book lessons 19.13 to 19.16 and my evals/retrieval.jsonl. Which questions are too easy, which are phrased too close to the document, and which real customer questions are missing? Suggest additions as a table; don't edit the file.
```

**3. Tests first.**

```text
Write failing tests in venture/product/test/search/: passages carry org_id and are under forced row-level security; a search by a user of company A never returns company B's passages, even when B's passage is the closest; results below the threshold return the abstain answer; every result cites document and line; re-ingesting the same document creates no duplicates. Use the test embedder from the book's field guide F4 in CI. Show me them failing.
```

**4. Build it.**

```text
Read the Neon pgvector docs and the Workers AI bge-m3 docs. Add the migration, the ingest path through my step 19 Workflow (idempotent), and the search_documents tool on my MCP server and in my worker, combining pgvector search with Postgres full-text search, under the same per-transaction tenant helper as every other query. Add the publish job that indexes only the documents ksor build admitted from venture/ksor/ into a read-only knowledge_passages table, citing document and version. Pass every document through my step 31 privacy module before it is split and embedded, with the action personal-data-flows.md gives the search index, and add the index to my step 31 canary suite. Add the retrieval CI check with my targets. Run the tests and the question set after each part, and show me the scores.
```

**5. Try it in Claude and ChatGPT.** Deploy to staging, upload a made-up company's documents, and ask three questions through your connector in Claude and ChatGPT: one the documents answer, one phrased in different words, and one they don't answer. Save `claude.png` and `chatgpt.png` showing a cited answer and an abstention.

**6. Talk it through with your co-founder.** Try to break the search. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
Play a customer trying to get a confident answer the documents don't support. Ask me five tricky questions through our search, and after each tell me whether the answer cited, abstained, or overreached. Then challenge my threshold: what would a professional prefer, more abstentions or more answers? Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md.
```

**7. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let Claude improve the work in rounds. Then, in GitHub Desktop, read the whole diff (no secrets, no personal details, no customer data), commit it as `step-32: <what you did>`, tag it `step-32-done` in **History**, and click **Push origin**.

## Testing targets

- The search tests pass, including the cross-tenant test where the other company's passage is closest
- The retrieval question set meets your recall and abstention targets in CI
- A draft added to `venture/ksor/` is never found by search, with a test

## Practice questions

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-32.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Eleven questions written like the exam's, each at another startup's moment of decision. The first five are on one shared case: read the case, and look for the fact or the constraint that decides each question. The other six stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 32` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: Night calls for fourteen towers

> Tirada, a startup in Cebu, searches the rule books of apartment towers. Its first customer manages 14 towers. At night, two of this customer's staff answer the phone for all of them, from one office. They share one account. A staff member types the caller's question, and the screen shows at most three quoted passages. The staff member reads them, and then answers the caller. Nobody else can be asked before 8 a.m.
>
> Each tower has its own rule book. The rules are nearly the same in all of them, but fees and hours differ. A passage in the index is one whole page, with about nine rules. Callers use their own words, and never mention a rule's name or number.
>
> Ligaya, the founder, wrote 40 test questions while reading the books. Ten have no answer there, and five are answered only in another customer's books.
>
> **Constraints**
>
> 1. When the staff find no rule, a guard has to drive to the tower. That costs 1,500 pesos.
> 2. New books count from 1 January and 1 July. Tirada gets them five weeks earlier. The night staff answer only for the present night. Questions about later dates go to the day office.

**1.** Ligaya tests the search in one tower's book. A low threshold brings the right passage for 92 percent of the questions that have one, often with wrong passages beside it. A high one brings it for 72 percent, and almost never a wrong one. Which setting fits? *Choose one.*

- **A.** The low threshold, with only the closest passage shown
- **B.** The low threshold, with all three passages shown
- **C.** The high threshold, with a second search by words
- **D.** The high threshold, with a plain "no rule found"

**2.** Ligaya has one week for the search. Which change should come first? *Choose one.*

- **A.** Move the passages to a vector database
- **B.** Join each page with the page after it
- **C.** Cut each page into passages of one rule
- **D.** Add a search by words beside this one

**3.** A caller asks what it costs to move out. The three passages show three different fees. How should the search change? *Choose one.*

- **A.** Each passage shows the name of its tower
- **B.** It shows only the fee that stands in most books
- **C.** The staff member picks the caller's tower first
- **D.** It uses only the tower that belongs to the account

**4.** In late November, the new book of one tower arrives, approved by the customer. What should Tirada do with it? *Choose one.*

- **A.** Put it in place of the old book on the same day
- **B.** Add it now, with the first day of each rule shown
- **C.** Add it now, and let the closest passage win
- **D.** Keep it out until its first day, then change the books

**5.** Ligaya has time to add ten questions to the test set. Which ten would teach her the most? *Choose one.*

- **A.** Ten that only another customer's books can answer
- **B.** Ten that none of the rule books can answer
- **C.** Ten from last month's calls, as they were asked
- **D.** Ten from the longest book, one for each chapter

#### Single questions

**6.** A startup in Accra helps 300 repair shops for water pumps. Its search covers the makers' manuals, which are public and the same for every shop. It also covers each shop's own repair notes, which no other shop may see. The manuals change once a year. How should the passages be stored in Neon? *Choose one.*

- **A.** All in one table, with a copy of the manuals for each shop
- **B.** The manuals in a read-only table, and the notes under row-level security
- **C.** All in one table, and the search tool filters the notes by shop
- **D.** The manuals in one database, and each shop's notes in a database of its own

**7.** A startup's expert changes some approved rules every few months. A customer's accountant often checks an old answer against the source that it used. Which TWO should every answer from the search tool include? *Choose two.*

- **A.** A note that the answer may be wrong, on every answer
- **B.** The document and line it relied on
- **C.** The similarity score of the best passage
- **D.** The version of an approved rule, where the answer rests on one

**8.** A startup answers questions for bakeries from its expert's rules. Rule 14 on allergens is approved in version 3. The expert still stands by it, and has written a version 4 with one more case. It is a draft until a colleague has checked it. A customer asks about allergens today. What should the search return? *Choose one.*

- **A.** Version 4, as it is newer and covers more
- **B.** Version 3, with its number
- **C.** Both versions, with the draft marked as a draft
- **D.** No rule, until version 4 is approved

**9.** Exhibit: a startup in Leipzig searches spare part lists for bicycle shops. It tries longer passages. In last month's real questions, one of two had a part code, such as KX-114.

| Test questions | Short passages | Long passages |
| --- | --- | --- |
| In everyday words (60) | 51 right | 55 right |
| With a part code (10) | 3 right | 3 right |
| Without an answer (10) | 9 abstained | 9 abstained |

What should the founder do next? *Choose one.*

- **A.** Release the long passages, and close the work on the search
- **B.** Lower the threshold, so that more passages come back
- **C.** Write 20 more test questions in everyday words
- **D.** Add a search by words beside the search by meaning

**10.** A founder adds search by meaning on Neon, and tests the wall between two made-up companies. Company A has three documents, all about leave. Company B has 40 documents, all about travel. Which test tells most about the wall? *Choose one.*

- **A.** A user of A asks about leave, and only passages from A come back
- **B.** A user of B asks about travel, and the right passage comes back first
- **C.** A user of A asks about travel, and B's passages rank below A's
- **D.** A user of A asks about travel, and no passage from B comes back

**11.** A hotel group in Split uploads version 2 of its 200-page staff handbook. The new version moves many rules to other pages, and the rules refer to each other. A Workflow splits and embeds the pages in about 20 minutes, and sometimes it stops and goes on later. Staff search the handbook all day. What should the search use in this time? *Choose one.*

- **A.** Version 1, until all of version 2 is ready
- **B.** The new pages, as soon as each one is ready
- **C.** Both versions, with the version shown on each passage
- **D.** Neither version, with a note that the search is back in 20 minutes

### Answers

<details>
<summary>Open the answers only after you have answered all eleven</summary>

**1. B.** A staff member reads the passages before the caller gets an answer. All of them are rules from the caller's own book, so it is easy to see which one fits. A wrong one costs a few seconds. A missing one costs a night drive (constraint 1). (A) drops the right passage when a wrong one is closer. The nearest passage is only a candidate. (C) helps with codes and names. These callers use neither. (D) is right when the answer goes straight to a customer. Here a person stands in between, and 28 of 100 such callers would get nothing. *Domain 4, Building Universal AI Applications (4.11 Search with pgvector, Skills over MCP and Distribution).* Re-read: [Key concepts](#key-concepts)

**2. C.** A page with nine rules has a mixed meaning, so it matches no single question well. The staff must also find the line while the caller waits. (A) adds a second system to secure and pay for, with the same mixed pages in it. (B) gives more context, but it mixes even more rules in one passage. (D) is the right step when people search for codes or names. Callers here never mention any. *Domain 4, Building Universal AI Applications (4.11 Search with pgvector, Skills over MCP and Distribution).* Re-read: [Key concepts](#key-concepts)

**3. C.** One account serves all 14 towers, so only the caller can say which one it is. Then the search reads that book alone. (A) is good for every citation. But three passages can't cover 14 books, so the caller's tower may not be among them. (B) gives a fee that may be wrong for this tower. (D) is safe and simple when each tower has its own desk. The night team's one account belongs to no single tower. *Domain 4, Building Universal AI Applications (4.11 Search with pgvector, Skills over MCP and Distribution).* Re-read: [What you will build](#what-you-will-build)

**4. D.** Until 1 January every night call is about the old book (constraint 2). A new rule could only take the place of a useful passage among the three on the screen. (A) removes the rules that count until the end of December. (B) is right when callers also ask about later dates. The night staff don't answer those, and each rule would then stand twice among three passages. (C) mixes two versions of a rule, and the closest passage may be the one that doesn't count yet. *Domain 4, Building Universal AI Applications (4.11 Search with pgvector, Skills over MCP and Distribution).* Re-read: [What you will build](#what-you-will-build)

**5. C.** All her questions were written with the book open, so they sound like the book. Callers use their own words, and nothing in the set tests that yet. (A) test the wall between customers. Five questions do this now. (B) belong in every set, but the set has ten of them already. (D) would again be written from the book, in the book's words. *Domain 4, Building Universal AI Applications (4.11 Search with pgvector, Skills over MCP and Distribution).* Re-read: [What you will build](#what-you-will-build)

**6. B.** Everybody may read the manuals, so one copy is enough. The notes need the wall, and the database keeps it. (A) is safe, but every manual is stored and embedded 300 times, and again each year. (C) is simple, but one query that forgets the filter shows a shop's notes to another. (D) is right for a customer whose contract asks for a separate database. No shop has asked for it, and there would be 300. *Domain 4, Building Universal AI Applications (4.7 Multi-Tenant Data on Neon and Better Auth).* Re-read: [What you will build](#what-you-will-build)

**7. B, D.** The accountant can open the passage, and can see which version of a rule counted on that day. (A) the same warning on every answer helps nobody to check one of them; (C) a score helps the founder to set the threshold, but it doesn't show the accountant where the answer comes from. *Domain 4, Building Universal AI Applications (4.11 Search with pgvector, Skills over MCP and Distribution).* Re-read: [Key concepts](#key-concepts)

**8. B.** Version 3 is approved and still right, so customers can rely on it today. (A) is newer, but nobody has approved it yet. (C) is useful for the expert's colleague. A customer would have to choose between two rules. (D) is right when the expert has withdrawn version 3. Here it hides a good answer. *Domain 4, Building Universal AI Applications (4.6 The Three Governed Records).* Re-read: [Key concepts](#key-concepts)

**9. D.** Half of the real questions have a code, and seven of ten such questions fail. A search by words finds the exact code. (A) brings four more right answers, but in the group that works already. (B) helps when the right passage is found and falls just below the threshold. A search by meaning often doesn't see the code at all. (C) makes the strong group bigger, and the set would look even less like the real questions. *Domain 4, Building Universal AI Applications (4.11 Search with pgvector, Skills over MCP and Distribution).* Re-read: [What you will build](#what-you-will-build)

**10. D.** For this question the closest passages belong to B. If the company's rule were missing, they would come back first. (A) looks like a test of the wall, but A's passages are the closest here anyway. It would pass without any wall. (B) shows that the search finds things, and says nothing about A. (C) is a leak: a passage from B must not come back at any rank. *Domain 4, Building Universal AI Applications (4.7 Multi-Tenant Data on Neon and Better Auth).* Re-read: [Build it with Claude Code (or Codex)](#build-it-with-claude-code-or-codex)

**11. A.** Version 1 is complete, and 20 minutes more do no harm. Then the search changes over in one step. (B) is right for pages that stand alone, such as separate notices. Here a new rule can point to a page that isn't there yet. (C) is useful when both versions count. Here staff would have to choose between two rules. (D) is right when version 1 has a dangerous error. Here it takes a good search away for 20 minutes or more. *Domain 4, Building Universal AI Applications (4.11 Search with pgvector, Skills over MCP and Distribution).* Re-read: [What you will build](#what-you-will-build)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-32-search-by-meaning/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] Passages and embeddings in Neon with pgvector, under forced row-level security
- [ ] A `search_documents` tool that cites document and line, and abstains below a threshold, working in Claude and ChatGPT (`claude.png`, `chatgpt.png`)
- [ ] A retrieval question set of at least twenty questions runs in CI and fails the build below your targets, with the scores in `NOTES.md`
- [ ] Documents pass through your step 31 privacy module before they are embedded, and the search index is in the canary suite
- [ ] Tenant isolation: a search never returns another company's passage, even the closest one, with a test
- [ ] Your expert's approved rules are searched from what ksor admitted, cited with document and version, and a draft is never found
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** this step's main decision is in `venture/docs/decision-log.md`, with the options you weighed and who decided it; the step's main decision is yours, made before your AI argued the other side
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-32-done` and pushed

## References

- [Chapter 19. Business data and retrieval](https://agentfactory.panaversity.org/building-ai-workers/business-data-and-retrieval/retrieval-from-zero/)
- [Neon: pgvector](https://neon.com/docs/extensions/pgvector)
- [Cloudflare Workers AI: bge-m3](https://developers.cloudflare.com/workers-ai/models/bge-m3/)

---

← [Step 31: Keep Personal Data in Its Place](../step-31-keep-personal-data-in-its-place/) · [Roadmap](../README.md#roadmap) · [Step 33: Security and Compliance as Product Work](../step-33-security-and-compliance-as-product/) →
