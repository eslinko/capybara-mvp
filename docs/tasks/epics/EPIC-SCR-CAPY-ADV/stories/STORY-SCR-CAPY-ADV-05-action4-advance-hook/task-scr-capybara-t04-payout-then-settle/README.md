## Task workspace — `task-scr-capybara-t04-payout-then-settle`

- Story: [`../STORY-SCR-CAPY-ADV-05-action4-advance-hook.md`](../STORY-SCR-CAPY-ADV-05-action4-advance-hook.md)
- Prerequisite: t03

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000048-20261110-capy-adv-05-action4-advance-hook`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ADV-05 · t04  
**Scaffolded:** 2026-11-10T17:17:56Z  
---

## Task: Payout then settle-helper

### Цель
После успешного receipt payout вызвать общий settle-путь ADV-04. Activity journal хранит полную выплату. Второй confirm не открывается.

### Code Facts
- Успех action 4 возвращается на `ActivityPayoutAction.js` L344–356 без settle.
- Перевод parent→child — `_transferParentToChild` (L370–378).
- Ручной `settle()` применяет правило `balance now >= remainder` и свой confirm. Вшитый путь это не повторяет. Clawback остаётся child→pool из ADV-04.

### AC/DoD
- [x] AC-03, AC-04, AC-05

### Где менять
- `capybara/packages/core/src/actions/ActivityPayoutAction.js`
- `capybara/packages/core/src/actions/AdvanceLedgerAction.js` — только если нужен вход без второго confirm. Имя обёртки не является AC.

### Out of scope
- `ChargeToPoolAction`, payment `charge`, Debt journal, ручной `CAPYBARA_ADVANCE_OP=settle`.

### Проверка
```bash
cd capybara && npm test
```
Payout 500 и open 400 дают activity journal = 500 и закрытый аванс через settle.
