## Task workspace — `task-scr-capybara-t05-boundary-vs-deploy-scripts`

- Story: [`../STORY-SCR-CAPY-MINT-02-extract-mint-module.md`](../STORY-SCR-CAPY-MINT-02-extract-mint-module.md)
- Prerequisite: t01–t04

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000013-20261012-capy-mint-02-extract`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MINT-02 · t05 · G3 / T5  
**Scaffolded:** 2026-10-12T10:15:39Z  
**Closed:** 2026-10-12T10:18:04Z  
---

## Task: review — boundary vs deploy scripts

### Цель
Подтвердить, что mint-работа не трогает deploy-скрипты и не тянет Hardhat.

### AC/DoD
- [x] (P0) `deploy.js`, `delpoy-family-token.js`, `deploy-factory.js` без изменений от этой story
- [x] (P0) mint.js не `require` hardhat
- [x] (P0) Gate story AC

### Где менять
- Review only. Workspace может не иметь `.git` — тогда сверка содержимого этих файлов (не `git init`).

### Проверка
```bash
rg -n 'hardhat|artifacts/' capybara/scripts/capybara-mint.js
```
