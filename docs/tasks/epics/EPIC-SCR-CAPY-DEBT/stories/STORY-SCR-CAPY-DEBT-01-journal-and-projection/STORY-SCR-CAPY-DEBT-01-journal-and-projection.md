# STORY-SCR-CAPY-DEBT-01 — Debt journal + remainder projection

## Meta
- **Key:** `STORY-SCR-CAPY-DEBT-01-journal-and-projection`
- **Epic:** `EPIC-SCR-CAPY-DEBT`
- **Status:** 🟢 Done (P3 2026-10-26T20:08:14Z)
- **Parent REQ:** [`../../../../../requirements/01-child-debt-accounting.md`](../../../../../requirements/01-child-debt-accounting.md)
- **Architecture:** [`../../../../../architecture/01-child-debt-accounting/01-journal-and-projection.md`](../../../../../architecture/01-child-debt-accounting/01-journal-and-projection.md)
- **Depends:** —
- **Blocks:** DEBT-02…06
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-debt/STORY-SCR-CAPY-DEBT-01-journal-and-projection.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-debt/STORY-SCR-CAPY-DEBT-01-journal-and-projection.md`
- **Package:** `pkg-000035-20261026-capy-debt-01-journal-and-projection`

Debt modules stay CommonJS. Do not mix ESM. Do not edit the payment NDJSON writer.

## Scope
- Отдельный append-only Debt NDJSON (не payment `logs/capybara/{wallet}.ndjson`).
- Нарезка: per-child под accounting scope (mode/chain/token/pool); mock/prod split по аналогии as-is.
- Проекция остатка: `исходная + штрафы − погашения − прощения` (REQ §3); точная арифметика токена, без float.
- Логические поля событий: schema version, event_id, debt_id, child, scope, timestamps, type, amounts, remainder before/after (REQ §10.4).
- File-lock / сериализация на файл ребёнка (REQ §10.6); примитив (flock vs mkdir) выбрать при реализации.
- Повреждённые строки не молча пропускать при проекции (REQ §10.5).

## Out of scope
- CLI action / env ops; limits file; repay transfer; sanctions flow; USER-MANUAL.

## Acceptance Criteria
- [x] Unit: create/fine/forgive events → projected remainder matches REQ §3 / AC-25 foundation
- [x] Mock vs prod paths isolated (prep AC-18)
- [x] Scope isolation: смена chain/token/pool не смешивает журналы (prep AC-23)
- [x] Payment journal files unchanged by Debt writer

## Точки в коде
- Known: `packages/core/src/env-path.js` (`CAPYBARA_ROOT`)
- Debt: `packages/core/src/debt/debtPath.js`, `debtLock.js`, `debtProjection.js`, `debtWriter.js`

## Task queue (pkg-000035)

| # | Task | Status |
|---|------|--------|
| t01 | [task-scr-capybara-t01-debt-path-scope](task-scr-capybara-t01-debt-path-scope/README.md) | ✅ Done |
| t02 | [task-scr-capybara-t02-debt-append-writer](task-scr-capybara-t02-debt-append-writer/README.md) | ✅ Done |
| t03 | [task-scr-capybara-t03-debt-mkdir-lock](task-scr-capybara-t03-debt-mkdir-lock/README.md) | ✅ Done |
| t04 | [task-scr-capybara-t04-debt-remainder-projection](task-scr-capybara-t04-debt-remainder-projection/README.md) | ✅ Done |
| t05 | [task-scr-capybara-t05-debt-corrupt-line-fail](task-scr-capybara-t05-debt-corrupt-line-fail/README.md) | ✅ Done |
| t06 | [task-scr-capybara-t06-debt-unit-fixtures](task-scr-capybara-t06-debt-unit-fixtures/README.md) | ✅ Done |
| t07 | [task-scr-capybara-t07-story-acceptance-verification](task-scr-capybara-t07-story-acceptance-verification/README.md) | ✅ Done |

## Validation Gate
- [x] `cd capybara && npm test` (новые unit для projection)
**Validated:** PASS 2026-10-26T20:08:14Z · npm test 219 passing  
**Gate stub:** [story-acceptance-gate-STORY-SCR-CAPY-DEBT-01-journal-and-projection.md](story-acceptance-gate-STORY-SCR-CAPY-DEBT-01-journal-and-projection.md)
