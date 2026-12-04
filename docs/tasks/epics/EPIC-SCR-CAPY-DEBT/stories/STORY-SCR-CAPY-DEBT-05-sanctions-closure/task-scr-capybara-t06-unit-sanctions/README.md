## Task workspace — `task-scr-capybara-t06-unit-sanctions`

- Story: [`../STORY-SCR-CAPY-DEBT-05-sanctions-closure.md`](../STORY-SCR-CAPY-DEBT-05-sanctions-closure.md)
- Prerequisite: t01–t05

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** ✅ Done (P3 2026-10-26T21:33:55Z)  
**Wave:** `pkg-000039-20261026-capy-debt-05-sanctions-closure`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-05 · t06  
**Scaffolded:** 2026-10-26T21:25:01Z  
**Closed:** 2026-10-26T21:33:55Z  
---

## Task: Unit sanctions

### Цель
Покрыть AC-15, AC-16, AC-17 и строку нерешённого закрытия в сводке. Чужой долг не меняется.

### Code Facts
- `tests/unit/debt-ledger-ops.test.js` uses `sanction-add` as the unknown op. Point that assertion at another unknown string once `sanction-add` is real.
- Stay CommonJS. Do not edit `ChargeToPoolAction.js`.

### AC/DoD
- [x] AC-15, AC-16, AC-17
- [x] Summary shows unresolved closure decisions (FR-09)
- [x] Foreign debt untouched
- [x] `cd capybara && npm test` exit 0

### Где менять
- `capybara/tests/unit/**`

### Out of scope
- Device automation; notifications; UI

### Проверка
Unit: dual sanctions leave/cancel; interrupt + resolve-closure; foreign debt untouched.
