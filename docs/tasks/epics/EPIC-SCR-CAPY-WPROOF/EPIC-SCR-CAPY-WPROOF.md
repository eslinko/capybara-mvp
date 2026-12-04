# EPIC-SCR-CAPY-WPROOF — Wallet address-proof client (Phase 2)

> **Профиль:** wallet-address-proof · **Префикс story:** `STORY-SCR-CAPY-WPROOF-01..10`  
> **Backlog source:** [EPIC-SCR-CAPY-WPROOF.md](../../backlog-stories/capybara-wallet-address-proof/EPIC-SCR-CAPY-WPROOF.md)  
> **Parent REQ:** [`../../../requirements/10-wallet-address-proof-client.md`](../../../requirements/10-wallet-address-proof-client.md)  
> **Architecture:** [`../../../architecture/10-wallet-address-proof-client/00-overview.md`](../../../architecture/10-wallet-address-proof-client/00-overview.md)  
> **Crypto:** [`../../../analysis/analysis-wallet-personal-sign-crypto-2026-11-23.md`](../../../analysis/analysis-wallet-personal-sign-crypto-2026-11-23.md)  
> **Active pkg (WPROOF-10 P3 Done 2026-11-27T13:37:42Z):** `pkg-000097-20261127-capy-wproof-10-connector-url-retire-sign-poc`  
> **Scaffolded:** `2026-11-24T08:07:50Z` · **EXTEND WPROOF-10:** `2026-11-27T13:33:47Z` · **P3:** `2026-11-27T13:37:42Z`

## Зачем

Minimal non-custodial MetaMask-class address proof against live host identity edge (REQ-08): sign page + unique-token URL, dual-channel test (desktop extension + MetaMask in-app browser), terminal POC with `CAPY_POOL_ADDRESS`, operator manual + matrix, **manual address entry (G5)** for family invitees. Not full family SPA, not MCP Skill body (Phase 4).

## Stories

| # | Story | Depends | Pipeline | Status |
|---|-------|---------|----------|--------|
| 01 | [WPROOF-01 — Sign page + personal_sign](stories/STORY-SCR-CAPY-WPROOF-01-sign-page-personal-sign/STORY-SCR-CAPY-WPROOF-01-sign-page-personal-sign.md) | soft EDGE-01 | pipeline | 🟢 Done (pkg-000073-20261124-capy-wproof-01-sign-page-personal-sign · P3 2026-11-24T08:13:13Z) |
| 02 | [WPROOF-02 — Unique signToken mint / HTML / `/result` / consume](stories/STORY-SCR-CAPY-WPROOF-02-sign-token-mint-result/STORY-SCR-CAPY-WPROOF-02-sign-token-mint-result.md) | WPROOF-01 | pipeline | 🟢 Done (pkg-000074-20261124-capy-wproof-02-sign-token-mint-result · P3 2026-11-24T08:21:45Z) |
| 03 | [WPROOF-03 — Desktop MetaMask extension channel prove](stories/STORY-SCR-CAPY-WPROOF-03-desktop-metamask-extension/STORY-SCR-CAPY-WPROOF-03-desktop-metamask-extension.md) | WPROOF-02 | pipeline | 🟢 Done (pkg-000075 · P3 2026-11-24T08:28:53Z · live AC-W01 Residual) |
| 04 | [WPROOF-04 — Mobile MetaMask-browser unique-token URL prove](stories/STORY-SCR-CAPY-WPROOF-04-mobile-metamask-browser-url/STORY-SCR-CAPY-WPROOF-04-mobile-metamask-browser-url.md) | WPROOF-02 | pipeline | 🟢 Done (pkg-000076 · P3 2026-11-24T08:34:33Z · live AC-W01 Residual) |
| 05 | [WPROOF-05 — Terminal POC (`CAPY_POOL_ADDRESS` → Sign → `/result`)](stories/STORY-SCR-CAPY-WPROOF-05-terminal-poc-pool-address/STORY-SCR-CAPY-WPROOF-05-terminal-poc-pool-address.md) | WPROOF-02..04 | pipeline | 🟢 Done (pkg-000077 · P3 2026-11-24T08:40:44Z · live Residual · npm 482) |
| 06 | [WPROOF-06 — Operator manual + dual-channel test matrix](stories/STORY-SCR-CAPY-WPROOF-06-operator-manual-dual-channel-matrix/STORY-SCR-CAPY-WPROOF-06-operator-manual-dual-channel-matrix.md) | WPROOF-03, WPROOF-04 (soft WPROOF-05) | pipeline | 🟢 Done (pkg-000078 · P3 2026-11-24T08:47:38Z · live Residual) |
| 07 | [WPROOF-07 — Sign page manual address entry](stories/STORY-SCR-CAPY-WPROOF-07-sign-manual-address-entry/STORY-SCR-CAPY-WPROOF-07-sign-manual-address-entry.md) | WPROOF-01…06 · soft INV-05 | pipeline | 🟢 Done (pkg-000087 · P3 2026-11-25T15:23:34Z · npm 519) |
| 08 | [WPROOF-08 — Sign POC debug statuses + Auth + copy](stories/STORY-SCR-CAPY-WPROOF-08-sign-poc-debug-statuses-and-copy/STORY-SCR-CAPY-WPROOF-08-sign-poc-debug-statuses-and-copy.md) | WPROOF-07 · soft EDGE verify | pipeline | 🟢 Done (pkg-000092 · P3 2026-11-26T10:40:39Z · npm 542) |
| 09 | [WPROOF-09 — Sign POC founder bootstrap assist](stories/STORY-SCR-CAPY-WPROOF-09-sign-poc-bootstrap-assist/STORY-SCR-CAPY-WPROOF-09-sign-poc-bootstrap-assist.md) | WPROOF-08 · AUTH-04 | pipeline | 🟢 Done (pkg-000093 · P3 2026-11-26T10:47:41Z · npm 548) |
| 10 | [WPROOF-10 — Connector URL + retire Sign POC](stories/STORY-SCR-CAPY-WPROOF-10-connector-url-retire-sign-poc/STORY-SCR-CAPY-WPROOF-10-connector-url-retire-sign-poc.md) | WPROOF-08/09 · soft EDGE-11/12 | pipeline | 🟢 Done (pkg-000097 · P3 2026-11-27T13:37:42Z · OPEN=0 · npm test 572 · Soft≠Live) |

## Epic Goal

- [x] Minimal sign page + EIP-1193 `personal_sign`
- [x] Unique signToken mint / HTML / `/result` / consume
- [x] Desktop MetaMask extension channel prove
- [x] Mobile MetaMask-browser unique-token URL prove
- [x] Terminal POC (`CAPY_POOL_ADDRESS` → Sign → `/result`)
- [x] Operator manual + dual-channel test matrix
- [x] Sign page manual address entry (G5)
- [x] Sign POC debug statuses + Auth + copy (REQ-11 / WPROOF-08) · live MetaMask Pass not invented
- [x] Sign POC founder bootstrap assist (REQ-11 / WPROOF-09) · A1 dual-proof · live Pass not invented
- [x] `DOGESTONIA_CONNECTOR_URL` + retire Sign POC (WPROOF-10) · Soft≠Live · option A · Live Pass not invented

## Operator locks

Host `/auth/challenge|verify` unchanged (EDGE Present) · Exact challenge `message` · EIP-1193 `personal_sign` · `/sign/{signToken}` · Poll `GET /sign/{signToken}/result` · `CAPY_POOL_ADDRESS` public only · typed address before Connect & Sign (G5) · no crypto fork.

## Out of epic

REQ-08/09 bodies · journals→Supabase · MCP/Skill implement · Express CRUD · custody/money-sign · address rebind · ChatGPT-only · server `personal_sign` · ERC-1271 · full SPA.

## Порядок

01 → 02 → (03 ∥ 04) → 05 → 06 → 07.
