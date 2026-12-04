## Task workspace — `task-scr-capybara-t01-scaffold-mint-config-export`

- Story: [`../STORY-SCR-CAPY-MINT-01-mint-constants-ssot.md`](../STORY-SCR-CAPY-MINT-01-mint-constants-ssot.md)
- Prerequisite: none (MINT-01 first)

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000012-20261012-capy-mint-01-constants`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MINT-01 · t01  
**Scaffolded:** 2026-10-12T10:07:25Z  
**Closed:** 2026-10-12T10:10:31Z  
---

## Task: scaffold — `capybara-mint-config.js` + browser export

### Цель
Файл констант, доступный из следующего mint.js / HTML без bundler.

### AC/DoD
- [x] (P0) Файл создан под `capybara/scripts/capybara-mint-config.js`
- [x] (P0) Зафиксирован способ экспорта (например `window.CapyMintConfig = { … }` или эквивалент для `<script src>` order)
- [x] (P0) Короткий комментарий в шапке: «mint UI only; не Hardhat deploy»

### Где менять
- `capybara/scripts/capybara-mint-config.js` (new)

### Out of scope
- mint-логика, HTML

### Проверка
```bash
test -f capybara/scripts/capybara-mint-config.js
```
