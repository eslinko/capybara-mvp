# Package INDEX — capybara-identity-http-edge

**Epic:** [EPIC-SCR-CAPY-EDGE.md](EPIC-SCR-CAPY-EDGE.md)
**Parent REQ:** [`../../requirements/08-identity-http-edge-on-host.md`](../../requirements/08-identity-http-edge-on-host.md)
**Architecture:** [`../../architecture/08-identity-http-edge-on-host/00-overview.md`](../../architecture/08-identity-http-edge-on-host/00-overview.md) · Connector adapter [`../../architecture/08-identity-http-edge-on-host/04-connector-cors-and-challenge-origin.md`](../../architecture/08-identity-http-edge-on-host/04-connector-cors-and-challenge-origin.md)
**Gap (onboarding/ACL):** [`../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md`](../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md) G1/G8/G9
**External:** [`../../../../doge-connector/docs/ops-platform-adapter-contract.md`](../../../../doge-connector/docs/ops-platform-adapter-contract.md) (PAUTH-09)
**Materialized:** `2026-11-22T11:17:55Z` · EDGE-09 Done Residual continued `2026-11-25T15:52:36Z` (pkg-000091) · EDGE-11/12 Story-wave draft `2026-11-27` (docs-only · Soft≠Live · name≠create epic trees)

| Key | Title | Status | Depends |
|-----|-------|--------|---------|
| EDGE-01 | Compose identity HTTP + `/auth` session surface | 🟢 Done | — |
| EDGE-02 | Bootstrap HTTP + pool/parent env fields | 🟢 Done | EDGE-01 |
| EDGE-03 | Gated `profile.self` DualAuthGate→RoleGate | 🟢 Done | EDGE-01 |
| EDGE-04 | Operator manual + live-proof honesty | 🟢 Done | EDGE-01, EDGE-02, EDGE-03 |
| EDGE-05 | Host entry loads package `.env` on `npm start` | 🟢 Done | EDGE-01 |
| EDGE-06 | Operator surface for `npm start` + `.env` | 🟢 Done | EDGE-05 |
| EDGE-07 | Auth user retest clean | 🟢 Done Soft≠Live · 🟡 Residual Soft≠Live · process-ready Soft≠Live | soft REQ-09 · → EDGE-10 Soft≠Live |
| EDGE-08 | Membership + invite survive redeploy | 🟢 Done Soft≠Live · 🟡 Residual Soft≠Live · process-ready Soft≠Live | soft INV-04/05 · soft PGDUR-05 Soft≠Live |
| EDGE-09 | Live ACL `profile.self` proof | 🟢 Done Soft≠Live · 🟡 Residual Soft≠Live · process-ready Soft≠Live | EDGE-03 · soft REQ-08 Soft≠Live |
| EDGE-10 | Auth clean live proof (G1 residual) | 🔵 Todo Soft≠Live · process-ready Soft≠Live · queue #1 Soft≠Live | soft EDGE-07 Soft≠Live |
| EDGE-11 | Connector CORS on `/auth/challenge|verify` | 🟢 Done Soft≠Live (pipeline pkg-000095 · gate PASS Soft≠Live · await OP P4) | EDGE-01 · soft PAUTH-09 |
| EDGE-12 | Connector Origin → SIWE domain/URI | 🟢 Done Soft≠Live | soft EDGE-11 |
| EDGE-13 | Host RAM store honesty cleanup | 🟢 Done Soft≠Live (pipeline pkg-000105 · gate PASS Soft≠Live · await OP P4) | soft PGDUR-02 |

**Порядок:** 01 → (02 ∥ 03) → 04 → 05 → 06 → (07 ∥ 08 ∥ 09 as needed) · **10 Todo Soft≠Live** · **11…13 Done Soft≠Live**.  
**Residual SSOT Soft≠Live:** [`../../residual-live-pass-queue.md`](../../residual-live-pass-queue.md) Soft≠Live

**Operator lock:** same `npm start` · `/auth/*` · Bearer · `profile.self` · distinct pool/parent fields · EDGE-08 Residual · EDGE-09 Done (unauth Pass · founder Residual) · EDGE-10 draft held · EDGE-11/12 Done Soft≠Live · EDGE-13 Todo · tip no flip Done keys · AC-I06/I08/I09 honesty · REQ-08 patch `2026-11-27T20:01:22Z`.
