## Task workspace — `task-scr-capybara-t03-register-51-52-reject-bare-5`

- Story: [`../STORY-SCR-CAPY-TKN-01-config-registry-5x.md`](../STORY-SCR-CAPY-TKN-01-config-registry-5x.md)
- Prerequisite: t02

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000018-20261013-capy-tkn-01-registry`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog TKN-01 · t03  
**Scaffolded:** 2026-10-13T11:02:37Z  
**Closed:** 2026-10-13T11:13:26Z  
---

## Task: Register 51/52 + reject bare 5

### Цель
actionMap; `executeAction(5)` throws message containing `51` and `52`.

### Code Facts
- `capybara/packages/core/src/actions/index.js` `actionMap` is only 0–4 (L21–L27).
- `executeAction` throws `Unknown Capybara action` (L97–L101) with no 51/52 hint.
- `getAvailableActions` returns map keys (L107–L108). `router.test.js` expects `[0, 1, 2, 3, 4]`.
- Stubs may call the shared module later (TKN-02). This story does not send a deploy or mint tx.

### AC/DoD
- [x] `51` and `52` in actionMap and `getAvailableActions()`
- [x] `executeAction(5)` throws a message containing `51` and `52`

### Где менять
- `capybara/packages/core/src/actions/index.js`

### Out of scope
- Real deploy/mint tx

### Проверка
Unit: bare `5` error text includes `51` and `52`.
