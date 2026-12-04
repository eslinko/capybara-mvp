## Task workspace — `task-scr-capybara-t02-token-optional-action-51`

- Story: [`../STORY-SCR-CAPY-TKN-01-config-registry-5x.md`](../STORY-SCR-CAPY-TKN-01-config-registry-5x.md)
- Prerequisite: t01

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** ✅ Done  
**Wave:** `pkg-000018-20261013-capy-tkn-01-registry`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog TKN-01 · t02  
**Scaffolded:** 2026-10-13T11:02:37Z  
**Closed:** 2026-10-13T11:13:26Z  
---

## Task: CAPY_TOKEN_ADDRESS optional for action 51

### Цель
Validate path keyed off `CAPYBARA_ACTION` or router bootstrap flag; 0–4 and 52 still require token.

### Code Facts
- `REQUIRED_KEYS` in `capybara/packages/core/src/config/build.js` (L3–L15) includes `CAPY_TOKEN_ADDRESS` for every boot.
- Story policy: if boot without a token breaks `CapyToken` init, lazy-init the token only when an address exists / not for action 51. Keep the other child/parent keys unless that breaks boot.

### AC/DoD
- [x] validate path keyed off `CAPYBARA_ACTION` or router bootstrap flag
- [x] 0–4 and 52 still require token
- [x] unit with ACTION=51 without token address

### Где менять
- `capybara/packages/core/src/config/build.js`
- CapybaraRouter / actions bootstrap

### Out of scope
- Action 52 mint tx

### Проверка
Unit with `CAPYBARA_ACTION=51` and no token address.
