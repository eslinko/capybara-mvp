## Task workspace — `task-scr-capybara-t04-forgive`

- Story: [`../STORY-SCR-CAPY-ADV-03-cli-issue-forgive-status.md`](../STORY-SCR-CAPY-ADV-03-cli-issue-forgive-status.md)
- Prerequisite: ADV-01 Done, ADV-02 Done

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000046-20261110-capy-adv-03-cli-issue-forgive-status`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ADV-03 · t04  
**Scaffolded:** 2026-11-10T15:12:58Z  
---

## Task: Forgive

### Цель
Причина обязательна. Перевода нет. Остаток становится 0, причина сохраняется. Повторный forgive закрытого аванса — ошибка.

### Code Facts
- Закрывающий тип `forgive` уже обнуляет открытый остаток в проекции ADV-01.
- Повторный settle закрытого — ADV-04, не эта задача.

### AC/DoD
- [x] AC-01, AC-07, AC-08 (forgive path), AC-10, AC-11 (Debt untouched)

### Где менять
- action 7 forgive path, `appendAdvanceEvent`

### Out of scope
- `settle`. Transfer. Изменения Debt.

### Проверка
Forgive открытых 400 не переводит токены, остаток 0, причина в журнале. Повтор — ошибка.
