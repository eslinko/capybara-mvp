## Task workspace — `task-scr-capybara-t07-unit-dispatch`

- Story: [`../STORY-SCR-CAPY-DEBT-03-cli-ledger-ops.md`](../STORY-SCR-CAPY-DEBT-03-cli-ledger-ops.md)
- Prerequisite: t01–t06

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** ✅ Done  
**Wave:** `pkg-000037-20261026-capy-debt-03-cli-ledger-ops`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-03 · t07  
**Scaffolded:** 2026-10-26T20:41:37Z  
**Closed:** 2026-10-26T20:49:26Z  
---

## Task: Unit dispatch

### Цель
Action 6 + AC-01/05–07/19/26 offline.

### Code Facts
- Tests live under `capybara/tests/unit/`. Stay CommonJS (`require`).
- Exit classes to cover: validation, cancel, success. Do not invent repay pending-reconcile.
- Suite command: `cd capybara && npm test`.

### AC/DoD
- [x] AC-01, AC-05–07, AC-19, AC-26 (offline/mock where possible)
- [x] Exit codes: validation vs cancel vs success (prep REQ §10.11)
- [x] Unit + CLI dispatch tests for action 6 ledger ops

### Где менять
- `capybara/tests/unit/**`

### Out of scope
- repay / reconcile (DEBT-04); sanction-add/cancel/resolve-closure (DEBT-05)

### Проверка
`cd capybara && npm test` exits 0. New cases cover the AC above offline.
