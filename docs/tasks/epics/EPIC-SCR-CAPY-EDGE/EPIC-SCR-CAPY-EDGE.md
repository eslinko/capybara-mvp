# EPIC-SCR-CAPY-EDGE — Identity HTTP edge on host (Phase 2)

> **Профиль:** identity-http-edge · **Префикс story:** `STORY-SCR-CAPY-EDGE-01..13`  
> **Backlog source:** [EPIC-SCR-CAPY-EDGE.md](../../backlog-stories/capybara-identity-http-edge/EPIC-SCR-CAPY-EDGE.md)  
> **Parent REQ:** [`../../../requirements/08-identity-http-edge-on-host.md`](../../../requirements/08-identity-http-edge-on-host.md)  
> **Architecture:** [`../../../architecture/08-identity-http-edge-on-host/00-overview.md`](../../../architecture/08-identity-http-edge-on-host/00-overview.md) · soft [`04-connector-cors-and-challenge-origin.md`](../../../architecture/08-identity-http-edge-on-host/04-connector-cors-and-challenge-origin.md)  
> **Active pkg (EDGE-13 P3 Done Soft≠Live 2026-11-27T20:26:10Z):** `pkg-000105-20261127-capy-edge-13-host-ram-store-honesty-cleanup`

## Зачем

Mount Phase 2 identity HTTP edge on the same Railway/`npm start` host: `/auth/*` (challenge → verify → session → logout), bootstrap with separate `CAPY_POOL_ADDRESS` / `PARENT_ADDRESS`, gated `profile.self` via DualAuthGate→RoleGate/CatalogAlias, operator manual + live-proof honesty, host entry dotenv load, operator surface for `npm start` + `.env`, Auth user retest clean (G1), membership+invite survive redeploy (G8), live ACL `profile.self` proof (G9). Not Express CRUD product API.

## Stories

| # | Story | Depends | Pipeline | Status |
|---|-------|---------|----------|--------|
| 01 | [EDGE-01 — Auth HTTP session surface](stories/STORY-SCR-CAPY-EDGE-01-auth-http-session-surface/STORY-SCR-CAPY-EDGE-01-auth-http-session-surface.md) | — | pipeline | 🟢 Done (pkg-000067-20261122-capy-edge-01-auth-http-session-surface · P3 2026-11-22T11:26:49Z) |
| 02 | [EDGE-02 — Bootstrap HTTP + pool/parent](stories/STORY-SCR-CAPY-EDGE-02-bootstrap-http-pool-parent/STORY-SCR-CAPY-EDGE-02-bootstrap-http-pool-parent.md) | EDGE-01 | pipeline | 🟢 Done (pkg-000068-20261122-capy-edge-02-bootstrap-http-pool-parent · P3 2026-11-22T11:33:03Z) |
| 03 | [EDGE-03 — Capability probe profile.self](stories/STORY-SCR-CAPY-EDGE-03-capability-probe-profile-self/STORY-SCR-CAPY-EDGE-03-capability-probe-profile-self.md) | EDGE-01 | pipeline | 🟢 Done (pkg-000069-20261122-capy-edge-03-capability-probe-profile-self · P3 2026-11-22T11:38:50Z) |
| 04 | [EDGE-04 — Operator manual + live honesty](stories/STORY-SCR-CAPY-EDGE-04-operator-manual-live-honesty/STORY-SCR-CAPY-EDGE-04-operator-manual-live-honesty.md) | EDGE-01..03 | pipeline | 🟢 Done (pkg-000070-20261122-capy-edge-04-operator-manual-live-honesty · P3 2026-11-22T11:44:40Z) |
| 05 | [EDGE-05 — Host entry dotenv load](stories/STORY-SCR-CAPY-EDGE-05-host-entry-dotenv-load/STORY-SCR-CAPY-EDGE-05-host-entry-dotenv-load.md) | EDGE-01 | pipeline | 🟢 Done (pkg-000071-20261122-capy-edge-05-host-entry-dotenv-load · P3 2026-11-22T13:02:43Z) |
| 06 | [EDGE-06 — npm start env operator surface](stories/STORY-SCR-CAPY-EDGE-06-npm-start-env-operator-surface/STORY-SCR-CAPY-EDGE-06-npm-start-env-operator-surface.md) | EDGE-05 | pipeline | 🟢 Done (pkg-000072-20261122-capy-edge-06-npm-start-env-operator-surface · P3 2026-11-22T13:09:28Z) |
| 07 | [EDGE-07 — Auth user retest clean](stories/STORY-SCR-CAPY-EDGE-07-auth-user-retest-clean/STORY-SCR-CAPY-EDGE-07-auth-user-retest-clean.md) | soft SBPORT-05 / REQ-09 | pipeline | 🟢 Done (pkg-000083-20261125-capy-edge-07-auth-user-retest-clean · P3 2026-11-25T14:25:24Z · OPEN=1 residual) |
| 08 | [EDGE-08 — Membership + invite survive redeploy](stories/STORY-SCR-CAPY-EDGE-08-membership-invite-survive-redeploy/STORY-SCR-CAPY-EDGE-08-membership-invite-survive-redeploy.md) | soft INV-04/05 · EDGE runtime | pipeline | 🟢 Done (pkg-000090 · P3 2026-11-25T15:45:13Z · Residual continued · OPEN=0 · npm 531) |
| 09 | [EDGE-09 — Live ACL profile.self proof](stories/STORY-SCR-CAPY-EDGE-09-live-acl-profile-self-proof/STORY-SCR-CAPY-EDGE-09-live-acl-profile-self-proof.md) | EDGE-03 · soft AUTH-05 · soft INV-05 | pipeline | 🟢 Done · Residual continued (pkg-000091 · P3 2026-11-25T15:52:36Z) |
| 10 | [EDGE-10 — Auth clean live proof](../../backlog-stories/capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-10-auth-clean-live-proof.md) | EDGE-07 residual | backlog draft held | 🔵 Todo (tip no flip · Residual held) |
| 11 | [EDGE-11 — Connector CORS on `/auth/challenge|verify`](stories/STORY-SCR-CAPY-EDGE-11-connector-cors-auth/STORY-SCR-CAPY-EDGE-11-connector-cors-auth.md) | EDGE-01 · soft PAUTH-09 | pipeline | 🟢 Done (pkg-000095 · P3 2026-11-27T13:23:08Z · OPEN=0 · npm test 560 · Soft≠Live) |
| 12 | [EDGE-12 — Connector Origin → SIWE domain/URI](stories/STORY-SCR-CAPY-EDGE-12-connector-origin-siwe-domain/STORY-SCR-CAPY-EDGE-12-connector-origin-siwe-domain.md) | soft EDGE-11 | pipeline | 🟢 Done (pkg-000096 · P3 2026-11-27T13:29:40Z · OPEN=0 · npm test 567 · Soft≠Live) |
| 13 | [EDGE-13 — Host RAM store honesty cleanup](stories/STORY-SCR-CAPY-EDGE-13-host-ram-store-honesty-cleanup/STORY-SCR-CAPY-EDGE-13-host-ram-store-honesty-cleanup.md) | soft PGDUR-02 | pipeline Done Soft≠Live | 🟢 Done Soft≠Live (P3 2026-11-27T20:26:10Z · ≠ invent Live Pass) |

## Epic Goal

- [x] Compose identity HTTP + `/auth` session surface
- [x] Bootstrap HTTP + pool/parent env fields
- [x] Gated `profile.self` DualAuthGate→RoleGate
- [x] Operator manual + live-proof honesty
- [x] Host entry loads package `.env` on `npm start`
- [x] Operator surface for `npm start` + `.env`
- [x] Auth user retest clean (G1) — checklist Present · live delete Residual OPEN=1
- [x] Membership + invite survive redeploy (G8 / EDGE-08) — honesty Residual continued · durability Present Absent
- [x] Live ACL `profile.self` proof (G9 / EDGE-09) — unauth Pass · founder/cast Residual · REQ-08 Accepted not invented
- [x] Connector CORS on `/auth/challenge|verify` (EDGE-11 / AC-I08) — unit Present · Soft≠Live
- [x] Connector Origin → SIWE domain/URI (EDGE-12 / AC-I09) — unit Present · Soft≠Live
- [x] Host RAM store honesty cleanup (EDGE-13) · Soft≠Live (P3 Done · ≠ invent Live Pass · tip no flip EDGE-08)

## Operator locks

Same `npm start` · `/auth/*` · Bearer · compose on `capybara/host/` · U1 `host/authHttp.js` · U2 `/auth/{challenge,verify,session,logout}` · dotenv SSOT `CAPYBARA_DOTENV_PATH` · clean Auth before founder path (EDGE-07) · membership/invite durability Residual (EDGE-08) · live ACL unauth Pass · founder Residual (EDGE-09) · Connector CORS allowlist no `*` (EDGE-11) · Origin→SIWE domain/URI (EDGE-12) · Soft≠Live · AC-I06 honesty · no invent Pass / schema · REQ-08 Accepted not invented.

## Out of epic

REQ-09 live Supabase · REQ-10 MetaMask POC · journals→Supabase product dump · MCP/Skill · Express CRUD · multi-family fleet.

## Порядок

01 → (02 ∥ 03) → 04 → 05 → 06 → 07 (G1) → 08 (G8) → 09 (G9) · 10 held · 11 (CORS) → 12 (Origin→SIWE) → 13 (RAM honesty).
