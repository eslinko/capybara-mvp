## Task workspace — `task-scr-capybara-t02-mock-simulate-path`

- Story: [`../STORY-SCR-CAPY-TKN-03-action51-deploy.md`](../STORY-SCR-CAPY-TKN-03-action51-deploy.md)
- Prerequisite: t01

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000020-20261013-capy-tkn-03-action51-deploy`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog TKN-03 · t02  
**Scaffolded:** 2026-10-13T12:33:09Z  
**Closed:** 2026-10-13T12:41:41Z  
---

## Task: Mock simulate path

### Цель
When `CAPY_MODE=mock`, action 51 does not broadcast. Log `[MOCK] would deploy CapybaraToken from <deployer>`. Return `{ ok, mock: true, wouldDeploy: true }`.

### Code Facts
- Story scope step 3 is the log line and the return shape. No tx.
- `assertGflOrMockSimulate('mock')` in ContractOps returns `{ would: 'would-simulate', send: false }`. The action log line is still the story string, not a replacement of that helper.

### AC/DoD
- [x] `CAPYBARA_ACTION=51` mock: no broadcast; structured result + clear logs
- [x] no provider.sendTransaction; logs would-deploy

### Где менять
- `capybara/packages/core/src/actions/DeployCapybaraTokenAction.js`

### Out of scope
- Action 52 mint
- Auto-edit `.env`

### Проверка
`cd capybara && npm test` (full suite at t05).
