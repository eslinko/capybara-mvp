## Task workspace — `task-scr-capybara-t03-combined-preview-confirm`

- Story: [`../STORY-SCR-CAPY-ADV-05-action4-advance-hook.md`](../STORY-SCR-CAPY-ADV-05-action4-advance-hook.md)
- Prerequisite: t02

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000048-20261110-capy-adv-05-action4-advance-hook`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ADV-05 · t03  
**Scaffolded:** 2026-11-10T17:17:56Z  
---

## Task: Combined preview/confirm

### Цель
Один confirm показывает payout и clawback. Отмена ничего не пишет. Без id остаётся текущий вопрос только про выплату.

### Code Facts
- Сейчас confirm спрашивает только выплату (`ActivityPayoutAction.js` L257–269).
- `confirmSettle` спрашивает возврат отдельно (`AdvanceLedgerAction.js` L441–452). Вшитый путь его не вызывает.

### AC/DoD
- [x] Combined preview shows payout + clawback

### Где менять
- `capybara/packages/core/src/actions/ActivityPayoutAction.js`

### Out of scope
- Второй confirm внутри settle. Изменение текста вопроса, когда id нет.

### Проверка
```bash
cd capybara && npm test
```
С id один вопрос содержит payout и clawback. Cancel не пишет activity journal и не пишет settle.
