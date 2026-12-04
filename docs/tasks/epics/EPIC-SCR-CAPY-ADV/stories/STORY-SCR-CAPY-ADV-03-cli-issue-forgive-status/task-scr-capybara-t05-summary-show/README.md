## Task workspace — `task-scr-capybara-t05-summary-show`

- Story: [`../STORY-SCR-CAPY-ADV-03-cli-issue-forgive-status.md`](../STORY-SCR-CAPY-ADV-03-cli-issue-forgive-status.md)
- Prerequisite: ADV-01 Done, ADV-02 Done

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000046-20261110-capy-adv-03-cli-issue-forgive-status`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ADV-03 · t05  
**Scaffolded:** 2026-11-10T15:12:58Z  
---

## Task: summary/show JSON+human

### Цель
Чтение без confirm. Один JSON-объект на stdout, человеческий текст на stderr. Summary — открытые авансы, show — история одного `advance_id`.

### Code Facts
- Образец action 6: `cli/capybara.js` L66–69 пишет JSON на stdout и human-блок на stderr.
- Отдельной ADV-story для human amount нет: `token_raw` в журнале, как DEBT-07 / action 4.

### AC/DoD
- [x] AC-01, AC-07, AC-08 (forgive path), AC-10, AC-11 (Debt untouched)

### Где менять
- `capybara/cli/capybara.js`, advance summary/show

### Out of scope
- Confirm на чтении. `settle`. Изменения Debt.

### Проверка
Summary показывает открытые авансы. Show восстанавливает историю из журнала авансов.
