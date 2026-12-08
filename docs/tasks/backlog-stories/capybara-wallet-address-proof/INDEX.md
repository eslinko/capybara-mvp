# Package INDEX — capybara-wallet-address-proof

**Epic:** [EPIC-SCR-CAPY-WPROOF.md](EPIC-SCR-CAPY-WPROOF.md)
**Parent REQ:** [`../../requirements/10-wallet-address-proof-client.md`](../../requirements/10-wallet-address-proof-client.md) · child [`../../requirements/11-sign-poc-debug-and-family-api-path.md`](../../requirements/11-sign-poc-debug-and-family-api-path.md)
**Architecture:** [`../../architecture/10-wallet-address-proof-client/00-overview.md`](../../architecture/10-wallet-address-proof-client/00-overview.md) · POC debug [`04`](../../architecture/10-wallet-address-proof-client/04-poc-debug-surface-and-bootstrap-assist.md) · Connector launch + Sign retire [`05`](../../architecture/10-wallet-address-proof-client/05-connector-launch-and-sign-retire.md)
**Crypto:** [`../../analysis/analysis-wallet-personal-sign-crypto-2026-11-23.md`](../../analysis/analysis-wallet-personal-sign-crypto-2026-11-23.md)
**Gap (manual address):** [`../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md`](../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md) **G5** · **G-POC-01…04** (REQ-11)
**External:** [`../../../../doge-connector/docs/manuals/platform-integrator-guide.md`](../../../../doge-connector/docs/manuals/platform-integrator-guide.md)
**Materialized:** `2026-11-24T07:51:39Z` · WPROOF-07 Done `2026-11-25T15:23:34Z` (pkg-000087) · WPROOF-08 Done `2026-11-26T10:40:39Z` (pkg-000092) · WPROOF-09 Done `2026-11-26T10:47:41Z` (pkg-000093) · WPROOF-10 Story-wave draft `2026-11-27` (docs-only · Soft≠Live · name≠create epic trees)

| Key | Title | Status | Depends |
|-----|-------|--------|---------|
| WPROOF-01 | Minimal sign page + EIP-1193 `personal_sign` | 🟢 Done (pkg-000073) | — (soft: EDGE-01 Done) |
| WPROOF-02 | Unique signToken mint / HTML / `/result` / consume | 🟢 Done (pkg-000074) | WPROOF-01 |
| WPROOF-03 | Desktop MetaMask extension channel prove | 🟢 Done (pkg-000075 · live PASS Railway 2026-11-24) | WPROOF-01 |
| WPROOF-04 | Mobile MetaMask-browser unique-token URL prove | 🟢 Done (pkg-000076 · live PASS Railway 2026-11-24) | WPROOF-02 |
| WPROOF-05 | Terminal POC (`CAPY_POOL_ADDRESS` → Sign → `/result`) | 🟢 Done (pkg-000077 · live PASS Railway 2026-11-24) | WPROOF-01…04 |
| WPROOF-06 | Operator manual + dual-channel test matrix | 🟢 Done (pkg-000078 · evidence A/B filled 2026-11-24) | WPROOF-03, WPROOF-04 |
| WPROOF-07 | Sign page manual address entry | 🟢 Done (pkg-000087 · P3 2026-11-25T15:23:34Z) | WPROOF-01…06 |
| WPROOF-08 | Sign POC debug statuses + Auth + copy | 🟢 Done (pkg-000092 · P3) | WPROOF-07 |
| WPROOF-09 | Sign POC founder bootstrap assist | 🟢 Done (pkg-000093 · P3) | WPROOF-08 · AUTH-04 |
| WPROOF-10 | `DOGESTONIA_CONNECTOR_URL` + retire Sign POC | 🟢 Done Soft≠Live (pipeline pkg-000097 · gate PASS Soft≠Live · option A · await OP P4) | WPROOF-08/09 · soft EDGE-11/12 |

**Порядок:** 01 → 02 → (03 ∥ 04) → 05 → 06 → 07 → 08 → 09 → **10** · **01…10 Done Soft≠Live**.

**Operator lock:** dual MetaMask channels · unique-token URL · REQ-10 Accepted · WPROOF-07 = typed address · WPROOF-08/09 = same-host POC debug residual · WPROOF-10 Done Soft≠Live = Connector launch + Sign retire (keep `/auth/*`) · tip no flip · Soft≠Live.
