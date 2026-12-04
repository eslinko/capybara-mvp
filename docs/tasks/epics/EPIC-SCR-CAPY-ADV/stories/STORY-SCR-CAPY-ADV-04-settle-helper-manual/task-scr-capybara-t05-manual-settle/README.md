## Task workspace — `task-scr-capybara-t05-manual-settle`

- Story: [`../STORY-SCR-CAPY-ADV-04-settle-helper-manual.md`](../STORY-SCR-CAPY-ADV-04-settle-helper-manual.md)
- Prerequisite: ADV-01 Done, ADV-03 Done

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000047-20261110-capy-adv-04-settle-helper-manual`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ADV-04 · t05  
**Scaffolded:** 2026-11-10T16:52:55Z  
---

## Task: Manual settle sub-op

### Цель
Подоперация `settle` у action 7. Баланс сейчас меньше remainder — ошибка, журнал не пополняется, аванс открыт. Закрытый аванс — ошибка.

### Code Facts
- `execute()` отвергает op вне `LEDGER_OPS` (`AdvanceLedgerAction.js` L168–172). Значение `settle` добавляется к уже существующему `CAPYBARA_ADVANCE_OP`.
- Forgive при remainder 0 уже бросает `advance is already closed` (L437–438). Повторно forgive не переписывать.
- Нехватка баланса в Debt проверяется до intent (`DebtLedgerAction.repay` L848–850).

### AC/DoD
- [x] AC-06 manual settle after payout without ID
- [x] AC-08, AC-09, AC-11
- [x] Insufficient balance → error, advance stays open

### Где менять
- `capybara/packages/core/src/actions/AdvanceLedgerAction.js`
- `capybara/cli/capybara.js` — только если exit code settle ещё не покрыт action 7

### Out of scope
- Preflight action 4 (ADV-05). Частичный и массовый settle. Новое имя env как AC.

### Проверка
Ручной settle закрывает открытый аванс clawback. Повтор и нехватка баланса аванс не закрывают.
