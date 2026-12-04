## Task workspace — `task-scr-capybara-t02-manual-vs-overdue-block`

- Story: [`../STORY-SCR-CAPY-DEBT-05-sanctions-closure.md`](../STORY-SCR-CAPY-DEBT-05-sanctions-closure.md)
- Prerequisite: t01

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done (P3 2026-10-26T21:33:55Z)  
**Wave:** `pkg-000039-20261026-capy-debt-05-sanctions-closure`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-05 · t02  
**Scaffolded:** 2026-10-26T21:25:01Z  
**Closed:** 2026-10-26T21:33:55Z  
---

## Task: Manual block is not overdue

### Цель
Ручной block-new-debts включает `manualBlock`. Просрочка остаётся своей причиной и не создаёт санкцию. Снятие одной блокировки оставляет другую.

### Code Facts
- `checkNewDebt` already separates `overdue` from `manual_block`.
- `manualBlock` is a caller flag. This task sets it from an active sanction.
- Stay CommonJS. Do not edit `ChargeToPoolAction.js`.

### AC/DoD
- [x] Overdue auto-block ≠ manual sanction (FR-08)
- [x] Снятие одной из двух блокировок не снимает другую

### Где менять
- `capybara/packages/core/src/actions/DebtLedgerAction.js`
- Call site of `checkNewDebt` in `capybara/packages/core/src/debt/debtAvailability.js`

### Out of scope
- Device automation; notifications; UI

### Проверка
An overdue debt denies create with reason `overdue` and writes no sanction. Two manual blocks stay until each one is cancelled.
