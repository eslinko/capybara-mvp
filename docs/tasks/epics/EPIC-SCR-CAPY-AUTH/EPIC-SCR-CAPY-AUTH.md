# EPIC-SCR-CAPY-AUTH — Dual auth: wallet → Supabase Auth (Capybara core)

> **Профиль:** dual-auth · **Префикс story:** `STORY-SCR-CAPY-AUTH-01..07`  
> **Backlog source:** [EPIC-SCR-CAPY-AUTH.md](../../backlog-stories/capybara-dual-auth/EPIC-SCR-CAPY-AUTH.md)  
> **Parent REQ:** [`../../../requirements/04-dual-auth-wallet-supabase-user.md`](../../../requirements/04-dual-auth-wallet-supabase-user.md)  
> **Architecture:** [`../../../architecture/04-dual-auth-wallet-supabase-user/00-overview.md`](../../../architecture/04-dual-auth-wallet-supabase-user/00-overview.md)  
> **Active pkg (AUTH-07 P3 Done Soft≠Live 2026-11-27T20:10:56Z):** `pkg-000103-20261127-capy-auth-07-bootstrap-require-verified-proof`

## Зачем

Host-agnostic Auth edge modules + unit tests: challenge + SIWE-class verify → Supabase Auth bearer session → DualAuthGate → bootstrap — beside existing Membership/RoleGate; founder-first UX (G2/A1); pool at bootstrap only (G7/B1); bootstrap object-path requires verified proof store (AUTH-07 Soft≠Live). Railway host = Phase 1 residual.

## Stories

| # | Story | Depends | Pipeline | Status |
|---|-------|---------|----------|--------|
| 01 | [AUTH-01 — Challenge + address proof](stories/STORY-SCR-CAPY-AUTH-01-challenge-address-proof/STORY-SCR-CAPY-AUTH-01-challenge-address-proof.md) | soft ROLE | pipeline | 🟢 Done (pkg-000054) |
| 02 | [AUTH-02 — Supabase Auth user + bearer session](stories/STORY-SCR-CAPY-AUTH-02-supabase-user-session/STORY-SCR-CAPY-AUTH-02-supabase-user-session.md) | AUTH-01 | pipeline | 🟢 Done (pkg-000055) |
| 03 | [AUTH-03 — DualAuthGate before RoleGate](stories/STORY-SCR-CAPY-AUTH-03-dual-auth-gate/STORY-SCR-CAPY-AUTH-03-dual-auth-gate.md) | AUTH-02 | pipeline | 🟢 Done (pkg-000056) |
| 04 | [AUTH-04 — Bootstrap pool + founder](stories/STORY-SCR-CAPY-AUTH-04-bootstrap-pool-founder/STORY-SCR-CAPY-AUTH-04-bootstrap-pool-founder.md) | AUTH-03 | pipeline | 🟢 Done (pkg-000057 · P3 2026-11-20T09:05:37Z) |
| 05 | [AUTH-05 — Founder-first dual Sign → one bootstrap](stories/STORY-SCR-CAPY-AUTH-05-founder-first-dual-sign-bootstrap/STORY-SCR-CAPY-AUTH-05-founder-first-dual-sign-bootstrap.md) | AUTH-04 · EDGE-02 · soft EDGE-07 | pipeline | 🟢 Done (pkg-000084 · P3 2026-11-25T14:56:09Z · OPEN=0) |
| 06 | [AUTH-06 — Pool at bootstrap; no late pool API](stories/STORY-SCR-CAPY-AUTH-06-pool-at-bootstrap-no-late-api/STORY-SCR-CAPY-AUTH-06-pool-at-bootstrap-no-late-api.md) | AUTH-05 · AUTH-04 | pipeline | 🟢 Done (pkg-000085 · P3 2026-11-25T15:01:37Z · OPEN=0) |
| 07 | [AUTH-07 — Bootstrap require verified proof](stories/STORY-SCR-CAPY-AUTH-07-bootstrap-require-verified-proof/STORY-SCR-CAPY-AUTH-07-bootstrap-require-verified-proof.md) | soft AUTH-04/05 · soft PGDUR-03 | pipeline Done Soft≠Live | 🟢 Done Soft≠Live (P3 2026-11-27T20:10:56Z · ≠ invent Live Pass / REQ-04 Accepted) |

## Epic Goal

- [x] Challenge + SIWE-class address proof (modules + tests)
- [x] Supabase Auth user create/link + bearer session
- [x] DualAuthGate before RoleGate
- [x] Bootstrap pool + founder
- [x] Founder-first UX via dual Sign → one bootstrap (G2 contract)
- [x] Pool at bootstrap only; no late pool API (G7 / B1)
- [x] Bootstrap object-path require verified proof store (AUTH-07 Soft≠Live · ≠ invent Live Pass / REQ-04 Done)

## Operator locks

Modules+tests first · bearer · Supabase Auth · A1 single `POST /auth/bootstrap` (pool+parent) · rejected A2 · **B1** pool at bootstrap · rejected B2 late-pool API · AUTH-07 verified-store gate Soft≠Live.

## Out of epic

Invite (REQ-05) · REQ-06 catalog · address rebind · money-sign custody · MCP/Skill · invent Supabase DDL · invent Railway YAML · httpOnly-cookie session.

## Порядок

01 → 02 → 03 → 04 → 05 (G2) → 06 (G7) → 07 (verified-store gate Soft≠Live).
