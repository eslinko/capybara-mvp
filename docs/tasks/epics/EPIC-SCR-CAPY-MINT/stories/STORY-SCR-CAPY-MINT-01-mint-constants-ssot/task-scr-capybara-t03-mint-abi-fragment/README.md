## Task workspace — `task-scr-capybara-t03-mint-abi-fragment`

- Story: [`../STORY-SCR-CAPY-MINT-01-mint-constants-ssot.md`](../STORY-SCR-CAPY-MINT-01-mint-constants-ssot.md)
- Prerequisite: t01

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000012-20261012-capy-mint-01-constants`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MINT-01 · t03  
**Scaffolded:** 2026-10-12T10:07:25Z  
**Closed:** 2026-10-12T10:10:31Z  
---

## Task: data — `MINT_ABI` fragment

### Цель
ABI для `Contract` без Hardhat artifact.

### AC/DoD
- [x] (P0) Human-readable или JSON fragment с `mint(address,uint256)`
- [x] (P1) Опционально view: `decimals()`, `symbol()`, `owner()` — если добавлены, задокументированы одной строкой в комментарии
- [x] (P0) Нет `require("hardhat")` и нет чтения `artifacts/`

### Где менять
- `capybara/scripts/capybara-mint-config.js`
- Сверка сигнатуры: `capybara/contracts/CapybaraToken.sol`

### Out of scope
- полный ABI из `artifacts/.../CapybaraToken.json`

### Проверка
```bash
rg -n 'mint\(address,uint256\)|hardhat|artifacts/' capybara/scripts/capybara-mint-config.js
```
