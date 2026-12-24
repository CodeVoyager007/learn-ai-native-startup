Done when: my slice, architecture, scope and spec with 8 failure cases are written and logged, ready for step 18 to build.

## What I did

Draft from the 24 December 2026 session; founder to edit.

- I picked my slice (slice A) and my 10 failure cases from options my co-founder drafted; the choices are mine (24 December 2026).
- Moved step 16's worker spec to `venture/product/docs/foundation-test-spec.md` and updated its references in `venture/docs/foundation-memo.md`, `venture/product/src/pi-worker.ts`, `venture/product/src/sdk-worker.ts` and the test files (comments and test names only; no test logic changed).
- Wrote `venture/product/spec.md` for slice A: the job, inputs, tools, approvals on a signed link (face 2 screen later), outputs, my 10 failure cases (the step asks for at least 8), and the flag window stated as 30 days everywhere, changed from step 14's 90 on 23 December 2026.
- Grew `venture/product/CLAUDE.md` (67 lines, under the 120-line limit): slice A, one core with two faces, shared core, company and authority, KSoR/SSoR/DSoR, accounts holding data, dependencies to avoid, trade-offs, commands and a "never" list, each with a one-line reason.
- Wrote `venture/product/docs/architecture.md`: the four layers with channels above, a table onto the book's six layers, both faces calling one core, the three records (Rule 1 from the KSoR, what one bill's case file holds, the DSoR door's operations, checks, `native-neon` and `fake` adapters, and customer systems that could replace it later), each part marked slice or later with its step, and the four anti-patterns checked.
- Wrote `venture/docs/scope.md`: what the MVP does, 9 tempting features it does not do and why each waits, and the evidence rule: add a feature only when 3 pilot shops ask for it without being prompted. Stockout warnings are refused under that rule.
- Added two rows to `venture/docs/decision-log.md`: "Step 17: slice A" and "Step 17: stockout warnings refused", who decided: Ayesha (founder).
- Kept the retention already drafted in `venture/docs/data-permission.md` (pilot end plus 30 days, delete within 7 days on request) and marked it confirmed by the founder on 24 December 2026; removed the two settled open items (retention, 30 vs 90 flag window).
- Did not redo `venture/product/docs/sessions/template.md` or `log.md` (already written).
- Ran `npm test`: 4 files, 10 tests passed. `npm run typecheck`: exit 0, clean. Both in WSL Ubuntu from `venture/product/` after moving the spec. Not verified: the slice itself (not built yet), and the draft MM/YY convention still needs the domain expert.

## Gilsdorf grades

## Second AI review (ChatGPT)

## What I'd do differently

## Practice:

## Reflection
