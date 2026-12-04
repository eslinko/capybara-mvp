## Task workspace — `task-scr-capybara-t01-settle-helper`

- Story: [`../STORY-SCR-CAPY-ADV-04-settle-helper-manual.md`](../STORY-SCR-CAPY-ADV-04-settle-helper-manual.md)
- Prerequisite: ADV-01 Done, ADV-03 Done

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000047-20261110-capy-adv-04-settle-helper-manual`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ADV-04 · t01  
**Scaffolded:** 2026-11-10T16:52:55Z  
---

## Task: Settle-helper API

### Цель
Общая проверка open/scope/child и clawback на весь remainder. Своего CLI op нет. Позже этот helper вызывает ADV-05. Имя файла выбирается при реализации и не является AC.

### Code Facts
- Остаток считает `projectAdvanceRemainder` (`advanceProjection.js`). `settle-settled` и `forgive` закрывают его.
- `LEDGER_OPS` пока `issue`, `forgive`, `summary`, `show` (`AdvanceLedgerAction.js` L12).

### AC/DoD
- [x] AC-06 manual settle after payout without ID

### Где менять
- `capybara/packages/core/src/advance/`

### Out of scope
- Action 4 hook. Частичный settle. Вызов `ChargeToPoolAction`.

### Проверка
Helper возвращает полный открытый остаток того же child и scope.
