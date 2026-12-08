# STORY-SCR-CAPY-JNORM-11 — List / projections columns-primary

## Meta
- **Key:** `STORY-SCR-CAPY-JNORM-11-list-projections-columns-primary`
- **Epic:** `EPIC-SCR-CAPY-JNORM` (backlog only — **name≠create** Nested T)
- **Status:** 🔵 Todo
- **Parent REQ:** [`../../requirements/16-journal-normalized-columns-user-bind-remigration.md`](../../requirements/16-journal-normalized-columns-user-bind-remigration.md)
- **Architecture:** [`../../architecture/16-journal-normalized-columns-user-bind-remigration/05-dual-read-retire-end-condition.md`](../../architecture/16-journal-normalized-columns-user-bind-remigration/05-dual-read-retire-end-condition.md) · [`01-components-actions-mcp-store.md`](../../architecture/16-journal-normalized-columns-user-bind-remigration/01-components-actions-mcp-store.md)
- **Gap:** [`../../analysis/jnorm-children-column-only-ledger-view-gaps-2026-12-08.md`](../../analysis/jnorm-children-column-only-ledger-view-gaps-2026-12-08.md) **G-READ-01**
- **Depends:** soft JNORM-10
- **Blocks:** soft JNORM-13
- **Execution skill:** `javascript-pro`
- **Materialized:** `2026-12-08T11:14:34Z`
- **Soft≠Live:** ≠ invent Live Pass / REQ-16 Done

## Scope
- **G-READ-01:** List/dual-read and debt/advance projections work from **columns + attrs** without requiring blob-shaped `payload.amounts.amount` / full blob SoT Soft≠Live.
- Update [`dualReadPreferColumns.js`](../../../../packages/core/src/journals/dualReadPreferColumns.js) and projection readers Soft≠Live so column-primary rows are usable Soft≠Live.
- Soft unit Soft≠Live.

## Out of scope
- DROP `payload` column (→ JNORM-13) · CREATE VIEW migrate (→ JNORM-13)
- invent Nested T · tip flip · invent Live Pass

## Verified current state
- `payloadPreferNormalizedColumns` ([`dualReadPreferColumns.js`](../../../../packages/core/src/journals/dualReadPreferColumns.js) L43–57): starts from `payloadFromRow`; overlay `user_id|family_id|entry_type|recorded_at|amount|currency` only — **`amount`/`currency` Absent in journal DDL**; **`amount_raw` not overlaid**.
- Store list: `list*Payloads` → `payloadPreferNormalizedColumns(row)` ([`PostgresJournalStore.js`](../../../../packages/core/src/journals/PostgresJournalStore.js)).
- Debt/advance consumers hard-read nested `event.amounts.amount`: [`debtProjection.js`](../../../../packages/core/src/debt/debtProjection.js) · [`DebtLedgerAction.js`](../../../../packages/core/src/actions/DebtLedgerAction.js) · [`AdvanceLedgerAction.js`](../../../../packages/core/src/actions/AdvanceLedgerAction.js).
- Soft consumers: MCP-10 compose (`debt.summary` / `advance.summary`) inherits this blob money path until AC-READ-01/02 Done Soft≠Live.
- JNORM-04 Done helpers ≠ consumers columns-primary Soft≠Live.

## Acceptance Criteria
- [ ] AC-READ-01:: list returns usable amounts/time from columns (+ attrs) when payload Absent or minimal Soft≠Live
- [ ] AC-READ-02:: debt/advance projection path does not hard-require `payload.amounts.amount` when `amount_raw` Present
- [ ] Soft≠Live · ≠ invent Live Pass / REQ-16 Done

## Technical solution
1. Prefer columnar fields in dual-read overlay; build synthetic event shape from columns/attrs when blob thin Soft≠Live.
2. Projection adapters: `amount_raw` / `recorded_at` / attrs Soft≠Live.
3. Soft unit Soft≠Live.

## Точки в коде
- [`dualReadPreferColumns.js`](../../../../packages/core/src/journals/dualReadPreferColumns.js)
- [`PostgresJournalStore.js`](../../../../packages/core/src/journals/PostgresJournalStore.js) list path
- Debt/advance projection modules under `packages/core/src/debt/` · `packages/core/src/advance/`

## Dependencies
soft JNORM-10 · blocks soft JNORM-13

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | dual-read-columns-primary | dualReadPreferColumns columns+attrs without blob SoT Soft≠Live |
| t02 | projections-amount-raw | debt/advance projections use columns Soft≠Live |
| t03 | soft-unit-read-path | Soft unit AC-READ-01/02 Soft≠Live |

## Validation Gate
- Soft unit Present · Soft≠Live · name≠create Nested T · ≠ invent Live Pass / REQ-16 Done
