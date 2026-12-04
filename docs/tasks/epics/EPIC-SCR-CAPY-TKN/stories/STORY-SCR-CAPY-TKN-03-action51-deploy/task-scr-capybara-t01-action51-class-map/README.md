## Task workspace — `task-scr-capybara-t01-action51-class-map`

- Story: [`../STORY-SCR-CAPY-TKN-03-action51-deploy.md`](../STORY-SCR-CAPY-TKN-03-action51-deploy.md)
- Prerequisite: TKN-02

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000020-20261013-capy-tkn-03-action51-deploy`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog TKN-03 · t01  
**Scaffolded:** 2026-10-13T12:33:09Z  
**Closed:** 2026-10-13T12:41:41Z  
---

## Task: Action class scaffold + map 51

### Цель
`DeployCapybaraTokenAction.execute()` is callable from `CapybaraActionsManager` via `actionMap[51]`. Deploy logic lives in core. `scripts/deploy.js` is not required. Artifact comes from ContractOps JSON, not `hre`.

### Code Facts
- No `capybara/packages/core/src/actions/DeployCapybaraTokenAction.js`.
- `actionMap` 51 is `action51DeployStub` in `capybara/packages/core/src/actions/index.js` and returns `{ ok: true, action: 51, stub: true }`.
- ContractOps exports `loadCapybaraTokenArtifact` and `getDeployerWallet` from `capybara/packages/core/src/contract-ops/index.js`.
- `capybara/scripts/deploy.js` still `require("hardhat")`. Do not import it into core.

### AC/DoD
- [x] execute() callable from manager
- [x] Uses Hardhat artifact JSON (no hre)
- [x] Deploy scripts `scripts/deploy.js` not required to run for 51 (logic in core)

### Где менять
- `capybara/packages/core/src/actions/DeployCapybaraTokenAction.js` (new, CommonJS)
- `capybara/packages/core/src/actions/index.js` action 51 only

### Out of scope
- Action 52 mint
- Auto-edit `.env`

### Проверка
`cd capybara && npm test` (full suite at t05).
