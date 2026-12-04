## Task workspace — `task-scr-capybara-t06-env-example`

- Story: [`../STORY-SCR-CAPY-ADV-03-cli-issue-forgive-status.md`](../STORY-SCR-CAPY-ADV-03-cli-issue-forgive-status.md)
- Prerequisite: ADV-01 Done, ADV-02 Done

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000046-20261110-capy-adv-03-cli-issue-forgive-status`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ADV-03 · t06  
**Scaffolded:** 2026-11-10T15:12:58Z  
---

## Task: .env.example comments

### Цель
В `.env.example` закомментировать логические env подопераций action 7. Имена — те, что выбраны в t02. Семейных секретов нет.

### Code Facts
- Архитектура не фиксирует точные строки env. Имя не является отдельным AC этой истории.
- Отдельного чекбокса AC у t06 нет.

### Где менять
- `capybara/.env.example`

### Out of scope
- Новый AC. USER-MANUAL (ADV-06). Секреты.

### Проверка
Комментарии описывают `issue`, `forgive`, `summary`, `show` и не содержат секретов. `settle` не документируется как команда этой истории.
