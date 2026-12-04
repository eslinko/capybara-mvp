## Task workspace — `task-scr-capybara-t01-deployer-env-normalize`

- Story: [`../STORY-SCR-CAPY-TKN-01-config-registry-5x.md`](../STORY-SCR-CAPY-TKN-01-config-registry-5x.md)
- Prerequisite: —

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000018-20261013-capy-tkn-01-registry`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog TKN-01 · t01  
**Scaffolded:** 2026-10-13T11:02:37Z  
**Closed:** 2026-10-13T11:13:26Z  
---

## Task: DEPLOYER env + normalize PK

### Цель
Keys in example; `normalizePrivateKey` applied to deployer; missing deployer → clear error when action 51/52.

### Code Facts
- `capybara/.env.example` has wallet keys and `CAPY_TOKEN_ADDRESS`. No `DEPLOYER_ADDRESS` / `DEPLOYER_PRIVATE_KEY`.
- `capybara/packages/core/src/config/build.js` `normalizePrivateKey` (L151) is applied to parent/tristan/bastian keys, not a deployer key.

### AC/DoD
- [x] keys in example
- [x] `normalizePrivateKey` applied to deployer
- [x] missing deployer → clear error when action 51/52

### Где менять
- `capybara/packages/core/src/config/build.js`
- `capybara/.env.example`

### Out of scope
- Real deploy tx

### Проверка
`cd capybara && npm test` (full suite at t05).
