## Task workspace — `task-scr-capybara-t07-unit-repay-reconcile`

- Story: [`../STORY-SCR-CAPY-DEBT-04-repay-intent-reconcile.md`](../STORY-SCR-CAPY-DEBT-04-repay-intent-reconcile.md)
- Prerequisite: t01–t06

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** ✅ Done  
**Wave:** `pkg-000038-20261026-capy-debt-04-repay-intent-reconcile`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-04 · t07  
**Scaffolded:** 2026-10-26T20:58:09Z  
**Closed:** 2026-10-26T21:04:23Z  
---

## Task: Unit repay/reconcile

### Цель
AC-02/03/04/20/21 + assert no charge NDJSON.

### Code Facts
- Tests live under `capybara/tests/unit/`. Stay CommonJS (`require`).
- AC-22 is the existing debt-file lock where a unit can show it. Do not invent a second lock.
- Suite command: `cd capybara && npm test`.

### AC/DoD
- [x] AC-02, AC-03, AC-04, AC-20, AC-21, AC-22 (lock/unit где feasible)
- [x] AC-24: action 3 unchanged; charge alone does not settle debt
- [x] Unit: intent → mock transfer → settle; reconcile idempotency; no charge NDJSON row

### Где менять
- `capybara/tests/unit/**`

### Out of scope
- Sanctions dialog (DEBT-05); изменение поведения action 3

### Проверка
`cd capybara && npm test` exits 0.
