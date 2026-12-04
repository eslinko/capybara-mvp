## Task workspace — `task-scr-capybara-t02-intent-before-send`

- Story: [`../STORY-SCR-CAPY-ADV-04-settle-helper-manual.md`](../STORY-SCR-CAPY-ADV-04-settle-helper-manual.md)
- Prerequisite: ADV-01 Done, ADV-03 Done

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000047-20261110-capy-adv-04-settle-helper-manual`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ADV-04 · t02  
**Scaffolded:** 2026-11-10T16:52:55Z  
---

## Task: Intent before send

### Цель
Дописать `settle-intent` с `operation_id` до transfer. `settle-failed` не закрывает остаток. Открытый intent или pending возобновляется внутри `settle` и второй перевод не шлёт.

### Code Facts
- `settle-intent` и `settle-pending` уже zero-delta (`advanceProjection.js` L5). Типа `settle-failed` ещё нет: неизвестный тип даёт `EADVANCE_CORRUPT`.
- `appendAdvanceEvent` уже копирует `operation_id` (`advanceWriter.js`).
- Debt etalon: intent до перевода, failed не закрывает, reconcile без второго перевода (`DebtLedgerAction.js` L870, L940). Отдельной подоперации reconcile в REQ §7 нет.

### AC/DoD
- [x] AC-08, AC-09, AC-11

### Где менять
- `capybara/packages/core/src/advance/advanceProjection.js`
- `capybara/packages/core/src/advance/advanceWriter.js`

### Out of scope
- Новая подоперация reconcile. Новое имя env как AC. `CAPYBARA_DEBT_OPERATION_ID`.

### Проверка
Intent записан до перевода. Повтор открытого intent не шлёт второй transfer.
