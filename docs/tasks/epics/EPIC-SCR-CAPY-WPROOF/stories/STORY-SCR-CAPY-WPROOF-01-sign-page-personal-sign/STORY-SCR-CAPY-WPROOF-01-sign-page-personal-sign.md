# STORY-SCR-CAPY-WPROOF-01 — Minimal sign page + EIP-1193 `personal_sign`

## Meta
- **Key:** `STORY-SCR-CAPY-WPROOF-01-sign-page-personal-sign`
- **Epic:** `EPIC-SCR-CAPY-WPROOF`
- **Status:** 🟢 Done (P3 2026-11-24T08:13:13Z)
- **Parent REQ:** [`../../../../../requirements/10-wallet-address-proof-client.md`](../../../../../requirements/10-wallet-address-proof-client.md) §2 · AC-W01 · AC-W02 · AC-W04
- **Architecture:** [`../../../../../architecture/10-wallet-address-proof-client/01-personal-sign-and-verify.md`](../../../../../architecture/10-wallet-address-proof-client/01-personal-sign-and-verify.md) · [`00-overview.md`](../../../../../architecture/10-wallet-address-proof-client/00-overview.md)
- **Crypto:** [`../../../../../analysis/analysis-wallet-personal-sign-crypto-2026-11-23.md`](../../../../../analysis/analysis-wallet-personal-sign-crypto-2026-11-23.md) C1–C6
- **Depends:** soft EDGE-01
- **Blocks:** WPROOF-02, WPROOF-03, WPROOF-05
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-wallet-address-proof/STORY-SCR-CAPY-WPROOF-01-sign-page-personal-sign.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-wallet-address-proof/STORY-SCR-CAPY-WPROOF-01-sign-page-personal-sign.md`
- **Package:** `pkg-000073-20261124-capy-wproof-01-sign-page-personal-sign`
- **Scaffolded:** `2026-11-24T08:07:50Z`
- **P3 Done:** `2026-11-24T08:13:13Z`

## Scope
- Minimal signing page (host-served) EIP-1193 `personal_sign` over exact challenge `message`.
- Encoding UTF-8→hex; params `[data, address]`; golden checked-in hex.
- POST `/auth/verify`; reject/cancel/bad sig → no capabilities; account-switch abort.
- Optional `client-event` wallet_reject without terminalizing `/result`.

## Out of scope
- Mint API body (WPROOF-02) · channel evidence (03/04) · Terminal POC (05) · manual (06)

## Verified current state (as-of-P3)
- `host/signHttp.js` · `signClient.js` · `personalSignEncoding.js` · `signTokenStore.js` **Present**
- `GET /sign/{token}` HTML bootstrap · `/sign/client.js` · client-event · result pending
- Golden: `tests/unit/fixtures/personal-sign-golden.js`
- `npm test` **466 passing**
- Phase 2 Done **not** claimed

## Acceptance Criteria
- [x] Page signs exact stored `message`; host accepts verify for matching EOA (AC-W01)
- [x] No product/pool private keys required for login proof (AC-W02)
- [x] Reject/cancel/bad signature → no family capabilities (AC-W04)
- [x] Golden vector unit: `params[0]` = checked-in hex constant (arch-01)
- [x] Same page usable by both channels later (C15 / AC-W08 prep)

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-sign-page-shell | 🟢 Done |
| t02 | task-scr-capybara-t02-eip1193-personal-sign | 🟢 Done |
| t03 | task-scr-capybara-t03-verify-reject-ux | 🟢 Done |
| t04 | task-scr-capybara-t04-golden-vector-unit | 🟢 Done |
| t05 | task-scr-capybara-t05-account-switch-abort | 🟢 Done |

## Validation Gate
- [x] AC above + `cd capybara && npm test` → **466 passing** (2026-11-24T08:13:13Z)
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-WPROOF-01-sign-page-personal-sign.md`](./story-acceptance-gate-STORY-SCR-CAPY-WPROOF-01-sign-page-personal-sign.md) **PASS**
