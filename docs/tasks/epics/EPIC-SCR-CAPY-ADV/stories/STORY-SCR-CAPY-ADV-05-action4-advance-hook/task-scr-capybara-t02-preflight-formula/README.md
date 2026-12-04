## Task workspace — `task-scr-capybara-t02-preflight-formula`

- Story: [`../STORY-SCR-CAPY-ADV-05-action4-advance-hook.md`](../STORY-SCR-CAPY-ADV-05-action4-advance-hook.md)
- Prerequisite: t01

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000048-20261110-capy-adv-05-action4-advance-hook`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ADV-05 · t02  
**Scaffolded:** 2026-11-10T17:17:56Z  
---

## Task: Preflight formula

### Цель
До payout проверить open/scope/child и `balance_now + payout ≥ remainder`. Запись журнала на этом шаге не делается.

### Code Facts
- `requireOpenAdvance` бросает `advance_id not found` или `advance is already closed` и не пишет (`advanceSettle.js` L46–58).
- Ручной settle сравнивает `balanceOf(child) < remainder` (`AdvanceLedgerAction.js` L717–718). Это не формула action 4.
- Формула зафиксирована в `02-cli-surface-and-action4-hook.md` L40–44.

### AC/DoD
- [x] AC-03, AC-04, AC-05

### Где менять
- `capybara/packages/core/src/actions/ActivityPayoutAction.js`
- `capybara/packages/core/src/advance/` — переиспользовать `requireOpenAdvance`, не второй clawback.

### Out of scope
- Confirm, payout, settle-события. `ChargeToPoolAction`.

### Проверка
```bash
cd capybara && npm test
```
Чужой child/scope и закрытый аванс не проходят preflight. Журнал не пишется.
