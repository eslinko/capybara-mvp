## Task workspace — `task-scr-capybara-t03-artifact-map-g8`

- Story: [`../STORY-SCR-CAPY-MINT-04-operator-docs.md`](../STORY-SCR-CAPY-MINT-04-operator-docs.md)
- Prerequisite: t01

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000015-20261012-capy-mint-04-docs`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MINT-04 · t03  
**Scaffolded:** 2026-10-12T10:31:58Z  
**Closed:** 2026-10-12T10:34:28Z  
---

## Task: artifact map (G8)

### Цель
Снять путаницу имён.

### Code Facts
- `capybara/scripts/deploy.js`
- `capybara/scripts/delpoy-family-token.js` (имя файла с опечаткой на диске)
- mint UI: `capybara-mint-v2.html` + config + `capybara-mint.js`
- Gap: `capybara/docs/analysis/gap-capy-mint-frontend-vs-target-2026-10-12.md`

### AC/DoD
- [x] (P0) Список: mint UI / `deploy.js` / `delpoy-family-token.js` — роль одной строкой каждая
- [x] (P0) Ссылка на gap

### Где менять
- тот же doc

### Out of scope
- Рефактор имён скриптов на диске

### Проверка
Имена файлов совпадают с репо.
