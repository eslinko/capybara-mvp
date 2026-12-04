# STORY-SCR-CAPY-WPROOF-05 — Terminal POC (`CAPY_POOL_ADDRESS` → Sign → `/result`)

## Meta
- **Key:** `STORY-SCR-CAPY-WPROOF-05-terminal-poc-pool-address`
- **Epic:** `EPIC-SCR-CAPY-WPROOF`
- **Status:** 🟢 Done (pkg-000077 · live PASS Railway 2026-11-24 · `/result`+verify)
- **Parent REQ:** [`../../requirements/10-wallet-address-proof-client.md`](../../requirements/10-wallet-address-proof-client.md) §2 Terminal automation · Pool address env · Test §3–8 · AC-W06 · AC-W03
- **Architecture:** [`../../architecture/10-wallet-address-proof-client/00-overview.md`](../../architecture/10-wallet-address-proof-client/00-overview.md) Terminal POC result contract
- **Depends:** WPROOF-01…04
- **Blocks:** WPROOF-06 (soft)
- **Execution skill:** `cli-developer`
- **Materialized:** `2026-11-24T07:51:39Z`

## Scope
- Terminal-started POC: read `CAPY_POOL_ADDRESS` from package env; mint/drive host; open/print sign URL; **poll `GET /sign/{signToken}/result` only**.
- Exit 0 only on server `ok`; fail-closed on **first of** local timeout **or** HTTP 4xx/`expiresAt`.
- Reject does not exit ≠ 0; print residual-safe OK (no bearer/secret dump).
- Session usable for REQ-08 gated calls when verify+bind Present (AC-W03; REQ-09 live bind when configured — honesty residual).
- npm/CLI script **path TBD in P1.3** (REQ name ≠ create).

## Out of scope
- Headless MetaMask without human Sign · alternate POC result channels (callback/paste) · MCP Skill

## Verified current state
- Terminal wallet POC entry — **Absent** (REQ §0)
- `CAPY_POOL_ADDRESS` named in REQ/EDGE env surface; POC consumer Absent

## Acceptance Criteria
- [x] Terminal POC Present per AC-W06 (CLI + unit) · live Railway human Sign **PASS** `2026-11-24`
- [x] Successful proof → usable dual-auth session when configured (AC-W03) — REQ-09 live bind residual honesty

## Точки в коде
- Target Absent: CLI/npm script under `capybara/` (path TBD P1.3)
- Present host: `/auth/verify` · target `/sign/.../result` from WPROOF-02

## Dependencies
WPROOF-01…04. Soft: EDGE-05 for local `npm start` env load.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | POC entry | Read `CAPY_POOL_ADDRESS` + mint secret; script id TBD P1.3 |
| t02 | Poll `/result` only | Until `ok` or first fail-closed (timeout **or** 4xx) |
| t03 | Safe OK print | No secrets/bearer dump |

## Validation Gate
- [x] AC-W06 harness Present + live PASS; no Phase 2 Done claim alone
