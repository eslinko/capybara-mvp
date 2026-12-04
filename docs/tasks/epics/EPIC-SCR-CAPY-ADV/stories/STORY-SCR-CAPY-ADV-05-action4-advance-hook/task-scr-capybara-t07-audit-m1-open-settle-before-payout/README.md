## Task workspace — `task-scr-capybara-t07-audit-m1-open-settle-before-payout`

- Story: [`../STORY-SCR-CAPY-ADV-05-action4-advance-hook.md`](../STORY-SCR-CAPY-ADV-05-action4-advance-hook.md)
- Prerequisite: ADV-05 P3 Done. Gap GAP-CAPYADV05-M1. `run_mode=capyadv05_audit_followup`

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000048-20261110-capy-adv-05-action4-advance-hook`  
**Skill declared:** javascript-pro  
**Decision Ref:** audit GAP-CAPYADV05-M1 · t07  
**Scaffolded:** 2026-11-10T17:33:04Z  
---

## Task: Refuse an open settle before the payout

### Цель
Уже открытый `settle-intent` или `settle-pending` должен давать `advance settle is already open` в `preflightEmbedded`, до confirm и до activity journal. Выплата и вторая settle-строка не пишутся.

### Code Facts
- `preflightEmbedded` проверяет остаток, child/scope и `balance + payout < remainder`. `findOpenSettleOperation` там нет (`AdvanceLedgerAction.js` L745–752).
- `settleEmbedded` бросает `advance settle is already open` только после этого (`L765–767`).
- `ActivityPayoutAction.execute` вызывает `settleEmbedded` после `stageAndCommitActivityJournal` (`L407–409`).

### AC/DoD
- [x] Уже открытый settle отказывает в `preflightEmbedded` до confirm и до activity journal; payout и вторая settle-строка не пишутся

### Где менять
- `capybara/packages/core/src/actions/AdvanceLedgerAction.js`
- `capybara/tests/unit/advance-action4-hook.test.js`

### Out of scope
- Ручной settle и правило `balance < remainder`. Путь `mock:`. Второй env-ключ. Цели эпика.

### Проверка
```bash
cd capybara && npm test
```
Открытый `settle-pending` и `CAPYBARA_ADVANCE_ID` не пишут payout и не добавляют вторую settle-строку.
