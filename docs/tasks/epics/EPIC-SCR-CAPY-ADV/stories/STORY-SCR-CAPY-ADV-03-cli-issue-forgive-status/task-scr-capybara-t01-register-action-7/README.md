## Task workspace — `task-scr-capybara-t01-register-action-7`

- Story: [`../STORY-SCR-CAPY-ADV-03-cli-issue-forgive-status.md`](../STORY-SCR-CAPY-ADV-03-cli-issue-forgive-status.md)
- Prerequisite: ADV-01 Done, ADV-02 Done

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000046-20261110-capy-adv-03-cli-issue-forgive-status`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ADV-03 · t01  
**Scaffolded:** 2026-11-10T15:12:58Z  
---

## Task: Register action 7

### Цель
Поставить `[7, …]` в карту действий. Слоты 5, 6, 51 и 52 не менять.

### Code Facts
- Карта сейчас `0–4`, `6`, `51–52` (`packages/core/src/actions/index.js` L30–38).
- Action 5 по-прежнему `Unknown Capybara action: 5. use 51 or 52` (L138–140).

### AC/DoD
- [x] Action 7 routes; invalid sub-op → clear error

### Где менять
- `capybara/packages/core/src/actions/index.js`

### Out of scope
- `settle`. Action 4 hook. Изменения Debt.

### Проверка
Action 7 находится в карте. 5, 6, 51 и 52 отвечают как раньше.
