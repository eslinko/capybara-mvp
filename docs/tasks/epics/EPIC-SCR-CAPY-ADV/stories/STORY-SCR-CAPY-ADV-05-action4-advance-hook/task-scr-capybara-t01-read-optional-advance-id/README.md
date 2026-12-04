## Task workspace — `task-scr-capybara-t01-read-optional-advance-id`

- Story: [`../STORY-SCR-CAPY-ADV-05-action4-advance-hook.md`](../STORY-SCR-CAPY-ADV-05-action4-advance-hook.md)
- Prerequisite: ADV-04 Done

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000048-20261110-capy-adv-05-action4-advance-hook`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ADV-05 · t01  
**Scaffolded:** 2026-11-10T17:17:56Z  
---

## Task: Read optional ADVANCE_ID

### Цель
Прочитать опциональный логический `ADVANCE_ID` на action 4. Пустое значение оставляет выплату как сегодня.

### Code Facts
- `ActivityPayoutAction.js` не читает `ADVANCE_ID`. Класс начинается на L141.
- Action 4 создаёт `new ActivityPayoutAction(this.router)` (`actions/index.js` L99–102).
- Ручной settle уже читает `CAPYBARA_ADVANCE_ID` (`AdvanceLedgerAction.js` L706). Второй ключ не добавлять. Строка ключа не является AC.

### AC/DoD
- [x] AC-03, AC-04, AC-05

### Где менять
- `capybara/packages/core/src/actions/ActivityPayoutAction.js`
- `capybara/packages/core/src/actions/index.js`

### Out of scope
- Формула preflight, preview, сам settle. Ручной settle ADV-04.

### Проверка
```bash
cd capybara && npm test
```
Без id action 4 не вызывает settle и не меняет журнал аванса.
