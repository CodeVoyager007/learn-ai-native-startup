# Deploy checklist

There are two Workers, made from the same code and the same `cloudflare.config.ts`:

| Worker | For | Deploy command |
| --- | --- | --- |
| `expiry-tracking-staging` | Every change first. Made-up data only, never a real bill | `npx cf deploy --mode staging` |
| `expiry-tracking` | The live app | `npx cf deploy` |

Staging is set up but **not deployed yet** (27 December 2026). It has its own storage, queue, workflows, keys and Neon branch, called `staging`. The `test` branch isn't used, because the database tests empty it. It has no WhatsApp keys, so a WhatsApp change can't be fully checked there.

The founder says yes before each deploy, to either one.

## Before

- [ ] All tests pass with no key: `npx vitest run`
- [ ] Screens and types: `npm run test:screens`, `npm run typecheck`
- [ ] Database and cross-tenant tests pass on the Neon `test` branch, never on the live one, because they empty it: `node --env-file=$HOME/.expiry-test.env node_modules/vitest/vitest.mjs run --no-file-parallelism test/contract`
- [ ] A new migration has run on the `test` branch first
- [ ] The diff was read, and holds no secret and no real person's details
- [ ] The work is committed, and the live version ID is written down for going back
- [ ] The same commit is on staging, and the checks under After passed there
- [ ] No shop is in the middle of a bill, once shops are using it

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
