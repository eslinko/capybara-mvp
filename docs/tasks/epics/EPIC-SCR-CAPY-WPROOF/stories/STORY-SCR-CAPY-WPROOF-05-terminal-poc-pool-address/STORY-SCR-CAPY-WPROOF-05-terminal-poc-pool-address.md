# STORY-SCR-CAPY-WPROOF-05 — Terminal POC (`CAPY_POOL_ADDRESS` → Sign → `/result`)

## Meta
- **Key:** `STORY-SCR-CAPY-WPROOF-05-terminal-poc-pool-address`
- **Epic:** `EPIC-SCR-CAPY-WPROOF`
- **Status:** 🟢 Done (P3 2026-11-24T08:40:44Z)
- **Parent REQ:** [`../../../../../requirements/10-wallet-address-proof-client.md`](../../../../../requirements/10-wallet-address-proof-client.md) §2 Terminal automation · AC-W06 · AC-W03
- **Architecture:** [`../../../../../architecture/10-wallet-address-proof-client/00-overview.md`](../../../../../architecture/10-wallet-address-proof-client/00-overview.md) Terminal POC result contract
- **Depends:** WPROOF-01…04
- **Blocks:** WPROOF-06 (soft)
- **Execution skill:** `cli-developer`
- **Package:** `pkg-000077-20261124-capy-wproof-05-terminal-poc-pool-address`
- **P3 Done:** `2026-11-24T08:40:44Z`
- **Gate:** PASS · live MetaMask Residual · npm test 482

## Scope
- Terminal-started POC: read `CAPY_POOL_ADDRESS`; mint; print sign URL; **poll `GET /sign/{signToken}/result` only**.
- Exit 0 only on server `ok`; fail-closed on first of timeout or 4xx.
- Safe OK print; no bearer dump.

## Out of scope
- Headless MetaMask without human Sign · alternate result channels · MCP · inventing live PASS

## Verified current state (as-of-P3)
- Present: `cli/wallet-address-proof-poc.js` · npm `wallet-proof-poc` · `tests/unit/wallet-address-proof-poc.test.js`

## Acceptance Criteria
- [x] Terminal POC Present per AC-W06 (CLI + unit) · live human Sign **RESIDUAL**
- [x] AC-W03 honesty residual noted when REQ-09 bind unset · live bind Residual

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-poc-entry | 🟢 Done |
| t02 | task-scr-capybara-t02-poll-result-only | 🟢 Done |
| t03 | task-scr-capybara-t03-safe-ok-print | 🟢 Done |

## Validation Gate
- [x] AC-W06 harness Present; no Phase 2 Done claim alone; live Residual honesty
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-WPROOF-05-terminal-poc-pool-address.md`](./story-acceptance-gate-STORY-SCR-CAPY-WPROOF-05-terminal-poc-pool-address.md) **PASS** · Date 2026-11-24T08:40:44Z
