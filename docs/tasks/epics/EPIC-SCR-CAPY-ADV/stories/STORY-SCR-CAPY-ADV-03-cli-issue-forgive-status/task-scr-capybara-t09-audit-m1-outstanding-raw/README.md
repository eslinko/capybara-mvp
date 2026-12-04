## Task workspace — `task-scr-capybara-t09-audit-m1-outstanding-raw`

- Story: [`../STORY-SCR-CAPY-ADV-03-cli-issue-forgive-status.md`](../STORY-SCR-CAPY-ADV-03-cli-issue-forgive-status.md)
- Prerequisite: ADV-03 P3 Done · gap GAP-CAPYADV03-M1 still OPEN

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `run_mode=capyadv03_audit_followup`  
**Skill declared:** javascript-pro  
**Decision Ref:** audit ADV-03 · GAP-CAPYADV03-M1  
**Scaffolded:** 2026-11-10T16:33:00Z  
---

## Task: Scale outstanding cap to token raw

### Цель
Перед `checkNewAdvance` перевести amount-cap `max_advance_outstanding` в `token_raw` теми же decimals, что и сумма issue. Явный `disabled` не умножать. `max_open_advances` не масштабировать.

### Code Facts
- `issue` уже передаёт raw `newAmount` (`AdvanceLedgerAction.js`). Cap из `resolveChildAdvanceLimits` остаётся целым из файла.
- Образец масштаба — `scaleOutstandingToRaw` в `debt/debtLimits.js`. Лимиты аванса туда не переносить.
- Аудит: `scripts/docs/analysis/audit-STORY-SCR-CAPY-ADV-03-2026-11-10.md` §GAP-CAPYADV03-M1.

### AC/DoD
- [x] Human cap 1000 при decimals 8 пропускает human 400 и отклоняет human 1001

### Где менять
- Вызов лимитов в `capybara/packages/core/src/actions/AdvanceLedgerAction.js`
- Unit рядом с `capybara/tests/unit/advance-cli.test.js`

### Out of scope
- Масштаб `max_open_advances`. Правка `debtLimits.js` как владельца аванса. `settle`.

### Проверка
Unit на 400 и 1001 при cap 1000 и decimals 8. `disabled` остаётся без множителя. `cd capybara && npm test`.
