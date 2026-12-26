# MCP tools (step 21)

What a shop's people can do with the product from inside Claude or ChatGPT.

## The founder's design, 26 December 2026

In the founder's own words, written before anything was built:

1. **list_expiring_stock**: medicines expiring or expired within N days. Use for "what's expiring". Not for bills. Input: days (1-90). Read-only.
2. **get_stock_value_at_risk**: total value of expiring stock, computed in code, citing period, as-of date and entries. Use for "how much money is at risk". Input: days. Read-only.
3. **list_pending_approvals**: bills and returns waiting for approval. Bill amounts shown only to owner and reviewer. No input. Read-only.
4. **propose_return**: makes a return draft for one batch; nothing changes until someone approves on the signed page. Input: batch id, quantity. Not read-only, not destructive.
5. **get_approval_link**: gives the signed approval link for a pending item. Approval never happens in chat. Input: item id. Read-only.

No bill photo tool: photos come through WhatsApp.

Viewer rule: C (viewers keep seeing expiring-stock prices, but not purchase bills or spending). Reviewer sees what the owner sees.

## What changed after the co-founder argued the other side

| Point raised | The founder's decision |
| --- | --- |
| `get_approval_link` cancels the previous link and issues a new one, so "read-only" would be a false hint | Mark it not read-only, and not destructive |
| Step 20 refuses viewers the approvals list, but the design let them see it without amounts | Keep the step 20 rule: a viewer is refused `list_pending_approvals` |
| The step asks for resources and a prompt, and the design had none | Two resources and one prompt, below |
| Tools 1 and 2 overlap | Both built as designed; the tool-selection eval shows whether the model mixes them up |

## Who may use what

Checked in code on every call, from `src/tenant/roles.ts`.

| Tool | Owner | Reviewer | Viewer | Read-only | Destructive |
| --- | --- | --- | --- | --- | --- |
| `list_expiring_stock` | yes | yes | yes | yes | no |
| `get_stock_value_at_risk` | yes | yes | yes | yes | no |
| `list_pending_approvals` | yes | yes | no | yes | no |
| `propose_return` | yes | yes | yes | no | no |
| `get_approval_link` | yes | only for what someone else sent | no | no | no |

Step 22 added four tools for checking a waiting bill; see `screens.md`. Step 23 added `start_expiry_run` (owner only) and `get_job_status` (owner and reviewer), and `propose_return` now asks the person first; see `long-work.md`.

No tool is destructive, because none can approve, delete or change stock. No tool takes a company, shop or user ID.

## Resources and prompt

| Kind | Name | What it holds |
| --- | --- | --- |
| Resource | `expiry://report/next-30-days` | The caller's own shop's 30-day expiry report |
| Resource | `expiry://rules/expired-medicines` | The approved rule on expired medicines, with its version |
| Prompt | Check this month's expiring stock | Lists the stock, its value and what is waiting, then suggests returns without making any |

## Limits to say out loud

- The ledger does not record sales, so a batch that was partly sold still counts in full. Every money answer says so.
- Values use the buying price on the confirmed bill.
- A bill amount in the approvals list is what the AI read from the photo. Nobody has checked it yet.
- Questions about purchases, sales, profit or cash cannot be answered. The answer says that plainly.

The full descriptions the model reads are in `src/tools/`, one file per tool.
