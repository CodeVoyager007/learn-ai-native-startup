# Deploy checklist

There are two Workers, made from the same code and the same `cloudflare.config.ts`:

| Worker | For | Deploy command |
| --- | --- | --- |
| `expiry-tracking-staging` | Every change first. Made-up data only, never a real bill | `npx cf deploy --mode staging` |
| `expiry-tracking` | The live app | `npx cf deploy` |

Staging was **first deployed on 28 December 2026** (version `780e58e7`). It has its own storage, queue, workflows, keys and Neon branch, called `staging`. The `test` branch isn't used, because the database tests empty it. It has no WhatsApp keys, so a WhatsApp change can't be fully checked there.

The founder says yes before each deploy, to either one.

## The first staging deploy

Done on 28 December 2026 up to step 5: all 12 migrations on an empty database, both queues, the 58 lines of our approved rules, and the deploy. The founder set the six secrets the same day, and a made-up shop could sign up, add two documents and see both become searchable.

1. Founder: in Neon, make a new branch called `staging` from the live one, **schema only**, so no live row is copied. If Neon doesn't offer that, make an empty database on it. Save its connection string as `DATABASE_URL=...` in `~/.expiry-staging.env`, outside the repo.
2. Check that its address is not the live one or the `test` one, without printing any of them.
3. Apply the migrations it doesn't have, up to `0012_document_dates.sql`.
4. Make the queues `expiry-tracking-staging-outbox` and `expiry-tracking-staging-outbox-dead`, if they are missing.
5. `npx cf deploy --mode staging`
6. Founder: set the secrets in their own terminal: `DATABASE_URL`, `BETTER_AUTH_SECRET`, `EXPIRY_APPROVAL_KEY`, `PUBLIC_BASE_URL`, `GEMINI_API_KEY`, and `EXPIRY_WEBHOOK_KEY` for the monthly run and the nightly clean-up. Each one differs from the live app's, except the Google key. **Always add `--worker expiry-tracking-staging`. Without it, the command changes the live app.**
7. Run the checks under After, with a made-up shop.

## Waiting to go live

| What | From | Needs |
| --- | --- | --- |
| Whole approvals, bill repair and time limits | Step 28 | A deploy |
| The feedback table, `0006_feedback.sql` | Step 26 | The migration only. The app doesn't use it; the founder's command does |
| The access log, monthly access check and daily clean-up, `0007_access_log.sql` | Step 33 | The migration **first**, then a deploy. The owner's page reads the new tables |
| The job that deletes a shop, `0008_shop_deletion.sql` | Step 30 | The migration **first**, then a deploy. Then one trial with a made-up shop |
| Worker switches, data rules for the AI, and the read-only API, `0009_platform.sql` | Step 29 | The migration **first**. Then set `TEST_SHOPS` to the made-up shops, with commas. **Without it, the chat sends nothing to the AI**, because every shop counts as real on the free plan. Then a deploy |
| Search by meaning, `0010_documents.sql`, `0011_approvers.sql` and `0012_document_dates.sql` | Step 32 | All three migrations **first**, then a deploy, then `scripts/publish-knowledge.mjs` once. It connects Workers AI, inside its free daily amount |
| No messages to a phone that moved to another shop | Step 30 | A deploy |

## Before

- [ ] All tests pass with no key: `npx vitest run`
- [ ] Screens and types: `npm run test:screens`, `npm run typecheck`
- [ ] Database and cross-tenant tests pass on the Neon `test` branch, never on the live one, because they empty it: `node --env-file=$HOME/.expiry-test.env node_modules/vitest/vitest.mjs run --no-file-parallelism test/contract`
- [ ] A new migration has run on the `test` branch first
- [ ] The diff was read, and holds no secret and no real person's details
- [ ] The work is committed, and the live version ID is written down for going back
- [ ] The same commit is on staging, and the checks under After passed there
- [ ] No shop is in the middle of a bill, once shops are using it
- [ ] If this changes what we store, who sees it, how long we keep it or which company handles it: `../../docs/security/` (security page, subprocessors, retention, questionnaire) and `../../docs/privacy-notice.md` are updated first

## Deploy the live app

1. New migration only: `node --env-file=.dev.vars scripts/apply-migration.mjs 000N_name.sql`. It must only add things, so the old version keeps working.
2. `npx cf deploy --message "step-NN: what changed"`
3. A new secret: `npx cf workers secrets update NAME`, run by the founder in their own terminal.

## After

- [ ] `/app` opens, and `/mcp` and `/api/v1/me` answer 401 to someone not signed in
- [ ] One read-only request on the demo shop works and writes one usage row
- [ ] The logs show no new error

## Going back

If a check fails, go back at once, then find out why:

```bash
npx cf workers deployments create --worker expiry-tracking --strategy percentage --versions '[{"version_id":"OLD-VERSION-ID","percentage":100}]'
```

A new table can stay. Data written in between stays too.
