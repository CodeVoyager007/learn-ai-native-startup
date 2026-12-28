# Submitting Your Work

This academy is also an assignment. You do all your work in **your own fork** of this repository, and you submit your fork once through the submission form. The grader reads everything else from your fork: your company's documents and code in `venture/`, your step tags, your notes, your evidence and your defence videos.

> ⛔ **Do not open pull requests to this repository.** Pull requests to `panaversity/learn-ai-native-startup` are not how you submit, and they will be closed without review. Your work stays in your fork. If you have a question, [create an issue](https://github.com/panaversity/learn-ai-native-startup/issues) instead (see [Getting help](#getting-help)).

## 1. Fork the repository

1. Sign in to GitHub and open https://github.com/panaversity/learn-ai-native-startup.
2. Click **Fork**, then choose your own account as the owner.
3. Keep the repository name `learn-ai-native-startup`, and leave **Copy the `main` branch only** checked.

A fork is public, like the original, and it is the simplest way to take part. That is why this academy's privacy rules are strict: never commit a secret, a real person's personal details or a customer's data (see [section 7](#7-keep-secrets-and-people-out-of-git)).

**A private repository instead.** Your company's know-how, architecture and strategy are worth protecting, and you don't have to publish them to take part. GitHub doesn't allow a private fork of a public repository, so make a private copy instead:

1. On GitHub, open [Import a repository](https://github.com/new/import), paste `https://github.com/panaversity/learn-ai-native-startup`, name it `learn-ai-native-startup`, and choose **Private**.
2. In its **Settings → Collaborators**, add the grader account named on the submission form, with read access, and your founding partner if you have one.
3. Clone it in GitHub Desktop (section 2). To take academy updates, follow section 3's note for private copies.

The privacy rules don't relax in a private repository: collaborators can read it, and a repository can be made public later. Your portfolio (step 50) is where you choose what to show the world.

## 2. Clone your fork

Clone **your fork**, not the original, in [GitHub Desktop](https://desktop.github.com/download/): choose **File → Clone Repository**, pick `<your-username>/learn-ai-native-startup` on the **GitHub.com** tab, choose where to save it, and click **Clone**. When GitHub Desktop asks how you plan to use this fork, choose **For my own purposes**.

<details>
<summary>Prefer the command line?</summary>

```bash
git clone https://github.com/<your-username>/learn-ai-native-startup.git
cd learn-ai-native-startup
git remote add upstream https://github.com/panaversity/learn-ai-native-startup.git
```

</details>

Then open the folder in Claude Code (the **Code** tab of Claude Desktop) or Codex (the Codex app). The repo's `CLAUDE.md` and `AGENTS.md` tell it never to commit or push, as in [How we work](README.md#how-we-work-local-first-human-in-the-loop).

## 3. Keep your fork in sync

Before starting each step, open your fork on GitHub and click **Sync fork → Update branch**, then click **Fetch origin** and **Pull origin** in GitHub Desktop.

<details>
<summary>If you work in a private copy (no <strong>Sync fork</strong> button)</summary>

Once, from a terminal in your clone: `git remote add upstream https://github.com/panaversity/learn-ai-native-startup.git`. Then before each step: `git fetch upstream` and `git merge upstream/main`, and click **Push origin** in GitHub Desktop.

</details>

To avoid merge conflicts, don't edit the academy's own files (`README.md`, `AGENTS.md`, `SUBMITTING.md`, `docs/`, and the `README.md` inside each step folder). Your company lives in `venture/`, and your notes for each step go in a `NOTES.md` inside that step's folder.

## 4. Do the work

- Start with the readiness check in [`step-00-readiness-check/`](step-00-readiness-check/). It isn't graded, and it tells you whether to do the Founder's Toolkit (steps 1 to 6) or start at step 7.
- **One company, one codebase.** Unlike the other Panaversity bootcamps, you don't copy your code into each step's folder. Your company's documents, evidence and product live in one `venture/` folder that grows step by step, and each step's `step-NN-done` tag is the snapshot the grader checks out. Each step folder holds that step's `NOTES.md`, screenshots and defence link.
- Follow [the rhythm of every step](README.md#the-rhythm-of-every-step): sync, read, a new session, the prompts, the real-world work, talk it through, improve and check, then commit, tag and push.
- Commit often, with clear messages, in GitHub Desktop. Claude doesn't commit for you, so every commit is one you have read.
- **Ledger Desk first, then your own.** Most learners build the default venture, Ledger Desk, through step 51 and Parts II to IV (or step 51, if they stop at Part I), then make a [Domain Switch Fork](docs/domain-switch-fork.md) for their own company. The switch fork is a separate repository; the grader still grades this fork at its tags.
- **Waiting on people.** While you wait for interviews (step 12) or pilot cycles (step 26), you may start the next step's work, but you may not tag a gate step (15, 27, 42 or 51) until its evidence is in.

```
venture/
├── CLAUDE.md        # the company's instructions for Claude
├── docs/            # decisions, gates, memos, the security pack
├── evidence/        # anonymized interviews, trackers, redacted agreements
├── skills/          # your Agent Skills
├── toolkit/         # the Founder's Toolkit exercises (steps 2 to 6, 13)
├── prototype/       # the step 14 prop
├── product/         # the one codebase, from step 16, with its own CLAUDE.md, tests and migrations
└── plugin/          # the step 40 plugin
```

### A founding pair

A founding pair shares **one fork**, owned by one partner, who adds the other as a collaborator. Each partner works on a branch and opens a pull request **inside the fork**; the fork's owner reviews and merges. Each partner writes their own section in each step's `NOTES.md` (headed with their GitHub username), records their own defences, and submits the same fork URL through the form.

## 5. Run on your own accounts

Every founder uses **their own** accounts, set up for the company:

- **Anthropic Console** (and any other model provider you use): a workspace for the company with a monthly spending limit, and its own key.
- **Cloudflare:** your company's Workers: `<venture>-toolkit` in the toolkit, then `<venture>-staging` and `<venture>-prod` from step 26. A billing notification is set before the first deploy.
- **Neon:** one project for the company, with `production` and `dev` branches, and short-lived branches for tests, migrations and restore drills.
- **Stripe:** test mode while you build (step 37), or the official sandbox of the payment processor available in your country.

This academy costs some money once real users arrive. See [docs/costs.md](docs/costs.md) for the usual amounts and the limits to set first. Write your production and staging URLs at the top of the `NOTES.md` of each step that changes the product.

## 6. Tag each finished step

When a step is finished, tested and its evidence committed, tag it in GitHub Desktop: in **History**, right-click the step's last commit, choose **Create Tag…**, name it `step-07-done` (with the step's two-digit number), then click **Push origin**.

Tags are final. To fix something after tagging, commit the fix and add a new tag with a version suffix (`step-07-done-v2`). The grader reads the highest version of each step's tag.

## 7. Keep secrets and people out of Git

- **Secrets.** Keep local values in `.env` (Node scripts) and `.dev.vars` (Workers), and deployed values in Worker secrets (`cf workers secrets update`). The `.gitignore` keeps them out of Git. Commit `.env.example` and `.dev.vars.example` with placeholders. If you commit a secret by accident, **rotate it right away**: deleting the commit isn't enough, because a public fork may already have been copied, and a private repository's collaborators may have pulled it.
- **People.** From step 11 you work with real people. Never commit a real person's name, email, phone number or any other personal detail, or a customer company's name unless they agreed in writing. Interview notes are anonymized (role, segment, size band, date). Recordings, raw notes and contact lists stay **outside the repo**.
- **Customers' data.** Never commit a customer's data. Pilot data stays in production. Tests use synthetic data and recorded model answers.
- **Agreements and invoices.** Commit only redacted copies.

[docs/privacy-and-evidence.md](docs/privacy-and-evidence.md) has the full rules.

## 8. Submit your work

You submit through the form, and your work is judged from your fork. **On your own,** you submit **once**, at the end. **In a class** ([the semester edition](docs/semester-edition.md)), you submit **after each milestone**, by updating the same form: after classes 4, 9, 15, 17, 21, 25, 30 and 31, with the last step you completed (6, 15, 24, 27, 35, 42, 51 and 54). Each step is tagged `step-NN-done` and graded the same way on either route.

**📝 Submission form:** the link will be added here before the first cohort starts.

**Before you submit, for every step you finished, your fork has:**

- the step's work in `venture/`, committed and pushed, with its `step-NN-done` tag;
- the step's `NOTES.md`, starting with its "Done when" sentence, and, for a step that changes the product, the production and staging URLs;
- the step's evidence, as its checklist asks: anonymized interview files, screenshots (`claude.png`, `chatgpt.png` and others the step names), reports and redacted agreements;
- for a milestone step, the link to its defence video at the top of `NOTES.md`.

A step that is finished except for a wait on the calendar (steps 36 and 46) can be submitted now: see **Steps that wait on time** in [section 9](#9-how-each-step-is-graded).

**The form asks for:** your name and contact details, where you study and your student ID; your fork's URL (or your private repository's URL, with the grader account added); the last step you completed; your product's production URL (from step 26); and the link to your latest project defence video. A founding pair submits once each, with the same fork URL.

## 9. How each step is graded

Each step is graded out of 10, and passes at 7.

| Criterion | Points | What the grader checks |
| --- | --- | --- |
| Real evidence | 2 | Real people, a real run or real numbers, as the step requires, that the grader can trace |
| Builds what the step asks | 2 | Everything in the step's **What you will build** and **Submission checklist** is there, in the one venture |
| Tested and measured | 2 | The step's tests pass, and its numbers are measured, not guessed. A failed test outweighs everything else in this row |
| Honest reasoning | 1 | The evidence against was looked for and weighed, the decision follows from the evidence, and the decision log says honestly who decided each choice: the step's main decision is yours, with the options you rejected |
| Safety, isolation, privacy and spend | 2 | No secrets, personal details or customer data in Git; spending limits set; side effects replay-safe and approved; and, where the step has one, the `Tenant isolation:` item met |
| NOTES.md | 1 | What you did, the choices you made and what you would do differently, in your own words, plus the three [reflection](docs/take-charge-of-your-own-learning.md#after-each-step-reflect) lines: what you learned, what was hard and how you got past it, and what you will learn next on your own |

**Automatic fail for the step:** a fabricated interview, user, letter of intent, pilot or payment; a real person's personal details or a customer's data committed to Git; any way for one company to reach another company's data, memory or lessons; a side effect (a posting, a payment, a message) that can happen twice or without the approval the step requires; a committed secret that wasn't rotated; or work copied from another student.

**Gates.** The four stage gates (steps 15, 27, 42 and 51) pass on the quality of the evidence and the honesty of the decision, never on whether the idea worked. "Pivot", "adjust and run more cycles", "go back", "start as a service first" and "park" can all pass, argued from evidence. A learner who parks their idea continues with a pivot or the default venture, Ledger Desk, and says so in `NOTES.md`.

**Skills are graded; traction is reported.** Your grade and the PCSF-F credential rest on the founder skills you showed, with real evidence and honest decisions, never on how far your company got. What your company actually achieved (paying customers, revenue, measured contribution, whether it runs without you) is reported separately, as it is, in the traction summary of step 51. A graduate with an honestly parked idea and a graduate with a growing company can both pass; their portfolios show the difference.

**Proxy evidence.** Not every founder reaches paying customers inside the academy. Where a step asks for revenue or a commitment, a signed letter of intent, a written pilot agreement or a paid pilot invoice counts, as the step says. A verbal promise doesn't.

**Steps that wait on time.** Two steps can't finish until calendar time has passed: step 36 needs a full month of pilot usage, and step 46 needs a real week away. Don't hold back your submission for them. You may submit with the waiting part still open, and **no marks are taken off for it**, when all of these are true:

- **Only the wait is left.** Everything in the step that doesn't need the wait is done, committed and tagged `step-NN-done` as usual: for step 36, the tested contribution code, the sensitivity runner and the statement run on the days you have; for step 46, the bottleneck map, the workers you handed operations to with their contracts and escalation paths, and the week away's dates and who may be reached for what.
- **It is running, and the grader can see it.** The usage rows are being collected, or the week away is booked with your partner or helper.
- **You say so.** The top of the step's `NOTES.md` has a `Waiting on time:` line: what is left, why it needs time, and the date it will be ready.
- **Nothing is filled in early.** No estimated month, no week away written up before it happens, no back-dated log. Filling the gap is fabrication, an automatic fail.

The grader marks the rest of the step and doesn't deduct for the open part, and the same holds for later steps that report the result (step 51's numbers and week-away result). Because your fork is graded once, as it stands when it is graded, finishing the open part later doesn't change your grade. Finish it anyway: your company needs the month's numbers and the week away, and step 51's traction summary reports them as they are. This rule covers only waits the step itself requires. It doesn't cover people you haven't contacted yet, or short gaps such as the three days between step 54's mock sittings: do those before you submit.

**Project defence (steps 6, 15, 24, 27, 35, 42 and 51):** these steps end a milestone, and each needs a recorded defence (section 10). It is pass or fail: a step that needs one doesn't pass without it. A failed defence can be re-recorded once.

**Capstone (step 51)** is graded out of 20: the 10 points above, plus the whole company working, shown as a Universal AI Application that passes the [five tests](docs/universal-ai-application.md#the-five-tests) (3), the evidence trail across the four stages (2), the numbers: contribution, price, CAC, LTV and payback (2), the moat and the week-away result (2), and the Demo Day recording (1). It passes at **14 of 20**, with at least 7 of the first 10. The capstone is complete only when `NOTES.md` also has the required-reading paragraph: after rereading [Sell the work, not the software](https://agentfactory.panaversity.org/from-skills-to-income/sell-the-work-not-the-software/), which service or product you sell, to whom, at what price per result, and how that changed since step 7. It earns no points, but a capstone without it is returned as incomplete.

**Exam preparation (steps 52 to 54)** is graded pass or fail, outside the capstone and its score, on the evidence in each step's `exam/` or `work/` folder: every checklist item present, written by you, with each diagnostic sat without AI and each mock sat once, timed, with every AI app closed, on the mock's own page or on paper, or in the practice-questions skill's timed mode (no verdict and no help until the end). A step fails if a mock question or a practice question's text is pasted into an AI chat by you or copied into your fork outside the academy's own files, or if a mock folder is edited. Running the questions through the academy's own practice-questions skill, as [docs/practice-questions.md](docs/practice-questions.md) describes, is allowed: it shows each question word for word and gives the verdict only after you answer. These steps don't need a defence, and your mock scores aren't graded: the honesty of your readiness decision is. The practice questions in steps 1 to 51 aren't graded either; only the `Practice questions:` checklist item (your score and missed domains in `NOTES.md`) is checked.

## 10. Defend your project

Claude writes much of your code and drafts many of your documents, so the academy checks that you understand and own them. At the end of each milestone you record a **project defence**: a screen recording, with your voice, of you walking through your own work. Up to five minutes (ten for the capstone), at a link the grader can open without signing in, at the top of that step's `NOTES.md`. Each partner in a pair records their own.

**Build milestones (steps 6, 24 and 35)** cover:

1. **It works.** Show it running, in under a minute.
2. **One job through the code.** Follow one job from its trigger through the code (and, from step 24, its trace) to its result.
3. **One isolation or approval decision.** Where the company and person come from (never from the model), what stops another company's data from reaching this job, or what stops a side effect from happening without approval or twice, and which test proves it. (Step 6 instead: one call from the trace, with its cost worked out.)
4. **One decision you made yourself.** A design choice from this milestone that is yours in the decision log: the options you weighed, the one you rejected and why, and what would make you change it. Then one thing your AI proposed that you changed, refused or fixed.

**Stage gates (steps 15, 27, 42 and 51)** cover:

1. **The evidence for and against**, with where it lives.
2. **Your decision.**
3. **The strongest argument against it**, and your answer.
4. **One thing you changed** because of the evidence or the argument.

The capstone adds the live demo, the numbers, the moat, the week away and the next ninety days (see [step 51](step-51-capstone-demo-day/)). Talk, don't read. The grader may also ask any student for a short live defence on a call, and may ask to see one interview's consent and raw notes privately.

## Getting help

- Re-read the step's README and ask Claude Code (or Codex), your co-founder, to explain whatever is unclear.
- Still stuck, or found a prompt or a link that doesn't work? [Create an issue](https://github.com/panaversity/learn-ai-native-startup/issues). Search the open issues first, name the step in the title, say what you tried, and never paste a key, a token, a connection string or anyone's personal details.
- Issues are for questions only. Your work is submitted from your fork, once, through the submission form, never as a pull request or an issue.
