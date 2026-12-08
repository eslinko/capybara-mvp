# STORY-SCR-CAPY-MCP-10 — Intermediary debt + advance compose

## Meta
- **Key:** `STORY-SCR-CAPY-MCP-10-intermediary-debt-advance-compose`
- **Epic:** `EPIC-SCR-CAPY-MCP` (backlog only this wave — **name≠create** epic tree)
- **Status:** 🔵 Todo
- **Parent REQ:** [`../../requirements/13-mcp-family-tools-and-skill.md`](../../requirements/13-mcp-family-tools-and-skill.md) debt/advance tools footnote (no second REQ)
- **Architecture (Nested tech):** extend [`../../architecture/13-mcp-family-tools-and-skill/02-tools-router-wrap-and-confirm.md`](../../architecture/13-mcp-family-tools-and-skill/02-tools-router-wrap-and-confirm.md) — not a second REQ
- **Gap:** [`../../analysis/gaps-mcp-operator-family-report-2026-12-04.md`](../../analysis/gaps-mcp-operator-family-report-2026-12-04.md) **G-LEDGER-01**
- **Depends:** soft MCP-04 (debt + advance tools) · soft MCP-08 (Bearer unlock) · soft JNORM-08 (mapper amounts/tx Soft≠Live) · soft JNORM-11 (list/projections columns-primary Soft≠Live)
- **Blocks:** operator family report req 2 (Tristan debit+credit)
- **Execution skill:** `javascript-pro` (docs-first)
- **Materialized:** `2026-12-04T10:30:14Z`
- **Pipeline:** name≠create epic tree this wave · tip no flip

## Scope
- Operator/intermediary compose: `debt.summary` + `advance.summary` with `wallet=tristan` (or named child) → one report table (two sections / two `outstanding_human`).
- OP semantics: advance = **кредит**; debt = **дебит**.
- Document: combined MCP tool `ledger.combined` **Absent by design** — do not invent.
- Read-only: both tools without confirm (`READ_ONLY_DEBT_OPS` / `READ_ONLY_ADVANCE_OPS`).

## Out of scope
- Invent `ledger.combined` MCP tool · mutate debt/advance without OP · tip/pkg flip · host toolRegistry invent · invent Live journal Pass · epic task-tree scaffold

## Verified current state (Code Facts)
- Tools Present: `debt.summary` · `advance.summary` — [`../../../../host/mcp/toolRegistry.js`](../../../../host/mcp/toolRegistry.js) `FAMILY_MCP_TOOLS` · MCP-04 Done.
- Confirm: read-only carve-out — [`../../../../host/mcp/actionInvoker.js`](../../../../host/mcp/actionInvoker.js) `READ_ONLY_DEBT_OPS` / `READ_ONLY_ADVANCE_OPS`.
- **Journal data path:** MCP does **not** read PG columns; invoke → Actions → `listDebtPayloads` / `listAdvancePayloads` → `payloadPreferNormalizedColumns` → nested **`amounts.amount`** in projections ([`DebtLedgerAction.js`](../../../../packages/core/src/actions/DebtLedgerAction.js) · [`AdvanceLedgerAction.js`](../../../../packages/core/src/actions/AdvanceLedgerAction.js)). Column `amount_raw` is **not** SSOT for compose until soft JNORM-08 + JNORM-11 Soft≠Live.
- USER-MANUAL: separate journals action 6 / 7.
- Combined tool **Absent** — gap G-LEDGER-01.
- Soft≠Live: compose docs ≠ invent Live ledger Pass / REQ-13 Done · ≠ invent column-primary ledger honesty before JNORM-11.

## Acceptance Criteria
- [ ] AC-M10-01: Compose procedure Present — two read calls → merged debit/credit table
- [ ] AC-M10-02: Tool ids + OP semantics Present (advance=credit · debt=debit)
- [ ] AC-M10-03: Explicit non-goal — no invent `ledger.combined`
- [ ] AC-M10-04: Soft≠Live · Bearer prerequisite pointed to MCP-08
- [ ] AC-M10-05: Soft≠Live honesty — compose inherits blob/`amounts.amount` path; soft JNORM-08/11 for columns-primary money Soft≠Live

## Nested tech
- Extend arch-13 [`02-tools-router-wrap-and-confirm.md`](../../architecture/13-mcp-family-tools-and-skill/02-tools-router-wrap-and-confirm.md): operator compose of debt+advance summaries; combined tool non-goal.
- REQ-13 debt/advance footnote only — **not** a second REQ.

## Nested T + Code Facts (in STORY only — no epic trees)
| ID | Title | Code Facts / target |
|----|-------|---------------------|
| t01 | Compose procedure | Target intermediary bootstrap · name≠create until OP/P3 · or MCP-TOOLS-REFERENCE |
| t02 | Tool ids + OP semantics | `debt.summary` · `advance.summary` · wallet |
| t03 | Arch-13/02 extend | [`02-tools-router-wrap-and-confirm.md`](../../architecture/13-mcp-family-tools-and-skill/02-tools-router-wrap-and-confirm.md) |

## Validation Gate (when implemented)
- [ ] t01–t03 Done · AC-M10-01…04 PASS
- Soft≠Live · do **not** invent combined ledger tool / Live Pass

## Handoff
Await OP P1.3 / P3 · tip no flip · source retained.
