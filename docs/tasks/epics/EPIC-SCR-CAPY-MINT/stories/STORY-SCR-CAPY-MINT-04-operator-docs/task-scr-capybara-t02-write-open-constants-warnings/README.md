## Task workspace — `task-scr-capybara-t02-write-open-constants-warnings`

- Story: [`../STORY-SCR-CAPY-MINT-04-operator-docs.md`](../STORY-SCR-CAPY-MINT-04-operator-docs.md)
- Prerequisite: t01

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000015-20261012-capy-mint-04-docs`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MINT-04 · t02  
**Scaffolded:** 2026-10-12T10:31:58Z  
**Closed:** 2026-10-12T10:34:28Z  
---

## Task: open steps, constants, warnings

### Цель
Оператор может пользоваться без чтения gap целиком.

### Code Facts
- Page: `capybara/scripts/capybara-mint-v2.html`
- Constants live in `capybara/scripts/capybara-mint-config.js` (`CAPY_TOKEN_ADDRESS`, `POLYGON_RPC_URL`)

### AC/DoD
- [x] (P0) Шаги открытия HTML (file:// / простой static server)
- [x] (P0) Где менять `CAPY_TOKEN_ADDRESS` и `POLYGON_RPC_URL`
- [x] (P0) Security: PK / API key не в git

### Где менять
- выбранный doc

### Out of scope
- MetaMask; переписывание всего USER-MANUAL

### Проверка
Peer read ~2 мин.
