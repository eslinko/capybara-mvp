# STORY-SCR-CAPY-TKN-02 — Shared ContractOps module (5* reuse)

## Meta
- **Key:** `STORY-SCR-CAPY-TKN-02-contract-ops-shared`
- **Epic:** `EPIC-SCR-CAPY-TKN`
- **Status:** 🟢 Done (P3 2026-10-13T12:19:50Z)
- **Depends:** TKN-01
- **Blocks:** TKN-03, TKN-04
- **Interview:** [INTERVIEW-CAPY-TKN-51-52-2026-10-12.md](../../../../backlog-stories/capybara-tkn/INTERVIEW-CAPY-TKN-51-52-2026-10-12.md) · reuse `5*`
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-tkn/STORY-SCR-CAPY-TKN-02-contract-ops-shared.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-tkn/STORY-SCR-CAPY-TKN-02-contract-ops-shared.md`
- **Package:** `pkg-000019-20261013-capy-tkn-02-contract-ops`

## Зачем простыми словами
Общий слой для 51 и 52: загрузка artifact, кошелёк deployer, проверка `CAPY_MODE`, TTY confirm в бою — без копипасты в двух action-классах.

## Scope
- Модуль (имя ориентир): `packages/core/src/contract-ops/` или `actions/contract/ContractOps.js`:
  - `loadCapybaraTokenArtifact()` → ABI + bytecode из `capybara/artifacts/contracts/CapybaraToken.sol/CapybaraToken.json` (path SSOT relative to package/repo root; fail with «compile first»);
  - `getDeployerWallet(router)` из config deployer + provider;
  - `assertGflOrMockSimulate(mode)` / helpers: mock path returns structured «would …» without send;
  - `confirmGflReality(router, summary)` TTY (reuse pattern from DailyPayments / Charge if exists).
- Не импортировать Hardhat runtime (`hre`) — только JSON artifact + ethers (как уже в core).
- Unit: artifact missing → clear error; mock gate branches.

## Acceptance Criteria
- [x] Shared module exists and exported for actions 51/52
- [x] Artifact path documented; missing file → actionable error
- [x] Deployer wallet from `DEPLOYER_*` + `CAPY_RPC_URL`
- [x] Mock vs gfl helpers usable by both actions
- [x] No `require("hardhat")` in core path

## Вне scope
- Full deploy/mint execute bodies (TKN-03/04)
- Copying bytecode into git as new blob if artifact already produced by compile (use existing artifacts workflow)

## Точки в коде
- `packages/core/src/contract-ops/*` (new) или `actions/ContractOps*.js`
- `artifacts/contracts/CapybaraToken.sol/CapybaraToken.json` (consume)
- Pattern refs: existing TTY in DailyPaymentsAction / ChargeToPoolAction

## Subtasks

### t01 — Artifact loader
- **AC:** load abi+bytecode; path resolve from `capybara/` root; error if missing

### t02 — Deployer wallet helper
- **AC:** Wallet(normalize(DEPLOYER_PRIVATE_KEY), provider); address matches DEPLOYER_ADDRESS or warn/mismatch error

### t03 — Mock / gfl + TTY helpers
- **AC:** functions documented; TTY only when gfl_reality and interactive

### t04 — Unit tests shared helpers
- **AC:** missing artifact; normalize key; mock branch returns would-* shape

## Task queue (pkg-000019)

| # | Task | Status |
|---|------|--------|
| t01 | [task-scr-capybara-t01-artifact-loader](task-scr-capybara-t01-artifact-loader/README.md) | ✅ Done |
| t02 | [task-scr-capybara-t02-deployer-wallet-helper](task-scr-capybara-t02-deployer-wallet-helper/README.md) | ✅ Done |
| t03 | [task-scr-capybara-t03-mock-gfl-tty-helpers](task-scr-capybara-t03-mock-gfl-tty-helpers/README.md) | ✅ Done |
| t04 | [task-scr-capybara-t04-unit-tests-contract-ops](task-scr-capybara-t04-unit-tests-contract-ops/README.md) | ✅ Done |

## Validation Gate
- [x] Unit tests for ContractOps green
- [x] `npm test` baseline OK
**Validated:** PASS 2026-10-13T12:19:50Z · npm test 161 passing  
**Gate stub:** [story-acceptance-gate-STORY-SCR-CAPY-TKN-02-contract-ops-shared.md](story-acceptance-gate-STORY-SCR-CAPY-TKN-02-contract-ops-shared.md)
