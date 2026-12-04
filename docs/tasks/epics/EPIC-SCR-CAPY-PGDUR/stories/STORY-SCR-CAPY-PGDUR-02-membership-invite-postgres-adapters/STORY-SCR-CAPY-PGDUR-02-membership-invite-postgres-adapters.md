# STORY-SCR-CAPY-PGDUR-02 — Membership + Invite Postgres adapters (host fail-closed)

## Meta
- **Key:** `STORY-SCR-CAPY-PGDUR-02-membership-invite-postgres-adapters`
- **Epic:** `EPIC-SCR-CAPY-PGDUR`
- **Status:** 🟢 Done (P3 2026-11-27T18:22:09Z) · gate PASS · **P4 PASS** (VAL 2026-11-27) · OPEN=0 · Soft≠Live
- **P4 report:** [`../../../../../analysis/audit-STORY-SCR-CAPY-PGDUR-02-membership-invite-postgres-adapters-2026-11-27.md`](../../../../../analysis/audit-STORY-SCR-CAPY-PGDUR-02-membership-invite-postgres-adapters-2026-11-27.md)
- **Parent REQ:** [`../../../../../requirements/12-postgres-family-identity-and-journals.md`](../../../../../requirements/12-postgres-family-identity-and-journals.md) §2 · FR-P01 · FR-P02 · FR-P05 · AC-P01,P02,P05,P06,P08
- **Architecture:** [`../../../../../architecture/12-postgres-family-identity-and-journals/01-components-and-client-seam.md`](../../../../../architecture/12-postgres-family-identity-and-journals/01-components-and-client-seam.md) · [`03-runtime-env-packaging-verify.md`](../../../../../architecture/12-postgres-family-identity-and-journals/03-runtime-env-packaging-verify.md)
- **Proposal matrix:** C1 · C2 · C3 · C4 · AC-P01/P02/P05/P06 — [`../../../../../analysis/proposal-pgdur-stories-2026-11-27.md`](../../../../../analysis/proposal-pgdur-stories-2026-11-27.md)
- **Depends:** PGDUR-01
- **Blocks:** PGDUR-05
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-postgres-family-identity-and-journals/STORY-SCR-CAPY-PGDUR-02-membership-invite-postgres-adapters.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-postgres-family-identity-and-journals/STORY-SCR-CAPY-PGDUR-02-membership-invite-postgres-adapters.md`
- **Package:** `pkg-000099-20261127-capy-pgdur-02-membership-invite-postgres-adapters`
- **Scaffolded:** `2026-11-27T18:00:07Z`
- **Closed (P3):** `2026-11-27T18:22:09Z`
- **Lock:** Soft≠Live · same method surface · no invent AC · no `pg`/`DATABASE_URL` · ≠ invent REQ-12 Done / Live Pass

## Scope
- Postgres-backed Membership + Invite with **same method surface** as RAM stores; inject via `createAuthRuntime`.
- Tables: `families`, `memberships`, `invites` (names locked PGDUR-01).
- Client: `@supabase/supabase-js` service; reuse `SUPABASE_URL` / `SUPABASE_SECRET_KEY` (+ alias).
- Production durable mode: fail-closed if env missing/invalid — **no silent RAM-only SoT**.
- Memory doubles remain for unit inject (AC-P08).

## Out of scope
- Verified proof rows (PGDUR-03) · journal writers (04) · live redeploy Pass alone (05) · challenge/Bearer durability · opaque invite token · invent `pg` / `DATABASE_URL`

## Verified current state
- `PostgresMembershipStore` / `PostgresInviteStore` Present
- `resolveMembershipInviteStores` · FailClosed when missing · host compose passes createClient
- Soft≠Live: adapters/unit ≠ invent REQ-12 Done / Live Pass

## Acceptance Criteria
- [x] AC-P01: production host primary store for Family + Membership (+ pool/bootstrapped) = Postgres (`families` / `memberships`)
- [x] AC-P02: invites in `invites` survive process restart / durable store contract
- [x] AC-P06: missing/invalid config → fail-closed durable paths; no silent empty RAM success
- [x] AC-P08 unit: memory doubles still injectable; this story alone ≠ Phase 3 Done
- [x] AC-P07 class: secrets not leaked via health/auth error bodies on durable wiring

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-membership-postgres-adapter | 🟢 Done · P4 **Pass** |
| t02 | task-scr-capybara-t02-invite-postgres-adapter | 🟢 Done · P4 **Pass** |
| t03 | task-scr-capybara-t03-host-wiring-fail-closed | 🟢 Done · P4 **Pass** |
| t04 | task-scr-capybara-t04-unit-inject-doubles | 🟢 Done · P4 **Pass** |

## Validation Gate
- [x] t01–t04 Done · AC PASS
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-PGDUR-02-membership-invite-postgres-adapters.md`](./story-acceptance-gate-STORY-SCR-CAPY-PGDUR-02-membership-invite-postgres-adapters.md) **PASS** · Date 2026-11-27T18:22:09Z · npm 582

## Handoff
P3 Execute Done · gate PASS · **P4 PASS** · OPEN=0 · Soft≠Live. Do not invent REQ-12 Done / Live Pass. VAL does not advance phases.
