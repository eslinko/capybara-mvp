# STORY-SCR-CAPY-DEBT-01 — Debt journal + remainder projection

## Meta
- **Key:** `STORY-SCR-CAPY-DEBT-01-journal-and-projection`
- **Epic:** `EPIC-SCR-CAPY-DEBT`
- **Status:** 🟢 Done (P3 2026-10-26T20:08:14Z) · pkg-000035 · gate PASS
- **Parent REQ:** [`../../requirements/01-child-debt-accounting.md`](../../requirements/01-child-debt-accounting.md)
- **Architecture:** [`../../architecture/01-child-debt-accounting/01-journal-and-projection.md`](../../architecture/01-child-debt-accounting/01-journal-and-projection.md)
- **Depends:** —
- **Blocks:** DEBT-02…06
- **Execution skill:** `javascript-pro`

## Scope
- Отдельный append-only Debt NDJSON (не payment `logs/capybara/{wallet}.ndjson`).
- Нарезка: per-child под accounting scope (mode/chain/token/pool); mock/prod split по аналогии as-is.
- Проекция остатка: `исходная + штрафы − погашения − прощения` (REQ §3); точная арифметика токена, без float.
- Логические поля событий: schema version, event_id, debt_id, child, scope, timestamps, type, amounts, remainder before/after (REQ §10.4).
- File-lock / сериализация на файл ребёнка (REQ §10.6); примитив (flock vs mkdir) выбрать при реализации.
- Повреждённые строки не молча пропускать при проекции (REQ §10.5).

## Out of scope
- CLI action / env ops; limits file; repay transfer; sanctions flow; USER-MANUAL.

## Verified current state
- Payment NDJSON: `packages/core/src/daily-payments/ndjsonLogWriter.js`, `ndjsonLogReader.js` (`DEFAULT_LOG_DIR` → `logs/capybara`).
- Debt modules: отсутствуют → создать при реализации (path TBD в P1.3, без выдуманных API сверх REQ).
- Arch lock: separate journal + per-child.

## Acceptance Criteria
- [x] Unit: create/fine/forgive events → projected remainder matches REQ §3 / AC-25 foundation
- [x] Mock vs prod paths isolated (prep AC-18)
- [x] Scope isolation: смена chain/token/pool не смешивает журналы (prep AC-23)
- [x] Payment journal files unchanged by Debt writer

## Точки в коде
- Known: `packages/core/src/env-path.js` (`CAPYBARA_ROOT`)
- Debt: `packages/core/src/debt/debtPath.js`, `debtLock.js`, `debtProjection.js`, `debtWriter.js`

## Dependencies
None.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Path resolver scope + child + mock/prod | Корень `logs/capybara/debt/`; prod vs `mock/`; scope dir = стабильный ключ mode+chainId+token+pool; файл `<child>.ndjson`. **Arch:** [`01-journal-and-projection.md`](../../../architecture/01-child-debt-accounting/01-journal-and-projection.md) decisions 2–3; [`00-overview.md`](../../../architecture/01-child-debt-accounting/00-overview.md) Ownership |
| t02 | Append-only writer | Запись событий с schema version, event_id и metadata (§10.4 / logical kinds). **Arch:** [`01-journal…`](../../../architecture/01-child-debt-accounting/01-journal-and-projection.md) Logical event kinds |
| t03 | File lock (mkdir) | Exclusive mkdir-lock рядом с child NDJSON; сериализация изменений остатка. **Arch:** [`00-overview`](../../../architecture/01-child-debt-accounting/00-overview.md) Open questions / REQ §10.6 via 01 |
| t04 | Projection remainder | Проекция по §3; bare intent/pending **не** уменьшают остаток. **Arch:** [`01-journal…`](../../../architecture/01-child-debt-accounting/01-journal-and-projection.md) decisions 4, 6 |
| t05 | Corrupt-line fail | Битые строки → ошибка, не silent skip при availability/repay. **Arch:** [`01-journal…`](../../../architecture/01-child-debt-accounting/01-journal-and-projection.md) decision 6 |
| t06 | Unit fixtures | Fixture journal → remainder; mock/prod и scope isolation. **Arch:** [`00-overview`](../../../architecture/01-child-debt-accounting/00-overview.md) Verify |

## Validation Gate
- [x] `cd capybara && npm test` (новые unit для projection)
