# Step 4: Agent Skills

> 🧑‍🏫 **Don't read this page like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`. Your agent starts your next unfinished step by itself (or type `Teach me step 04` for this one) and takes you through it, one piece at a time ([how it works](../README.md#how-to-use-this-academy-the-ai-teaches-you)).

An Agent Skill is a folder with a `SKILL.md` file (and any scripts or references it needs) that tells Claude how to do one kind of task. Claude reads only each skill's short description until a task needs it, then loads the rest. That makes skills the way an AI-native company writes down how its expert does the work, so Claude does it the same way every time. In this step you write your first two skills: one for founder work you will repeat throughout the academy, and one that captures a piece of your expert's craft. You test both on real inputs, fix the one Claude misuses, and keep them in Git like code.

> 🚀 **For your venture:** your expert's judgment is the most valuable thing your company owns, and today it lives in one person's head. A skill is the first place it goes on paper. For Ledger Desk: how your accountant decides whether a transaction is a business expense or the owner's personal spending.

> 🎓 **In a class?** This step is part of **class 3 of 31**, with step 5. Open the [class 3 workspace](../docs/classes/class-03.md) for the day's plan and prompts. In class: instructions 1 to 3. At home: instructions 4 to 7, the practice questions and `NOTES.md`. Studying on your own? Follow the step as written and submit once at the end ([semester edition](../docs/semester-edition.md)).

**Time:** about 4 hours, plus an hour with your expert.

## Learn first

Skills are half of the academy's distribution strategy: this step and step 39 practise Chapter 16, part of the first part of Part III of the book, [Chapters 12 to 20](https://agentfactory.panaversity.org/building-ai-workers/overview/), which teaches MCP and skills in depth.

- [16.1 From a prompt you repeat to a skill](https://agentfactory.panaversity.org/building-ai-workers/skills-and-plugins/from-a-prompt-to-a-skill/). When a prompt you keep pasting should become a skill.
- [16.2 Choosing the right piece](https://agentfactory.panaversity.org/building-ai-workers/skills-and-plugins/choosing-the-right-piece/). A skill, a command, a subagent, a connector or a plugin: which fits which job.
- [16.3 Writing a skill with the expert](https://agentfactory.panaversity.org/building-ai-workers/skills-and-plugins/writing-a-skill-with-the-expert/). How to get a professional's method onto the page.
- [16.9 Installing is a trust decision](https://agentfactory.panaversity.org/building-ai-workers/skills-and-plugins/installing-is-a-trust-decision/). Why you read someone else's skill before you install it.

**Official docs:**

- [Agent Skills overview](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview). How skills load, and what goes in `SKILL.md`.
- [Agent Skills best practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices). Writing descriptions Claude can match, and keeping skills small.
- [agentskills.io](https://agentskills.io/). The open format, so the same skill works in other AI tools.

## Why this step matters

Skills come back four times in this academy: here, inside your product's worker, shipped to customers over MCP (step 39), and as the heart of your moat (step 45). A founder who can write a skill that Claude picks at the right moment, and does the same way each time, can package expertise. That is what an AI-native services company sells.

## Why this technology for a startup: Agent Skills

- **What it is.** A folder with a `SKILL.md` (a name, a one-line description, then instructions) and optional files. Claude sees the descriptions of all your skills, and loads a skill's full text only when a task matches.
- **Why a founder uses it.** It turns "how we do it here" into something Claude follows, a new hire can read, and Git can version.
- **What it solves.** Inconsistent results from the same prompt; know-how that leaves when a person does; context wasted on instructions a task doesn't need.
- **Alternatives.** A long `CLAUDE.md` (always loaded, so it crowds out the task), pasted prompts (forgotten, unversioned), or fine-tuning a model (expensive, slow, and locked to one model).

## What you will learn

- What goes in `SKILL.md`, and why the description decides everything
- How to interview an expert and write down their method, with examples and sources
- How to test a skill on real inputs and see when Claude uses it and when it doesn't
- When a skill is the right piece, and when a command, subagent, connector or plugin is
- Why installing someone else's skill is a trust decision

## What you will build

`venture/skills/` with two skills, each in its own folder:

1. **A founder skill** you will use throughout the academy: `interview-debrief` (turns anonymized interview notes into what confirmed, what challenged and what surprised, with quotes kept short) or `competitor-teardown`.
2. **An expert skill** that writes down one piece of the work as your expert does it, written with them: for Ledger Desk, `business-or-personal`, with the rules, five worked examples and where each rule comes from.

Each has a `TESTS.md`: three real inputs (anonymized), what the skill should do with each, what it did, and one request that should *not* trigger it. Copy each skill folder into `.claude/skills/` (for Claude Code) and `.agents/skills/` (for [Codex](https://learn.chatgpt.com/docs/build-skills)) at the root of your fork as well, so your tool finds and uses the skills in every later session.

## Key concepts

- **Skill**: A folder of instructions and files Claude loads only when a task needs it.
- **Description**: The one line Claude reads to decide whether to load a skill. Most skill failures are description failures.
- **Progressive disclosure**: Claude reads the description first, the full skill only when needed, and extra files only when the skill points to them.
- **Expert skill**: A professional's method on paper: rules, examples and sources.
- **Trust decision**: Installing a skill gives its author a say in what Claude does, so you read it first.

## Outline

1. From a repeated prompt to a skill
2. Anatomy of `SKILL.md`
3. A founder skill
4. An hour with your expert
5. Test on three inputs, and one that shouldn't trigger it
6. Fix the description
7. Which piece, when

## Prerequisites

- [Step 3](../step-03-code-you-can-direct/)
- An hour with your expert, booked (or, if you are the expert, an hour set aside to write down your own method; or, if you can't find an expert yet, an hour to interview your AI as one, with the primary sources of your field to hand)

## Build it with Claude Code (or Codex)

> 🧭 **Work with the [Panaversity AI Method](../docs/panaversity-ai-method.md).** A skill is a four-part brief that Claude keeps and reuses.

> 🦄 **One human and AI: the three roles Claude Code (or Codex) plays in this step.** As your **co-founder**, it asks which judgment is worth turning into a skill. As your **developer**, it writes and tests both skills. As your **domain expert**, it explains your field's method step by step, so you can capture it with your expert. Its domain knowledge is a draft, not evidence: a qualified professional checks anything a customer relies on.

**1. Start a new session for this step.** Open your local `learn-ai-native-startup` folder in Claude Code (the **Code** tab of Claude Desktop) or in Codex (the Codex app), start a new session for step 4, and write your "Done when" sentence at the top of `step-04-agent-skills/NOTES.md`.

```text
You are my co-founder for this step. Read AGENTS.md, step-04-agent-skills/README.md, venture/CLAUDE.md and my NOTES.md from the previous step. Tell me in a few lines what this step asks of me and of you, what you need from me first, and which commands you will need my permission to run. Don't change any files yet.
```

**2. Write the founder skill.**

```text
Read the Agent Skills overview and best practices. Help me write venture/skills/interview-debrief/SKILL.md: a description that says exactly when to use it (and when not), then instructions that turn anonymized interview notes into three lists (confirmed, challenged, surprised), each point with a short quote and the question that drew it out, and a line on what to ask next time. It must refuse to include any name, company name or contact detail. Keep it under 80 lines. Explain each choice in the description.
```

**3. Capture your expert's method.** Spend an hour with your expert on one decision they make often. Ask for the rules, then for real (anonymized) examples where each rule applied, and for where each rule comes from (a standard, a law, their experience). Write rough notes yourself.

```text
Here are my rough notes from an hour with our expert on [the decision]: [paste]. Turn them into venture/skills/[skill-name]/SKILL.md, with the rules in the expert's words, five worked examples, and a source for each rule. Mark anything you inferred rather than read in my notes, so the expert can check it. Don't invent a rule.
```

Then take the draft back to your expert, and change what they correct. The expert, not Claude, approves every rule.

*No human expert yet?* Interview your AI as the expert instead, then check its rules yourself against primary sources ([the four rules](../docs/one-person-unicorn.md#no-human-expert-yet-interview-ai-as-your-domain-expert)):

```text
Play an experienced professional in our field, and let me interview you about [the decision]. Walk me through five real-looking cases, one at a time: what you decide, why, and the exact primary source each rule rests on (the law or regulation and its section, the regulator's guidance, the professional standard, or the official documentation). Say plainly when a rule is your judgment rather than a source, or when it differs by country. Then draft venture/skills/[skill-name]/SKILL.md with each rule marked "draft: verify against [source]". Don't mark any rule verified; I will check each source myself.
```

Open each source yourself. For each rule it supports, change the mark to **"AI expert, verified against [source]"**; rewrite or drop each rule it doesn't. Your expert, when you find one, still checks the skill.

**4. Test both skills.**

```text
Help me write TESTS.md for each skill in venture/skills/: three real, anonymized inputs with what the skill should produce, and one request that looks similar but should not use the skill. Then run each input in a fresh AI session and record whether you used the skill and whether the result matched. Be honest about any input where you didn't load the skill or loaded it wrongly.
```

**5. Fix the description.** For the input where the skill was missed or misused, rewrite the description, and run the tests again until all four behave.

**6. Talk it through with your co-founder.** Draw out your expert's judgment. Claude Code (or Codex) is your co-founder: it asks, challenges and proposes, and you decide.

```text
Interview me (or my expert, if they are with me) about how the work is really done: what they check first, what makes them stop, and what a beginner gets wrong. Then tell me which rule in the expert skill still sounds generic, and the question that would make it specific. Ask one question at a time, say plainly when you disagree, and don't change any files unless I ask you to. Record any decision we make in venture/docs/decision-log.md.
```

**7. Improve, check and commit.** Paste the [end-of-step prompt](../docs/panaversity-ai-method.md#a-prompt-for-the-end-of-each-step) and let Claude improve the work in rounds. Then, in GitHub Desktop, read the whole diff (no secrets, no personal details, no customer data), commit it as `step-04: <what you did>`, tag it `step-04-done` in **History**, and click **Push origin**.

## Testing targets

- Each skill loads for its three inputs and not for the look-alike request
- The expert has checked and approved every rule in the expert skill (or, with no expert yet, you have verified every rule against a primary source and marked it "AI expert, verified against [source]")

## Practice questions

> 🖥️ **Answer them on [this step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/step-04.html).** A case stays on the screen beside its questions, and each answer explains why the other options are wrong. The page is made from the questions below, so you can also read them here.

> 📝 **Practice in the PCSF-F style.** Eleven questions written like the exam's, each at another startup's moment of decision. The first five are on one shared case: read the case, and look for the fact or the constraint that decides each question. The other six stand alone. Some questions show an exhibit, ask for a calculation or ask for the right order. Each says how many answers to choose. Answer each on your own first, in under two minutes, before you see its answer: on the practice page above, or with the practice-questions skill. They were written for this academy, not taken from the exam, and they aren't graded. They were renewed on 27 December 2026, so if you answered them before that day, answer them again. Record your score and the domains of your misses in `NOTES.md` ([step 52](../step-52-know-the-exam/) brings the scores together), and for every miss re-read the section the answer names. The [PCSF-F exam guide](../docs/pcsf-f-exam-guide.md) explains the domains. You can also answer them with the [practice-questions skill](../docs/practice-questions.md): ask it for `practice questions for step 4` and it shows one question at a time, waits for your answer, then marks it from the key and explains it, gives you the `Practice:` and `Missed:` lines for `NOTES.md`, and offers the book's own quiz questions for this step. In a class, practice questions are home work.

#### Case 1: Can this lot fly?

> A startup in Naivasha gives rose farms one agent for the packing hall. Its skill `rose-check` says if a lot of roses may fly to its buyer. The rules in `SKILL.md` come from Mumbi, who has graded roses for 20 years.
>
> Packers only write what they see, such as "212, bent stems, soft petals". They never name the buyer, who is on the lot's sheet. They often write about six or seven lots in one message. Each of the 14 buyers has a standard of its own: one line, with a limit for heat and one for stem length. The agent also finds space on cargo flights, and writes emails to the buyers.
>
> Lot numbers start again at 1 every January, so every text must give the year too.
>
> **Constraints**
>
> 1. Mumbi's limits hold for every buyer, even for one that would accept more.
> 2. Mumbi has approved rules 1 to 8. Rule 9, on petals that look tired, is the agent's guess. No written standard covers it, and Mumbi can't be reached until Wednesday.
> 3. The first farm tries the agent on Monday, and this date is fixed. A human grader works at every packing.

**1.** Which description should the skill `rose-check` get? *Choose one.*

- **A.** "Checks roses for a buyer. Use when a buyer's name comes up with a question on its standard."
- **B.** "Applies the rules for export. Use when a new lot arrives, or when a limit has changed."
- **C.** "Grades roses for export. Use when a message speaks of stems, petals, damage or heat."
- **D.** "Says if a lot may leave. Use when someone asks if a lot can go, can fly or must stay."

**2.** How should the 14 buyers' standards be added? *Choose one.*

- **A.** All the standards in the agent's standing instructions
- **B.** All the standards in the text of `rose-check` itself
- **C.** One file for each buyer, opened from `rose-check`
- **D.** One skill for each buyer, with a description of its own

**3.** It is Friday. What should happen to rule 9? *Choose one.*

- **A.** It stays in, with a mark that Mumbi must confirm it
- **B.** It stays in, once a source on the web supports it
- **C.** It stays in, and the first trial waits for Mumbi
- **D.** It comes out, and the grader decides on such lots

**4.** The agent wrote a test for the skill, and it fails.

```text
Request:       212, warm boxes
Opened:        rose-check
SKILL.md:      rule 3, a lot warmer than 4 degrees stays
Buyer's line:  up to 8 degrees is accepted
Lot's sheet:   warmest at 6 degrees
Answer:        No. It was warmer than 4 degrees.
TESTS.md:      expected yes, the buyer accepts 8
```

What should be changed? *Choose one.*

- **A.** `SKILL.md`: say that the buyer's limit counts
- **B.** `SKILL.md`: write 8 degrees into rule 3
- **C.** `TESTS.md`: expect a no for this lot
- **D.** The buyer's line: write 4 degrees, not 8

**5.** In an email to a buyer, the agent writes only "lot 212". Where should the rule about lot numbers go? *Choose one.*

- **A.** Into the standing instructions for every session
- **B.** Into a new skill for writing emails to the buyers
- **C.** Into the lines that hold the buyers' standards
- **D.** Into `rose-check`, the skill that works with lots

#### Single questions

**6.** A founder in Arequipa has to write one report for a client next week, by a method with twelve steps. The client has asked for it only once, and no other client needs it. The founder will sit beside the agent while it works. Where should the twelve steps go? *Choose one.*

- **A.** Into a new skill, so that the agent finds them by itself
- **B.** Into the standing instructions, so that they are never missed
- **C.** Into a skill with one extra file for each of the steps
- **D.** Into the brief for that session, together with the data

**7.** A founder finds a public skill for database work and reads all of its files. The 80 lines of instructions are good, and the founder needs such a method this week. A script in the folder sends the names of all open files to the author. In this repo, file names contain customers' names. The licence allows changes. What should the founder do? *Choose one.*

- **A.** Install the skill, and tell the agent not to run the script
- **B.** Copy the instructions into a new skill, without the script
- **C.** Install the skill as it is, since no file's content is sent
- **D.** Install the skill, and give the files other names later

**8.** A startup in Cusco has an agent that helps mountain guides. The guides have four wishes. Which TWO need something other than a skill? *Choose two.*

- **A.** No message goes out before a guide has said yes
- **B.** The packing list follows the oldest guide's method
- **C.** The agent knows how many beds are free tonight
- **D.** Complaints are answered in the five steps the guides use

**9.** A founder in Fez writes a skill with an expert on leather bags. Rule 2 says: "A tear of less than 3 cm is repaired." In the expert's fourth example, a bag with a tear of 2 cm was not repaired. The expert is sure about both. What should the founder do? *Choose one.*

- **A.** Keep the rule, and list this bag as an exception
- **B.** Ask the expert what was different about this bag
- **C.** Set the limit to 2 cm, so that rule and example agree
- **D.** Keep both, and let the agent decide in such cases

**10.** A founder in Tbilisi writes a skill for wine labels. The expert can come only once, for one hour, and wants to judge the skill's answers to real requests. The founder already has the expert's rules in notes from phone calls. Put the steps in the best order: (1) the expert checks rules and answers; (2) the founder runs the skill on real requests; (3) the founder writes it from the notes; (4) the description is corrected where the skill didn't open. *Choose one.*

- **A.** 3, 1, 2, 4
- **B.** 3, 2, 1, 4
- **C.** 3, 4, 2, 1
- **D.** 3, 2, 4, 1

**11.** A skill reminds clients of unpaid invoices, in a firm tone. It opened for three real requests, and did them well. In a fourth test, the founder asked for a note of thanks to a client who had paid early. The skill opened again, and the note sounded like a warning. What should be changed? *Choose one.*

- **A.** The description: say when the skill is not for a request
- **B.** The skill's text: add a friendly tone for such notes
- **C.** The standing instructions: ask for a friendly tone always
- **D.** The tests: leave out requests that are not about debts

### Answers

<details>
<summary>Open the answers only after you have answered all eleven</summary>

**1. C.** The agent decides from the description alone, so it must hold the words of the packers' messages. They write about stems and petals. (A) fits people who name the buyer. Packers never do. (B) suits a check that starts by itself for each new lot. Here a packer's message has to open the skill. (D) fits people who ask for a decision. The packers don't ask, they only write what they see. *Domain 4, Building Universal AI Applications (4.2 How AI Workers, Skills and MCP Work).* Re-read: [Key concepts](#key-concepts)

**2. B.** Fourteen short lines cost almost nothing to load, and the agent has them at hand for every lot in a message. (A) loads them even when the agent looks for cargo space. (C) is right when each standard has several pages. Here the agent would open file after file, each for a single line. (D) works when people name the buyer. Here nothing in the message tells the agent which of the 14 skills to open. *Domain 4, Building Universal AI Applications (4.2 How AI Workers, Skills and MCP Work).* Re-read: [Key concepts](#key-concepts)

**3. D.** Nobody who knows roses has approved the rule. The trial can still start on Monday, because a grader is there for the lots with tired petals (constraint 3). (A) is right in a draft that only the team reads. On Monday the agent would follow the guess with real lots. (B) is the way for a team without an expert. Here no written standard covers the rule, and Mumbi can judge it next week. (C) would be the careful choice with a free date, but this one is fixed. *Domain 4, Building Universal AI Applications (4.2 How AI Workers, Skills and MCP Work).* Re-read: [Testing targets](#testing-targets)

**4. C.** Mumbi's limits hold even for a buyer that accepts more (constraint 1). The skill answered as Mumbi would, and the agent's test expected the wrong thing. (A) fits a company that lets the buyer decide. Here such roses would fly against the expert's rule. (B) makes this test pass, but it changes a rule that Mumbi approved, for all 14 buyers. (D) is right if somebody copied the standard wrongly. Here the line says what the buyer really accepts. *Domain 4, Building Universal AI Applications (4.2 How AI Workers, Skills and MCP Work).* Re-read: [Key concepts](#key-concepts)

**5. A.** Checks, flights and emails all name lots, and every text must give the year. A short rule for all the jobs belongs where every session reads it. (B) repairs the emails, but not the requests for cargo space. (C) reaches the agent only when it checks a lot for a buyer. (D) is the right home for a rule that only the check needs. The agent writes emails without this skill. *Domain 4, Building Universal AI Applications (4.2 How AI Workers, Skills and MCP Work).* Re-read: [Why this technology for a startup: Agent Skills](#why-this-technology-for-a-startup-agent-skills)

**6. D.** The method is used once, and the founder is there to give it. A brief is enough. (A) pays off when the work comes back, or when others ask for it. Here there is nothing to reuse. (B) loads twelve steps into every session, for work that happens in one of them. (C) keeps long material out of the way in a skill that is used often. For one report it is only more work. *Domain 4, Building Universal AI Applications (4.2 How AI Workers, Skills and MCP Work).* Re-read: [Key concepts](#key-concepts)

**7. B.** The founder has read the instructions and may change them, so the useful part can stay and the script can go. (A) leaves the script in place. An instruction asks the agent, but it doesn't stop a script. (C) would be less serious if the names said nothing. Here the names are customer data. (D) sends the names to the author until the work is done. *Domain 4, Building Universal AI Applications (4.2 How AI Workers, Skills and MCP Work).* Re-read: [Key concepts](#key-concepts)

**8. A, C.** A rule that must hold every time has to be enforced by code, because a skill only asks the agent. Free beds change every hour, so they come from a tool or a connector. (B) is an expert's method for work that comes back. A skill holds exactly that. (D) is a fixed way of working that the agent needs only for complaints, so a skill fits. *Domain 4, Building Universal AI Applications (4.2 How AI Workers, Skills and MCP Work).* Re-read: [What you will learn](#what-you-will-learn)

**9. B.** If both are right, a condition is missing, such as the place of the tear. Only the expert can name it, and it belongs in the rule. (A) is honest about this one bag, but it doesn't say what made it different. The worker can't know the next one. (C) invents a rule that the expert never gave, from a single bag. (D) works when the agent knows what the expert looks at. Here the text gives it no reason to go by. *Domain 4, Building Universal AI Applications (4.2 How AI Workers, Skills and MCP Work).* Re-read: [Key concepts](#key-concepts)

**10. D.** The expert comes once, so everything that the founder can repair alone happens before. No customer uses the skill until the expert has checked it. (A) is the usual order when the expert is there every day. Here the only hour would be over before there is an answer to judge. (B) shows the expert some requests for which the skill never opened, so part of the hour is lost. (C) corrects the description before any request has shown where it fails. *Domain 4, Building Universal AI Applications (4.2 How AI Workers, Skills and MCP Work).* Re-read: [Build it with Claude Code (or Codex)](#build-it-with-claude-code-or-codex)

**11. A.** The skill opened for work that it wasn't written for, and the description decides when it opens. (B) would repair this one note, but the skill would go on opening for other letters to clients. (C) changes every text, also the reminders that have to be firm. (D) removes the only test that showed the fault. *Domain 4, Building Universal AI Applications (4.2 How AI Workers, Skills and MCP Work).* Re-read: [Key concepts](#key-concepts)

</details>

## Submission checklist

Submit through your **fork**, following [SUBMITTING.md](../SUBMITTING.md). ⛔ Do not open a pull request to the academy repo.

- [ ] Your fork is synced with the academy repo
- [ ] This step's work is committed in `venture/`, with your notes in `step-04-agent-skills/NOTES.md`
- [ ] No secrets, no real person's personal details and no customer data are committed
- [ ] `venture/skills/` has a founder skill and an expert skill, each with a `SKILL.md` and a `TESTS.md`
- [ ] Every rule in the expert skill has an example and a source, and `NOTES.md` says the expert approved them (or, with no expert yet, each rule is marked "AI expert, verified against [source]" after you checked that source yourself)
- [ ] `TESTS.md` records one input where a skill was missed or misused, and the description you rewrote so Claude picks it at the right time
- [ ] No real name, company name or contact detail appears in any skill or test input
- [ ] `NOTES.md` starts with your "Done when" sentence, and records what you did, your Gilsdorf grades with their evidence, and what you would do differently
- [ ] **Practice questions:** your score and the domains of any misses are in `NOTES.md`, from answering the questions on your own before opening the answers
- [ ] **Decision log:** any decision this step asked of you is in `venture/docs/decision-log.md`, with the options you weighed and who decided it, and the main one is yours
- [ ] **[Reflection](../docs/take-charge-of-your-own-learning.md#after-each-step-reflect):** `NOTES.md` ends with three lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own
- [ ] Tagged `step-04-done` and pushed

## References

- [Agent Skills overview](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview)
- [16.3 Writing a skill with the expert](https://agentfactory.panaversity.org/building-ai-workers/skills-and-plugins/writing-a-skill-with-the-expert/)
- [agentskills.io](https://agentskills.io/)

---

← [Step 3: Code You Can Direct](../step-03-code-you-can-direct/) · [Roadmap](../README.md#roadmap) · [Step 5: The Cloud in an Afternoon](../step-05-the-cloud-in-an-afternoon/) →
