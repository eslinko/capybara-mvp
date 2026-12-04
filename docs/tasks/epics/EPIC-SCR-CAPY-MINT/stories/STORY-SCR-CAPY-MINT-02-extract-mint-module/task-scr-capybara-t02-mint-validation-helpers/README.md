## Task workspace — `task-scr-capybara-t02-mint-validation-helpers`

- Story: [`../STORY-SCR-CAPY-MINT-02-extract-mint-module.md`](../STORY-SCR-CAPY-MINT-02-extract-mint-module.md)
- Prerequisite: t01

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000013-20261012-capy-mint-02-extract`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MINT-02 · t02  
**Scaffolded:** 2026-10-12T10:15:39Z  
**Closed:** 2026-10-12T10:18:04Z  
---

## Task: implement — validation helpers

### Цель
Вынести проверки PK / to / amount из HTML.

### AC/DoD
- [x] (P0) `validateMintForm` (или эквивалент) возвращает ошибку RU-сообщениями как в HTML или лучше
- [x] (P0) amount: число > 0; to: `0x` + length 42; PK: starts with `0x`

### Где менять
- `capybara/scripts/capybara-mint.js`
- Источник: `capybara/scripts/capybara-mint-v2.html` L403–499

### Out of scope
- on-chain call

### Проверка
Code review ветвлений.
