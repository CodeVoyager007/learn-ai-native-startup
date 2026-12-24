# Product instructions

## Pinned versions

- `agents` 0.35.x (installed 0.35.1)
- `@earendil-works/pi-durable` 1.8.x (installed 1.8.0)
- `@earendil-works/pi-ai` 1.8.x (installed 1.8.0)
- `@openai/agents` 0.23.x (installed 0.23.2)
- `zod` 4.x (installed 4.6.7)
- `cf` 1.0.x (installed 1.0.0)
- Node 24 (installed 24.22.1)

Do not upgrade or swap these versions without the founder's approval.

## Rules

1. Read `node_modules/@earendil-works/pi-durable/README.md` before using any Pi API.
2. Never guess an API. Check the installed package's documentation and types first.
3. Tools with side effects save their idempotency key with `api.memo()` before the side effect.
4. Keys never go in files. The founder enters secrets in their own terminal; `.dev.vars` is gitignored.
