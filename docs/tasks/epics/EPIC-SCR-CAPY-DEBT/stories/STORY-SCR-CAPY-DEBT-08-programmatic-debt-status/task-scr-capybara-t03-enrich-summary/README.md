## Task workspace — `task-scr-capybara-t03-enrich-summary`

- Story: [`../STORY-SCR-CAPY-DEBT-08-programmatic-debt-status.md`](../STORY-SCR-CAPY-DEBT-08-programmatic-debt-status.md)
- Prerequisite: DEBT-01…07 Done

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000042-20261109-capy-debt-08-programmatic-debt-status`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-08 · t03  
**Scaffolded:** 2026-11-09T12:08:24Z
**Closed:** 2026-11-09T12:14:37Z  
---

## Task: Enrich summary

### Цель
Добавить в `summary` человеческий outstanding, путь журнала, scope и mode. Сумма остатка остаётся bigint-сложением `card.remainder`. Те же путь и scope отдать в `show`.

### Code Facts
- `summary()` уже считает `outstanding` как сумму `BigInt(card.remainder)`.
- `journalPath` — `getChildDebtPath` того же scope, что writer (`mode--chain--token--pool`).
- `action6DebtLedger` не передаёт `debtRoot`. Боевой путь — `logs/capybara/debt/`. Тесты этот каталог не открывают.
- `amount_unit` на payload: `token_raw`.

### AC/DoD
- [x] `CAPYBARA_DEBT_OP=summary` через CLI печатает JSON со `op: "summary"`, `outstanding` (raw), `outstanding_human`, `debts[]`, `journalPath`, `amount_unit`
- [x] `outstanding` = Σ `debts[].remainder` (bigint-safe)

### Где менять
- `capybara/packages/core/src/actions/DebtLedgerAction.js`
- `capybara/packages/core/src/debt/debtPath.js`

### Out of scope
- Новый корень журнала как операторский контракт. Actions 2/3/4.

### Проверка
`outstanding` равен сумме remainder. `journalPath` совпадает с путём writer для того же ребёнка и scope.
