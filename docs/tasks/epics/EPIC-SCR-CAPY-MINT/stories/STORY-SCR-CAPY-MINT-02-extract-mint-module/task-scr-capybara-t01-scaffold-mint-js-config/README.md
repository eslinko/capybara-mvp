## Task workspace — `task-scr-capybara-t01-scaffold-mint-js-config`

- Story: [`../STORY-SCR-CAPY-MINT-02-extract-mint-module.md`](../STORY-SCR-CAPY-MINT-02-extract-mint-module.md)
- Prerequisite: MINT-01 Done (`CapyMintConfig`)

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000013-20261012-capy-mint-02-extract`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MINT-02 · t01  
**Scaffolded:** 2026-10-12T10:15:39Z  
**Closed:** 2026-10-12T10:18:04Z  
---

## Task: scaffold — `capybara-mint.js` + config dependency

### Цель
Файл логики; загрузка после config в script order.

### AC/DoD
- [x] (P0) Файл создан `capybara/scripts/capybara-mint.js`
- [x] (P0) Обращение к `CapyMintConfig` для address/RPC/ABI/decimals/explorer
- [x] (P0) Комментарий: «не смешивать с Hardhat deploy»
- [x] (P0) Нет второго hardcoded `0xFF5053…` в mint.js

### Где менять
- `capybara/scripts/capybara-mint.js` (new)

### Out of scope
- HTML edits

### Проверка
```bash
test -f capybara/scripts/capybara-mint.js
rg -n '0xFF5053|CapyMintConfig' capybara/scripts/capybara-mint.js
```
