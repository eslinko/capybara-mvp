# MCP payout.daily — Phase-A preview fence (Soft≠Live)

Operator path for gap **G-PAY-01**: family report req 3 («таблица выплат») **without** inventing `payout.summary` or a historical journal read tool.

## Prerequisites

1. **Bearer** — [`MCP-DUALAUTH-BEARER-REFRESH-RUNBOOK.md`](./MCP-DUALAUTH-BEARER-REFRESH-RUNBOOK.md) (MCP-08 · G-AUTH-01).
2. **Catalog fact:** `payout.daily` is action **2** in `FAMILY_MCP_TOOLS` — there is **no** `payout.summary` / payout history tool.

## OP semantics (fixed)

| Ask slice | Organic MCP path | Notes |
|-----------|------------------|-------|
| (a) Reconcile preview per wallet | `payout.daily` **without** `confirm_token` | Phase-A preview JSON only — **do not** mutate |
| (b) Daily rates `CAPY_DAILY_*` | Env / `capybara.env` reference | **Справочно** Soft ≠ Live reconcile from preview alone |
| (c) Historical payout journal as MCP read | **Unknown** / **Absent** | No history tool in catalog; NDJSON/file path is action internals Soft≠Live |

## Phase-A preview procedure (per wallet)

1. After DualAuth Bearer is active in the MCP client, call `payout.daily` with `wallet: <child>` (optional `from` / `to` when narrowing period).
2. **Omit** `confirm_token` on this call — `actionNeedsConfirmToken` is true for action 2, so host returns Phase-A: `needs_confirm`, `confirm_token`, and `preview` (`host/mcp/actionInvoker.js`).
3. Treat the response as **operator preview material** for the payout table row for that wallet — reconcile math / side-effects **do not** run until Phase B.
4. Repeat for each child wallet needed in the report (e.g. tristan, bastian) as separate Phase-A calls.

## Fence (mandatory)

- **Do not** immediately re-call the same args with the returned `confirm_token` unless OP **explicitly** orders payout mutation.
- Phase-A preview ≠ «we paid on-chain» claim ≠ historical journal Pass.
- Preview JSON (`toolId`, `action`, `previewHash`, `argsLite`) is the honest Soft envelope per arch-15 U2 — not a fabricated payout table.

## Activity / period path (Soft≠Live honesty)

Daily reconcile reads activity via `DailyPaymentsAction` → `ndjsonLogReader.js`:

- `readLastLogDate` / period sums use `listActivityPayloads({ mode, child })` when `journalStore` Present.
- Rows are blob-shaped events; day rows use `type === 'day'` and `date` (YYYY-MM-DD).
- **JCUT-06 Soft:** list pagination completeness on large activity tables affects period edge honesty — docs ≠ invent Live Pass for «all historical days» without store evidence.

## Explicit non-goals

- Do **not** invent `payout.summary` in `toolRegistry.js`.
- Do **not** present Phase-A preview as Live mutate Pass or MCP historical journal SSOT.

Soft≠Live · ≠ invent Live mutate Pass / historical journal Pass.