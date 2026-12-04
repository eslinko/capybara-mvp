## Task workspace — `task-scr-capybara-t01-artifact-loader`

- Story: [`../STORY-SCR-CAPY-TKN-02-contract-ops-shared.md`](../STORY-SCR-CAPY-TKN-02-contract-ops-shared.md)
- Prerequisite: TKN-01

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000019-20261013-capy-tkn-02-contract-ops`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog TKN-02 · t01  
**Scaffolded:** 2026-10-13T11:41:27Z  
**Closed:** 2026-10-13T12:19:50Z  
---

## Task: Artifact loader

### Цель
Shared module exports `loadCapybaraTokenArtifact()` for actions 51/52. Load abi + bytecode. Missing file → actionable error containing «compile first». No `require("hardhat")`.

### Code Facts
- No `capybara/packages/core/src/contract-ops/` yet.
- `capybara/artifacts/contracts/CapybaraToken.sol/CapybaraToken.json` is not on disk.
- `capybara/scripts/deploy.js` L24–L27 joins that path and throws `Please compile the contract first.` It also `require("hardhat")` (L5). Do not import hardhat into core. Do not refactor `scripts/deploy.js`.
- `capybara/tests/unit/hardhat-isolation.test.js` L37–L46 expects no `require('hardhat')` under `capybara/packages/core/src/`.
- Actions 51/52 are stubs in `capybara/packages/core/src/actions/index.js`. Do not replace stub bodies (TKN-03/04). Export the module so they can require it.

### AC/DoD
- [x] Shared module exists and exported for actions 51/52
- [x] Artifact path documented; missing file → actionable error
- [x] load abi+bytecode; path resolve from `capybara/` root; error if missing
- [x] No `require("hardhat")` in core path

### Где менять
- `capybara/packages/core/src/contract-ops/` (new; CommonJS)

### Out of scope
- Full deploy/mint execute bodies (TKN-03/04)
- Copying bytecode into git

### Проверка
`cd capybara && npm test` (full suite at t04). `node --check` on the new module.
