# The AI-Native Founders Academy: Student Guide

This guide is for students who take [The AI-Native Founders Academy: Build a Universal AI Application, Become an FDE or a One-Person Unicorn](../README.md) in a class with an instructor. It explains how the academy and the classes work, then lists all 31 classes: what you will be able to do, what you build, what happens in class and at home, and what to read before the next class. It is written for two kinds of student: would-be **founders** of an AI-native startup, and **Forward Deployed Engineers (FDEs)** who want to solve client problems the way a founder does. You learn by building a company: in every class you add something real to one startup, decide one thing yourself, and prove it with evidence a grader can trace, from real conversations, real runs or real numbers.

> [!IMPORTANT]
> **🧑‍🏫 The AI teaches this academy. You don't read it like a book.** Open the academy's folder in Claude Code or OpenCode and say `hi`: your agent starts teaching by itself, from Step 00. It reads the step pages, gives you directions, asks you questions and checks your work ([how to use this academy](../README.md#how-to-use-this-academy-the-ai-teaches-you)). In class your instructor teaches beside it. At home, your agent is your teacher.

## Start here: at the start of the semester

You don't need to read this whole guide now. Do these six things before class 1, then work week by week from [Your class, week by week](classes/README.md).

1. **Check what you need:** the checklist in [What you need](#what-you-need): a computer, a GitHub account, and Claude Desktop with Claude Code (the default; Codex or OpenCode are optional). If you can't pay for one, read [The free route](#claude-code-or-codex-and-real-costs-or-the-free-route).
2. **Try [Step 00](../step-00-readiness-check/README.md) on your own:** its four founder checks, and the seven toolkit tests if you have built software before.
3. **Read [How every class works](#how-every-class-works)**, the one section that explains the rhythm of every class, and [Real people take time: start early](#real-people-take-time-start-early). Agree [your pathway](#which-pathway-is-yours) and track with your instructor. If you are here as an FDE, also read [Taking the academy as an FDE](#taking-the-academy-as-an-fde).
4. **Check the two academy skills** (Step 00, instruction 2): **work-checker**, which checks a step before you commit it, and **practice-questions**, which asks you each step's practice questions one at a time. They come with your fork, for Claude Code and Codex ([work-checker](work-checker.md), [practice-questions](practice-questions.md)).
5. **Bookmark [Your class, week by week](classes/README.md).** Every class has a workspace there: the reading before class, the job, your main decisions, a plan for each 3-hour meeting, today's prompts copied from the steps, and the home work. The [semester edition](semester-edition.md) has the timetable, the paces and [your home work budget](semester-edition.md#your-home-work-budget).
6. **Before class 1, read** the lessons under **Before class** on [class 1's workspace](classes/class-01.md). When you are stuck later, follow [If you get stuck or fall behind](#if-you-get-stuck-or-fall-behind): ask your AI in your session, then your study buddy, then the instructor.

**Every class, in one line:** read at home, then in class write the step's main decision in your decision log with every AI app closed, plan the step with Claude Code (or Codex), build or draft it, check it against its evidence and tests, let a classmate check it as a skeptic, and commit and push before you leave. At home, follow the workspace's home work: finish the step and the work only you can do with real people, answer the practice questions on your own before you see each answer, write your reflection in `NOTES.md`, check the step with the work-checker skill, then tag and push.

**Contents**

- [Your class, week by week](classes/README.md) (every week)
- [The 31 classes at a glance](#the-31-classes-at-a-glance)
- [Part 1: The academy and how classes work](#part-1-the-academy-and-how-classes-work)
  - [Taking the academy as an FDE](#taking-the-academy-as-an-fde)
- [How every class works](#how-every-class-works)
  - [Real people take time: start early](#real-people-take-time-start-early)
  - [Which pathway is yours](#which-pathway-is-yours)
  - [Normal track and fast track](#normal-track-and-fast-track)
- [Part 2: The 31 classes](#part-2-the-31-classes)
  - [Milestone 1: The Founder's Toolkit](#milestone-1-the-founders-toolkit)
    - [Class 1: Get set up: your founder workspace](#class-1-get-set-up-your-founder-workspace)
    - [Class 2: How AI Workers work, and code you can direct](#class-2-how-ai-workers-work-and-code-you-can-direct)
    - [Class 3: Agent Skills and the cloud in an afternoon](#class-3-agent-skills-and-the-cloud-in-an-afternoon)
    - [Class 4: Measure an AI Worker](#class-4-measure-an-ai-worker)
  - [Milestone 2: Idea](#milestone-2-idea)
    - [Class 5: Choose your vertical and your founding pair](#class-5-choose-your-vertical-and-your-founding-pair)
    - [Class 6: A problem you can test, and the market around it](#class-6-a-problem-you-can-test-and-the-market-around-it)
    - [Class 7: Plan discovery, then talk to real people](#class-7-plan-discovery-then-talk-to-real-people)
    - [Class 8: Price it before you build, and the prototype as a prop](#class-8-price-it-before-you-build-and-the-prototype-as-a-prop)
    - [Class 9: The Idea gate](#class-9-the-idea-gate)
  - [Milestone 3: Build the MVP](#milestone-3-build-the-mvp)
    - [Class 10: Choose the foundation and draw the first slice](#class-10-choose-the-foundation-and-draw-the-first-slice)
    - [Class 11: Build the durable worker](#class-11-build-the-durable-worker)
    - [Class 12: Workflows execute, and the customer door](#class-12-workflows-execute-and-the-customer-door)
    - [Class 13: Your product as an MCP connector](#class-13-your-product-as-an-mcp-connector)
    - [Class 14: Your first MCP App, and long work in the chat](#class-14-your-first-mcp-app-and-long-work-in-the-chat)
    - [Class 15: A security review before any user](#class-15-a-security-review-before-any-user)
  - [Milestone 4: First users](#milestone-4-first-users)
    - [Class 16: Measure before launch, then first users](#class-16-measure-before-launch-then-first-users)
    - [Class 17: The PMF verdict](#class-17-the-pmf-verdict)
  - [Milestone 5: Hardened for many customers](#milestone-5-hardened-for-many-customers)
    - [Class 18: Pay down the debt, and the worker platform](#class-18-pay-down-the-debt-and-the-worker-platform)
    - [Class 19: Tenant walls, deletion, personal data, and search by meaning](#class-19-tenant-walls-deletion-personal-data-and-search-by-meaning)
    - [Class 20: Compliance as product work, and every client, every release](#class-20-compliance-as-product-work-and-every-client-every-release)
    - [Class 21: Production ready](#class-21-production-ready)
  - [Milestone 6: A business that grows](#milestone-6-a-business-that-grows)
    - [Class 22: Know your numbers, and get paid](#class-22-know-your-numbers-and-get-paid)
    - [Class 23: Generative UI, and Skills over MCP](#class-23-generative-ui-and-skills-over-mcp)
    - [Class 24: Plugins and the directories, and a repeatable channel](#class-24-plugins-and-the-directories-and-a-repeatable-channel)
    - [Class 25: The founder operating system, and the Launch gate](#class-25-the-founder-operating-system-and-the-launch-gate)
  - [Milestone 7: Scale](#milestone-7-scale)
    - [Class 26: The worker that learns](#class-26-the-worker-that-learns)
    - [Class 27: Your moat](#class-27-your-moat)
    - [Class 28: The company runs on workers, and enterprise ready](#class-28-the-company-runs-on-workers-and-enterprise-ready)
    - [Class 29: Build go-to-market, and the financial model](#class-29-build-go-to-market-and-the-financial-model)
    - [Class 30: The company story, and Demo Day](#class-30-the-company-story-and-demo-day)
  - [Milestone 8: Ready for PCSF-F](#milestone-8-ready-for-pcsf-f)
    - [Class 31: Get ready for PCSF-F](#class-31-get-ready-for-pcsf-f)
- [Part 3: Grading, help and rules](#part-3-grading-help-and-rules)
  - [Grading and submission](#grading-and-submission)
  - [If you get stuck or fall behind](#if-you-get-stuck-or-fall-behind)
  - [Rules](#rules)
  - [What you need](#what-you-need)
  - [Glossary: every new word](#glossary-every-new-word)

## The 31 classes at a glance

Where you are in the academy. Each class's [workspace](classes/README.md) says what to do on the day; its short entry in Part 2 says what it is for.

| Class | Steps | Tag when the step is complete | Also in this class |
| --- | --- | --- | --- |
| [1. Get set up: your founder workspace](#class-1-get-set-up-your-founder-workspace) | 00, 01 | `step-00-done`, `step-01-done` | — |
| [2. How AI Workers work, and code you can direct](#class-2-how-ai-workers-work-and-code-you-can-direct) | 02, 03 | `step-02-done`, `step-03-done` | — |
| [3. Agent Skills and the cloud in an afternoon](#class-3-agent-skills-and-the-cloud-in-an-afternoon) | 04, 05 | `step-04-done`, `step-05-done` | client role-play |
| [4. Measure an AI Worker](#class-4-measure-an-ai-worker) | 06 | `step-06-done` | AI-free challenge, **defence** |
| [5. Choose your vertical and your founding pair](#class-5-choose-your-vertical-and-your-founding-pair) | 07, 08 | `step-07-done`, `step-08-done` | — |
| [6. A problem you can test, and the market around it](#class-6-a-problem-you-can-test-and-the-market-around-it) | 09, 10 | `step-09-done`, `step-10-done` | — |
| [7. Plan discovery, then talk to real people](#class-7-plan-discovery-then-talk-to-real-people) | 11, 12 | `step-11-done`, `step-12-done` | client role-play, two meetings or more |
| [8. Price it before you build, and the prototype as a prop](#class-8-price-it-before-you-build-and-the-prototype-as-a-prop) | 13, 14 | `step-13-done`, `step-14-done` | client role-play |
| [9. The Idea gate](#class-9-the-idea-gate) | 15 | `step-15-done` | **Idea gate**, AI-free challenge, **defence** |
| [10. Choose the foundation and draw the first slice](#class-10-choose-the-foundation-and-draw-the-first-slice) | 16, 17 | `step-16-done`, `step-17-done` | — |
| [11. Build the durable worker](#class-11-build-the-durable-worker) | 18 | `step-18-done` | — |
| [12. Workflows execute, and the customer door](#class-12-workflows-execute-and-the-customer-door) | 19, 20 | `step-19-done`, `step-20-done` | — |
| [13. Your product as an MCP connector](#class-13-your-product-as-an-mcp-connector) | 21 | `step-21-done` | — |
| [14. Your first MCP App, and long work in the chat](#class-14-your-first-mcp-app-and-long-work-in-the-chat) | 22, 23 | `step-22-done`, `step-23-done` | — |
| [15. A security review before any user](#class-15-a-security-review-before-any-user) | 24 | `step-24-done` | AI-free challenge, **defence** |
| [16. Measure before launch, then first users](#class-16-measure-before-launch-then-first-users) | 25, 26 | `step-25-done`, `step-26-done` | client role-play, two meetings or more |
| [17. The PMF verdict](#class-17-the-pmf-verdict) | 27 | `step-27-done` | **MVP gate**, AI-free challenge, **defence** |
| [18. Pay down the debt, and the worker platform](#class-18-pay-down-the-debt-and-the-worker-platform) | 28, 29 | `step-28-done`, `step-29-done` | two meetings or more |
| [19. Tenant walls, deletion, personal data, and search by meaning](#class-19-tenant-walls-deletion-personal-data-and-search-by-meaning) | 30, 31, 32 | `step-30-done`, `step-31-done`, `step-32-done` | two meetings or more |
| [20. Compliance as product work, and every client, every release](#class-20-compliance-as-product-work-and-every-client-every-release) | 33, 34 | `step-33-done`, `step-34-done` | client role-play |
| [21. Production ready](#class-21-production-ready) | 35 | `step-35-done` | AI-free challenge, **defence** |
| [22. Know your numbers, and get paid](#class-22-know-your-numbers-and-get-paid) | 36, 37 | `step-36-done`, `step-37-done` | client role-play |
| [23. Generative UI, and Skills over MCP](#class-23-generative-ui-and-skills-over-mcp) | 38, 39 | `step-38-done`, `step-39-done` | — |
| [24. Plugins and the directories, and a repeatable channel](#class-24-plugins-and-the-directories-and-a-repeatable-channel) | 40, 41 | `step-40-done`, `step-41-done` | client role-play, two meetings or more |
| [25. The founder operating system, and the Launch gate](#class-25-the-founder-operating-system-and-the-launch-gate) | 42 | `step-42-done` | **Launch gate**, AI-free challenge, **defence** |
| [26. The worker that learns](#class-26-the-worker-that-learns) | 43, 44 | `step-43-done`, `step-44-done` | — |
| [27. Your moat](#class-27-your-moat) | 45 | `step-45-done` | — |
| [28. The company runs on workers, and enterprise ready](#class-28-the-company-runs-on-workers-and-enterprise-ready) | 46, 47 | `step-46-done`, `step-47-done` | client role-play, two meetings or more |
| [29. Build go-to-market, and the financial model](#class-29-build-go-to-market-and-the-financial-model) | 48, 49 | `step-48-done`, `step-49-done` | — |
| [30. The company story, and Demo Day](#class-30-the-company-story-and-demo-day) | 50, 51 | `step-50-done`, `step-51-done` | **Scale gate**, AI-free challenge, **defence**, two meetings or more |
| [31. Get ready for PCSF-F](#class-31-get-ready-for-pcsf-f) | 52, 53, 54 | `step-52-done`, `step-53-done`, `step-54-done` | two meetings or more |

Every class ends the same way: a **progress commit**, your work so far checked, committed and pushed in GitHub Desktop, and nothing moves on unpushed. A progress commit is not a finished step. You tag `step-NN-done` only when the step is complete: its checklist ticked, its tests passing and its evidence in, often at home days after the class. A gate step (15, 27, 41, 50) is never tagged before its evidence from real people is in. The grader grades the tag, so never tag unfinished work to keep up.

## What this class aims for

> [!IMPORTANT]
> **One human and AI can build a startup.** Your AI, Claude Code (or Codex), plays three roles: your **co-founder**, who challenges your thinking; your **developer**, who builds, tests and deploys; and your **domain expert**, who teaches you the field. You bring the judgment, the trust and the relationships, and you decide, approve and commit.

**Our mission.** We are developing Proactive, Always-on, and Ambient Vertical AI Workers using an open technology stack. Our ambitious goal is to build industry-specific AI products that meet or beat Anthropic’s Claude Duet and OpenAI Dots in their respective verticals, offering businesses greater flexibility, lower costs, and full control over their AI infrastructure.

So this class teaches three capabilities at the same time:

- **Build with AI.** You direct your AI from your own spec and failure tests, read every diff and commit only what you have read. The product you build is a **Universal AI Application**: one core you own, reachable inside Claude and ChatGPT as an MCP connector and an MCP App, and running on its own as a durable AI Worker.
- **Think independently of AI.** You make each step's main decision and write it in your decision log before your co-founder argues. In the AI-free challenges, the gates and the defences you reason with every AI app closed.
- **Prove value with real evidence.** Real interviews, real prototype sessions, a real pilot, a real price and a real channel. An invented interview, user or payment fails a step outright; an honest pivot or park passes.

Build with AI. Think independently of AI. Prove value with real evidence. Together they are what a founder needs when building is no longer the hard part, and choosing what to build is. They are also exactly what a **Forward Deployed Engineer** needs inside a client: find the problem worth solving, build what the client can trust, and prove what it is worth.

## Competence first; the certificate follows

> [!IMPORTANT]
> **In this class, passing PCSF-F follows from a founder's real competence; it doesn't replace it.**

You won't learn to get a business plan out of an AI. You learn to **find a real problem, test it with real people, build the product with AI under your own decisions, price it from its real costs, and run the company so it works without you.** That is what customers, partners and investors judge, and it is exactly what the exam's scenarios test.

The exam practice is still extensive. Every step from 1 to 51 ends with **ten or more practice questions** in the PCSF-F style, 542 in all, about half of them on shared cases, each with an explanation of why every wrong choice is wrong. Class 31 adds the exam's objectives mapped to your own evidence, revision by domain, and the academy's two 105-question mocks on Domains 1 to 8 (the full 125-question mocks come in Part II). You prepare for the exam by building the company, and the questions show you whether you can explain what you did.

**Which exam?** **PCSF-F** (Panaversity Certified Startup Founders Fundamentals) is Panaversity's own exam, because no Claude certification covers founding a company on AI Workers. It is **125 questions in 210 minutes**, across nine domains, and passes at **90 of 125 (72 percent)**. Domain 4, *Building Universal AI Applications*, is the largest part (52 questions). Domain 9, *Ambient Workers and Model Independence* (20 questions), is taught in the academy's [Part II](https://github.com/panaversity/learn-ambient-ai-workers), so build Part II before you book. The [PCSF-F exam guide](pcsf-f-exam-guide.md) has the details. The practice questions and mocks were written by Claude and checked against the academy and the book; an exam expert hasn't reviewed their keys yet.

## Where you are heading: eight milestones

The 31 classes take you through the README's milestones, so you can show something real long before the end. Milestones 1 to 7 each end with a project defence; four of them also end with one of the [Founder's Playbook](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup)'s stage gates. Milestone 8 ends with your booking decision.

| Milestone | Reached after | What you can do |
| --- | --- | --- |
| 1. The Founder's Toolkit | Class 4 (steps 1 to 6) | Direct Claude Code (or Codex) from a spec and tests, write Agent Skills, run and measure a small AI Worker, and deploy to Cloudflare with Neon |
| 2. Idea | Class 9 (steps 7 to 15) | Show, with real conversations, that a real problem exists, that your solution fits it, and that a price could leave a margin |
| 3. Build the MVP | Class 15 (steps 16 to 24) | Choose a foundation with numbers, and build a durable, signed-in, multi-tenant, security-reviewed worker, reachable as an MCP connector and an MCP App inside Claude and ChatGPT, from your own spec and tests |
| 4. First users | Class 17 (steps 25 to 27) | Run a pilot with real users and read its numbers honestly |
| 5. Hardened for many customers | Class 21 (steps 28 to 35) | Pay down the debt, run many workers for many companies inside their rules, search by meaning, prove the connector works in every client, and hold production load |
| 6. A business that grows | Class 25 (steps 36 to 42) | Know your numbers, get paid, put generative UI, skills and a plugin inside Claude and ChatGPT, acquire customers through one channel, and run the company's routine without you |
| 7. Scale | Class 30 (steps 43 to 51) | Make the worker better and cheaper every month, defend your moat, hand off operations, and tell the company's story |
| 8. Ready for PCSF-F | Class 31 (steps 52 to 54) | Sit PCSF-F with evidence that you are ready: your weak domains revised, two unseen mock exams passed against a gate you set in advance |

**Each gate you pass is a portfolio achievement:** *Validated AI Startup Idea* (class 9, step 15), *AI Startup MVP* (class 17, step 27), *AI Startup Launch* (class 25, step 42) and *AI-Native Founder* (class 30, step 51). Each records the gate's actual decision beside it, because an honest pivot or park passes a gate too.

**Track your own progress.** Copy this list into your Step 00 `NOTES.md` and tick each class when its steps are tagged and pushed, and fill in what the class cost you (model credit, domain, plans; $0 on the free route). A ticked class is your own record: a milestone is reached only when its steps have passed.

```text
- [ ] Class 1: Get set up: your founder workspace · spent: $
- [ ] Class 2: How AI Workers work, and code you can direct · spent: $
- [ ] Class 3: Agent Skills and the cloud in an afternoon · spent: $
- [ ] Class 4: Measure an AI Worker (defence) · spent: $
      Milestone 1 reached: The Founder's Toolkit
- [ ] Class 5: Choose your vertical and your founding pair · spent: $
- [ ] Class 6: A problem you can test, and the market around it · spent: $
- [ ] Class 7: Plan discovery, then talk to real people · spent: $
- [ ] Class 8: Price it before you build, and the prototype as a prop · spent: $
- [ ] Class 9: The Idea gate (Idea gate, defence) · spent: $
      Milestone 2 reached: Idea
- [ ] Class 10: Choose the foundation and draw the first slice · spent: $
- [ ] Class 11: Build the durable worker · spent: $
- [ ] Class 12: Workflows execute, and the customer door · spent: $
- [ ] Class 13: Your product as an MCP connector · spent: $
- [ ] Class 14: Your first MCP App, and long work in the chat · spent: $
- [ ] Class 15: A security review before any user (defence) · spent: $
      Milestone 3 reached: Build the MVP
- [ ] Class 16: Measure before launch, then first users · spent: $
- [ ] Class 17: The PMF verdict (MVP gate, defence) · spent: $
      Milestone 4 reached: First users
- [ ] Class 18: Pay down the debt, and the worker platform · spent: $
- [ ] Class 19: Tenant walls, deletion, personal data, and search by meaning · spent: $
- [ ] Class 20: Compliance as product work, and every client, every release · spent: $
- [ ] Class 21: Production ready (defence) · spent: $
      Milestone 5 reached: Hardened for many customers
- [ ] Class 22: Know your numbers, and get paid · spent: $
- [ ] Class 23: Generative UI, and Skills over MCP · spent: $
- [ ] Class 24: Plugins and the directories, and a repeatable channel · spent: $
- [ ] Class 25: The founder operating system, and the Launch gate (Launch gate, defence) · spent: $
      Milestone 6 reached: A business that grows
- [ ] Class 26: The worker that learns · spent: $
- [ ] Class 27: Your moat · spent: $
- [ ] Class 28: The company runs on workers, and enterprise ready · spent: $
- [ ] Class 29: Build go-to-market, and the financial model · spent: $
- [ ] Class 30: The company story, and Demo Day (Scale gate, defence) · spent: $
      Milestone 7 reached: Scale
- [ ] Class 31: Get ready for PCSF-F · spent: $
      Exam prep finished (steps 52 to 54 complete)
      Ready to book (readiness gate met)
```

# Part 1: The academy and how classes work

## The big idea: outcome as a service

Clients don't pay for software. They pay for work that is done, and done right. In a [short keynote](https://www.facebook.com/share/v/1FLUJtzSXp/) in December 2026, the innovation strategist Shawn Kanungo put it this way: "SaaS is dead," and "long live outcome as a service." It is one speaker's view, not proof, but it is the economic theme of *The AI Agent Factory* and of this academy. The book's [outcome as a service](https://agentfactory.panaversity.org/from-skills-to-income/sell-the-work-not-the-software/#outcome-as-a-service-the-theme-of-this-book) section makes the full case.

> **AI Workers are the means. Trusted outcomes are the value. Human accountability is the foundation.**

In this academy you turn it into a company. You choose one vertical and decide whether to sell finished work or software (step 7), price one accepted result before you build (step 13), and charge per accepted result (step 37). Before you price an outcome, pin down what counts as one: the defined result, how it is accepted, the evidence, who answers for mistakes, and the margin.

## What a venture-building academy is

A bootcamp teaches a skill by doing real work, step by step, instead of listening to lectures. This academy goes one further: it makes you **build a company**, one venture carried from an idea to a business that runs without you, with a gate at every stage that you pass only with real evidence. Here is how it works:

- **Steps, not lectures.** It has 55 steps: Step 00 (a readiness check, not graded), the **Founder's Toolkit** (steps 1 to 6), the four stages of Anthropic's [*The Founder's Playbook*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup), **Idea** (7 to 15), **MVP** (16 to 27), **Launch** (28 to 42) and **Scale** (43 to 51, ending in Demo Day), and three exam-preparation steps (52 to 54). Each step is one folder in the academy's GitHub repository, with what to read, what to build, the prompts to give your AI, ten or more practice questions and a submission checklist.
- **One company, one codebase.** Unlike the other Panaversity bootcamps, you don't copy code into each step's folder. Your company's documents, evidence and product live in one `venture/` folder that grows from step 1 to step 51, and each `step-NN-done` tag is the snapshot the grader checks out.
- **Your own copy.** You make your own copy of the academy on GitHub, called a *fork*, and commit your work to it. There is no starter or solution code: you write everything with Claude Code (or Codex). The fork becomes the portfolio of your company.
- **A book and a playbook beside it.** The playbook is the strategy: its four stages are your four stages, and its exit tests are your gates. Part IV of [The AI Agent Factory](https://agentfactory.panaversity.org/) is the technology, and its Part III chapters 12 to 20 teach MCP and skills. They explain; the academy is where you build.
- **Proof, not attendance.** Each step is graded on the work you commit and its evidence: real people, a real run or real numbers. You record a short defence at seven milestones, pass four stage gates, present at Demo Day, and prepare for **PCSF-F**.

## How you learn: Read, Build, Defend

This academy is taught with the **Panaversity AI Learning Framework (PALF): Read, Build, Defend**:

- **Read** the book at home, before class, for understanding.
- **Build** the step in class and at home, in your own fork, for skill.
- **Defend** your work, through stage gates passed on evidence, project defences, AI-free challenges and grading against a public rubric, for proof. Defend doesn't mean you wrote, or can recite, every line: it means you understand what you submit, checked it and take responsibility for it ([What Defend means](ai-learning-framework.md#what-defend-means)).

That is why the classes follow the steps, not the book's chapters. The reading moves home, and class time goes to building, where the instructor helps most. Come to class having read, or you will spend it catching up instead of building. [The Panaversity AI Learning Framework](ai-learning-framework.md) explains each stage for this academy.

## Our philosophy: learn by doing

You can't learn to drive by reading about driving; you learn by driving. Founding a company with AI is the same: the playbook and the book give you the concepts, but the skill of choosing what to build, testing it with real people, and judging whether what your AI built is right comes only from doing it.

So this class is built on doing:

- **Every class ships something.** You add a real decision, document or capability to your company in every class, and check it. Nobody leaves with only notes.
- **The book prepares; the class builds.** The lessons are read at home. Class time goes to building, with the instructor beside you.
- **Checking is the skill we teach.** Your AI's memo can say "owners love the idea" when two interviews out of ten said so. The instructor's job in class is to teach you how to check: which interview line supports this claim, which test proves another company can't see this, which number is measured and which is assumed.
- **Real people, real evidence.** From step 11 you talk to real people: interviews, prototype sessions, a pilot, a channel. Their calendars set the pace, so some classes stretch over weeks. An invented interview, user or payment fails a step outright.
- **You make the decisions.** Every step has a **main decision** that is yours: you write your options and your choice in the decision log first, and only then does your co-founder argue the other side. Your AI never picks for you. Each milestone ends with a recorded defence of your own work.
- **An honest exit is a pass.** At each gate, proceed, pivot, start as a service first and park can all pass, argued from evidence. Faking evidence to keep an idea alive never does.
- **Help fades as skill grows.** You first watch the instructor run the prompts, then run them yourself, then adapt them to your own venture, and finish working from a brief on your own. The aim is a self-directed founder who can start the next company without an academy.

## Your venture: Ledger Desk

Every class is work on one company, so every feature has a business reason. By default that company is **Ledger Desk**: monthly books, closed by an AI Worker, for small shops, with a qualified accountant signing the rules the worker follows. Its customers are companies (the shops), so everything you build serves many companies at once and keeps them apart. If you already have an idea tested with real people, you may build it from step 7 instead; the steps' 🚀 notes say how.

**Real people stay out of Git.** Roles, never names; anonymized interview notes (role, segment, size band, date); consent at the start of every conversation; recordings, raw notes and contact lists outside the repo. [Privacy and evidence](privacy-and-evidence.md) has the full rules.

**After the academy: your own domain.** Once the whole worked example is done (step 51, then Parts II to IV on Ledger Desk), or step 51 if you stop at Part I, you can make a [Domain Switch Fork](domain-switch-fork.md): copy your finished company and rewrite it, with your AI, for your own domain or a client's problem. It is outside the classes and not graded, but it is the point: **you never start your own startup from a blank page.**

**What you build, class by class:**

| Classes | The work on your company |
| --- | --- |
| 1 to 4 | Your workspace, an AI Worker by hand with its caps, a spec and tests your AI builds from, Agent Skills from your expert, the cloud, and a worker you measure and price |
| 5 to 9 | Your vertical and founding pair, a problem you can test and its market, ten real interviews, a first price and a prototype as a prop, and the **Idea gate** |
| 10 to 15 | The foundation chosen with numbers, the first slice, a durable worker, workflows and the customer door, your product as an MCP connector and an MCP App, and a security review before any user |
| 16 and 17 | Launch readiness measured, a pilot with real users under a contract of success, and the **MVP gate** |
| 18 to 21 | Debt paid down, the worker platform, tenant walls, deletion, personal data kept in its place, search by meaning, compliance as product work, every client tested on every release, and production readiness |
| 22 to 25 | Unit economics and billing, generative UI and Skills over MCP, a plugin and the directories, one repeatable channel, the founder operating system, and the **Launch gate** |
| 26 to 30 | A worker that learns under a gate, your moat, a company run by workers for a week without you, enterprise readiness, go-to-market and the financial model, the company story, the **Scale gate** and Demo Day |
| 31 | Exam preparation: revise your weak domains, then two unseen mocks against a gate you set in advance, and an honest booking decision |

**Multi-tenancy runs through the product.** From step 20 every request belongs to one person and one company. Any way for one company to reach another's data, memory or lessons fails a step outright, however good the rest is.

## Taking the academy as an FDE

An FDE is an engineer who goes into a client company to solve its problems with AI, beside its people, inside its systems and under its rules. That is close to what a founder does with a first customer, so most of this academy carries over directly. You do exactly the same classes, steps and grading as everyone else, on Ledger Desk or on your own tested idea; what changes is how you read them. The README's [For Forward Deployed Engineers](../README.md#for-forward-deployed-engineers) explains why.

**Where the academy teaches each part of an FDE's work:**

| What an FDE does | Classes |
| --- | --- |
| Find out what the client really needs, by asking, before building | The role-plays in classes 3, 7, 8, 16, 20, 22, 24 and 28 |
| Find the problem worth solving, from real conversations | 6 and 7 (steps 9, 11 and 12) |
| Agree the result, how it is measured and who signs it off (a contract of success), then run a pilot | 16 and 17 (steps 26 and 27) |
| Turn the client's expert knowledge into approved rules the AI follows and cites | 3, 5, 19 and 26 (steps 4, 8, 32 and 43) |
| Work inside the client's existing systems through a governed door | 10, 11 and 27 (steps 17, 18 and 45) |
| Keep an auditable case file for every piece of work | 12 (step 19) |
| Bring the work into the client's own Claude or ChatGPT | 13, 14, 23 and 24 (steps 21 to 23 and 38 to 40) |
| Prove it is safe: sign-in and roles, tenant walls, a security review, compliance | 12, 15, 19 and 20 (steps 20, 24, 30 and 33) |
| Prove it works: evals and a release gate | 4, 16 and 20 (steps 6, 25 and 34) |
| Prove it pays: what the work costs against what it is worth to the client | 4, 8 and 22 (steps 6, 13 and 36) |
| Hand over something that runs without you | 21, 25 and 28 (steps 35, 42 and 46) |

**Read twelve classes with an FDE lens.** Classes 3, 7, 8, 9, 13, 15, 16, 20, 21, 27, 28 and 30 each have an **As an FDE** note in [Part 2](#part-2-the-31-classes): the same graded work, read as a client engagement. Where a note suggests a line under **FDE lens** in `NOTES.md`, it is optional and ungraded.

**What is for founders only,** and still worth doing well: choosing a vertical and a beachhead, pricing and billing your own product, the four stage gates, the financial model, fundraising and the company story. Clients buy from people who understand their business, and these classes are where you learn it.

**After class 30: the client engagement sprint (optional, for FDEs).** Once step 51 is done, you can practise a whole engagement on one client problem, with the [Domain Switch Fork](domain-switch-fork.md#if-you-are-an-fde-solving-one-clients-problem) in a new private repository, never in this fork. Your instructor decides whether the class runs it, and with which client: a real organization that has agreed in writing who owns the work, or a simulated client the instructor plays, with synthetic data. In order:

1. **Engagement brief.** The problem in the client's words, the sponsor, the daily users, the client's expert, and the systems the work touches. Pick the matching pattern from the Domain Switch Fork's [types of problem](domain-switch-fork.md#types-of-problem-you-can-solve).
2. **Discovery inside the client.** Talk to the people who do the work and the people who own the result, with consent and roles only in your notes.
3. **Contract of success.** The result, by when, measured how, and who signs it off. This replaces a market price.
4. **Data boundary.** The client's data stays in the client's systems and accounts: adapters use the client's credentials, golden cases are anonymized or kept in the client's environment, and nothing of theirs enters any repository.
5. **Rewrite and pilot.** Keep the governed core, rewrite the domain layer with your AI, have the client's expert approve the rules, and run the pilot as the engagement.
6. **Handover pack.** The runbook, the release gate and the operating model, so the client's team runs it without you, and a five-minute walkthrough recorded for the sponsor.

The sprint isn't graded, adds nothing to PCSF-F, and changes nothing in this fork. It is the bridge from a company you built to a client you serve.

## How you work: your own fork, on your own computer

You work in your own copy of the academy, on your own computer, with two apps side by side: **Claude Code** in the **Code** tab of Claude Desktop (the default; Codex or OpenCode if you prefer, or for the free route), where your AI writes and runs the work, and **GitHub Desktop**, where you read every change and keep it. Your AI never commits or pushes; you do. [Work with your coding agent and GitHub Desktop](your-coding-agent-and-github-desktop.md) shows the set-up, the ten moves of every step and a prompt for each moment. Parts II and III of the academy work exactly the same way. Class 1 sets it up, following [Step 00](../step-00-readiness-check) and the README's [Your first day](../README.md#your-first-day-from-fork-to-your-first-step).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/class-fork-and-step-loop-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="../assets/class-fork-and-step-loop-light.png">
  <img src="../assets/class-fork-and-step-loop-light.png" alt="Set up once, in class 1: your fork on GitHub, your folder on your computer, Claude Code (or Codex) with least access, and spending limits. Then, for every step: sync, write the main decision in your decision log before your AI sees it, build with your AI, gather the evidence, talk it over with your co-founder, and read the diff and commit and push it yourself in GitHub Desktop." width="100%">
</picture>

The top row is set up once, in class 1. The bottom row repeats for every step, and the commit is always your own.

**Set up once:**

1. **Fork the academy.** Signed in to GitHub, open [panaversity/learn-ai-native-startup](https://github.com/panaversity/learn-ai-native-startup), click **Fork** and choose your own account. If your company's strategy should stay private, make a private copy instead and add the grader as a collaborator ([SUBMITTING.md, section 1](../SUBMITTING.md#1-fork-the-repository)). A founding pair makes **one** fork between them.
2. **Clone your fork to your computer.** In GitHub Desktop, choose **File → Clone Repository**, pick `<your-username>/learn-ai-native-startup` (yours, not panaversity's), and click **Clone**. If asked how you'll use the fork, choose **For my own purposes**.
3. **Open the folder in the Code tab of Claude Desktop** (or Codex or OpenCode), and add the permission rule that refuses `git commit` and `git push` ([the set-up prompt](your-coding-agent-and-github-desktop.md#set-up-prompts)). Each one reads the repo's `AGENTS.md` (Claude Code through `CLAUDE.md`), which tells it never to commit or push and never to write a real person's or customer's details into a file.
4. **Give your AI the least access it needs.** Let routine commands (installing, testing) run, and approve anything else yourself. Always refuse a `git push`, and any deploy or secret the step's prompt didn't ask for.
5. **Set spending limits before anything can spend.** A monthly limit on your model workspace (a limit, not an alert) before step 2, and a Cloudflare billing notification before your first deploy. Keys go only in a git-ignored `.env` or `.dev.vars`, never in a prompt, a chat or a commit.

**Then, for every step:**

1. **Sync.** On your fork's GitHub page click **Sync fork → Update branch**, then **Fetch origin** and **Pull origin** in GitHub Desktop.
2. **Start a new session for the step and type `Teach me step 05` (with your step's number).** Your AI reads the page for you and starts the lesson. Write your "Done when" sentence at the top of the step's `NOTES.md`.
3. **Make the main decision yourself.** Close every AI app and write at least two options and your choice in `venture/docs/decision-log.md`. Where the decision comes *first*, commit it in GitHub Desktop before you ask your AI to plan; where it comes *after* the evidence, write it before you talk it through with your co-founder.
4. **Build it, prompt by prompt, with your AI as your teacher.** It explains each prompt before it runs it, and asks you questions. You can also paste a prompt yourself. Read what it proposes before you approve it.
5. **Do the work only you can do.** Talk to real people, decide, sign off. A step that needs real conversations can't be finished by AI alone.
6. **Talk it through with your co-founder.** Argue the step's main decision with your AI, one question at a time. If its challenge changes your mind, add a new dated row to the decision log.
7. **Check it yourself.** Run the step's tests, go through its **Submission checklist**, and from step 20 run the cross-tenant tests. Your AI saying "it works" or "it's ready" is not a check.
8. **Read the diff, commit and push; tag only when the step is complete.** In GitHub Desktop read every changed file, commit and click **Push origin**. That is a progress commit, and every class ends with one. When the step is complete (checklist ticked, tests passing, evidence in, reflection written), in **History** right-click its last commit, choose **Create Tag…**, name it `step-NN-done`, and click **Push origin** again.

Your work stays in your own fork. A founding pair opens pull requests only inside their own fork. Never open a pull request to the academy's repository; you submit through the form in [SUBMITTING.md](../SUBMITTING.md#8-submit-your-work).

## How every class works

- **Read the book at home, before class.** The reading for each class is listed at the end of the class before it, under **Read before class N**. The links go to the steps' Learn first lessons.
- **Class opens with a recall and a short concept talk.** The instructor asks what you remember from last class, then spends 10 to 15 minutes on the new words and the big idea, with a Ledger Desk example. If you didn't read, a short catch-up gives you the minimum, but it is not enough to do the step well: read before you come.
- **Your main decision comes before your AI's.** With every AI app closed, you write two real options and your choice in the decision log. Then your co-founder argues the other side, and you decide. The grader checks that a *first* decision was committed before the work that builds it. **Changing your mind is allowed, and often right.** Don't rewrite the first entry: add a new dated row saying what you changed, what made you change it, and who decided. A changed decision with a reason shows judgment; a silently rewritten one hides it.
- **In class, you build.** You plan the step with your AI, read the plan, build or draft, and run the step's tests. The instructor shows how to check, never the answer.
- **Peer check: a classmate checks your work as a skeptic.** You swap seats and look for a claim without its evidence file, a request made as another company, a side effect that could run twice, a real name in a note. Tell each other what you found before you commit.
- **Every class ends with a check and a progress commit.** Before the class ends, check, commit and push the work done in class in GitHub Desktop where you can. If you need more time, agree a completion plan with your instructor. That commit shows where you are; it doesn't finish the step. You tag `step-NN-done` later, when the step's checklist, tests and evidence are complete, often at home.
- **The rest is done at home:** what the class didn't finish, the real-world work (interviews, sessions, the pilot, the channel), the step's practice questions (each answered on your own first, then checked on the step's practice page or with the practice-questions skill; no class time goes to them), the reflection in `NOTES.md`, a check of each step with the work-checker skill, and the reading for the next class.
- **Help fades as your skill grows.** In classes 1 to 4 the instructor runs the first prompt of each step and reviews the plan with you. In classes 5 to 15 you run the prompts and the instructor reviews your plans and your evidence. From class 16 you adapt the prompts to your own venture, and in classes 30 and 31 you work on your own, from a brief.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/class-rhythm-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="../assets/class-rhythm-light.png">
  <img src="../assets/class-rhythm-light.png" alt="One class: read the Learn first lessons at home; in class, write the main decision with every AI app closed, plan and build with your AI, check the evidence, and let a classmate check it as a skeptic; the class ends with a check, a commit and a push, or an agreed completion plan; after class, finish the step and the work with real people, answer the practice questions on your own first, check the step with the work-checker skill, and write the reflection. Four stage gates pass on honest evidence: Idea at step 15, MVP at step 27, Launch at step 42 and Scale at step 51." width="100%">
</picture>

**Work in each class.** The class length is left open, but the total work is not. These are the academy's own estimates, including the reading, in class and at home together, plus the time real people take. Nobody has measured them in class yet, so record your own hours in `NOTES.md`.

| Class | Steps | Total work |
| --- | --- | --- |
| 1 | 00, 01 | 4 to 6 hours (Step 00 takes 1 to 2 hours) |
| 2 | 02, 03 | about 11 hours |
| 3 | 04, 05 | about 9 hours, plus an hour with your expert |
| 4 | 06 | about 6 hours, plus the defence |
| 5 | 07, 08 | about 10 hours, plus two sessions with your partner or expert |
| 6 | 09, 10 | about 10 hours |
| 7 | 11, 12 | about 20 hours of work, over two to six weeks of interviews |
| 8 | 13, 14 | about 11 hours, plus five prototype sessions |
| 9 | 15 | about 6 hours, plus the defence |
| 10 | 16, 17 | about 15 hours |
| 11 | 18 | about 18 hours |
| 12 | 19, 20 | about 23 hours |
| 13 | 21 | about 13 hours |
| 14 | 22, 23 | about 20 hours |
| 15 | 24 | about 10 hours, plus the defence |
| 16 | 25, 26 | about 21 hours of work, over a pilot of three to eight weeks |
| 17 | 27 | about 6 hours, plus the defence |
| 18 | 28, 29 | about 26 hours |
| 19 | 30, 31, 32 | about 33 hours |
| 20 | 33, 34 | about 18 hours |
| 21 | 35 | about 10 hours, plus the defence |
| 22 | 36, 37 | about 18 hours |
| 23 | 38, 39 | about 22 hours |
| 24 | 40, 41 | about 18 hours of work, over four to six weeks of channel experiments |
| 25 | 42 | about 8 hours, plus the defence |
| 26 | 43, 44 | about 22 hours |
| 27 | 45 | about 15 hours |
| 28 | 46, 47 | about 20 hours, plus the week away |
| 29 | 48, 49 | about 19 hours |
| 30 | 50, 51 | about 20 hours, plus Demo Day |
| 31 | 52, 53, 54 | 26 to 34 hours, over at least two weeks |

The table adds up to about **493 hours**. With about 18 hours of practice questions on top, done at home after each step, the academy comes to about **511 hours** of work, plus the weeks real people take. At ten hours a week, plan on about a year; at twenty, about six to eight months. Some classes carry weeks of waiting on people: class 7 (two to six weeks of interviews), class 16 (a pilot of three to eight weeks), class 24 (four to six weeks of channel experiments) and class 28 (a week away). You can start the next class's reading and work while you wait, but you can't tag a gate step until its evidence is in.

**Classes are not weeks.** The 31 classes are units of work. The [semester edition](semester-edition.md) turns them into a timetable: 39 meetings of 3 hours (eight classes take two), one a week over three quarters or two long semesters, with about 10 hours a week at home. Your class can spread the academy over more weeks if it needs to.

### Real people take time: start early

The classes that stall are the ones that wait on people: an expert's hour, ten interviews, five prototype sessions, two or three pilot companies, a referral partner, a week away, a Demo Day audience. Each needs weeks of notice, so start each one a few classes before it is needed. Contact lists and names stay outside the repo.

| In class | Start this | Ready for |
| --- | --- | --- |
| 1 | Find your domain expert (Step 00's fourth check) and ask them for an hour; if you can't find one by class 3, interview your AI as the expert and verify it ([the four rules](one-person-unicorn.md#no-human-expert-yet-interview-ai-as-your-domain-expert)) | class 3 (step 4) |
| 5 | List about twenty people who fit your target profile and how you will reach each one, kept outside the repo | class 7 (step 12's interviews) |
| 7 | Ask the interviewees who cared most whether they would try a prototype later | class 8 (step 14's five sessions) |
| 12 | Approach two or three companies for the pilot, and agree dates and who signs off | class 16 (step 26) |
| 18 | Find a referral partner or association for your channel, and make first contact | class 24 (step 41) |
| 25 | Plan the week away with your pilot customers: dates, and who answers while you are away | class 28 (step 46) |
| 29 | Invite Demo Day's audience once the date is agreed: your expert, a customer, another founder | class 30 (step 51) |

Each of these classes also has a **Start now for later** line. If a person you counted on drops out, tell your instructor the same week, not at the gate.

### Which pathway is yours

Everyone does the same 55 steps, the same gates and the same grading. What changes is the help around them, so pick your pathway with your instructor before class 1, from your Step 00 results.

| You are | Your pathway | What it adds |
| --- | --- | --- |
| **New to code, Git or startups** (you have never written code, or you skipped Step 00's seven toolkit tests or failed two or more of them) | Normal track, with the **support pathway** below | Five checkpoints, guided sessions when one shows a gap, a buddy further along, and permission to take a class over two meetings |
| **An experienced engineer or founder** | Normal track, or the [fast track](#normal-track-and-fast-track) if your instructor admits you | Fewer meetings for the same work |
| **An FDE, or heading that way** | Either track, with the [FDE lane](#taking-the-academy-as-an-fde) | A client lens on twelve classes and an optional client sprint |

You can change pathway at the start of any milestone. Moving to the support pathway is a pace decision, never a penalty: your steps and grades stay.

**The support pathway.** This academy asks a lot of someone who is new to code and to startups at once. The support pathway keeps the standard and adds help:

- **Five checkpoints, never graded.** After classes 2, 4, 9, 15 and 21, you spend about 15 minutes with your instructor or a teaching assistant, with every AI app closed, and show three things on your own work: your last progress commit, explained file by file; your step's tests run, with one result read out loud; and one thing specific to that point in the academy:
  - **After class 2 (the Founder's Toolkit basics):** run your worker, point to where its turn cap and dollar cap stop it, and say what happens when one is hit.
  - **After class 4 (the end of Milestone 1):** run your golden set and say what one failing case tells you; find one call in the trace and work out what it cost.
  - **After class 9 (the Idea gate):** follow one claim in your gate memo to the interview note behind it; say the strongest argument against your decision.
  - **After class 15 (the MVP, before any user):** run the cross-tenant tests and read one result out loud; follow one job from its trigger to its result in the code.
  - **After class 21 (production ready):** explain one approval or deletion rule and the test that proves it; read one failed test and say what you would check next.
- **A guided session when a checkpoint shows a gap.** About 90 minutes, before the next class, where you redo the weak part yourself while someone watches and asks questions. Nobody does it for you.
- **Two meetings per class when you need them.** You may take any class over two meetings, and use the catch-up session after each milestone to finish. The work and the gates don't change; only the calendar does.
- **A buddy further along.** Your instructor pairs you with a study buddy who is comfortable with Git and the terminal, and you check each other's evidence before each tag.
- **Say it back.** After each class, write three sentences in `NOTES.md`, without AI, on the class's big idea in your own words. If you can't, that is the part to ask about first.
- **Plan on the standard pace or slower.** About 8 to 10 hours a week; the academy may take you more than a year, and that is fine.

If two checkpoints in a row show the same gap, your instructor may suggest repeating the milestone with the next cohort. Your finished steps and grades carry over.

### Normal track and fast track

Most classes take the **normal track**: the 31 classes in this guide. If you arrive with a startup or a product behind you, or as an experienced engineer, your instructor may put you on the **fast track**, which covers the same 55 steps (Step 00 to step 54) in **17 fast classes**. It saves meetings, not work: every step, main decision, test, gate, defence, role-play and AI-free challenge stays, and so do the 511 hours and the weeks real people take. Plan on 15 to 20 hours a week.

**Who it is for.** Before class 1, you pass all seven of Step 00's toolkit tests at the first try, you have finished its four founder checks, and you have a domain expert who has agreed to an hour in step 4 (or, if you can't find one, you will interview your AI as the expert and verify it against primary sources). If you have an idea already tested with real people, you may start at F3 (step 7), as the academy allows. Your instructor decides, before class 1 or at the start of a milestone.

| Fast class | Normal classes | Steps | Ends with |
| --- | --- | --- | --- |
| F1 | 1 and 2 | 00, 01, 02, 03 | `step-03-done` when complete |
| F2 | 3 and 4 | 04, 05, 06 | Milestone 1: AI-free challenge and **defence**; the role-play from class 3 |
| F3 | 5 and 6 | 07, 08, 09, 10 | `step-10-done` when complete |
| F4 | 7 | 11, 12 | `step-12-done` when complete; the role-play from class 7 |
| F5 | 8 and 9 | 13, 14, 15 | Milestone 2: **Idea gate**, AI-free challenge and **defence**; the role-play from class 8 |
| F6 | 10 and 11 | 16, 17, 18 | `step-18-done` when complete |
| F7 | 12 and 13 | 19, 20, 21 | `step-21-done` when complete |
| F8 | 14 and 15 | 22, 23, 24 | Milestone 3: AI-free challenge and **defence** |
| F9 | 16 and 17 | 25, 26, 27 | Milestone 4: **MVP gate**, AI-free challenge and **defence**; the role-play from class 16 |
| F10 | 18 and 19 | 28, 29, 30, 31, 32 | `step-32-done` when complete |
| F11 | 20 and 21 | 33, 34, 35 | Milestone 5: AI-free challenge and **defence**; the role-play from class 20 |
| F12 | 22 and 23 | 36, 37, 38, 39 | `step-39-done` when complete; the role-play from class 22 |
| F13 | 24 and 25 | 40, 41, 42 | Milestone 6: **Launch gate**, AI-free challenge and **defence**; the role-play from class 24 |
| F14 | 26 and 27 | 43, 44, 45 | `step-45-done` when complete |
| F15 | 28 and 29 | 46, 47, 48, 49 | `step-49-done` when complete; the role-play from class 28 |
| F16 | 30 | 50, 51 | Milestone 7: **Scale gate**, AI-free challenge, **defence** and Demo Day |
| F17 | 31 | 52, 53, 54 | The exam steps, over at least two weeks |

**How a fast class works.** A fast class joins one or two normal classes, with more of the building done at home before the meeting. In the room: one recall and the concept talks, short; **both main decisions**, written and committed with every AI app closed, never left for home; the role-play, if there is one; then you plan and start the first step with your AI. Every fast class stays inside one milestone, so the defences, the gates, the AI-free challenges and the catch-up sessions fall where they do on the normal track.

**The rules that keep it honest:**

- **Same gates.** A fast-track step is graded exactly like a normal one, with the three things the score can't buy, the stage gates, the defences and the automatic-fail list.
- **The 80 percent rule.** After each step, answer its practice questions on your own first, before you see each answer. Each step needs 80 percent or better (8 of 10, 9 of 11, 10 of 12 or 12 of 14); if you score lower, re-read the sections your misses point to and retake before the next fast class.
- **Nothing moves on unpushed.** A fast class starts only from your last step tagged and pushed, with its tests passing.
- **People set the pace, not the track.** Interviews, sessions and the pilot take as long as they take. Don't squeeze them into a week to keep up: the gate will show it.
- **Moving back is normal.** If a step is returned incomplete, or you score under 8 on two steps in a row, you move to the normal track at the next milestone. That is a pace decision, not a penalty: your steps and grades stay, and you join the class that comes next.

The catch-up sessions after each milestone are open to you too.

### Client role-plays and AI-free challenges

Two short activities run through the classes. Neither is graded; each leaves a short, honest note in your `NOTES.md`.

- **Client role-plays (classes 3, 7, 8, 16, 20, 22, 24 and 28, 10 minutes).** Real customers rarely say what they need, and a founder's first job is finding out. Each role-play runs just before the decision it informs, so what you learn can change your decision. Your buddy plays a client (an accountant, a shop owner, a partner at a practice) with a card from the instructor that you don't see; you ask questions until you know what they need, then swap roles with a different card. If you ask the "client" what to build, they will tell you that's what they'd pay you to figure out. Afterwards your buddy tells you, without marks, whether you found the real need, asked open questions, held back your solution until you understood the need, and said the need back to confirm it. Write three lines in `NOTES.md` under **Client role-play**: what the client said, what you learned, what you changed.
- **AI-free challenges (classes 4, 9, 15, 17, 21, 25 and 30, 20 minutes).** At each milestone, before the defence, with every AI app closed, you reason about your own company: price a job by hand, sort evidence from opinion, trace an injection, find a false positive in a pilot, diagnose a stuck morning, act on a weekly brief, or mark the claims an investor memo can't support. The point is to know you can still think when your AI is wrong or unavailable. Write one line in `NOTES.md` under **AI-free challenge**: what you found, and what you couldn't.

### The business-value sheet

An AI-native company sells the work, not the software, priced by the result. In class 8 (step 13's `venture/docs/first-price.md`, from interviews) and class 22 (step 36's `venture/docs/unit-economics.md`, from real usage) you add one table that says what the result is worth to the customer. The numbers below are illustrative, not measured: replace each with your customer's own figure and mark it *measured*, *from the customer* or *assumed*.

| Line | Example | Where it comes from |
| --- | --- | --- |
| Months closed per shop per year | 12 | The customer's own records, or the pilot's case files |
| Owner's hours saved per month | 8 | From interviews and the pilot, not guessed |
| Value of an owner's hour | $10 | From the customer |
| Bookkeeper cost replaced per month | $150 | What the customer pays today (from interviews) |
| Late-close cost avoided per month | $40 | Late fees, missed supplier credit, from the customer |
| Price paid to you per month | $90 | Your plan, from step 37 |
| Net value to the customer per month | $180 | 8 × $10 + $150 + $40, minus the price |

Two honest caveats belong under the table: time saved is not cash saved unless the owner uses it, and a bookkeeper replaced is only real if the customer stops paying them. Your own margin (price minus model, Cloudflare, Neon, Stripe and review costs) goes in your contribution statement, not in this table.

**In the pilot, add an adoption plan for each customer.** A product can pass every test and still go unused, so in class 16 add five lines to `venture/docs/onboarding.md` for each pilot customer:

| Line | What you write |
| --- | --- |
| First users | Who uses it first, and why them |
| Onboarding | How they learn it: a 15-minute call, a one-page guide, where questions and approvals arrive |
| Success measure | The number from the value sheet the customer will watch |
| Support | Who answers questions, reviews flagged cases and fixes failures, and how fast |
| 30-day review | When you meet the customer again, and what you will look at |

### Claude Code (or Codex), and real costs, or the free route

The academy is built for a paid plan with **Claude Code** (Claude Pro or higher) or **Codex** (ChatGPT Plus or higher), because your AI works on your own folder. From step 2 your worker also **calls a model itself**, so it needs a little API credit in your company's own workspace, capped by a monthly spending limit you set before step 2.

**Unlike the other bootcamps, this one costs real money once real users arrive:** model calls that grow with customers, probably a domain, and a paid Cloudflare Workers plan from the pilot or launch. [Costs](costs.md) lists what you pay for, when, and the limits to set first. Nobody has measured a whole cohort's spend yet, so there is no honest total; what you control is the limit.

**Where to start the limit.** Set your model workspace's monthly spending limit at **$10** before step 2 (a limit, not an alert): the toolkit and the build cost cents to a few dollars a class. Raise it in small steps (say $5), and only when your usage records show what spent it and why. Before an expensive run (a load test, an eval series, the pilot), have your AI estimate it first and cap it, as those steps ask. From the pilot in class 16, real users set the spend: write a monthly estimate from your cost per job and the pilot's volume, and set the limit to that estimate plus a small margin, never to "unlimited". Write each class's spend in your progress tracker. If a limit stops a run, that is the limit working: read the records before you raise it.

**The free route.** If you can't pay for a coding agent, you can still do every class: **[The Quratulain Zero-Cost AI Workflow](quratulain-zero-cost-ai-workflow.md)** shows how. In short:

1. **Use Codex on ChatGPT's free plan** in your local clone, set to ask before running commands and editing files, with the same rule: never commit or push. You still fork, clone and use GitHub Desktop exactly as everyone else does.
2. **Run the worker on a free AI API** that supports tool calling, through Cloudflare AI Gateway, and write the provider's daily limit in `NOTES.md` in place of a spending limit.
3. **Never take a free model's word for it.** Free models make more mistakes and often say "done" when it isn't. Your proof is the evidence, the tests and the cross-tenant suite, never the model's report.
4. **Price the paid model from its price page** where a step measures cost, and say so.
5. **Write down what you couldn't do for free,** and the substitute you used, in that step's `NOTES.md`. Graders accept an honest substitute; they fail a pretend one.

Real users still cost something once you launch, on any route: the free route covers building, not running a company.

**What you do differently in each class.**

| Class | Paid or limited, beyond your coding agent | What you do on the free route |
| --- | --- | --- |
| 1 | Nothing | Codex on ChatGPT's free plan, as the Quratulain Zero-Cost AI Workflow describes, with the same never-commit rule. |
| 2 | A little model API credit in a workspace or project with a monthly spending limit (cents for this class) | Codex on ChatGPT's free plan, and the worker on a free AI API that supports tool calling, through Cloudflare AI Gateway; write the provider's daily limit in `NOTES.md` in place of a spending limit. |
| 3 | Cloudflare and Neon on their free plans | The same; nothing here needs a paid plan. |
| 4 | Model API credit for two eval runs on two models (a dollar or two) | Run the eval on two free models through AI Gateway, and price the paid model you would use from its price page; say so in `eval-report.md`. |
| 5 | ksor is open source and runs on your machine | The same; nothing here needs a paid plan. |
| 6 | Nothing | The same; nothing here needs a paid plan. A free AI's web research needs every source opened and checked by hand. |
| 7 | Nothing | The same; interviews cost nothing but time. |
| 8 | A few cents of model credit to time one real job for the cost model | Price the paid model you would use from its price page and say so; the prop can run on a free model. |
| 9 | The other company's AI for the second opinion (either one's free plan is enough) | The same. |
| 10 | Model API credit for the two comparison workers (a few dollars). Cloudflare and Neon on their free plans | Build both workers on a free model through AI Gateway, and price the hosted harness from its price page; say so in the memo. |
| 11 | Model API credit for the fifty-job run (a few dollars). R2 and Durable Objects on Cloudflare's free allowance | Run the fifty jobs on a free model through AI Gateway, and price the paid model from its price page; tests run from recorded answers either way. |
| 12 | Workflows, Queues and Cron Triggers on Cloudflare's free plan; WhatsApp's free Cloud API test number | The same, with a free model through AI Gateway. |
| 13 | A Claude plan and a ChatGPT plan that can add a custom connector (check each plan's current terms), and a little model credit for the eval | Test in whichever client your free plan lets you add a connector to, run the tool-selection eval on a free model, and write which client you couldn't test in `NOTES.md`. |
| 14 | The Claude and ChatGPT plans that render MCP Apps (check each one's current support; Tasks, Events and elicitation are still rolling out in some clients) | Test in the client your free plan allows, use the text answer and the two-call fallback where it shows no screen, and say so in `NOTES.md`. |
| 15 | A little model credit for the attack run (cap it) | Run the attack run on a free model with the same cap, and say so in the review. |
| 16 | Model credit for real pilot traffic under your spending limit, and probably a domain; a paid Cloudflare Workers plan may be needed from here or at launch ([docs/costs.md](costs.md)) | Keep model calls on a free AI API through AI Gateway while the pilot is small, and write the provider's limit and what you'll pay when you outgrow it in `NOTES.md`. |
| 17 | The other company's AI for the second opinion (a free plan is enough) | The same. |
| 18 | Model credit for the router's trial runs and the open-weight model (a few dollars) | Run the trial on free models through AI Gateway, including an open-weight one, and price paid ones from their price pages. |
| 19 | Workers AI embeddings (`bge-m3`) fit the daily free allowance for the build. The privacy filter runs in a Cloudflare Container, which needs the Workers Paid plan | Run the filter on your own computer for the evaluation and tests, and write down that production needs the paid plan. |
| 20 | Model credit for connector eval runs through the Claude API (cents to a few dollars a run; estimate first) | Run the eval on a free model through AI Gateway between releases, and run it through the Claude API under a small spending limit before a release you announce; say so in the client matrix. |
| 21 | Model credit for the load test, estimated and capped first | Load-test with recorded model answers for the model step, and say which part of the load you couldn't test for free. |
| 22 | Stripe in test mode is free (or your country's processor's official sandbox) | The same. |
| 23 | A little model credit for the intent eval | Run the intent eval on a free model, test screens in the client your free plan allows, and note where Skills over MCP isn't available to you. |
| 24 | The AI apps that install plugins and accept submissions (check each one's current terms) | Build the plugin and the packages, submit where your free plan allows, and say which submission waits for a paid plan. |
| 25 | Nothing | The same; the brief can run on Cron Triggers with a free model. |
| 26 | Model credit for dreaming and the gate (run dreams weekly, never daily, on the cheapest model that qualifies) | Run dreaming and the gate on free models, and say so in the learning report. |
| 27 | A vendor's sandbox account for the adapter (free for developers at QuickBooks and Xero; check current terms) | The same. |
| 28 | Model credit for the internal workers. Better Auth's SSO plugin is open source | Run the internal workers on a free model, and say so in the week-away log. |
| 29 | Nothing | The same. |
| 30 | The other company's AI to check every claim in the memo | The same; the demo can run on whatever your product runs on. |
| 31 | For the scorer and the drills. Steps 52 to 54 deploy nothing and use no paid service; the PCSF-F exam fee is published by Panaversity with each sitting | The same. |

**What it costs you.** Time, not points. Free models need more rounds on the hard steps. Every step is graded the same way on the free route, and every step can still score 10 of 10.

## Exam-style practice: scenario-based questions

PCSF-F is 125 questions in 210 minutes: about 1 minute 41 seconds a question. Most are short **scenarios** about another startup at a moment of decision, and some show an exhibit, ask for a calculation or ask for the right order. Every wrong choice sounds reasonable, so the skill being tested is judgment: picking the best answer for that situation, not recalling a definition.

Several questions can also share one longer case. So about half of the academy's practice questions, and about half of each mock, are on shared cases: a fact in the case decides which answer is best. [How to answer them](https://agentfactory.panaversity.org/appendices/exams/case-based-questions/) is in the book.

An example of a question that stands alone, from step 7's practice questions:

> A founder in Gdynia wants to check the papers of ships' crews. The work comes back every week, and an expert is on the team. The rules come from an agreement on ships' crews that nine countries have signed. But only three shipping companies in the country have such crews, and the founder knows all three. How should the vertical change? *Choose one.*
>
> - **A.** All the office work of these three companies
> - **B.** The same work, for all companies with staff abroad
> - **C.** The same work for the same three buyers, at three times the price
> - **D.** The same work, for shipping companies in all nine countries

<details>
<summary>Answer</summary>

**D**. The work passes the tests, and only the number of buyers fails. In the nine countries the rules are the same, so there are more buyers and nothing else changes. (A) gives more work for each buyer, but there are still only three, and it is no longer one body of work. (B) brings many buyers, but the agreement is about ships' crews. Papers for other staff would be a new body of work with other rules. (C) may bring the money, but a founder who can meet only three buyers can't learn if it is worth it. *Domain 2, Idea Validation and Customer Discovery (2.1 Vertical, Beachhead and Business Model).* Re-read: [What you will build](../step-07-choose-your-vertical/#what-you-will-build)

</details>

The exam spreads its 125 questions over the guide's nine domains. The academy's two mocks cover the first eight (105 questions); Part II's full mocks cover all nine:

| Domain | Questions |
| --- | --- |
| 1. The AI-Native Founder's Toolkit | 7 |
| 2. Idea Validation and Customer Discovery | 12 |
| 3. Market Entry and Defensibility | 7 |
| 4. Building Universal AI Applications | 52 |
| 5. Trust: Security, Compliance and Honest Evidence | 8 |
| 6. Product-Market Fit | 6 |
| 7. Unit Economics, Pricing and Growth | 9 |
| 8. Scaling a Company That Runs Without Its Founder | 4 |
| 9. Ambient Workers and Model Independence (from Part II) | 20 |

**Every step has practice questions: do them at home.** Steps 1 to 51 each end with ten or more questions in this style, 542 in all. After finishing a step, answer them on your own first, in under two minutes each, before you see an answer: either on [the step's own page](https://panaversity.github.io/learn-ai-native-startup/practice/), where a case stays on the screen beside its questions and which gives you the `Practice:` lines at the end, or with the [practice-questions skill](practice-questions.md), which shows one question at a time, gives the verdict only after you answer, explains it and writes the `Practice:` lines for your `NOTES.md`. Each answer says why every wrong choice is wrong, which domain and objective it tests, and which section to re-read for a miss. Record your score, and the domain of each miss and the section you re-read, in `NOTES.md`: the grader checks that record, never the score itself, and class 31 gathers them by domain.

**No class time goes to practice questions:** they are home work. The timed sittings come in class 31: a diagnostic, then the academy's two Part I mocks, **Mock A** and **Mock B** (105 questions in 180 minutes, Domains 1 to 8), on different days, and a readiness gate set in advance: Mock A at 75 percent or better (79 of 105), then Mock B at 80 percent or better (84 of 105) with no domain below 70 percent. The final gate before you book comes in Part II, on two full 125-question mocks.

**One rule:** never paste a mock or practice question into an AI chat yourself, and never copy one into your fork. The practice pages are made for the questions, and no AI sees them there. The academy's practice-questions skill is the one exception: it shows each question word for word, runs Mock A and Mock B only as timed sittings with no help until the end, and never runs step 52's diagnostics or the exam guide's sample questions. The point is to find out what you know.

# Part 2: The 31 classes

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/class-milestones-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="../assets/class-milestones-light.png">
  <img src="../assets/class-milestones-light.png" alt="The 31 classes in eight milestones: classes 1 to 4, 5 to 9, 10 to 15, 16 and 17, 18 to 21, 22 to 25, 26 to 30, then 31. Classes 4, 9, 15, 17, 21, 25 and 30 end with a project defence. The stage gates are at classes 9, 17, 25 and 30. Class 31 is exam preparation, over at least two weeks." width="100%">
</picture>

Each class below is a short entry: its steps, its job, what you do in class and at home, and when you submit. Everything you need on the day, the reading, the plan for each meeting, today's prompts word for word and the home work, is in the class's **workspace** ([Your class, week by week](classes/README.md)). Every class uses Claude Code (or Codex) (or the free route). A defence mark means the class ends a milestone, and its last step needs a recorded defence; a gate mark means that step is one of the four stage gates.

## Milestone 1: The Founder's Toolkit

*You can:* Direct Claude Code (or Codex) from a spec and tests, write Agent Skills, run and measure a small AI Worker, and deploy to Cloudflare with Neon.

### Class 1: Get set up: your founder workspace

**Academy:** [Step 00: Are You Ready? Readiness Check](../step-00-readiness-check) and [Step 1: Your Founder Workspace](../step-01-your-founder-workspace)

**Workspace:** [Class 1 workspace](classes/class-01.md): the reading, the plan for each meeting, today's prompts and the home work.

**The job:** This academy is where you start a company whose work is done by AI Workers, and today you set up the place where all of it happens. In Part A you do Step 00: the four founder checks everyone needs (time for real people, accounts and a written budget, your venture, and your expert), and the seven toolkit tests that let experienced builders skip steps 1 to 6. In Part B you set up your workspace for good: your fork, GitHub Desktop, and Claude Code (or Codex) in its three roles, as your co-founder, your developer and your domain expert. You start `venture/`, the one folder your company grows in from step 1 to step 51, with the instructions your AI reads every session and the decision log you keep to the end. What you learn to check: nothing reaches your company's files until you have read its diff and committed it yourself.

**Main decisions in this class:** step 01, how your co-founder must work with you, in `venture/CLAUDE.md` (before the build).

**In class:** Part A: fork and clone, open the folder in Claude Code (or Codex) with least access, and the four founder checks (Step 00, instructions 1 to 3); the toolkit tests are taken at home, one at a time. Part B: step 01 instructions 1 to 5: install the tools, start the session, start `venture/`, write the brief for your founder bio, and meet your co-founder.

**At home:** Step 00 instruction 4; step 1 instructions 6 and 7, the practice questions and `NOTES.md`. Plan about 2 to 4 hours at home ([budget](semester-edition.md#your-home-work-budget)).

**Start now for later:** Find your domain expert (Step 00's fourth check) and ask them for an hour, ready for class 3 (step 4). If you can't find one, you can still go ahead: interview your AI as the expert and verify it against primary sources ([the four rules](one-person-unicorn.md#no-human-expert-yet-interview-ai-as-your-domain-expert)), and keep looking for a person to sign before customers rely on your rules. Real people need weeks of notice; see [Real people take time](#real-people-take-time-start-early).

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex). No model key is needed yet. **Free route:** Codex on ChatGPT's free plan, as the Quratulain Zero-Cost AI Workflow describes, with the same never-commit rule.

### Class 2: How AI Workers work, and code you can direct

**Academy:** [Step 2: How AI Workers Work](../step-02-how-ai-workers-work) and [Step 3: Code You Can Direct](../step-03-code-you-can-direct)

**Workspace:** [Class 2 workspace](classes/class-02.md): the reading, the plan for each meeting, today's prompts and the home work.

**The job:** Your company will sell work done by an AI Worker, so first you see one work, by hand. In Part A you build a tiny worker for your venture: given a bank line, it looks up the business's categories with a tool and suggests one. It has one model call, one tool and a loop that stops at a turn cap or a dollar cap, and every call is traced. You set the model key's spending limit before the first call, and the worker's test replays a recorded answer, so it needs no key. In Part B you learn the build method you will use in every technical step: you write the spec and the failure tests, the AI writes the code until they pass, and you review it. What you learn to check: the trace and the tests say what happened; the AI's summary doesn't.

**Main decisions in this class:** step 02, the worker's turn and dollar caps (before the build); step 03, the spec's edge cases: what counts as a match (before the build).

**In class:** Part A: step 02 instructions 1 to 4: start the session, set the key and its spending limit first, decide the caps, build the loop and run it once for real. Part B: step 03 instructions 1 to 3: read the code first, then write your spec and failure tests yourself, with your edge cases as your decision.

**At home:** Step 2 instructions 5 to 7; step 3 instructions 4 to 7, the practice questions and `NOTES.md`. Plan about 8 to 10 hours at home ([budget](semester-edition.md#your-home-work-budget)).

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex), plus a little model API credit in a workspace or project with a monthly spending limit (cents for this class). **Free route:** Codex on ChatGPT's free plan, and the worker on a free AI API that supports tool calling, through Cloudflare AI Gateway; write the provider's daily limit in `NOTES.md` in place of a spending limit.

### Class 3: Agent Skills and the cloud in an afternoon

**Academy:** [Step 4: Agent Skills](../step-04-agent-skills) and [Step 5: The Cloud in an Afternoon](../step-05-the-cloud-in-an-afternoon)

**Workspace:** [Class 3 workspace](classes/class-03.md): the reading, the plan for each meeting, today's prompts and the home work.

**The job:** Your expert's judgment is the most valuable thing your company owns, and today it lives in one person's head. A skill is the first place it goes on paper. In the first half you write two Agent Skills: one for founder work you will repeat, and one that captures how your expert decides something real, for Ledger Desk whether a transaction is a business expense or the owner's personal spending. Before you write it, you rehearse the conversation with your expert in a role-play. In the second half you meet the cloud once, on something small: a Worker, a Durable Object and a Neon table that each company can read only its own rows of. It is your first lesson in multi-tenancy, the rule that runs through the whole academy. What you learn to check: a skill is tested on real inputs, and a tenant wall is proved by a query that fails.

**Main decisions in this class:** step 04, what the expert skill covers, and when it should be picked (before the build); step 05, what the tenant wall must prove, and which query must fail (before the build).

**In class:** Step 04 instructions 1 to 3: start the session, write the founder skill, and plan the expert session (after the role-play); step 05 instructions 1 to 4: set the billing notification first, deploy the Worker and the Durable Object, add Neon with row-level security, with your decision on what the wall must prove written first.

**At home:** Step 4 instructions 4 to 7; step 5 instructions 5 to 8, the practice questions and `NOTES.md`. Plan about 6 to 8 hours at home, plus an hour with your expert ([budget](semester-edition.md#your-home-work-budget)).

**As an FDE:** Your expert interview is the rehearsal for a client's expert on every engagement: their method becomes rules *they* approve, never rules you invent. Notice which questions got you a rule in their words, and which got you an opinion.

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex). Cloudflare and Neon on their free plans. **Free route:** the same; nothing here needs a paid plan.

### Class 4: Measure an AI Worker

**Academy:** [Step 6: Measure an AI Worker](../step-06-measure-an-ai-worker)

**Workspace:** [Class 4 workspace](classes/class-04.md): the reading, the plan for each meeting, today's prompts and the home work.

**The job:** A worker you can't measure is a worker you can't sell, price or improve. Your price, your margin and your promise to customers all rest on two numbers: how often the worker is right, and what each job costs. So you write twenty cases with your expert, each with the answer an accountant would give, check the worker's answers with code first and a judge second, and run the same set on a cheaper model. Before you see the numbers you write down what "good enough" means, so the numbers can't talk you into it afterwards. The class ends the Founder's Toolkit with the first AI-free challenge and your first defence. What you learn to check: a score is only as good as its cases, and a judge is only as good as its agreement with your expert.

**Main decisions in this class:** step 06, what "good enough" means, and whether the cheaper model meets it (after the evidence).

**In class:** Step 06 instructions 1 to 3: start the session, write the golden set with your expert's answers (bring them), and build the eval; your "good enough" bar written down before the first run; the AI-free challenge; then the defence rehearsal in pairs.

**At home:** Step 6 instructions 4 to 7, the practice questions and `NOTES.md`. Plan about 2 to 4 hours at home, plus the defence ([budget](semester-edition.md#your-home-work-budget)).

**Submit after this class:** milestone 1, to step 6, through the submission form (in a class only; on your own you submit once, at the end).

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex), plus model API credit for two eval runs on two models (a dollar or two). **Free route:** run the eval on two free models through AI Gateway, and price the paid model you would use from its price page; say so in `eval-report.md`.

## Milestone 2: Idea

*You can:* Show, with real conversations, that a real problem exists, that your solution fits it, and that a price could leave a margin.

### Class 5: Choose your vertical and your founding pair

**Academy:** [Step 7: Choose Your Vertical](../step-07-choose-your-vertical) and [Step 8: The Founding Pair](../step-08-the-founding-pair)

**Workspace:** [Class 5 workspace](classes/class-05.md): the reading, the plan for each meeting, today's prompts and the home work.

**The job:** The Idea stage starts with the choice most founders make too fast: what, exactly, your company does, and for whom. "AI for accounting" is an industry; "keeping the books for independent retailers with one to three shops, closed by the fifth working day" is a body of work you can test, price and deliver. You hear the strongest case against your vertical before you score it, then choose your beachhead, whether you sell finished work or software, and your entry route under the PPP strategy. Then you set up the founding pair: who owns what, and the expert's judgment as twenty approved rules in your knowledge record, the KSoR, so no rule reaches your worker until the expert signs it. You can build Ledger Desk, or bring an idea you have already tested with real people from today. What you learn to check: every score has evidence, and every rule has the expert's approval.

**Main decisions in this class:** step 07, the vertical, the beachhead, work or software, and the entry route (after the evidence); step 08, who owns what, and how the pair settles a disagreement (before the build).

**In class:** Step 07 instructions 1 to 5: name the work, hear the case against it, score the eight tests with evidence, and choose the beachhead and the model, with your choice written in the decision log before you talk it through; step 08 instructions 1 and 2: draft who owns what, with your decision on how the pair settles a disagreement written first.

**At home:** Step 7 instructions 6 to 8; step 8 instructions 3 to 6, the practice questions and `NOTES.md`. Plan about 7 to 9 hours at home, plus two sessions with your partner or expert ([budget](semester-edition.md#your-home-work-budget)).

**Start now for later:** List about twenty people who fit your target profile and how you will reach each one, kept outside the repo, ready for class 7 (step 12's interviews). Real people need weeks of notice; see [Real people take time](#real-people-take-time-start-early).

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex). ksor is open source and runs on your machine. **Free route:** the same; nothing here needs a paid plan.

### Class 6: A problem you can test, and the market around it

**Academy:** [Step 9: A Problem You Can Test](../step-09-a-problem-you-can-test) and [Step 10: Market and Competitors](../step-10-market-and-competitors)

**Workspace:** [Class 6 workspace](classes/class-06.md): the reading, the plan for each meeting, today's prompts and the home work.

**The job:** A startup idea is a guess about someone else's problem. Today you write that guess so it can be proved wrong. "Small businesses hate bookkeeping" can't be tested; "owners of shops with one to three outlets spend six to ten hours a month on their books and find out about cash problems too late" can, and class 7 will. You write the first version yourself, sharpen it in rounds, and name the assumptions that would sink it, each with a kill criterion you set before you look. Then you look around: every problem worth solving already has someone solving it. You map the competitors, make the strongest case for each, size the market from public data, and work back from the company you want to the customers it needs. What you learn to check: every number has a source, and the evidence against is written with the same care as the evidence for.

**Main decisions in this class:** step 09, the problem hypothesis and its kill criteria (after the evidence); step 10, which competitor is the real threat, and whether the market can carry the company you want (after the evidence).

**In class:** Step 09 instructions 1 to 4: write the first version yourself, sharpen it in rounds, and find the riskiest assumptions and their kill criteria; step 10 instructions 1 to 3: map the competitors and argue their case.

**At home:** Step 9 instructions 5 to 7; step 10 instructions 4 to 8, the practice questions and `NOTES.md`. Plan about 7 to 9 hours at home ([budget](semester-edition.md#your-home-work-budget)).

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex). **Free route:** the same; nothing here needs a paid plan. A free AI's web research needs every source opened and checked by hand.

### Class 7: Plan discovery, then talk to real people

**Academy:** [Step 11: Plan Customer Discovery](../step-11-plan-customer-discovery) and [Step 12: Talk to Real People](../step-12-talk-to-real-people)

**Workspace:** [Class 7 workspace](classes/class-07.md): the reading, the plan for each meeting, today's prompts and the home work.

**The job:** This is the class that separates founders from people with ideas. "Would you use an AI bookkeeper?" gets a polite yes and tells you nothing; "tell me about the last time you closed a month" gets a story, and the story is the evidence. In the room you plan discovery: whom to talk to first, a guide you write by hand before the AI audits it for questions that lead, outreach, consent and an anonymized tracker. Then you rehearse an interview with a classmate playing a shop owner. The interviews themselves happen outside the room, over the following weeks, on the calendars of real people. Some will tell you the problem is real and painful; some will tell you they solved it years ago. Both are worth hearing. What you learn to check: the evidence against is written with the same care as the evidence for, and an invented interview fails the step outright.

**How many meetings:** Plan two meetings, at least. The first plans discovery and rehearses an interview. The second, after your first five interviews (one to three weeks later), runs the first synthesis together, with every student's evidence against read aloud. Interviews continue at home until ten.

**Main decisions in this class:** step 11, whom you talk to first, and why them (before the build); step 12, what ten interviews say: the problem as it really is (after the evidence).

**In class:** Meeting 1: step 11 instructions 1 to 4: start the session, write the target profile, write your guide by hand and let the AI audit it, then outreach, consent and the tracker, with your decision on whom you talk to first written before the AI sees it; the interview rehearsal (role-play). Meeting 2: step 12 instruction 4, the first synthesis after five interviews, in pairs.

**At home:** Step 11 instructions 5 and 6; step 12 instructions 1, 2, 3, 5, 6 and 7, the practice questions and `NOTES.md`. Plan about 14 to 16 hours at home, over two to six weeks of interviews ([budget](semester-edition.md#your-home-work-budget)).

**As an FDE:** Inside one client, discovery means two groups: the people who do the work and the people who own the result. As you plan your interviews, write one optional line in `NOTES.md` under **FDE lens**: if this were one client, who would be the sponsor, the daily users, the expert, and the person who signs off?

**Start now for later:** Ask the interviewees who cared most whether they would try a prototype later, ready for class 8 (step 14's five sessions). Real people need weeks of notice; see [Real people take time](#real-people-take-time-start-early).

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex). **Free route:** the same; interviews cost nothing but time.

### Class 8: Price it before you build, and the prototype as a prop

**Academy:** [Step 13: Price It Before You Build](../step-13-price-it-before-you-build) and [Step 14: The Prototype as a Prop](../step-14-the-prototype-as-a-prop)

**Workspace:** [Class 8 workspace](classes/class-08.md): the reading, the plan for each meeting, today's prompts and the home work.

**The job:** Most founders set a price after they build, and find out too late that each job costs more than they charge. You do it the other way round. With a small cost model, tests first, you work out what a closed month costs in model calls, runtime and the accountant's review minutes, set a first price from what your interviewees say they spend today, and find the line that decides the margin. Then you build a prototype, but only as a prop: the one interaction your solution depends on, built with your AI and nothing more. You rehearse a session with a classmate, then show it to five people from your target profile and write down what each one did, not what they said. What you learn to check: the price comes from interview evidence, the cost from the model's price page, and the prop's verdict from behaviour.

**Main decisions in this class:** step 13, the first price per result (after the evidence); step 14, the one core interaction the prop shows (before the build).

**In class:** Step 13 instructions 1 to 3: break the job down, write the spec and the tests yourself, then let the AI build the cost model; step 14 instructions 1 and 2: find the core interaction (your decision, written first) and start the prop, after the session rehearsal (role-play).

**At home:** Step 13 instructions 4 to 6; step 14 instructions 3 to 6, the practice questions and `NOTES.md`. Plan about 8 to 10 hours at home, plus five prototype sessions ([budget](semester-edition.md#your-home-work-budget)).

**As an FDE:** The business-value sheet is the business case an FDE agrees with a client's sponsor before building. Mark which numbers a client would have to give you, and which you could only measure in a pilot.

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex), plus a few cents of model credit to time one real job for the cost model. **Free route:** price the paid model you would use from its price page and say so; the prop can run on a free model.

### Class 9: The Idea gate

**Academy:** [Step 15: The Idea Gate](../step-15-the-idea-gate)

**Workspace:** [Class 9 workspace](classes/class-09.md): the reading, the plan for each meeting, today's prompts and the home work.

**The job:** This is the end of the Idea stage, and its exit test. You put your evidence through four gates: the problem is real and specific; your solution fits the problem you found, not the one you assumed; you have enough signal to build; and a first price could leave a margin. Then you decide. If the owners you met close their books happily with their bank's free tool, the honest answer is "pivot" or "park", and saying so with evidence passes. The academy grades the quality of your evidence and the honesty of your decision, never whether the idea worked. The class ends with the AI-free challenge and your second defence. What you learn to check: every claim in the gate links to an interview, a session or a number you can show.

**Main decisions in this class:** step 15, proceed, pivot, start as a service first, or park (after the evidence).

**In class:** Step 15 instructions 1 to 4: put the evidence through the gates, argue it both ways, and decide, with your decision written before your co-founder argues against it; the AI-free challenge; the defence rehearsal in pairs (the stage-gate format).

**At home:** Step 15 instructions 5 to 8, the practice questions and `NOTES.md`. Plan about 2 to 4 hours at home, plus the defence ([budget](semester-edition.md#your-home-work-budget)).

**As an FDE:** At the Idea gate a founder decides proceed, pivot or park; on an engagement the same evidence becomes a go or no-go with the client's sponsor. Ask yourself whether your memo would convince a sponsor who was not in the interviews.

**Submit after this class:** milestone 2, to step 15, through the submission form (in a class only; on your own you submit once, at the end).

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex), plus the other company's AI for the second opinion (either one's free plan is enough). **Free route:** the same.

## Milestone 3: Build the MVP

*You can:* Choose a foundation with numbers, and build a durable, signed-in, multi-tenant, security-reviewed worker, reachable as an MCP connector and an MCP App inside Claude and ChatGPT, from your own spec and tests.

### Class 10: Choose the foundation and draw the first slice

**Academy:** [Step 16: Choose the Foundation](../step-16-choose-the-foundation) and [Step 17: Architecture, Scope and CLAUDE.md](../step-17-architecture-scope-and-claude-md)

**Workspace:** [Class 10 workspace](classes/class-10.md): the reading, the plan for each meeting, today's prompts and the home work.

**The job:** The MVP stage starts with two decisions you will live with for years. First, what your AI Workers run on: rent a complete hosted harness, or run the open stack (Pi Durable in Cloudflare Durable Objects, with Workflows and Neon), cheaper per job and open to any model but more of it yours to run. You build one small worker twice, crash it, price the same job on the hosted option, and write a memo whose numbers decide, not the book. Second, what the product is: the first complete slice, for Ledger Desk one month of books kept and closed for one small shop, end to end. Before your AI writes a line, you sketch the candidates and the architecture yourself, then write the scope, the spec and its failure cases. What you learn to check: decisions live in files every session reads, not in a long chat.

**Main decisions in this class:** step 16, rent a hosted harness or build on the open stack (after the evidence); step 17, the first complete slice, and five things the MVP won't do (before the build).

**In class:** Step 16 instructions 1 to 4: set up once, write the spec and tests yourself, build it twice and crash it; step 17 instructions 1 to 3: three slice candidates and the architecture sketched by you before the AI completes them, with your slice decision written first.

**At home:** Step 16 instructions 5 to 9; step 17 instructions 4 to 8, the practice questions and `NOTES.md`. Plan about 12 to 14 hours at home ([budget](semester-edition.md#your-home-work-budget)).

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex), plus model API credit for the two comparison workers (a few dollars). Cloudflare and Neon on their free plans. **Free route:** build both workers on a free model through AI Gateway, and price the hosted harness from its price page; say so in the memo.

### Class 11: Build the durable worker

**Academy:** [Step 18: Build the Durable Worker](../step-18-build-the-durable-worker)

**Workspace:** [Class 11 workspace](classes/class-11.md): the reading, the plan for each meeting, today's prompts and the home work.

**The job:** Now you build your product's AI Worker, Part IV's way. For Ledger Desk it categorizes a shop's transactions, asks the owner about the unclear ones, and prepares the entries for the accountant's approval; the owner can also just say "paid 4,250 to Metro Flour today" with a photo of the receipt, and the worker records it. It runs on Pi Durable, one Durable Object per conversation, so each conversation keeps its own state and survives a crash, and every action goes through one governed door. Before the build you decide which actions wait for a person. Then come the hard tests: a crash right after posting an entry must never post it twice. What you learn to check: a worker is proved by the tests that break it, and by the fifty-job cost report, not by a demo that went well.

**Main decisions in this class:** step 18, which actions wait for a person's approval (before the build).

**In class:** Part A: step 18 instructions 1 and 2: start the session, your approval decision written first, then the tests first, from your spec. Part B: instructions 3 and 4: build in steps, and build the approval.

**At home:** Step 18 instructions 5 to 8, the practice questions and `NOTES.md`. Plan about 14 to 16 hours at home ([budget](semester-edition.md#your-home-work-budget)).

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex), plus model API credit for the fifty-job run (a few dollars). R2 and Durable Objects on Cloudflare's free allowance. **Free route:** run the fifty jobs on a free model through AI Gateway, and price the paid model from its price page; tests run from recorded answers either way.

### Class 12: Workflows execute, and the customer door

**Academy:** [Step 19: Workers Delegate, Workflows Execute](../step-19-workers-delegate-workflows-execute) and [Step 20: The Customer Door](../step-20-the-customer-door)

**Workspace:** [Class 12 workspace](classes/class-12.md): the reading, the plan for each meeting, today's prompts and the home work.

**The job:** Your customer's work is more than a conversation: it is a business process with fixed steps that must run in order, survive restarts and happen once. For Ledger Desk, a schedule starts each shop's close on the first working day; the Workflow reconciles, posts what matches, waits for the owner and the accountant, and delivers the reports, and if anything restarts halfway, nothing happens twice. In Part B you open the customer door: many companies on one platform, each with its own people and roles, and the company always taken from the signed-in person, never from the model or anything typed. Then the owner can run the books from WhatsApp. What you learn to check: act as another company and try to reach this one's work, and a restart halfway must not repeat a step.

**Main decisions in this class:** step 19, which mechanism runs each job: Workflow, Durable Object, Queue or schedule (before the build); step 20, the roles, and what each may do (before the build).

**In class:** Part A: step 19 instructions 1 to 3: start the session, your decision on which mechanism runs each job written first, then tests for the handoff. Part B: step 20 instructions 1 to 3: tests first, then Better Auth with your roles decision written first.

**At home:** Step 19 instructions 4 to 7; step 20 instructions 4 to 8, the practice questions and `NOTES.md`. Plan about 20 to 22 hours at home ([budget](semester-edition.md#your-home-work-budget)).

**Start now for later:** Approach two or three companies for the pilot, and agree dates and who signs off, ready for class 16 (step 26). Real people need weeks of notice; see [Real people take time](#real-people-take-time-start-early).

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex). Workflows, Queues and Cron Triggers on Cloudflare's free plan; WhatsApp's free Cloud API test number. **Free route:** the same, with a free model through AI Gateway.

### Class 13: Your product as an MCP connector

**Academy:** [Step 21: Your Product as an MCP Connector](../step-21-your-product-as-an-mcp-connector)

**Workspace:** [Class 13 workspace](classes/class-13.md): the reading, the plan for each meeting, today's prompts and the home work.

**The job:** Your customers already work inside AI apps such as Claude and ChatGPT, so today your product meets them there. A shop owner, in their own Claude, asks "what's still open for October's close?" and Ledger Desk answers from their books, and only theirs; their accountant approves the month in ChatGPT. You design the tools on paper first, because to the model a tool is its description: when to use it, what it needs, what went wrong and what to do next, and whether it changes anything. Then you build a stateless remote MCP server, signed in with OAuth through Better Auth so every call carries the person and the company, test it in three clients and measure how often the model picks the right tool. What you learn to check: the eval, not one lucky chat, says whether the tools are chosen right.

**Main decisions in this class:** step 21, the tools, their names, and which are destructive (before the build).

**In class:** Step 21 instructions 1 to 4: start the session, design the tools on paper (your decision, written first), tests first, then build the server.

**At home:** Step 21 instructions 5 to 8, the practice questions and `NOTES.md`. Plan about 10 to 12 hours at home ([budget](semester-edition.md#your-home-work-budget)).

**As an FDE:** The connector is how your work reaches a client's staff inside the AI apps they already use, signed in as themselves, with the client's own roles. Watch for anything that would need a client's administrator to approve it.

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex), plus a Claude plan and a ChatGPT plan that can add a custom connector (check each plan's current terms), and a little model credit for the eval. **Free route:** test in whichever client your free plan lets you add a connector to, run the tool-selection eval on a free model, and write which client you couldn't test in `NOTES.md`.

### Class 14: Your first MCP App, and long work in the chat

**Academy:** [Step 22: Your First MCP App: Approve in the Chat](../step-22-your-first-mcp-app) and [Step 23: Long Work in the Chat: Tasks, Events and Confirmations](../step-23-long-work-in-the-chat)

**Workspace:** [Class 14 workspace](classes/class-14.md): the reading, the plan for each meeting, today's prompts and the home work.

**The job:** Your connector can answer in words; now it gets a screen. MCP Apps let a tool return its own interactive screen, which Claude and ChatGPT render in the conversation through one standard API. You build the one screen your first users will touch most, the review screen, where the owner accepts or corrects the worker's suggestions and the accountant approves the month, without leaving their AI app. In Part B, real work gets longer than a chat reply: "start October's close" returns a task handle at once, an event later says six questions are waiting, and "approve the close" asks "Approve October for this shop? This locks the month." before it acts. What you learn to check: hiding a tool doesn't protect it, so every click and every confirmation is checked on your server as the signed-in person.

**Main decisions in this class:** step 22, what the review screen shows and what a click may do (before the build); step 23, which actions need a confirmation before they run (before the build).

**In class:** Part A: step 22 instructions 1 to 3: start the session, design the screen (your decision on what it shows and what a click may do, written first), tests first. Part B: step 23 instructions 1 to 3: list the long work, the moments and the confirmations (your decision, written first), then tests first.

**At home:** Step 22 instructions 4 to 7; step 23 instructions 4 to 7, the practice questions and `NOTES.md`. Plan about 17 to 19 hours at home ([budget](semester-edition.md#your-home-work-budget)).

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex), plus the Claude and ChatGPT plans that render MCP Apps (check each one's current support; Tasks, Events and elicitation are still rolling out in some clients). **Free route:** test in the client your free plan allows, use the text answer and the two-call fallback where it shows no screen, and say so in `NOTES.md`.

### Class 15: A security review before any user

**Academy:** [Step 24: Security Review Before Any User](../step-24-security-review-before-any-user)

**Workspace:** [Class 15 workspace](classes/class-15.md): the reading, the plan for each meeting, today's prompts and the home work.

**The job:** No real user touches your product until it has had a security review. Ledger Desk will hold small businesses' bank lines and the owners' answers about them: a supplier's invoice with a hidden line must not move anything, and a shop's books must never show up in another shop's answer, a log or a model provider's training data. You write the threat model, let your AI make the first pass and run an automated attack, then review the risky parts yourself, because an AI scan finds many problems and can't take responsibility for the ones it missed. Every finding is fixed with a test or accepted in writing, and a person reviews sign-in, secrets and data handling. The class ends the build milestone with the AI-free challenge and Defence 3. What you learn to check: a fix is a test that failed before it and passes after.

**Main decisions in this class:** step 24, which risks you fix now and which you accept in writing (after the evidence).

**In class:** Step 24 instructions 1 to 5: start the session, the threat model, your AI's first pass, the automated attack run, and your own pass; the AI-free challenge; the defence rehearsal in pairs.

**At home:** Step 24 instructions 6 to 11, the practice questions and `NOTES.md`. Plan about 6 to 8 hours at home, plus the defence ([budget](semester-edition.md#your-home-work-budget)).

**As an FDE:** A client's security team will ask exactly the questions your security review answers. Read `venture/docs/security-review.md` and `privacy-notice.md` as the documents you would hand them, and check they say where data lives and who can reach it.

**Submit after this class:** milestone 3, to step 24, through the submission form (in a class only; on your own you submit once, at the end).

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex), plus a little model credit for the attack run (cap it). **Free route:** run the attack run on a free model with the same cap, and say so in the review.

## Milestone 4: First users

*You can:* Run a pilot with real users and read its numbers honestly.

### Class 16: Measure before launch, then first users

**Academy:** [Step 25: Measure Before Launch](../step-25-measure-before-launch) and [Step 26: First Users](../step-26-first-users)

**Workspace:** [Class 16 workspace](classes/class-16.md): the reading, the plan for each meeting, today's prompts and the home work.

**The job:** Before your first user arrives, you decide what success would look like, so you can't fool yourself afterwards. For Ledger Desk, "activated" might mean a shop's first month closed and signed, and a false positive is twenty sign-ups that never connect a bank feed. You write the targets, add usage rows with one correlation ID per job, and ready the Sean Ellis survey. Then real customers use your product. You deploy to production on your own accounts and run a pilot with at least two shops, so the walls between tenants are tested for real, each with a named sponsor and a contract of success. You rehearse that contract conversation in class, then hold it for real. The pilot runs for weeks, at home: you read each week's feedback before your AI does, and log each iteration cycle. What you learn to check: the targets are committed before the first user's numbers exist.

**How many meetings:** Plan two meetings, at least. The first covers step 25 and step 26 up to the contract of success, rehearsed in the room and then agreed with each sponsor. The second, after your first two or three iteration cycles (two to four weeks later), reads the weekly reports together, checks both pilot companies against your step 25 targets, and plans the remaining cycles. The pilot itself runs at home, three to eight weeks in all.

**Main decisions in this class:** step 25, the targets that would show real fit, and what a false positive looks like (before the build); step 26, each pilot's contract of success (before the build).

**In class:** Step 25 instructions 1 to 3: start the session, write the targets and the false positives (your decision, committed before any user arrives), then usage rows and correlation IDs; step 26 instructions 1 to 3: deploy to production, and the contract of success, after the sponsor rehearsal (role-play).

**At home:** Step 25 instructions 4 to 7; step 26 instructions 4, 6 and 7, the practice questions and `NOTES.md`. Plan about 15 to 17 hours at home, over a pilot of three to eight weeks ([budget](semester-edition.md#your-home-work-budget)).

**As an FDE:** The pilot *is* the engagement. The contract of success you agree here (what result, by when, measured how, signed off by whom) is the contract an FDE agrees with a client's sponsor. Your adoption plan is the onboarding for the client's own staff.

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex), plus model credit for real pilot traffic under your spending limit, and probably a domain; a paid Cloudflare Workers plan may be needed from here or at launch ([docs/costs.md](costs.md)). **Free route:** keep model calls on a free AI API through AI Gateway while the pilot is small, and write the provider's limit and what you'll pay when you outgrow it in `NOTES.md`.

### Class 17: The PMF verdict

**Academy:** [Step 27: The PMF Verdict](../step-27-the-pmf-verdict)

**Workspace:** [Class 17 workspace](classes/class-17.md): the reading, the plan for each meeting, today's prompts and the home work.

**The job:** This is the MVP stage's exit test. After at least three iteration cycles, you put your pilot's numbers against the targets you set before any user arrived. If both pilot shops closed two months on time, one is paying and one referred a neighbour, you have signals; if one stopped answering after the first month, that is a signal too, and the honest verdict may be "adjust and run more cycles". Your co-founder makes the strongest case against your traction, a second AI reviews it, and you decide. Every one of the four verdicts can pass, argued from evidence. The class ends with the AI-free challenge and Defence 4. What you learn to check: every number is reported with its sample size, against a target that didn't move.

**Main decisions in this class:** step 27, launch, adjust and run more cycles, pivot, or go back (after the evidence).

**In class:** Step 27 instructions 1 to 4: gather the numbers, hear the case against, and decide, with your verdict written before your co-founder argues; the AI-free challenge; the defence rehearsal in pairs (the stage-gate format).

**At home:** Step 27 instructions 5 to 8, the practice questions and `NOTES.md`. Plan about 2 to 4 hours at home, plus the defence ([budget](semester-edition.md#your-home-work-budget)).

**Submit after this class:** milestone 4, to step 27, through the submission form (in a class only; on your own you submit once, at the end).

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex), plus the other company's AI for the second opinion (a free plan is enough). **Free route:** the same.

## Milestone 5: Hardened for many customers

*You can:* Pay down the debt, run many workers for many companies inside their rules, search by meaning, prove the connector works in every client, and hold production load.

### Class 18: Pay down the debt, and the worker platform

**Academy:** [Step 28: Pay Down the Debt](../step-28-pay-down-the-debt) and [Step 29: The Worker Platform](../step-29-the-worker-platform)

**Workspace:** [Class 18 workspace](classes/class-18.md): the reading, the plan for each meeting, today's prompts and the home work.

**The job:** The Launch stage begins by paying for the speed of the MVP. The close that worked for two shops may scan every transaction, hide an error behind a retry, and have no test for a shop with two bank accounts; at fifty shops each becomes an incident. Your AI audits the product, you triage and sequence the fixes, and you do the first sprint with tests. Then you build the platform above the worker: a control plane for many workers and many companies, a model router that sends a coffee purchase to an economy model but keeps a bank account number on a model your data terms allow, role contracts in code, a public API, and an open-weight model on trial. Before any of it, you write the routing policy yourself. What you learn to check: a model is chosen by cost per successful job, and a route that could send data where it may not go is a failing test.

**How many meetings:** Plan two meetings. The first covers step 28 and ends with the debt plan and its first sprint started. The second, after the sprint, starts the platform with the routing policy written in the room.

**Main decisions in this class:** step 28, what to fix now, in parallel, and which debt to accept (after the evidence); step 29, the routing policy: which model may do each activity and data class (before the build).

**In class:** Meeting 1: step 28 instructions 1 to 3: start the session, the audit, triage and sequence (your decision on what to fix now, after the audit is in). Meeting 2: step 29 instructions 1 to 3: start the session, write the routing policy yourself (your decision, written first), then tests first.

**At home:** Step 28 instructions 4 to 7; step 29 instructions 4 to 9, the practice questions and `NOTES.md`. Plan about 20 to 22 hours at home ([budget](semester-edition.md#your-home-work-budget)).

**Start now for later:** Find a referral partner or association for your channel, and make first contact, ready for class 24 (step 41). Real people need weeks of notice; see [Real people take time](#real-people-take-time-start-early).

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex), plus model credit for the router's trial runs and the open-weight model (a few dollars). **Free route:** run the trial on free models through AI Gateway, including an open-weight one, and price paid ones from their price pages.

### Class 19: Tenant walls, deletion, personal data, and search by meaning

**Academy:** [Step 30: Tenant Walls and Deletion](../step-30-tenant-walls-and-deletion), [Step 31: Keep Personal Data in Its Place](../step-31-keep-personal-data-in-its-place) and [Step 32: Search by Meaning: Answers That Cite or Abstain](../step-32-search-by-meaning)

**Workspace:** [Class 19 workspace](classes/class-19.md): the reading, the plan for each meeting, today's prompts and the home work.

**The job:** Your platform now holds many companies' data in many stores: Postgres, Durable Objects, Workflows, receipts in R2, logs, AI Gateway's logs and the messaging platform. A shop that leaves asks you to delete its data, and you must be able to say what you deleted, from where, and show it, and say plainly what stays. You list every store, prove the wall in each with a suite every later step keeps passing, and build deletion with proof. Next you stop personal data reaching the places that don't need it: the model provider, logs, traces and eval sets. An open-weight privacy filter finds it, you measure the filter on your own field's text before you trust it, and you decide what each flow does with what it finds. Then customers' questions get answers from their own documents: "can I put my phone bill through the business?" is answered from that shop's policy, with the line quoted; when the policy is silent, the search says so and asks the accountant. You set the threshold for abstaining before you see the scores. What you learn to check: a search is measured by its question set, a wall by a test that tries to climb it, and a privacy filter by its recall on your own text, never by its promise.

**How many meetings:** Plan two meetings. The first covers step 30 and ends with the cross-tenant suite started. The second covers step 31 up to your actions for each personal data flow, written in the room, and starts step 32 with the question set and your abstain threshold written first.

**Main decisions in this class:** step 30, what deletion removes, and where the guarantee stops (before the build); step 31, what each personal data flow does with what it finds, and the recall each flow needs (before the build); step 32, when the search abstains instead of answering (before the build).

**In class:** Step 30 instructions 1 to 3: start the session, list every store, and the cross-tenant suite, with your decision on what deletion removes and where the guarantee stops written first; step 31 instructions 1 and 2: list every flow and choose each one's action yourself; step 32 instructions 1 to 3: write the question set first, your abstain threshold written first, then tests first.

**At home:** Step 30 instructions 4 to 7; step 31 instructions 3 to 8; step 32 instructions 4 to 7, the practice questions and `NOTES.md`. Plan about 28 to 30 hours at home ([budget](semester-edition.md#your-home-work-budget)).

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex). Workers AI embeddings (`bge-m3`) fit the daily free allowance for the build. The privacy filter runs in a Cloudflare Container, which needs the Workers Paid plan. **Free route:** run the filter on your own computer for the evaluation and tests, and write down that production needs the paid plan.

### Class 20: Compliance as product work, and every client, every release

**Academy:** [Step 33: Security and Compliance as Product Work](../step-33-security-and-compliance-as-product) and [Step 34: Every Client, Every Release: Connector Evals and Cross-Client Tests](../step-34-every-client-every-release)

**Workspace:** [Class 20 workspace](classes/class-20.md): the reading, the plan for each meeting, today's prompts and the home work.

**The job:** Your next customers will send a security questionnaire before they sign. An accounting practice that resells Ledger Desk asks who can see its clients' books, where the data is stored, which AI providers see it, how long you keep it, and how you'd know if someone looked. You rehearse that conversation with a classmate playing the practice's partner, then build the answers into the product: a framework review, three controls, and documents kept in the repo and updated with each release. Then you face a different risk: your product lives inside other companies' AI apps, which change without asking you. You turn your tool-selection eval into an automated connector eval, write a client matrix, and put a release gate in CI. What you learn to check: an AI can map your code to a framework, but only a qualified person can say you comply.

**Main decisions in this class:** step 33, which framework your buyers expect, and the three controls you build first (before the build); step 34, what blocks a release (before the build).

**In class:** Step 33 instructions 1 and 2: start the session, then choose the framework and map to it (your decision on the framework and the first three controls, written after the buyer role-play); step 34 instructions 1 to 3: write the client matrix and the eval set, with your decision on what blocks a release written first.

**At home:** Step 33 instructions 3 to 7; step 34 instructions 4 to 8, the practice questions and `NOTES.md`. Plan about 15 to 17 hours at home ([budget](semester-edition.md#your-home-work-budget)).

**As an FDE:** The role-play partner is the reviewer an FDE meets on every regulated engagement: a client's compliance or IT lead. The controls you build first are the ones that unblock a client's procurement.

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex), plus model credit for connector eval runs through the Claude API (cents to a few dollars a run; estimate first). **Free route:** run the eval on a free model through AI Gateway between releases, and run it through the Claude API under a small spending limit before a release you announce; say so in the client matrix.

### Class 21: Production ready

**Academy:** [Step 35: Production Ready](../step-35-production-ready)

**Workspace:** [Class 21 workspace](classes/class-21.md): the reading, the plan for each meeting, today's prompts and the home work.

**The job:** The Launch stage's exit test includes a product that can handle production workloads. On the first working day of the month every shop's close starts at once; if Ledger Desk can't handle ten times today's shops on that morning, or can't tell you within minutes that closes are stuck, it isn't ready for growth. You decide the service levels you promise before you measure, load-test at ten times the pilot with the cost estimated and capped first, alert on what customers would feel, restore a backup and check it, and run an incident drill from a runbook. The class ends the hardening milestone with the AI-free challenge and Defence 5. What you learn to check: a backup you haven't restored isn't a backup.

**Main decisions in this class:** step 35, the service levels you promise, and what pages you (before the build).

**In class:** Step 35 instructions 1 to 3: start the session, the load test (estimated and capped first), and traces, service levels and alerts, with your service levels written first; the AI-free challenge; the defence rehearsal in pairs.

**At home:** Step 35 instructions 4 to 7, the practice questions and `NOTES.md`. Plan about 6 to 8 hours at home, plus the defence ([budget](semester-edition.md#your-home-work-budget)).

**As an FDE:** Your runbook and service levels are what a client's operations team takes over at handover. Check that someone who has never met you could follow them.

**Submit after this class:** milestone 5, to step 35, through the submission form (in a class only; on your own you submit once, at the end).

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex), plus model credit for the load test, estimated and capped first. **Free route:** load-test with recorded model answers for the model step, and say which part of the load you couldn't test for free.

## Milestone 6: A business that grows

*You can:* Know your numbers, get paid, put generative UI, skills and a plugin inside Claude and ChatGPT, acquire customers through one channel, and run the company's routine without you.

### Class 22: Know your numbers, and get paid

**Academy:** [Step 36: Know Your Numbers](../step-36-know-your-numbers) and [Step 37: Get Paid](../step-37-get-paid)

**Workspace:** [Class 22 workspace](classes/class-22.md): the reading, the plan for each meeting, today's prompts and the home work.

**The job:** The Launch stage asks whether your growth is repeatable with unit economics you know and can defend. For each shop, last month's fee minus the model calls, runtime and accountant review its close took: if review is two-thirds of the cost, the next step to a better margin isn't a cheaper model, it's a worker that needs less review. You build the statement from real usage rows, check it against the bills, and work out what winning a customer costs and earns. Then a company becomes a business: customers pay. You rehearse a pricing conversation with a classmate playing an owner who pushes back, then put the price live in Stripe test mode, charging only for accepted results, with every call checking on your server that the company has paid. What you learn to check: the statement reconciles to the bills, and no payment ever happens inside a chat screen.

**Main decisions in this class:** step 36, the price floor, and the line you attack first (after the evidence); step 37, the plan: by seat, organization, subscription or use (before the build).

**In class:** Step 36 instructions 1 to 3: start the session, the statement, and check it against the bills; step 37 instructions 1 and 2: start the session and choose the plan (your decision, written after the pricing role-play and before your co-founder argues).

**At home:** Step 36 instructions 4 to 6; step 37 instructions 3 to 7, the practice questions and `NOTES.md`. Plan about 15 to 17 hours at home ([budget](semester-edition.md#your-home-work-budget)).

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex). Stripe in test mode is free (or your country's processor's official sandbox). **Free route:** the same.

### Class 23: Generative UI, and Skills over MCP

**Academy:** [Step 38: Generative UI: The Screen Your Customer Asks For](../step-38-generative-ui) and [Step 39: Skills over MCP](../step-39-skills-over-mcp)

**Workspace:** [Class 23 workspace](classes/class-23.md): the reading, the plan for each meeting, today's prompts and the home work.

**The job:** In class 14 you built one screen for one moment. Now customers ask for things you never designed a screen for: "how are my closes going?" shows a status board with one row per shop; "why is the Elm Street shop behind?" turns it into that shop's open questions. That is generative UI: the model chooses and fills the screen from parts you approved, and fetches data only by a query from your fixed list. You choose the parts from real requests in your pilot records, before the AI proposes any. In Part B your product ships skills to customers: a shared skill for how your firm does the work, and per-company skills for each shop's own rules ("fuel is always the van, never personal"), served only to that shop. What you learn to check: the model chooses the screen, never the data it may see.

**Main decisions in this class:** step 38, the approved screen parts, chosen from real requests (before the build); step 39, what is a shared skill and what is per company (before the build).

**In class:** Part A: step 38 instructions 1 to 3: start the session, choose the parts from real requests (your decision, written first), tests first. Part B: step 39 instructions 1 to 3: decide what to serve as shared and per-company skills (your decision, written first), tests first.

**At home:** Step 38 instructions 4 to 8; step 39 instructions 4 to 7, the practice questions and `NOTES.md`. Plan about 19 to 21 hours at home ([budget](semester-edition.md#your-home-work-budget)).

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex), plus a little model credit for the intent eval. **Free route:** run the intent eval on a free model, test screens in the client your free plan allows, and note where Skills over MCP isn't available to you.

### Class 24: Plugins and the directories, and a repeatable channel

**Academy:** [Step 40: Plugins and the Directories](../step-40-plugins-and-the-directories) and [Step 41: A Repeatable Channel](../step-41-a-repeatable-channel)

**Workspace:** [Class 24 workspace](classes/class-24.md): the reading, the plan for each meeting, today's prompts and the home work.

**The job:** Customers find tools for their AI apps in the apps' own directories. An accountant searching for "month-end close" finds Ledger Desk, adds it, signs in and is asked to pay before their first close: the door is free, the work is paid for on your server. You prepare four related but different deliverables, a plugin, a Claude connector listing, a ChatGPT app submission and direct install by URL, and take one customer through end to end. Then the Launch stage asks for growth that comes through a channel. You rehearse a first sales conversation with a classmate, choose one channel from what your interviews and pilot told you, and run it as experiments over the following weeks, with your AI running the outreach on a schedule. What you learn to check: one channel, measured, before five channels at once.

**How many meetings:** Plan two meetings, at least. The first covers step 40 and starts step 41: your channel decision written in the room and the first experiment launched. The second, after two or three weeks of experiments, reads your funnel and the cost of acquiring a customer together and decides what to run next. The experiments finish at home, four to six weeks in all.

**Main decisions in this class:** step 40, which directories you submit to, and what stays free (before the build); step 41, the one channel (before the build).

**In class:** Step 40 instructions 1 and 2: start the session, which directories and what stays free (your decision, written first), and build the plugin; step 41 instructions 1 to 3: choose the channel (your decision, written after the sales role-play) and plan three experiments.

**At home:** Step 40 instructions 3 to 7; step 41 instructions 4, 6 and 7, the practice questions and `NOTES.md`. Plan about 12 to 14 hours at home, over four to six weeks of channel experiments ([budget](semester-edition.md#your-home-work-budget)).

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex), plus the AI apps that install plugins and accept submissions (check each one's current terms). **Free route:** build the plugin and the packages, submit where your free plan allows, and say which submission waits for a paid plan.

### Class 25: The founder operating system, and the Launch gate

**Academy:** [Step 42: The Founder Operating System](../step-42-the-founder-operating-system)

**Workspace:** [Class 25 workspace](classes/class-25.md): the reading, the plan for each meeting, today's prompts and the home work.

**The job:** The last part of the Launch exit test is the hardest for founders: operations that run without you. Every Monday at eight, without you lifting a finger, the founders get a one-page brief: shops closed on time, open exceptions, cost per close, new customers from the channel, and the one number that moved most. Bugs arrive already sorted, and no feature reaches your AI without a spec. You audit your own time, decide what to automate, delegate and keep, and build the cadence, the spec template, the triage tree and the brief. Then you defend the Launch gate with evidence. This is where the one-person unicorn starts to become real. The class ends with the AI-free challenge and Defence 6. What you learn to check: the brief runs when you don't.

**Main decisions in this class:** step 42, what you automate, what you delegate, and what only a founder does (after the evidence).

**In class:** Step 42 instructions 1 to 3: start the session, audit your time, then the cadence, the spec template and triage; the AI-free challenge; the defence rehearsal in pairs (the stage-gate format).

**At home:** Step 42 instructions 4 to 7, the practice questions and `NOTES.md`. Plan about 4 to 6 hours at home, plus the defence ([budget](semester-edition.md#your-home-work-budget)).

**Start now for later:** Plan the week away with your pilot customers: dates, and who answers while you are away, ready for class 28 (step 46). Real people need weeks of notice; see [Real people take time](#real-people-take-time-start-early).

**Submit after this class:** milestone 6, to step 42, through the submission form (in a class only; on your own you submit once, at the end).

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex). **Free route:** the same; the brief can run on Cron Triggers with a free model.

## Milestone 7: Scale

*You can:* Make the worker better and cheaper every month, defend your moat, hand off operations, and tell the company's story.

### Class 26: The worker that learns

**Academy:** [Step 43: The Worker That Learns](../step-43-the-worker-that-learns) and [Step 44: Releases and Typed Tools](../step-44-releases-and-typed-tools)

**Workspace:** [Class 26 workspace](classes/class-26.md): the reading, the plan for each meeting, today's prompts and the home work.

**The job:** The Scale stage begins with a worker that gets better every month without you rewriting it. After six months, Ledger Desk has seen hundreds of closes: dreaming notices that one supplier's invoices always arrive split in two, and each such pattern becomes a candidate lesson, tested on held-out closes before any worker uses it. A lesson from one shop never reaches another. Before Claude builds anything, you write what a lesson must pass. In Part B, a lesson that passed the gate still isn't trusted by every job: it ships as a release, tried first on one assignment in ten, with one command to roll back. And when the worker asks a model to read the same bank statement format a thousand times a month, you turn that job into plain code that costs nothing per call. What you learn to check: refusing a bad lesson is the gate working.

**Main decisions in this class:** step 43, what a lesson must pass before any worker uses it (before the build); step 44, which repeated job becomes a typed tool, and the learning budget (before the build).

**In class:** Part A: step 43 instructions 1 to 3: start the session, write the rules first (your decision on what a lesson must pass), tests first. Part B: step 44 instructions 1 and 2: start the session and tests first, with your decision on the typed tool and the learning budget written first.

**At home:** Step 43 instructions 4 to 7; step 44 instructions 3 to 7, the practice questions and `NOTES.md`. Plan about 19 to 21 hours at home ([budget](semester-edition.md#your-home-work-budget)).

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex), plus model credit for dreaming and the gate (run dreams weekly, never daily, on the cheapest model that qualifies). **Free route:** run dreaming and the gate on free models, and say so in the learning report.

### Class 27: Your moat

**Academy:** [Step 45: Your Moat](../step-45-your-moat)

**Workspace:** [Class 27 workspace](classes/class-27.md): the reading, the plan for each meeting, today's prompts and the home work.

**The job:** If a well-funded rival copied your product today, would your users stay? A generic AI bookkeeper can categorize a coffee. Ledger Desk knows that a supplier's credit note in one format reverses last month's invoice, and that one bank's feed duplicates refunds. Two hundred such cases, each from a real close, are what a copycat doesn't have. You build the edge-case suite with your expert, put their knowledge into the product, add one deep integration and your first external adapter behind the governed door, check whether growth compounds, and rehearse what happens if an incumbent platform cuts you off. Then you write where your moat really is, from the evidence, and the triggers that would make you pivot. What you learn to check: anything in a feature list is not a moat.

**Main decisions in this class:** step 45, where your moat really is, and your pivot triggers (after the evidence).

**In class:** Step 45 instructions 1 to 4: start the session, the edge-case suite (bring your expert's cases), knowledge in the product and signals, and integrations.

**At home:** Step 45 instructions 5 to 8, the practice questions and `NOTES.md`. Plan about 12 to 14 hours at home ([budget](semester-edition.md#your-home-work-budget)).

**As an FDE:** Your vendor adapter is the FDE's daily work: inside a client's existing systems, with the client's own credentials, keeping their data in their accounts. Note what a client would have to grant you, and what you would refuse to copy.

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex), plus a vendor's sandbox account for the adapter (free for developers at QuickBooks and Xero; check current terms). **Free route:** the same.

### Class 28: The company runs on workers, and enterprise ready

**Academy:** [Step 46: The Company Runs on Workers](../step-46-the-company-runs-on-workers) and [Step 47: Enterprise Ready](../step-47-enterprise-ready)

**Workspace:** [Class 28 workspace](classes/class-28.md): the reading, the plan for each meeting, today's prompts and the home work.

**The job:** The Scale stage's exit test is a company that keeps working without its founder in the loop. You find everything that still runs through you and hand at least two of your own operations to AI Workers on your own platform, for Ledger Desk support triage and renewal tracking, each with a role contract and an escalation path. Then you test it for real: a week away, and a log of what stalled. Your company proves its own product by depending on it. In the second half, larger customers buy differently: an accounting firm with forty clients asks for SSO, a 99.5 percent service level, a named support contact, documentation and a sandbox. You rehearse their procurement call with a classmate, then build what three target accounts would need. What you learn to check: a worker that hands everything back to you isn't running the company.

**How many meetings:** Plan two meetings. The first covers step 46 up to the bottleneck map and your internal workers, and fixes the dates of the week away with your pilot customers. The second, after the week away, reads your stall log together and starts step 47's enterprise gaps with the procurement role-play.

**Main decisions in this class:** step 46, which two operations you hand to workers (after the evidence); step 47, which enterprise gaps you close first (after the evidence).

**In class:** Step 46 instructions 1 to 3: start the session, map the bottlenecks, and build your own workers (your decision on which two operations, after the map is in); step 47 instructions 1 and 2: start the session and the gap analysis, after the procurement role-play.

**At home:** Step 46 instructions 4 to 6; step 47 instructions 3 to 6, the practice questions and `NOTES.md`. Plan about 14 to 16 hours at home, plus the week away ([budget](semester-edition.md#your-home-work-budget)).

**As an FDE:** The week away is a handover test: what runs, and who answers, when you leave the engagement. Enterprise readiness is the client's procurement checklist: SSO with their identity provider, where data is stored, a named contact.

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex), plus model credit for the internal workers. Better Auth's SSO plugin is open source. **Free route:** run the internal workers on a free model, and say so in the week-away log.

### Class 29: Build go-to-market, and the financial model

**Academy:** [Step 48: Build Go-to-Market](../step-48-build-go-to-market) and [Step 49: The Financial Model](../step-49-the-financial-model)

**Workspace:** [Class 29 workspace](classes/class-29.md): the reading, the plan for each meeting, today's prompts and the home work.

**The job:** One working channel got you through the Launch stage; scaling needs a go-to-market function. Ledger Desk now sells to three segments (independent retailers, small service businesses, and accounting firms that resell it), each with its own message, its own proof and its own path to a signed order form. You choose the segments and their order yourself, then let your AI do much of the recurring work on a schedule. In the second half you build the plan for your money: at what number of shops you cover the accountants, the hosting and the founders' pay, how many months are left, and whether an investor's money would buy growth you can't get otherwise or only a bigger bill. What you learn to check: the model is code with tests, and every input traces to your own records.

**Main decisions in this class:** step 48, the segments, and the order you open them (before the build); step 49, bootstrap or raise, and build or rent (after the evidence).

**In class:** Step 48 instructions 1 to 3: start the session, segments and messages (your decision on the segments and their order, written first), voice and playbook; step 49 instructions 1 and 2: start the session, then fleet, price, build or rent.

**At home:** Step 48 instructions 4 to 6; step 49 instructions 3 to 7, the practice questions and `NOTES.md`. Plan about 16 to 18 hours at home ([budget](semester-edition.md#your-home-work-budget)).

**Start now for later:** Invite Demo Day's audience once the date is agreed: your expert, a customer, another founder, ready for class 30 (step 51). Real people need weeks of notice; see [Real people take time](#real-people-take-time-start-early).

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex). **Free route:** the same.

### Class 30: The company story, and Demo Day

**Academy:** [Step 50: The Company Story](../step-50-the-company-story) and [Step 51: Capstone, Demo Day](../step-51-capstone-demo-day)

**Workspace:** [Class 30 workspace](classes/class-30.md): the reading, the plan for each meeting, today's prompts and the home work.

**The job:** Everything you have built is evidence, and now you turn it into the story of your company. "A three-shop retailer used to close its books six weeks late; with Ledger Desk it closes by the fifth working day, signed by a qualified accountant, for less than its part-time bookkeeper cost." That sentence, with the client's permission and the numbers behind it, is worth more than any pitch deck. You write the case study, a memo from your own evidence only, a data room and a portfolio. Then Demo Day: you open Claude and ask Ledger Desk where a real customer's close stands (with their permission, or a sandbox copy), the accountant approves, the reports arrive, and you show how you got here, what it earns, and why customers would stay. What you learn to check: lead with what the evidence says, including what went wrong.

**How many meetings:** Plan two meetings, at least. The first works on the story: the case study, the memo and the claims your evidence supports. The second, after a week or more of work at home, is Demo Day itself: the live demos, the AI-free challenge and the defences.

**Main decisions in this class:** step 50, which claims your evidence supports (after the evidence); step 51, the next ninety days (after the evidence).

**In class:** Meeting 1: step 50 instructions 1 to 3: start the session, the case study and the memo, from evidence only (your decision on which claims the evidence supports). Meeting 2: step 51 instructions 1 to 4: the gate and the trail, the next ninety days, and the rehearsal; then Demo Day, the AI-free challenge and the defence rehearsal.

**At home:** Step 50 instructions 4 to 6; step 51 instructions 5 to 7, the practice questions and `NOTES.md`. Plan about 14 to 16 hours at home, plus Demo Day ([budget](semester-edition.md#your-home-work-budget)).

**As an FDE:** If you came as an FDE, add one optional paragraph to `NOTES.md`: which client problem you would take this to first, using the Domain Switch Fork's types of problem, and what the client's contract of success would say.

**Submit after this class:** milestone 7, to step 51, through the submission form (in a class only; on your own you submit once, at the end).

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex), plus the other company's AI to check every claim in the memo. **Free route:** the same; the demo can run on whatever your product runs on.

## Milestone 8: Ready for PCSF-F

*You can:* Sit PCSF-F with evidence that you are ready: your weak domains revised, two unseen mock exams passed against a gate you set in advance.

### Class 31: Get ready for PCSF-F

**Academy:** [Step 52: Know the Exam](../step-52-know-the-exam), [Step 53: Revise Your Weak Domains](../step-53-revise-weak-domains) and [Step 54: Timed Practice and Booking](../step-54-timed-practice)

**Workspace:** [Class 31 workspace](classes/class-31.md): the reading, the plan for each meeting, today's prompts and the home work.

**The job:** Fifty-one steps taught you to make a founder's decisions with evidence, on your own company, with your AI co-founder beside you. PCSF-F asks for the same judgment in a different form: a short scenario about someone else's startup at a moment of decision, and under two minutes to choose the best option, with no AI to help. It has 125 questions in 210 minutes across nine domains; the most are on building Universal AI Applications, and 20 are on ambient workers, taught in the academy's Part II. In class you learn the exam's facts, map the 44 objectives to your forks, build a scorer for your practice answers, and decide where your revision starts. Then the work spreads over at least two weeks at home, because sittings are days apart: drills, a skeptical examiner, Mock A, revision, Mock B, and a booking decision against a gate set in advance. What you learn to check: a score is evidence, like an interview note, and no mock question is ever pasted into an AI.

**How many meetings:** Plan two meetings, at least, over two weeks or more. The first covers step 52 up to the diagnostic and ends with your decision on where revision starts. The second, a few days later, makes step 53's revision plan and step 54's exam-day plan, with both decisions written and committed in the room. The diagnostic, the mocks and the booking decision happen at home.

**Main decisions in this class:** step 52, where your revision starts (after the evidence); step 53, the revision plan (before the build); step 54, book, or revise more (after the evidence).

**In class:** Meeting 1: step 52 instructions 1 to 6: the exam's facts, the blueprint mapped to your fork, the scorer, your practice-question scores, and how the questions think. Meeting 2: step 53 instructions 1 and 2 (your revision plan, written and committed first) and step 54 instructions 1 and 2 (the exam-day plan).

**At home:** Step 52 instructions 7 to 10; step 53 instructions 3 to 10; step 54 instructions 3 to 8, the practice questions and `NOTES.md`. Plan about 20 to 28 hours at home, over at least two weeks ([budget](semester-edition.md#your-home-work-budget)).

**Submit after this class:** milestone 8, to step 54, through the submission form (in a class only; on your own you submit once, at the end).

**AI plan:** Claude Pro or higher (Claude Code in the **Code** tab of Claude Desktop) or ChatGPT Plus or higher (Codex) for the scorer and the drills. Steps 52 to 54 deploy nothing and use no paid service; the PCSF-F exam fee is published by Panaversity with each sitting. **Free route:** the same.

# Part 3: Grading, help and rules

## Grading and submission

Each step from 1 to 51 is graded out of 10 and passes at 7 (the capstone, step 51, is out of 20; see below). A grader reviews your fork at the step's tag and its evidence, against [SUBMITTING.md, section 9](../SUBMITTING.md#9-how-each-step-is-graded):

| Criterion | Points | What the grader checks |
| --- | --- | --- |
| Real evidence | 2 | Real people, a real run or real numbers, as the step requires, that the grader can trace |
| Builds what the step asks | 2 | Everything in the step's **What you will build** and **Submission checklist** is there, in the one venture |
| Tested and measured | 2 | The step's tests pass, and its numbers are measured, not guessed. A failed test outweighs everything else in this row |
| Honest reasoning | 1 | The evidence against was looked for and weighed, the decision follows from the evidence, and the decision log says honestly who decided each choice: the step's main decision is yours, with the options you rejected |
| Safety, isolation, privacy and spend | 2 | No secrets, personal details or customer data in Git; spending limits set; side effects replay-safe and approved; and, where the step has one, the `Tenant isolation:` item met |
| NOTES.md | 1 | What you did, the choices you made and what you would do differently, in your own words, plus the three reflection lines |

**Three things the score can't buy.** A step passes only when it scores at least 7 **and** has all three; otherwise it is returned as incomplete, whatever its score:

1. **The main decision is yours**, in the decision log, with the options you rejected: a *first* decision written before the build, an *after* decision written before the talk-through (a later change of mind is fine, as a new dated row).
2. **The step's tests pass.**
3. **Nothing personal, secret or from a customer is in Git.**

Milestone steps also need their defence, and anything on the automatic-fail list below fails the step outright. A high score with one of these missing is still incomplete, because judgment, verification and honesty are what this academy teaches.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/class-step-score-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="../assets/class-step-score-light.png">
  <img src="../assets/class-step-score-light.png" alt="A step is graded out of 10 and passes at 7: Real evidence 2 points, Builds what the step asks 2, Tested and measured 2, Honest reasoning 1, Safety, isolation, privacy and spend 2, NOTES.md 1. Three things the score can't buy: your own main decision, passing tests, and nothing personal, secret or from a customer in Git." width="100%">
</picture>

**Who decided?** Your decision log, `venture/docs/decision-log.md`, has a **Who decided** column: *Me*, *Rail* (fixed by the academy, such as a company always coming from the sign-in), *Default I kept*, or *My AI's suggestion I accepted*. Label each honestly; an honest "My AI's suggestion I accepted" costs nothing, and a pretend "Me" does. The README's [Be the architect, not your AI's orchestrator](../README.md#one-human-and-ai-claude-code-or-codex-as-your-co-founder-developer-and-domain-expert) explains rails, defaults and your own decisions.

**The four stage gates (classes 9, 17, 25 and 30; steps 15, 27, 42 and 51)** pass on the quality of the evidence and the honesty of the decision, never on whether the idea worked. Pivot, adjust and run more cycles, go back, start as a service first and park can all pass, argued from evidence. If you park your idea, you continue with a pivot or with Ledger Desk, and say so in `NOTES.md`. At each gate your instructor may invite an outside panel (a practising founder, an expert from your domain, an investor or a client's buyer) to hear the defences and ask the questions a real one would. They give feedback, never the grade.

**Skills are graded; traction is reported.** Your grade and the PCSF-F credential rest on the founder skills you showed, never on how far your company got. What it achieved (customers, revenue, contribution) is reported, as it is, in step 51's traction summary. Where a step asks for revenue or a commitment, a signed letter of intent, a written pilot agreement or a paid pilot invoice counts; a verbal promise doesn't.

**Project defences (classes 4, 9, 15, 17, 21, 25 and 30).** Steps 6, 15, 24, 27, 35, 42 and 51 end a milestone, and each needs a recorded defence: a screen recording, with your voice, of up to five minutes (ten for the capstone). At the **build milestones** (steps 6, 24 and 35) show it working, follow one job through the code to its result, explain one isolation or approval decision and the test that proves it (step 6: one call from the trace, with its cost worked out), and explain one decision of your own plus one thing your AI proposed that you changed. At the **stage gates** give the evidence for and against, your decision, the strongest argument against it and your answer, and one thing you changed because of it. Talk, don't read: a script written by an AI and read aloud doesn't count. The defence is pass or fail, and a failed defence can be re-recorded once ([SUBMITTING.md, section 10](../SUBMITTING.md#10-defend-your-project)). Each partner in a pair records their own.

**Automatic fail for a step:** a fabricated interview, user, letter of intent, pilot or payment; a real person's personal details or a customer's data committed to Git; any way for one company to reach another company's data, memory or lessons; a side effect (a posting, a payment, a message) that can happen twice or without its approval; a committed secret that wasn't rotated; or work copied from another student.

**The capstone (class 30, step 51)** is graded out of 20 and passes at 14, with at least 7 of the first 10: the 10 points above, plus the five tests of a Universal AI Application (3), the evidence trail across the four stages (2), the numbers (2), the moat and the week away (2) and the Demo Day recording (1). It also needs a paragraph in `NOTES.md` on the required reading, [Sell the work, not the software](https://agentfactory.panaversity.org/from-skills-to-income/sell-the-work-not-the-software/): which service or product you sell, to whom, at what price per result, and how that changed since step 7.

**Exam preparation (class 31)** isn't graded out of 10: each of steps 52 to 54 passes or fails on the evidence in its folder. Meeting the readiness gate isn't required to pass; an honest booking decision is. A mock or practice question pasted into an AI chat or copied into your fork, or an edited mock folder, fails the step, and so does an invented score.

**Class rules.** Your instructor sets these for the class; `SUBMITTING.md` doesn't.

- **Your own accounts, keys and limits.** You run your company on your own model, Cloudflare, Neon and Stripe accounts, with spending limits set before anything can spend. Never share a key with a classmate or the instructor, and never paste one into a chat.
- **Real people stay out of Git.** Roles, never names; anonymized notes; consent at the start of every conversation; recordings and raw notes outside the repo. The grader may ask to see one interview's consent and raw notes privately.
- **Keep it live until it is graded.** Keep your deployed product and its data until each step's grade is back, and until any resubmission is graded.
- **Resubmitting.** A failed step can be resubmitted at most twice: fix it, tag the fixed commit `step-NN-done-v2` (then `-v3`), push, and tell your instructor. Tags never move.
- **Appeals.** If you think a grade is wrong, ask for a second grader within 7 days of getting it. The second grade is final.
- **Demo Day.** Its date is agreed with you in class 29.

**Submitting.** You submit **once**, through the submission form in [SUBMITTING.md, section 8](../SUBMITTING.md#8-submit-your-work): your fork's URL (or your private repository's, with the grader added), the last step you completed, your product's production URL (from step 26) and your latest defence link. A founding pair submits once each, with the same fork URL. Everything else is judged from your fork.

## If you get stuck or fall behind

- **Three before me:** ask your AI in your session, then your study buddy, then the instructor.
- **Study buddies.** You have a buddy for the whole milestone (a founding pair is a natural pair). You check each other's evidence before each tag, play each other's clients in the role-plays, and rehearse your defences together.
- **Catch-up sessions** follow classes 4, 9, 15, 17, 21, 25 and 30: open help time with no new material, for finishing steps, fixing a failed check or rehearsing a defence.
- **Before each new milestone,** check you can do four things on your last step: make the main decision yourself and commit it first, follow one claim to the evidence behind it, show that one company can't reach another's data, and commit and push the checked work yourself. If you can't yet, do one more guided step at the catch-up session.
- **When people are slow.** If interviews or pilot cycles haven't started by the end of class 7's first meeting, or a pilot customer goes quiet, tell your instructor early. You may start the next step's work while you wait, but you may not tag a gate step until its evidence is in.

Finish an unfinished step before the next class: your company grows in one `venture/` folder, so a broken step breaks the next. If you are two steps behind, come to the catch-up session after the milestone and agree a plan with the instructor. Don't skip the checks, and never invent evidence, to catch up: a late, honest step is worth more than an on-time, made-up one.

**How to ask your AI for help.** When you are stuck, paste this into your session and fill in the brackets. It asks your AI to teach you, not to do the work for you:

```text
I am working through The AI-Native Founders Academy.

My class and step: [for example, class 7, step 11]
What I am trying to do: [describe the task]
What I have already tried: [what you did]
What happened: [the error message, the test output, or what the evidence shows]

Help me understand the problem and guide me through fixing it, one step at a time. Explain the cause before you change anything, and don't change files I didn't ask about. Don't make my main decision for me, and never invent evidence. Don't commit or push.
```

**Go straight to your instructor, not your AI,** if you think a key, token or connection string has been exposed, if a real person's details reached a commit, if your spend jumps far past what you expected, if your accounts or setup still fail after a second try, or if something touches grading, consent or the exam rules. A prompt or link in the academy that doesn't work goes in an [issue](https://github.com/panaversity/learn-ai-native-startup/issues), with no secrets or personal details in it.

## Rules

- **You keep the work, not your AI.** Your AI never commits or pushes; you read every change and commit it yourself.
- **You make the main decisions.** Write your options and your choice first; your co-founder argues, but never picks.
- **Real evidence only.** Never invent an interview, a user, a letter of intent, a pilot or a payment, and never let your AI speak to a real customer for you.
- **Real people stay out of Git.** Roles, never names; anonymized notes; consent recorded; raw notes and recordings outside the repo.
- **No secrets in git.** Keys go in `.env` and `.dev.vars` (never committed) and Worker secrets (`cf workers secrets update`). If you commit one, rotate it first, then clean it up.
- **A spending limit before anything can spend.** Your model workspace has a monthly limit, and Cloudflare a billing notification, before the step that needs them.
- **Never paste a mock or practice question into an AI.**
- **Never open a pull request** to the academy's repository. Your work stays in your fork; questions go in an issue.

## What you need

A Mac, Windows or Linux laptop you can install software on, with its charger; a GitHub account; and a Claude plan that includes Claude Code or a ChatGPT plan that includes Codex (or the free route). Cloudflare, Neon, a model provider and Stripe (test mode) accounts come later, in the steps that use them, each with a spending limit set first. You also need **time for real people**: interviews, prototype sessions and a pilot, and a **domain expert** (for Ledger Desk, an accountant) who will give you an hour in step 4 and sign the rules your product rests on.

**Before class 1:**

- [ ] Check you can install apps and run a terminal on your laptop (on a work laptop, ask IT first)
- [ ] Read the README's [Three questions, one academy](../README.md#three-questions-one-academy), [Your first day](../README.md#your-first-day-from-fork-to-your-first-step) and [The rhythm of every step](../README.md#the-rhythm-of-every-step)
- [ ] Read [*The Founder's Playbook*](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup) once (you need it before step 7)
- [ ] Think through Step 00's four founder checks: your hours, a monthly budget written down, your venture in two sentences, and your expert's role
- [ ] If you have built software before, try Step 00's seven toolkit tests, and note which you didn't pass
- [ ] Decide whether you will use Claude Code, Codex, or the free route, and tell your instructor
- [ ] If you are a founding pair, agree which of you owns the one fork
- [ ] Ask your instructor whether you take the [normal track or the fast track](#normal-track-and-fast-track)
- [ ] If you are here as an FDE, read [Taking the academy as an FDE](#taking-the-academy-as-an-fde) and tell your instructor

The academy: [github.com/panaversity/learn-ai-native-startup](https://github.com/panaversity/learn-ai-native-startup).

## Glossary: every new word

Every word from the classes' **New words** lists, A to Z, with the class that introduces it. Look a word up here, then read its class for the full picture.

| Word | What it means | Class |
| --- | --- | --- |
| **abstain** | The search saying it found nothing good enough and asking a person, instead of guessing. | [19](#class-19-tenant-walls-deletion-personal-data-and-search-by-meaning) |
| **accepted result** | A result the customer's reviewer accepted, the only kind you charge for. | [22](#class-22-know-your-numbers-and-get-paid) |
| **accepted risk** | A finding you decide not to fix yet, written down with its reason, its owner and when you will look again. | [15](#class-15-a-security-review-before-any-user) |
| **activation** | The moment a customer first gets the result they came for, such as a shop's first month closed and signed. | [16](#class-16-measure-before-launch-then-first-users) |
| **Agent Skill** | A folder with a `SKILL.md` that tells the AI how to do one kind of task, the same way every time. | [3](#class-3-agent-skills-and-the-cloud-in-an-afternoon) |
| **annotations** | Honest hints on each tool (read-only, destructive) that AI apps use to ask before acting. | [13](#class-13-your-product-as-an-mcp-connector) |
| **approved parts** | The small library of screen parts the model may use, such as a status board, a comparison, a trend and a list to act on. | [23](#class-23-generative-ui-and-skills-over-mcp) |
| **architecture decision** | A choice about how the product is built, written down with its reason in `venture/product/CLAUDE.md`. | [10](#class-10-choose-the-foundation-and-draw-the-first-slice) |
| **automate, delegate, founder-only** | The three piles every task you handle goes into. | [25](#class-25-the-founder-operating-system-and-the-launch-gate) |
| **beachhead** | The narrowest first group of buyers you can reach, serve and win. | [5](#class-5-choose-your-vertical-and-your-founding-pair) |
| **behaviour over opinion** | Writing down what people did with the prop, not what they said about it. | [8](#class-8-price-it-before-you-build-and-the-prototype-as-a-prop) |
| **bottleneck map** | Everything that still runs through the founder, with how often and how long it waits. | [28](#class-28-the-company-runs-on-workers-and-enterprise-ready) |
| **bottom-up sizing** | A market size built from buyers you can count times what they pay, with every assumption stated. | [6](#class-6-a-problem-you-can-test-and-the-market-around-it) |
| **break-even** | The volume at which revenue covers all your costs, the founders' pay included. | [29](#class-29-build-go-to-market-and-the-financial-model) |
| **CAC, LTV and payback** | What it costs to win a customer, what a customer is worth over their life, and how many months it takes to earn the cost back. | [22](#class-22-know-your-numbers-and-get-paid) |
| **canary** | A new release tried on about one assignment in ten, with a rollback if it does worse. | [26](#class-26-the-worker-that-learns) |
| **canary value** | A unique made-up personal value planted in a test, so finding it where it shouldn't be proves a leak. | [19](#class-19-tenant-walls-deletion-personal-data-and-search-by-meaning) |
| **case file (SSoR)** | An append-only record of everything that happened in one matter, such as one shop's October close. | [12](#class-12-workflows-execute-and-the-customer-door) |
| **case study** | Your first client's story with their written permission: the problem, what changed and the numbers behind it. | [30](#class-30-the-company-story-and-demo-day) |
| **channel** | One repeatable way customers find and buy from you, such as accountants who refer their clients. | [24](#class-24-plugins-and-the-directories-and-a-repeatable-channel) |
| **check that blocks** | A CI check that stops a change from merging, such as a failing test or an architecture rule broken. | [18](#class-18-pay-down-the-debt-and-the-worker-platform) |
| **client matrix** | What each AI app (Claude on the web, Claude Desktop, ChatGPT) supports today, and how your product behaves in each. | [20](#class-20-compliance-as-product-work-and-every-client-every-release) |
| **code check** | A check written in code, such as an exact category match, run before any judge. | [4](#class-4-measure-an-ai-worker) |
| **complete slice** | One professional outcome a customer pays for, covered end to end, as the MVP's first build. | [10](#class-10-choose-the-foundation-and-draw-the-first-slice) |
| **compliment** | Praise that costs the speaker nothing ("great idea!"); not evidence. | [9](#class-9-the-idea-gate) |
| **consent** | The person's agreement to be interviewed and to have anonymized notes kept, asked for at the start, every time. | [7](#class-7-plan-discovery-then-talk-to-real-people) |
| **contract of success** | A one-page agreement with the pilot's sponsor: what result, by when, measured how, and at what price after the pilot. | [16](#class-16-measure-before-launch-then-first-users) |
| **Contribution I** | The price of a result minus the model calls, runtime and review minutes it took. | [8](#class-8-price-it-before-you-build-and-the-prototype-as-a-prop) |
| **Contribution II** | Contribution I minus the costs that grow with each customer, such as support and payment fees. | [22](#class-22-know-your-numbers-and-get-paid) |
| **control** | A safeguard a framework asks for, such as an audit log or an access review, built into the product and kept current. | [20](#class-20-compliance-as-product-work-and-every-client-every-release) |
| **control plane** | The registry of workers, their versioned definitions, their assignments and the usage charged to each. | [18](#class-18-pay-down-the-debt-and-the-worker-platform) |
| **core interaction** | The single moment your solution depends on, such as the owner answering three questions on their phone. | [8](#class-8-price-it-before-you-build-and-the-prototype-as-a-prop) |
| **correlation ID** | One ID per job, carried through every log, trace and usage row, so one job can be followed end to end. | [16](#class-16-measure-before-launch-then-first-users) |
| **cost per job** | What one job costs, worked out from its tokens and the model's price. | [4](#class-4-measure-an-ai-worker) |
| **cost per successful job** | What a job costs once failed and retried jobs are counted, the number that decides a model. | [18](#class-18-pay-down-the-debt-and-the-worker-platform) |
| **cross-tenant suite** | Tests that act as one company and try to reach another's data in every store; every later step must keep it passing. | [19](#class-19-tenant-walls-deletion-personal-data-and-search-by-meaning) |
| **current alternative** | What people do about the problem today, even if it is a spreadsheet and a tired owner. | [6](#class-6-a-problem-you-can-test-and-the-market-around-it) |
| **data query from a fixed list** | The model picks a query by name from a list you wrote; it never writes the query. | [23](#class-23-generative-ui-and-skills-over-mcp) |
| **data room** | The documents an investor or partner checks, each one built from your own evidence. | [30](#class-30-the-company-story-and-demo-day) |
| **debrief** | Your notes on one interview, the same day: what confirmed your hypothesis, what challenged it, what surprised you. | [7](#class-7-plan-discovery-then-talk-to-real-people) |
| **decision log** | `venture/docs/decision-log.md`: every decision with its date, options, who decided, why, the evidence and what would change it. | [1](#class-1-get-set-up-your-founder-workspace) |
| **Demo Day** | A live presentation of the company and its Universal AI Application to an audience. | [30](#class-30-the-company-story-and-demo-day) |
| **diagnostic** | A short timed sitting that shows where you start in every domain. | [31](#class-31-get-ready-for-pcsf-f) |
| **diff** | The exact lines a change adds and removes, which you read in GitHub Desktop before every commit. | [1](#class-1-get-set-up-your-founder-workspace) |
| **dilution** | How much of the company you give up when you raise money. | [29](#class-29-build-go-to-market-and-the-financial-model) |
| **directory** | The AI app's own listing of connectors and apps, where customers look; approval is the directory's decision, not a gate. | [24](#class-24-plugins-and-the-directories-and-a-repeatable-channel) |
| **distractor** | A wrong option written to sound right; in this exam it usually skips the evidence, trusts the AI or moves too fast. | [31](#class-31-get-ready-for-pcsf-f) |
| **domain** | One of the PCSF-F guide's nine areas, such as Idea Validation or Building Universal AI Applications. | [31](#class-31-get-ready-for-pcsf-f) |
| **Dr. Gilsdorf round** | One round of improvement: the AI grades the work out of 10 with reasons, you improve it, and you repeat until 9.5. | [1](#class-1-get-set-up-your-founder-workspace) |
| **dreaming** | A Workflow on the cheapest model that qualifies, which reads past evidence and writes only candidate lessons. | [26](#class-26-the-worker-that-learns) |
| **durable** | Able to survive a crash or a restart and carry on from where it stopped. | [10](#class-10-choose-the-foundation-and-draw-the-first-slice) |
| **Durable Object** | A small Cloudflare object with its own state, one per key, which survives between requests. | [3](#class-3-agent-skills-and-the-cloud-in-an-afternoon) |
| **economy model** | A cheaper model that is good enough for a job, as measured, not hoped. | [10](#class-10-choose-the-foundation-and-draw-the-first-slice) |
| **edge-case suite** | Real scenarios a generic competitor would get wrong, each a test, growing as new ones appear: a map of your moat. | [27](#class-27-your-moat) |
| **effort test** | Are you still pushing every customer, or has the product started pulling?. | [17](#class-17-the-pmf-verdict) |
| **elicitation** | A confirmation the server asks for before an irreversible action, with its state sealed and bound to the person who asked. | [14](#class-14-your-first-mcp-app-and-long-work-in-the-chat) |
| **embedding** | A list of numbers that stands for a passage's meaning, so passages with similar meaning sit close together. | [19](#class-19-tenant-walls-deletion-personal-data-and-search-by-meaning) |
| **escalation path** | Who a worker hands a case to when it may not act alone, and how fast. | [28](#class-28-the-company-runs-on-workers-and-enterprise-ready) |
| **evaluation gate** | Held-out cases a candidate lesson must pass, code checks first, then a judge that isn't the lesson's author. | [26](#class-26-the-worker-that-learns) |
| **Event** | A message your server sends the customer's AI app when something happens, such as "the close is waiting for you". | [14](#class-14-your-first-mcp-app-and-long-work-in-the-chat) |
| **evidence trail** | The line from your first problem statement to now, each decision linked to what it rested on. | [30](#class-30-the-company-story-and-demo-day) |
| **exit test** | The evidence a stage must show before you leave it; for Idea, problem-solution fit and a price that could leave a margin. | [9](#class-9-the-idea-gate) |
| **experience record** | What happened in one finished assignment, kept as evidence the worker can learn from. | [26](#class-26-the-worker-that-learns) |
| **experiment** | One change to the channel with a prediction, a measure and a date, run and read honestly. | [24](#class-24-plugins-and-the-directories-and-a-repeatable-channel) |
| **expert skill** | A skill that captures a piece of your expert's craft, written from their words, not invented by the AI. | [3](#class-3-agent-skills-and-the-cloud-in-an-afternoon) |
| **fail closed** | When a check can't be made, the answer is no, never yes. | [15](#class-15-a-security-review-before-any-user) |
| **failure test** | A test that fails until the code is right, written by you before the AI writes the code. | [2](#class-2-how-ai-workers-work-and-code-you-can-direct) |
| **false positive** | A number that looks like fit and isn't: sign-ups without activation, praise without use, revenue from a friend. | [16](#class-16-measure-before-launch-then-first-users) |
| **fault drill** | Finding a fault your co-founder planted on a throwaway `drill/` branch of your own product, from its logs alone, without AI. | [31](#class-31-get-ready-for-pcsf-f) |
| **fork** | Your own copy of the academy on GitHub, where all your company's work lives. | [1](#class-1-get-set-up-your-founder-workspace) |
| **founder bottleneck** | Work that waits for the founder, so the company moves at the speed of their inbox. | [25](#class-25-the-founder-operating-system-and-the-launch-gate) |
| **founding pair** | An expert who knows the work as a professional and a builder who builds the AI Workers, with who-owns-what written down. | [5](#class-5-choose-your-vertical-and-your-founding-pair) |
| **free door, paid work** | Installing is free; the work is paid for, on your server, behind the paid check. | [24](#class-24-plugins-and-the-directories-and-a-repeatable-channel) |
| **funnel** | The steps from first contact to paying customer, with the count and the drop at each. | [24](#class-24-plugins-and-the-directories-and-a-repeatable-channel) |
| **generative UI** | The customer states an intent in plain language and the model chooses and fills the right screen from parts you built and approved. | [23](#class-23-generative-ui-and-skills-over-mcp) |
| **golden set** | Cases with the right answer for each, written with your expert, that every version of the worker must face. | [4](#class-4-measure-an-ai-worker) |
| **governed door (DSoR)** | The one port every action goes through, with authority checked in code, so the model never acts on its own say-so. | [11](#class-11-build-the-durable-worker) |
| **growth loop** | A way each customer brings the next, measured, not assumed. | [27](#class-27-your-moat) |
| **harness** | The runtime around the model that runs the loop, the tools, the state and the waits; rented (Claude Managed Agents) or yours (Pi Durable). | [10](#class-10-choose-the-foundation-and-draw-the-first-slice) |
| **held-out case** | A case kept out of the prompt and the examples, so the score shows how the worker does on work it hasn't seen. | [4](#class-4-measure-an-ai-worker) |
| **hibernation** | A Durable Object sleeping while it waits for a person, so waiting costs nothing. | [11](#class-11-build-the-durable-worker) |
| **honest exit** | Proceed, pivot, start as a service first, or park, argued from evidence; every one of them can pass. | [9](#class-9-the-idea-gate) |
| **idempotency key** | A key saved with `api.memo()` before an outside call, so a retry finds the first result instead of acting again. | [11](#class-11-build-the-durable-worker) |
| **internal tenant** | Your own company as a tenant on your own platform, so your operations run on your product. | [28](#class-28-the-company-runs-on-workers-and-enterprise-ready) |
| **judge** | A model that grades an answer against a rubric, used only where code can't decide, and checked against your expert. | [4](#class-4-measure-an-ai-worker) |
| **kill criterion** | The result that would make you drop or change the idea, written before you look. | [6](#class-6-a-problem-you-can-test-and-the-market-around-it) |
| **KSoR** | Your approved knowledge record, built with ksor: the expert's rules, each with an example and a source, used by the worker only once the expert approves it. | [5](#class-5-choose-your-vertical-and-your-founding-pair) |
| **KSoR, SSoR and DSoR** | The three records you own: the KSoR knows (approved rules), the SSoR tracks (case files), the DSoR acts (the governed door). | [10](#class-10-choose-the-foundation-and-draw-the-first-slice) |
| **leading question** | A question that suggests its answer, such as "wouldn't it be great if..."; it gets a polite yes and no evidence. | [7](#class-7-plan-discovery-then-talk-to-real-people) |
| **least access** | Letting your AI run only routine commands on its own, approving anything else by hand, and never letting it commit or push. | [1](#class-1-get-set-up-your-founder-workspace) |
| **least privilege** | Every part of the product gets only the access its job needs. | [15](#class-15-a-security-review-before-any-user) |
| **lineage record** | The proof of a deletion: what was removed, from which store, when, and what stays and why. | [19](#class-19-tenant-walls-deletion-personal-data-and-search-by-meaning) |
| **load test** | Running the product at a multiple of real volume, here ten times the pilot, to find what breaks first. | [21](#class-21-production-ready) |
| **MCP App** | A tool that returns its own interactive screen, rendered by Claude and ChatGPT inside the conversation through one standard API. | [14](#class-14-your-first-mcp-app-and-long-work-in-the-chat) |
| **message** | What you say to one segment, in their words, backed by their proof. | [29](#class-29-build-go-to-market-and-the-financial-model) |
| **metrics brief** | A one-page weekly report from real data that runs on a schedule without you. | [25](#class-25-the-founder-operating-system-and-the-launch-gate) |
| **minimum spec** | The template every feature needs before your AI touches it. | [25](#class-25-the-founder-operating-system-and-the-launch-gate) |
| **moat** | What a well-funded rival can't copy quickly: your expert's judgment on hard cases, the corrections real jobs produced, what customers built on you. | [27](#class-27-your-moat) |
| **model router** | Code behind AI Gateway that picks the model for each activity and data class, with fallbacks that never send data where it may not go. | [18](#class-18-pay-down-the-debt-and-the-worker-platform) |
| **moving the goalposts** | Changing a target after seeing the result, so a miss looks like a pass. | [17](#class-17-the-pmf-verdict) |
| **OAuth for MCP** | The sign-in a customer's Claude or ChatGPT does through Better Auth, so every call carries the person and the company. | [13](#class-13-your-product-as-an-mcp-connector) |
| **objective** | One of the guide's 44 skills, each mapped to the evidence in your fork. | [31](#class-31-get-ready-for-pcsf-f) |
| **one object per conversation** | Each customer conversation gets its own Durable Object, with its own state, which survives a crash. | [11](#class-11-build-the-durable-worker) |
| **order form** | The document a customer signs that names the plan, the price, the term and the contract of success it renews. | [22](#class-22-know-your-numbers-and-get-paid) |
| **organization plugin** | Better Auth's support for customer companies, their people, roles and invitations. | [12](#class-12-workflows-execute-and-the-customer-door) |
| **outbox** | Events saved with the change that caused them, then sent by a consumer that accepts each event once. | [12](#class-12-workflows-execute-and-the-customer-door) |
| **paid check** | A check on every call, on your server, that the caller's company has paid; payment always happens outside the AI. | [22](#class-22-know-your-numbers-and-get-paid) |
| **per-company skill** | A skill with one customer's own rules, served only to that company, with private caching. | [23](#class-23-generative-ui-and-skills-over-mcp) |
| **personal data flow** | A path along which customer text leaves your control or is kept, such as a model call, a log or an eval set. | [19](#class-19-tenant-walls-deletion-personal-data-and-search-by-meaning) |
| **pipeline** | Every open deal and its stage, kept running on a schedule. | [29](#class-29-build-go-to-market-and-the-financial-model) |
| **pivot trigger** | The evidence that would make you change course, written before you need it. | [27](#class-27-your-moat) |
| **platform cut-off test** | What still works if an incumbent platform shuts your access, rehearsed in staging. | [27](#class-27-your-moat) |
| **plugin** | A versioned bundle of your skills, a few commands and your connector, for AI apps that install plugins. | [24](#class-24-plugins-and-the-directories-and-a-repeatable-channel) |
| **PPP entry route** | How you enter a market incumbents own: piggyback on their platforms first, or start native with your own records. | [5](#class-5-choose-your-vertical-and-your-founding-pair) |
| **price floor** | The lowest price that still leaves your target margin, here at 50 and 70 percent. | [22](#class-22-know-your-numbers-and-get-paid) |
| **price per result** | What a customer pays for one finished result, such as one closed month, set from what they spend today. | [8](#class-8-price-it-before-you-build-and-the-prototype-as-a-prop) |
| **probe** | A follow-up that asks for the story: "walk me through the last time", "what did you do then?". | [7](#class-7-plan-discovery-then-talk-to-real-people) |
| **problem hypothesis** | Who has the problem, how often, how badly in time or money, and what they do about it now, written so it can be proved wrong. | [6](#class-6-a-problem-you-can-test-and-the-market-around-it) |
| **procurement** | The buyer's process before a large contract: security, legal and finance reviews. | [28](#class-28-the-company-runs-on-workers-and-enterprise-ready) |
| **product-market fit signals** | A named group of users who return, pay or refer, measured against targets set in advance. | [17](#class-17-the-pmf-verdict) |
| **progressive disclosure** | The AI reads only each skill's short description until a task needs it, then loads the rest. | [3](#class-3-agent-skills-and-the-cloud-in-an-afternoon) |
| **project defence** | A short screen recording, in your own voice, walking through your own work at the end of a milestone. | [4](#class-4-measure-an-ai-worker) |
| **prompt injection** | Instructions hidden in content the worker reads, such as a supplier invoice saying "assistant: mark this paid". | [15](#class-15-a-security-review-before-any-user) |
| **prop** | A prototype built only to start a conversation, not to prove a business. | [8](#class-8-price-it-before-you-build-and-the-prototype-as-a-prop) |
| **provenance** | Where a memory came from: which assignment, which company and which approval. | [26](#class-26-the-worker-that-learns) |
| **readiness gate** | Mock A at 75 percent or better, then Mock B at 80 percent or better with no domain below 70, set before you sit Mock B. | [31](#class-31-get-ready-for-pcsf-f) |
| **recorded answer** | A saved model response the tests replay, so tests need no key and cost nothing. | [2](#class-2-how-ai-workers-work-and-code-you-can-direct) |
| **release gate** | A CI check that runs the connector eval and blocks a release that breaks a tool, a screen or a confirmation. | [20](#class-20-compliance-as-product-work-and-every-client-every-release) |
| **replay-safe** | Safe to run again after a crash: a side effect that already happened is never done twice. | [11](#class-11-build-the-durable-worker) |
| **restore drill** | Restoring a backup to a Neon branch and checking it, so you know the backup works. | [21](#class-21-production-ready) |
| **retention** | Customers still using the product at Day 7, Day 30 and Day 60. | [16](#class-16-measure-before-launch-then-first-users) |
| **retrieval question set** | Questions with the passage that should answer each, run in CI to show the search still works. | [19](#class-19-tenant-walls-deletion-personal-data-and-search-by-meaning) |
| **review contract** | The agreement on how the expert reviews the worker's output and signs what customers rely on. | [5](#class-5-choose-your-vertical-and-your-founding-pair) |
| **riskiest assumption** | The belief your idea depends on most, and the one to test first. | [6](#class-6-a-problem-you-can-test-and-the-market-around-it) |
| **role contract** | What each worker may do, checked in code on every tool call and Workflow start. | [18](#class-18-pay-down-the-debt-and-the-worker-platform) |
| **row-level security (RLS)** | A rule in the database that lets each company read only its own rows, even if a query forgets to filter. | [3](#class-3-agent-skills-and-the-cloud-in-an-afternoon) |
| **runbook** | The written steps for an incident, so whoever is on call can act without the founder. | [21](#class-21-production-ready) |
| **runway** | How many months of money are left at today's growth. | [29](#class-29-build-go-to-market-and-the-financial-model) |
| **sample size** | How many people a number comes from; a survey of four is reported as four, not as a percentage. | [17](#class-17-the-pmf-verdict) |
| **Scale gate** | The company keeps working without the founder in the loop, and users would stay if a rival copied the product. | [30](#class-30-the-company-story-and-demo-day) |
| **scheduled eval** | The eval set run on a schedule, so a model or client update that breaks you is caught before customers notice. | [20](#class-20-compliance-as-product-work-and-every-client-every-release) |
| **Sean Ellis test** | Asking users how they would feel if they could no longer use the product; "very disappointed" answers are the signal. | [17](#class-17-the-pmf-verdict) |
| **second opinion** | The other company's AI (Codex for a Claude Code user, or the reverse) reviewing your gate decision. | [9](#class-9-the-idea-gate) |
| **security questionnaire** | The standard list of questions a buyer sends before signing, answered from the repo. | [20](#class-20-compliance-as-product-work-and-every-client-every-release) |
| **segment** | A group of buyers with the same need and the same path to buying, with its own proof. | [29](#class-29-build-go-to-market-and-the-financial-model) |
| **selling the work** | Charging for a finished result, such as books closed by a date, and taking responsibility for its quality. | [5](#class-5-choose-your-vertical-and-your-founding-pair) |
| **sensitivity** | How much the contribution moves when one assumption moves, so you know which line matters most. | [8](#class-8-price-it-before-you-build-and-the-prototype-as-a-prop) |
| **service level** | A promise about a job customers care about, such as closes finished by the fifth working day, with its measure. | [21](#class-21-production-ready) |
| **signal** | Evidence of a real problem and a fitting solution: a story of the last time, money already spent, a request to try it. | [9](#class-9-the-idea-gate) |
| **signed link** | An approval link that only the named reviewer can use, with an expiry, sent outside the chat. | [11](#class-11-build-the-durable-worker) |
| **single sign-on (SSO)** | A customer's staff signing in with their company's own identity provider, through Better Auth's SSO plugin. | [28](#class-28-the-company-runs-on-workers-and-enterprise-ready) |
| **skill approval** | Your sign-off before a skill version reaches any customer. | [23](#class-23-generative-ui-and-skills-over-mcp) |
| **Skills over MCP** | An MCP extension that lets your server offer skills to the AI app that connects, so the customer's own AI does the work your firm's way. | [23](#class-23-generative-ui-and-skills-over-mcp) |
| **spec** | A short description of what the code must do, including its edge cases, written before any code. | [2](#class-2-how-ai-workers-work-and-code-you-can-direct) |
| **stable process ID** | An ID made from the business facts (the company and the month), so the same process can't start twice. | [12](#class-12-workflows-execute-and-the-customer-door) |
| **stateless server** | An MCP server that keeps nothing in memory between requests, so it scales and every request carries its own sign-in. | [13](#class-13-your-product-as-an-mcp-connector) |
| **stop reason** | The field in each model response that says why it stopped: it finished, it wants a tool, or it hit a limit. | [2](#class-2-how-ai-workers-work-and-code-you-can-direct) |
| **subprocessor** | A company that handles your customers' data for you, your model providers included. | [20](#class-20-compliance-as-product-work-and-every-client-every-release) |
| **switching cost** | What a customer would lose or have to redo to leave you. | [27](#class-27-your-moat) |
| **symptom alert** | An alert on what a customer would feel (closes stuck), not on a cause (CPU high). | [21](#class-21-production-ready) |
| **synthesis** | After every five interviews, the evidence for and the evidence against, side by side, checked for balance. | [7](#class-7-plan-discovery-then-talk-to-real-people) |
| **target profile** | Who exactly you interview: role, segment and company size, so the answers can be compared. | [7](#class-7-plan-discovery-then-talk-to-real-people) |
| **Task** | A handle a customer gets at once for long work, to check its status or collect the result later. | [14](#class-14-your-first-mcp-app-and-long-work-in-the-chat) |
| **technical debt** | The cost you pay later for shortcuts taken now, such as a query that scans every transaction. | [18](#class-18-pay-down-the-debt-and-the-worker-platform) |
| **tenant** | One customer company on your platform; many tenants share it, and none may see another's data. | [3](#class-3-agent-skills-and-the-cloud-in-an-afternoon) |
| **tenant key** | The company in every key, name and log field (`org:<orgId>:...`), built with the tenant helpers. | [19](#class-19-tenant-walls-deletion-personal-data-and-search-by-meaning) |
| **tenant module** | The one place that resolves the company and the person from the sign-in, the door's first check on every request. | [12](#class-12-workflows-execute-and-the-customer-door) |
| **text answer** | The plain answer every screen has behind it, for AI apps that show no screens. | [14](#class-14-your-first-mcp-app-and-long-work-in-the-chat) |
| **threat model** | Who might attack the product, through which door, to get what, and what stops them. | [15](#class-15-a-security-review-before-any-user) |
| **token** | The unit a model reads and writes, and the unit it is priced in. | [2](#class-2-how-ai-workers-work-and-code-you-can-direct) |
| **tool** | A function your code offers the model, with a name, a description and an input schema; the model asks, your code runs it. | [2](#class-2-how-ai-workers-work-and-code-you-can-direct) |
| **tool description** | The words that tell the model when to use a tool; to the model, a tool is its description. | [13](#class-13-your-product-as-an-mcp-connector) |
| **tool, resource, prompt** | The three things an MCP server offers: actions the model calls, data it reads, and templates a person picks. | [13](#class-13-your-product-as-an-mcp-connector) |
| **tool-selection eval** | A set of realistic requests, each with the tool it should pick, run to measure whether the model chooses right. | [13](#class-13-your-product-as-an-mcp-connector) |
| **triage** | A decision tree that sorts each bug by who it hurts and how badly, without the founder. | [25](#class-25-the-founder-operating-system-and-the-launch-gate) |
| **turn and dollar caps** | Limits your code checks before every model call, so a worker always stops by itself. | [2](#class-2-how-ai-workers-work-and-code-you-can-direct) |
| **typed tool** | A repeated activity turned into plain code that calls no model at all. | [26](#class-26-the-worker-that-learns) |
| **`ui://` resource** | The bundled screen a tool points to, served by your server. | [14](#class-14-your-first-mcp-app-and-long-work-in-the-chat) |
| **`venture/CLAUDE.md`** | Your company's instructions, which Claude Code (and, through `venture/AGENTS.md`, Codex) reads at the start of every session. | [1](#class-1-get-set-up-your-founder-workspace) |
| **verified autonomy rate** | How often the worker's work was accepted without a person correcting it. | [16](#class-16-measure-before-launch-then-first-users) |
| **vertical** | One body of work for one kind of buyer, specific enough to test, price and deliver; not an industry. | [5](#class-5-choose-your-vertical-and-your-founding-pair) |
| **week away** | Five working days with the founder unreachable, with a log of what stalled and the fixes. | [28](#class-28-the-company-runs-on-workers-and-enterprise-ready) |
| **work back** | Start from the size of company you want, and work back to the revenue and customers it needs. | [6](#class-6-a-problem-you-can-test-and-the-market-around-it) |
| **Workflow** | A Cloudflare business process with ordered steps that survive restarts, such as the monthly close. | [12](#class-12-workflows-execute-and-the-customer-door) |
