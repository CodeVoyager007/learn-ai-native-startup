# Session template

What every AI session in `venture/product/` starts with and records. Decisions live in files, not in a long chat: a session starts from these files, not from a previous conversation's memory.

Copy the header into `log.md` as the session's entry.

## What each session reads first

Read these in order before changing anything:

1. `venture/CLAUDE.md`: the founder's standing rules and the three roles (co-founder, developer, domain expert).
2. `venture/product/CLAUDE.md`: pinned versions, product rules and the architecture decisions.
3. `venture/product/spec.md`: the one-page spec for the slice and its failure cases.
4. `step-NN-<name>/README.md`: the brief for the step this session works on.
5. `venture/product/docs/sessions/log.md`: the last few entries, to see where the previous session stopped.
6. The files this step names, for example:
   - `venture/product/docs/architecture.md`: the four layers, the two faces and the three records
   - `venture/docs/scope.md`: what the MVP does and does not do, with the evidence rule
   - `venture/docs/decision-log.md`: the founder's recorded decisions
   - `venture/ksor/knowledge/rules/`: the domain expert's approved rules
   - the tests for any code being changed
7. For any Pi Durable API: `node_modules/@earendil-works/pi-durable/README.md` first. Never guess an API.

If two files disagree, the founder's latest recorded decision in `venture/docs/decision-log.md` wins. If two rails conflict, stop and ask the founder.

## Goal and "Done when" (copy this header into log.md)

```markdown
### YYYY-MM-DD · step-NN · short title

- **Goal:** one sentence on what this session is for.
- **Done when:** one checkable sentence, taken from the step's own "Done when".
- **Read first:** the files above that this session uses.
- **May change:** the files this session expects to touch.
- **Out of scope:** what this session will not do.
- **Commands needing my permission:** anything that installs, deletes, deploys or runs a cloud command (for example `cf`, `npm install`, Neon).
```

## What the session records at the end

Fill the same entry in `log.md` before the session closes:

- **What changed:** each file touched, one line on why.
- **Decided:** what was settled, with the row added to `venture/docs/decision-log.md` (or "none"). A decision lives in the decision log; the session log only points to it.
- **Verified:** the tests or commands run and their result (for example `npm test`: 10 passed; `npm run typecheck`: clean). State what was not verified.
- **Failed or skipped:** anything that did not pass or was left out, and why. Never hide a failed test or an unrun check behind a pass.
- **Open:** questions for the founder, and the first thing the next session should read.

## Rules that never change

- Never run `git commit` or `git push`. The founder reviews the diff and commits in GitHub Desktop.
- Never write a real person's name, contact details, shop name or a customer's data in the repo or in an AI chat. Tests use made-up data only.
- No key or secret in any file or chat. The founder sets secrets in their own terminal.
- Never invent evidence. Domain rules are drafts until a qualified professional signs them.
- Ask the founder before deleting, installing or deploying anything. The founder makes the decisions.
