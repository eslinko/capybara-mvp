# STORY-SCR-CAPY-JNORM-08 — Remigrate mapper amounts / timestamps / tx

## Meta
- **Key:** `STORY-SCR-CAPY-JNORM-08-remigrate-mapper-amounts-timestamps-tx`
- **Epic:** `EPIC-SCR-CAPY-JNORM` (backlog only this wave — **name≠create** Nested T epic tree)
- **Status:** 🔵 Todo
- **Parent REQ:** [`../../requirements/16-journal-normalized-columns-user-bind-remigration.md`](../../requirements/16-journal-normalized-columns-user-bind-remigration.md)
- **Architecture:** [`../../architecture/16-journal-normalized-columns-user-bind-remigration/03-remap-remigrate-completeness.md`](../../architecture/16-journal-normalized-columns-user-bind-remigration/03-remap-remigrate-completeness.md) · [`02-schema-alter-and-column-contracts.md`](../../architecture/16-journal-normalized-columns-user-bind-remigration/02-schema-alter-and-column-contracts.md)
- **Gap:** [`../../analysis/jnorm-children-column-only-ledger-view-gaps-2026-12-08.md`](../../analysis/jnorm-children-column-only-ledger-view-gaps-2026-12-08.md) **G-MAP-01 · G-MAP-02 · G-MAP-03**
- **Depends:** soft JNORM-02 (remigrate Present) · soft JNORM-07 (bind Present)
- **Blocks:** soft JNORM-09 · soft JNORM-13
- **Execution skill:** `javascript-pro` (`.cursor/skills/sources/jeffallan-claude-skills/skills/javascript-pro/SKILL.md`)
- **Materialized:** `2026-12-08T11:14:34Z`
- **Soft≠Live:** Soft units / remigrate re-apply ≠ invent Live Pass / REQ-16 Done

## Scope
- Fix [`buildNormalizedColumns`](../../../../packages/core/src/journals/remigrateNormalizedRunner.js) / [`resolveRecordedAt`](../../../../packages/core/src/journals/remigrateNormalizedRunner.js) so debt/advance writer shapes map into columns:
- **G-MAP-01:** `payload.amounts.amount` → `amount_raw` (keep existing `amount` / `amount_raw` fallbacks)
- **G-MAP-02:** `payload.timestamps.recorded_at` → `recorded_at`
- **G-MAP-03:** `payload.tx_hash` **or** `payload.txHash` → column `tx_hash`
- Soft unit for mapper Soft≠Live; remigrate `--apply` re-run Soft≠Live; SQL verify child debt/advance null counts for mapped corpus.

## Out of scope
- `attrs` population (→ JNORM-09) · payload DROP (→ JNORM-13) · residual 743 unbound activity (→ JNORM-12)
- invent Nested T · tip flip · invent Live Pass / REQ-16 Done

## Verified current state
- Live (`bqtehieerguidfyydhxt`, children · gfl): debt/advance `amount_raw` null = n · `recorded_at` null = n · several `tx_hash` null while payload has tx (gap analysis §0 `2026-12-08`).
- **Code Facts — writer → mapper mismatch:**

| Field | Writer payload path | Mapper reads today (`buildNormalizedColumns`) |
|-------|---------------------|-----------------------------------------------|
| amount | `payload.amounts.amount` ([`debtWriter.js`](../../../../packages/core/src/debt/debtWriter.js) · [`advanceWriter.js`](../../../../packages/core/src/advance/advanceWriter.js)) | top-level `payload.amount` else `amount_raw` — **not** `amounts.amount` |
| time | `payload.timestamps.recorded_at` | `timestamp` \| `ts` \| `date` \| `recorded_at` — **not** `timestamps.recorded_at` |
| tx | `payload.tx_hash` | **`payload.txHash` only** |
| attrs | (type-specific in blob) | always `null` (→ JNORM-09) |

- Mapper file: [`remigrateNormalizedRunner.js`](../../../../packages/core/src/journals/remigrateNormalizedRunner.js).

## Acceptance Criteria
- [ ] AC-MAP-01:: debt/advance events with `amounts.amount` map to non-null `amount_raw`
- [ ] AC-MAP-02:: events with `timestamps.recorded_at` map to non-null `recorded_at`
- [ ] AC-MAP-03:: events with `tx_hash` or `txHash` map to non-null column `tx_hash`
- [ ] AC-MAP-04: remigrate re-apply Soft≠Live · SQL: child gfl debt/advance mapped-corpus null counts for those three columns = 0 (or documented residual Outside corpus Soft≠Live)
- [ ] Soft≠Live explicit · ≠ invent Live Pass / tip flip / REQ-16 Done

## Technical solution
1. Extend `resolveRecordedAt` to read `payload.timestamps?.recorded_at` after existing keys.
2. Extend debt/advance `amount_raw` branch: `amounts.amount` when Present.
3. Extend `tx_hash` branch: `payload.txHash ?? payload.tx_hash`.
4. Soft unit + remigrate `--apply` + SQL counts Soft≠Live.

## Точки в коде
- [`packages/core/src/journals/remigrateNormalizedRunner.js`](../../../../packages/core/src/journals/remigrateNormalizedRunner.js)
- [`scripts/remigrate-journals-normalized.js`](../../../../scripts/remigrate-journals-normalized.js)
- Soft unit under `capybara/tests/unit/`

## Dependencies
soft JNORM-02 · soft JNORM-07 · blocks soft JNORM-09 · soft JNORM-13

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | mapper-amounts-timestamps-tx | Fix `buildNormalizedColumns` / `resolveRecordedAt` for G-MAP-01…03 |
| t02 | soft-unit-mapper-shapes | Soft unit: writer-shaped debt/advance payloads → columns Soft≠Live |
| t03 | remigrate-reapply-sql-verify | `--apply` + SQL null-count gate Soft≠Live |

## Validation Gate
- Soft unit + SQL verify Present after implement wave
- Soft≠Live · name≠create Nested T · ≠ invent Live Pass / REQ-16 Done
