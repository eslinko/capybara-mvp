# Run summary — STORY-SCR-CAPY-PGDUR-02-membership-invite-postgres-adapters

- **Date:** 2026-11-27T18:22:09Z
- **Phase:** P3 Execute → **P4 Audit** (VAL 2026-11-27)
- **builder_project:** `capybara`
- **Package:** `pkg-000099-20261127-capy-pgdur-02-membership-invite-postgres-adapters`
- **Skill:** javascript-pro
- **Result:** gate PASS · P4 **PASS** · **OPEN=0**
- **npm test (P4 verify):** **582** passing · PGDUR-02 harness **6/6**
- **Soft≠Live:** adapters/unit ≠ invent REQ-12 Done / Live Pass / Phase 3 Done
- **P4 report:** [`../../analysis/audit-STORY-SCR-CAPY-PGDUR-02-membership-invite-postgres-adapters-2026-11-27.md`](../../analysis/audit-STORY-SCR-CAPY-PGDUR-02-membership-invite-postgres-adapters-2026-11-27.md)

## Deliverables

| Path | Role |
|------|------|
| `packages/core/src/membership/PostgresMembershipStore.js` | Membership → families/memberships |
| `packages/core/src/invite/PostgresInviteStore.js` | Invite → invites |
| `packages/core/src/membership/FailClosedMembershipStore.js` | AC-P06 fail-closed |
| `packages/core/src/invite/FailClosedInviteStore.js` | AC-P06 fail-closed |
| `packages/core/src/supabase/createServiceClient.js` | shared supabase-js service client |
| `host/authHttp.js` | resolveMembershipInviteStores |
| `host/server.js` | production createClient compose |
| `tests/unit/pgdur02-membership-invite-postgres-adapters.test.js` | AC harness 6/6 |

## Story / tasks (actualized P4)

| Key | Status | Auditor facts |
|-----|--------|---------------|
| **STORY-SCR-CAPY-PGDUR-02** | 🟢 Done · P4 **PASS** · OPEN=0 | AC-P01/P02/P06/P07/P08 · suite 582 |
| **t01** membership-postgres-adapter | 🟢 Done **Pass** | PostgresMembershipStore |
| **t02** invite-postgres-adapter | 🟢 Done **Pass** | PostgresInviteStore |
| **t03** host-wiring-fail-closed | 🟢 Done **Pass** | FailClosed · no silent RAM |
| **t04** unit-inject-doubles | 🟢 Done **Pass** | inject · Soft≠Live |

Incomplete TASKED: **0**. Gaps OPEN: **none**.

## Handoff

P4 **PASS** · OPEN=0 · Soft≠Live residual. VAL does not advance phases.
