## Task workspace — `task-scr-capybara-t07-audit-h1-pending-receipt`

- Story: [`../STORY-SCR-CAPY-ADV-04-settle-helper-manual.md`](../STORY-SCR-CAPY-ADV-04-settle-helper-manual.md)
- Prerequisite: ADV-04 P3 Done. Gap GAP-CAPYADV04-H1. `run_mode=capyadv04_audit_followup`

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000047-20261110-capy-adv-04-settle-helper-manual`  
**Skill declared:** javascript-pro  
**Decision Ref:** audit GAP-CAPYADV04-H1 · t07  
**Scaffolded:** 2026-11-10T17:07:37Z  
---

## Task: Read the provider receipt on a pending settle

### Цель
Без `readReceiptFn` читать receipt провайдера так же, как `DebtLedgerAction.readReceipt`. Успешный status дописывает один `settle-settled` и второй transfer не шлёт. Пустой ответ провайдера остаётся pending и журнал не закрывает.

### Code Facts
- `readSettleReceipt` для hash без префикса `mock:` возвращает `null`, если `readReceiptFn` нет (`AdvanceLedgerAction.js` L556–563).
- `action7AdvanceLedger` создаёт action только с router (`actions/index.js` L141).
- Debt читает `provider.getTransactionReceipt` (`DebtLedgerAction.js` L788–796).

### AC/DoD
- [x] Без `readReceiptFn` провайдер со status 1 дописывает `settle-settled` и не шлёт второй transfer; пустой receipt остаётся pending

### Где менять
- `capybara/packages/core/src/actions/AdvanceLedgerAction.js`
- `capybara/tests/unit/advance-settle.test.js`

### Out of scope
- Хук action 4. Отдельная op `reconcile`. Путь `mock:`. `pollForReceipt`. Комментарий `settle is not this action`.

### Проверка
Unit без `readReceiptFn`: status 1 закрывает одним `settle-settled`; пустой receipt оставляет аванс открытым.
