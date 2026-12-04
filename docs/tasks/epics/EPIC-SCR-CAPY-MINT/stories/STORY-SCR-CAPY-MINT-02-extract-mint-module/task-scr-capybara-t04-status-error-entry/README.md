## Task workspace — `task-scr-capybara-t04-status-error-entry`

- Story: [`../STORY-SCR-CAPY-MINT-02-extract-mint-module.md`](../STORY-SCR-CAPY-MINT-02-extract-mint-module.md)
- Prerequisite: t03

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000013-20261012-capy-mint-02-extract`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MINT-02 · t04  
**Scaffolded:** 2026-10-12T10:15:39Z  
**Closed:** 2026-10-12T10:18:04Z  
---

## Task: implement — status / error mapping + public entry

### Цель
HTML сможет показывать success/error без дублирования catch-логики.

### AC/DoD
- [x] (P0) Маппинг: invalid private key / insufficient funds / execution reverted / invalid address → RU тексты (как HTML L485–493)
- [x] (P0) Публичная async entry: `window.runCapyMint(formValues, uiCallbacks)` (или эквивалент); имя в комментарии шапки

### Где менять
- `capybara/scripts/capybara-mint.js`

### Out of scope
- CSS / разметка / HTML wire

### Проверка
Entry point назван в комментарии шапки файла.
