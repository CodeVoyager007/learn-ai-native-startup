# Work with Your Coding Agent and GitHub Desktop

You build every step of The AI-Native Founders Academy (Part I) with two apps open side by side:

- **Your coding agent**, which writes and runs the code: **Claude Code in the Code tab of [Claude Desktop](https://claude.com/download)** by default, or, if you prefer, **[Codex](https://learn.chatgpt.com/docs)** or **[OpenCode](https://opencode.ai/docs/)**.
- **[GitHub Desktop](https://desktop.github.com/download/)**, where you read every change, then commit, tag and push it yourself.

The same three Academy bootcamps (Part I, Part II and Part III) all work this way, so you set it up once and keep it. This page shows how, and gives you prompts for each moment of a step.

## Contents

- [Who does what](#who-does-what)
- [Set up once](#set-up-once)
- [Every step, in ten moves](#every-step-in-ten-moves)
- [Prompts for working with your agent](#prompts-for-working-with-your-agent)
- [GitHub Desktop, move by move](#github-desktop-move-by-move)
- [If you use Codex or OpenCode](#if-you-use-codex-or-opencode)
- [When something goes wrong](#when-something-goes-wrong)

## Who does what

| | Your coding agent | You, in GitHub Desktop |
| --- | --- | --- |
| Reads the step and plans | Yes, and shows you the plan first | You approve or change the plan |
| Writes code, tests and evals | Yes | You read the diff |
| Runs commands (`npm test`, `cf dev`, a deploy) | Yes, each one asking you first unless it is routine | You approve, and ask it to explain anything you don't understand |
| Commits, tags and pushes | **Never** | **Always you** |
| Opens a pull request | Never | Only inside your own fork, if you choose to |

A rule in a prompt is not a lock. So the repo's instructions (`AGENTS.md`, which Claude Code reads through `CLAUDE.md`) tell the agent never to commit or push, **and** you set a permission rule that refuses it (below). If both fail, GitHub Desktop is still the only place a commit leaves your computer.

## Set up once

1. **Fork and clone.** Fork [panaversity/learn-ai-native-startup](https://github.com/panaversity/learn-ai-native-startup) on GitHub. In GitHub Desktop, choose **File → Clone Repository**, pick `<your-username>/learn-ai-native-startup`, and save it in the same parent folder as your other Panaversity forks, if you have any. When GitHub Desktop asks how you plan to use the fork, choose **For my own purposes**.
2. **Open the folder in the Code tab.** In Claude Desktop, click **Code**. In the row under the prompt box, set the environment to **Local** and the project folder to your clone. Keep **Worktree** off: one fork, one `main` branch, is easier to review.
3. **Check what Claude has read.** Open the session details and look at **Instructions**: they should show the repo's `CLAUDE.md`, which loads `AGENTS.md`. If they are empty, you opened the wrong folder.
4. **Choose a permission mode.** Start in **Manual**, so Claude asks before every edit and command, until you know the step's routine. Use **Plan** to start any large piece of work: Claude proposes a plan and changes nothing until you agree. Later you may use **Accept edits**, which still asks before other commands. Don't use **Bypass permissions** on the computer you build on.
5. **Refuse commits and pushes with a rule.** Paste the first prompt in [Set-up prompts](#set-up-prompts). It writes `.claude/settings.local.json` (yours only, never committed) with rules that deny `git commit` and `git push`, ask before any deploy, and deny setting a secret, following [Let Claude run the Cloudflare CLI](cloudflare-cli-with-your-agent.md).
6. **Keep keys out of the chat.** Keys live in `.dev.vars` and `.env` (both git-ignored) and in Worker secrets, which you set yourself in your own terminal. Never paste a key into a prompt.
7. **Commit your set-up in GitHub Desktop**, then tag `step-00-done` when Step 00 is complete.

The names above are Claude Desktop's as of December 2026 ([Claude Code on desktop](https://code.claude.com/docs/en/desktop), [permission modes](https://code.claude.com/docs/en/permission-modes)). If a button has moved, ask Claude: *"Where in this app do I set the permission mode and the project folder?"*

### After this academy

Parts II to IV are cloned into the same parent folder, and Parts II and III read this fork by its path, so keep its name `learn-ai-native-startup`.

## Every step, in ten moves

| | What you do | Where |
| --- | --- | --- |
| 1 | **Sync your fork:** on github.com, **Sync fork → Update branch**; then **Fetch origin** and **Pull origin** | GitHub, then GitHub Desktop |
| 2 | **Check you start clean:** the **Changes** list is empty. If not, commit or discard first | GitHub Desktop |
| 3 | **Start a new session** for the step (**+ New**), named after the step, with the project folder set to your clone | Code tab |
| 4 | **Type `Teach me step 05` (with your step's number).** Claude reads the step's page for you, starts the lesson and points you to the book pages you need | Code tab |
| 5 | **Plan first:** paste the step's first prompt (or your own, from the brief) in **Plan** mode, and read the plan before you agree | Code tab |
| 6 | **Build in small pieces:** one piece of work at a time, each with its tests; approve each command only when you understand it | Code tab |
| 7 | **Read the diff:** Claude's **Changes** view while you work; GitHub Desktop's **Changes** list before every commit | Both |
| 8 | **Progress commit** at the end of each sitting, with a message that says what is done and what isn't | GitHub Desktop |
| 9 | **Check:** paste the [end-of-step prompt](panaversity-ai-method.md#a-prompt-for-the-end-of-each-step), run the tests, go through the submission checklist | Code tab |
| 10 | **Commit, tag `step-NN-done`, push** | GitHub Desktop |

Each step gives you its prompts. Paste them in order: each asks your agent to plan or explain before it changes anything.

## Prompts for working with your agent

Copy these into the Code tab (they work the same in Codex and OpenCode). Square brackets are for you to fill in.

### Set-up prompts

```text
Set up permission rules for this fork, only for me, in .claude/settings.local.json (Codex: .codex/rules/default.rules; OpenCode: opencode.jsonc). Deny git commit and git push. Ask before any deploy, rollback, delete or remote database change, with cf or wrangler. Deny setting secrets with cf or wrangler. Let npm install, npm test, npm run dev and npx cf dev run. Follow docs/cloudflare-cli-with-your-agent.md. Show me the file before you save it, then prove a git push is refused without pushing anything.
```

```text
Read AGENTS.md and the README of [step folder]. In five lines, tell me what this step builds, what it must never do, and which earlier step's code it starts from. Don't change anything yet.
```

### While you build

```text
Before you run any command in this session, tell me in one or two sentences what it does, whether it changes anything outside this folder, and how I would undo it.
```

```text
Make a plan for [the piece of work]. List the files you will change or create, the tests you will write first, and anything you are unsure about. Wait for my go before you change anything.
```

```text
Explain the change you just made to [file] as if I will defend it without AI: what each part does, why it is shaped that way, and what would break if I removed it.
```

```text
Stop. List every file you changed in this session and why. I will review them in GitHub Desktop and discard what I don't want. Don't undo anything yourself.
```

```text
I discarded some of your changes in GitHub Desktop. Read the files again from disk before you continue, and tell me what you now see.
```

### Before you commit

```text
Look at git status and git diff. Summarize the changes as a reviewer would: what changed, what could break, anything that looks like a key, a password, a real person's details or a file that should be git-ignored. Then suggest a one-line commit message. Don't commit.
```

```text
Explain these lines of the diff, one by one: [paste the lines from GitHub Desktop].
```

### A second opinion

For a milestone step, open the same folder in a second agent (Codex or OpenCode, or Claude Code if you built with another) and ask for a review only:

```text
Review only: change no files and run nothing that writes. Read [step folder] and its README. Grade correctness, safety and tenant isolation, and clarity out of 10, with evidence and specific fixes.
```

Bring its review back to your main session and ask your agent to weigh each point, fix what is right and run the tests again.

## GitHub Desktop, move by move

| You want to | In GitHub Desktop |
| --- | --- |
| Get the bootcamp's latest updates | On github.com: **Sync fork → Update branch**. Then **Fetch origin**, **Pull origin** |
| See what your agent changed | **Changes** tab: each file, each changed line in green and red |
| Commit only part of the work | Untick the files (or click lines) you don't want in this commit |
| Throw away a change | Right-click the file → **Discard changes…** Then tell your agent (prompt above) |
| Commit | Write a summary that says what the commit does, then **Commit to main** |
| Undo your last commit (not yet pushed) | **History** → right-click the commit → **Undo commit**. The changes come back to **Changes** |
| Tag a finished step | **History** → right-click the last commit → **Create Tag…** → `step-NN-done` |
| Send it to GitHub | **Push origin** (tags go with it) |
| Fix a conflict after syncing | GitHub Desktop lists the files. Ask your agent to explain the conflict markers and propose a fix, choose yourself, then commit the merge |
| Check a key never left your computer | Before **Push origin**, read the **Changes** list for `.dev.vars`, `.env` or anything with a key. If one was committed, don't push; ask how to remove it, and rotate the key |

<details>
<summary>Prefer the command line?</summary>

The same moves are `git status`, `git diff`, `git add -p`, `git commit`, `git tag step-NN-done` and `git push --follow-tags`. You run them, not your agent.

</details>

## If you use Codex or OpenCode

The bootcamp works the same in both. Every rule above stays: the agent never commits or pushes, you approve risky commands, keys stay out of files and chats.

| | Claude Code (default) | Codex (optional) | OpenCode (optional) |
| --- | --- | --- | --- |
| Where | The **Code** tab of Claude Desktop | The Codex app, its IDE extension or its CLI | The OpenCode app or its terminal UI |
| Reads the repo's rules from | `CLAUDE.md` (which loads `AGENTS.md`) | `AGENTS.md` | `AGENTS.md` |
| Plan before changing | **Plan** permission mode | Ask for a plan first, in the chat | The **plan** agent, then **build** |
| How it asks you | **Manual** or **Accept edits** mode | Keep approvals on request, and the workspace sandbox (its network is off by default, so a push or deploy has to ask) ([approvals and security](https://learn.chatgpt.com/docs/agent-approvals-security)) | A command no rule allows asks; never start a session with `--auto` ([permissions](https://opencode.ai/docs/permissions/)) |
| Where your rules live | `.claude/settings.local.json` (git-ignored) | `.codex/rules/default.rules` in your fork, which Codex loads only after you trust the project; restart Codex after you change it ([rules](https://learn.chatgpt.com/docs/agent-configuration/rules)) | `opencode.jsonc`, with `deny` rules after any broader `shell` rule, because the last matching rule wins |

Pick one as your main agent for a step and keep it for that step. The book's lessons are written for Claude Code; where a lesson names a Claude Code setting, ask your agent for its equivalent.

## When something goes wrong

| What you see | What to do |
| --- | --- |
| Claude doesn't follow the repo's rules | Check **Instructions** in the session details: the project folder must be your clone's root |
| Claude says it can't read a file outside your fork | Approve the read when it asks, or give it the path (for example `../learn-ai-native-startup/`) |
| A command keeps asking you | Good: read it. If it is routine (`npm test`), add an allow rule with the set-up prompt |
| Claude tried to commit or push | Refuse it. Run the set-up prompt again and check the deny rules |
| The diff is too big to read | Discard it, and ask for a plan in smaller pieces |
| Tests pass in Claude's summary but you didn't see them run | Ask it to run them again and show you the output. A failed test outweighs any summary |
| Your fork is behind and the pull has conflicts | See the conflict row in the table above |
| You ran out of usage in the middle of a step | Make a progress commit, note in `NOTES.md` where you stopped, and start a new session later from that note |
