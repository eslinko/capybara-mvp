# STORY-SCR-CAPY-WPROOF-01 — Minimal sign page + EIP-1193 `personal_sign`

## Meta
- **Key:** `STORY-SCR-CAPY-WPROOF-01-sign-page-personal-sign`
- **Epic:** `EPIC-SCR-CAPY-WPROOF`
- **Status:** 🟢 Done (P3 2026-11-24T08:13:13Z)
- **Parent REQ:** [`../../requirements/10-wallet-address-proof-client.md`](../../requirements/10-wallet-address-proof-client.md) §2 Sign page / What to sign / Keys · AC-W01 · AC-W02 · AC-W04
- **Architecture:** [`../../architecture/10-wallet-address-proof-client/01-personal-sign-and-verify.md`](../../architecture/10-wallet-address-proof-client/01-personal-sign-and-verify.md) · [`00-overview.md`](../../architecture/10-wallet-address-proof-client/00-overview.md)
- **Crypto:** [`../../analysis/analysis-wallet-personal-sign-crypto-2026-11-23.md`](../../analysis/analysis-wallet-personal-sign-crypto-2026-11-23.md) C1–C6
- **Depends:** soft EDGE-01 (`/auth/verify` Present)
- **Blocks:** WPROOF-02, WPROOF-03, WPROOF-05
- **Execution skill:** `javascript-pro`
- **Materialized:** `2026-11-24T07:51:39Z`

## Scope
- Minimal signing page (host-served) that Connects via EIP-1193 and calls `personal_sign` over the **exact** host challenge `message` (not `challengeId`).
- Encoding per arch-01 (UTF-8→hex, params `[data, address]`, golden checked-in hex constant).
- POST `/auth/verify` `{ challengeId, signature }` only; fail paths reject/cancel/bad sig do not grant capabilities.
- Account-switch: abort/ignore in-flight sign; no late verify from previous account.
- Optional `client-event` wallet_reject **without** terminalizing `/result` (arch-00/02).

## Out of scope
- Token mint/store body (WPROOF-02) · channel evidence (03/04) · Terminal POC entry (05) · operator manual body (06)
- MCP URL handoff · ChatGPT-only · server `personal_sign` · ERC-1271 · full family SPA

## Verified current state
- `/auth/challenge|verify` Present — [`../../../../host/authHttp.js`](../../../../host/authHttp.js) (~L281–341)
- Core `issueChallenge` / `verifyAddressProof` Present — [`../../../../packages/core/src/auth/`](../../../../packages/core/src/auth/)
- Sign page / MetaMask client / `/sign/*` — **Absent** under `capybara/` (REQ §0)

## Acceptance Criteria
- [x] Page signs exact stored `message`; host accepts verify for matching EOA (AC-W01)
- [x] No product/pool private keys required for login proof (AC-W02)
- [x] Reject/cancel/bad signature → no family capabilities (AC-W04)
- [x] Golden vector unit: `params[0]` = checked-in hex constant (arch-01)
- [x] Same page usable by both channels later (C15 / AC-W08 prep)

## Точки в коде
- Present: [`../../../../host/authHttp.js`](../../../../host/authHttp.js) · [`../../../../packages/core/src/auth/`](../../../../packages/core/src/auth/)
- Target (Absent until implement): host sign HTML/JS under `/sign/{signToken}` per arch-02 — file names TBD P1.3

## Dependencies
EDGE `/auth/verify` Present. Soft: EDGE-05 dotenv if local host.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Sign page shell | HTML from host bootstrap path `/sign/{signToken}` (arch-02) |
| t02 | EIP-1193 Connect + `personal_sign` | arch-01 C1–C5 |
| t03 | Verify + reject UX | POST `/auth/verify`; optional non-terminal `client-event` |
| t04 | Golden vector unit | Checked-in hex constant (C6) |
| t05 | Account-switch abort | Ignore late signature from previous account |

## Validation Gate
- [x] AC above + unit/harness green; do **not** claim Phase 2 Done from this story alone
