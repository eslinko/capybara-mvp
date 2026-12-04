## Task workspace — `task-scr-capybara-t02-mint-constants-scalars`

- Story: [`../STORY-SCR-CAPY-MINT-01-mint-constants-ssot.md`](../STORY-SCR-CAPY-MINT-01-mint-constants-ssot.md)
- Prerequisite: t01

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000012-20261012-capy-mint-01-constants`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MINT-01 · t02  
**Scaffolded:** 2026-10-12T10:07:25Z  
**Closed:** 2026-10-12T10:10:31Z  
---

## Task: data — address, RPC, explorer, decimals, chainId

### Цель
SSOT сетевых/контрактных скаляров в одном месте.

### AC/DoD
- [x] (P0) `CAPY_TOKEN_ADDRESS` = `0xFF5053F2bE129c7A1BbcA839a93ebB027e80eF5a` (или актуальный деплой, если оператор обновил до старта)
- [x] (P0) `POLYGON_RPC_URL` объявлен рядом; **не** молчаливый боевой `polygon-rpc.com` без комментария о 401 / необходимости ключа (см. `.env.example`)
- [x] (P0) `POLYGON_TX_EXPLORER_BASE`, `TOKEN_DECIMALS` (=8), опц. `POLYGON_CHAIN_ID` (=137)
- [x] (P0) В config нет `PRIVATE_KEY` и нет API-ключа в значении RPC

### Где менять
- `capybara/scripts/capybara-mint-config.js`
- Сверка: `capybara/scripts/capybara-mint-v2.html` L404–410

### Out of scope
- вызов `mint`

### Проверка
```bash
rg -n 'CAPY_TOKEN_ADDRESS|POLYGON_RPC_URL|PRIVATE_KEY|polygon-rpc.com' capybara/scripts/capybara-mint-config.js
```
