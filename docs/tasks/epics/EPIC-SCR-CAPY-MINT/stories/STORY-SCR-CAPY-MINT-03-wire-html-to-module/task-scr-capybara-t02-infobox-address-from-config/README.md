## Task workspace — `task-scr-capybara-t02-infobox-address-from-config`

- Story: [`../STORY-SCR-CAPY-MINT-03-wire-html-to-module.md`](../STORY-SCR-CAPY-MINT-03-wire-html-to-module.md)
- Prerequisite: t01

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000014-20261012-capy-mint-03-wire`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MINT-03 · t02  
**Scaffolded:** 2026-10-12T10:23:50Z  
**Closed:** 2026-10-12T10:28:20Z  
---

## Task: info-box address from config

### Цель
Один SSOT адреса в UI.

### Code Facts
- HTML L363: статическая строка `0xFF5053F2bE129c7A1BbcA839a93ebB027e80eF5a` в info-box.
- `capybara-mint-config.js` `CapyMintConfig.CAPY_TOKEN_ADDRESS` — та же литера.

### AC/DoD
- [x] (P0) Убрать дублирующую литеральную строку адреса из статического HTML или заменить на placeholder, заполняемый из config
- [x] (P0) Отображаемый адрес === `CAPY_TOKEN_ADDRESS`

### Где менять
- `capybara/scripts/capybara-mint-v2.html` info-box
- init предпочтительно в `capybara/scripts/capybara-mint.js`

### Out of scope
- MetaMask

### Проверка
```bash
rg -n '0xFF5053|CAPY_TOKEN_ADDRESS|contractAddress' capybara/scripts/capybara-mint-v2.html capybara/scripts/capybara-mint.js
```
