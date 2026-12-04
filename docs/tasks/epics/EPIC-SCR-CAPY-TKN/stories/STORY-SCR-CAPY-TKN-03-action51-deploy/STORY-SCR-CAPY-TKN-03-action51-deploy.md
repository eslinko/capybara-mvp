# STORY-SCR-CAPY-TKN-03 — Action 51: deploy CapybaraToken

## Meta
- **Key:** `STORY-SCR-CAPY-TKN-03-action51-deploy`
- **Epic:** `EPIC-SCR-CAPY-TKN`
- **Status:** 🟢 Done (P3 2026-10-13T12:41:41Z)
- **Depends:** TKN-02
- **Interview:** 51 deploy · artifact · mock simulate · log address → CAPY_TOKEN_ADDRESS · [INTERVIEW-CAPY-TKN-51-52-2026-10-12.md](../../../../backlog-stories/capybara-tkn/INTERVIEW-CAPY-TKN-51-52-2026-10-12.md)
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-tkn/STORY-SCR-CAPY-TKN-03-action51-deploy.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-tkn/STORY-SCR-CAPY-TKN-03-action51-deploy.md`
- **Package:** `pkg-000020-20261013-capy-tkn-03-action51-deploy`

## Зачем простыми словами
Одна команда: задеплоить контракт $CAPY от deployer. В mock — только план; в бою — реальный deploy. В логах — адрес и «скопируй в CAPY_TOKEN_ADDRESS».

## Scope
- Класс `DeployCapybaraTokenAction` (имя уточняемо) + wiring `actionMap[51]`.
- Flow:
  1. ContractOps: artifact + deployer wallet
  2. `_warnGflRealityBeforeWrite` / TTY confirm if `gfl_reality`
  3. **mock:** log `[MOCK] would deploy CapybaraToken from <deployer>`; return `{ ok, mock: true, wouldDeploy: true }` — **no** tx
  4. **gfl_reality:** `ContractFactory(abi, bytecode, wallet).deploy()` → `waitForDeployment` / receipt; log address prominently
  5. Human instruction in logs (RU+EN ok): copy address into `capybara/.env` as `CAPY_TOKEN_ADDRESS=0x…` then re-run other actions
- Do **not** auto-write `.env` (operator copies manually — interview).
- Optional: verify `symbol`/`decimals` after deploy via read.
- Journal row `token_deployed` can be stub-hook here or completed in TKN-05 (prefer write shape in 03, flush helper in 05 if needed).

## Acceptance Criteria
- [x] `CAPYBARA_ACTION=51` mock: no broadcast; structured result + clear logs
- [x] `CAPYBARA_ACTION=51` gfl_reality (manual/smoke): deploy returns contract address; logs contain copy-to-`CAPY_TOKEN_ADDRESS` instruction
- [x] Uses Hardhat artifact JSON (no hre)
- [x] Deploy scripts `scripts/deploy.js` not required to run for 51 (logic in core)
- [x] Unit: mock path; factory call mocked

## Вне scope
- Action 52 mint
- Auto-edit `.env`
- HTML mint
- Redeploy / upgrade patterns

## Точки в коде
- `packages/core/src/actions/DeployCapybaraTokenAction.js` (new)
- `packages/core/src/actions/index.js` → action 51
- ContractOps from TKN-02

## Subtasks

### t01 — Action class scaffold + map 51
- **AC:** execute() callable from manager

### t02 — Mock simulate path
- **AC:** no provider.sendTransaction; logs would-deploy

### t03 — gfl_reality deploy + address logging
- **AC:** address logged; instruction string includes `CAPY_TOKEN_ADDRESS`
- **Out:** writing .env file

### t04 — TTY confirm gate
- **AC:** confirm before deploy in gfl; skip/auto in non-TTY per existing product pattern

### t05 — Unit tests action 51
- **AC:** mock + error paths (missing artifact, missing deployer)

## Task queue (pkg-000020)

| # | Task | Status |
|---|------|--------|
| t01 | [task-scr-capybara-t01-action51-class-map](task-scr-capybara-t01-action51-class-map/README.md) | ✅ Done |
| t02 | [task-scr-capybara-t02-mock-simulate-path](task-scr-capybara-t02-mock-simulate-path/README.md) | ✅ Done |
| t03 | [task-scr-capybara-t03-gfl-deploy-address-log](task-scr-capybara-t03-gfl-deploy-address-log/README.md) | ✅ Done |
| t04 | [task-scr-capybara-t04-tty-confirm-gate](task-scr-capybara-t04-tty-confirm-gate/README.md) | ✅ Done |
| t05 | [task-scr-capybara-t05-unit-tests-action51](task-scr-capybara-t05-unit-tests-action51/README.md) | ✅ Done |

## Validation Gate
- [x] Unit green; manual mock smoke `CAPYBARA_ACTION=51 CAPY_MODE=mock …`
**Validated:** PASS 2026-10-13T12:41:41Z · npm test 168 passing  
**Gate stub:** [story-acceptance-gate-STORY-SCR-CAPY-TKN-03-action51-deploy.md](story-acceptance-gate-STORY-SCR-CAPY-TKN-03-action51-deploy.md)
