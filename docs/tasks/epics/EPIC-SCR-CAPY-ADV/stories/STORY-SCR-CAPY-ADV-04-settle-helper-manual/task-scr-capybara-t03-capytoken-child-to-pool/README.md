## Task workspace — `task-scr-capybara-t03-capytoken-child-to-pool`

- Story: [`../STORY-SCR-CAPY-ADV-04-settle-helper-manual.md`](../STORY-SCR-CAPY-ADV-04-settle-helper-manual.md)
- Prerequisite: ADV-01 Done, ADV-03 Done

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000047-20261110-capy-adv-04-settle-helper-manual`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ADV-04 · t03  
**Scaffolded:** 2026-11-10T16:52:55Z  
---

## Task: CapyToken child→pool

### Цель
Перевод child→pool через `CapyToken.transfer`, confirm, mock и receipt. `ChargeToPoolAction` не вызывать.

### Code Facts
- Debt шлёт `this.router.capyToken.transfer(child, pool, amount)` (`DebtLedgerAction.js` L781). `CapyToken.transfer` — L115.
- `ChargeToPoolAction` пишет payment `charge` (`ChargeToPoolAction.js` L178, L406).
- Успешный receipt аванса — только status `1` или `1n` (`AdvanceLedgerAction.js` L65–68). `pollForReceipt` не менять.
- Mock issue не вызывает transfer и пишет hash с префиксом `mock:`.

### AC/DoD
- [x] AC-06 manual settle after payout without ID
- [x] AC-08, AC-09, AC-11

### Где менять
- `capybara/packages/core/src/actions/AdvanceLedgerAction.js`
- `capybara/packages/core/src/CapyToken.js` — только вызов, не контракт

### Out of scope
- Правка `ChargeToPoolAction` и `pollForReceipt`. Action 4 hook.

### Проверка
Mock settle не шлёт боевой tx и не создаёт prod-журнал. Успешный receipt закрывает аванс.
