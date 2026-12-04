## Task workspace — `task-scr-capybara-t01-sanction-add-cancel-gadgets`

- Story: [`../STORY-SCR-CAPY-DEBT-05-sanctions-closure.md`](../STORY-SCR-CAPY-DEBT-05-sanctions-closure.md)
- Prerequisite: DEBT-01 and DEBT-03 Done

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** ✅ Done (P3 2026-10-26T21:33:55Z)  
**Wave:** `pkg-000039-20261026-capy-debt-05-sanctions-closure`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-05 · t01  
**Scaffolded:** 2026-10-26T21:25:01Z  
**Closed:** 2026-10-26T21:33:55Z  
---

## Task: sanction-add and sanction-cancel

### Цель
Писать `sanction-add` и `sanction-cancel` в Debt journal. Гаджеты принимают явные даты. Один и тот же час за день показывается один раз, со списком причин. Управления устройствами нет.

### Code Facts
- `sanction-add` is still an unknown `CAPYBARA_DEBT_OP`.
- `debtProjection.js` already treats `sanction-add` and `sanction-cancel` as zero-delta.
- `gadget_minutes` already loads from debt limits. The start value is 60.
- Stay CommonJS. Do not edit `ChargeToPoolAction.js`.

### AC/DoD
- [x] `sanction-add` / `sanction-cancel` append journal rows
- [x] Duplicate gadget day → merged display (FR-06)
- [x] No device control

### Где менять
- `capybara/packages/core/src/actions/DebtLedgerAction.js`

### Out of scope
- Device automation; notifications; UI

### Проверка
Two gadget sanctions on the same date display as one hour and list both reasons. The remainder does not change.
