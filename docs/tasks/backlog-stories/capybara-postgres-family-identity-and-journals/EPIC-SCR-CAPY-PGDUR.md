# EPIC-SCR-CAPY-PGDUR — Postgres family identity + journals (Phase 3)

> **Parent REQ:** [`../../requirements/12-postgres-family-identity-and-journals.md`](../../requirements/12-postgres-family-identity-and-journals.md)  
> **Architecture:** [`../../architecture/12-postgres-family-identity-and-journals/00-overview.md`](../../architecture/12-postgres-family-identity-and-journals/00-overview.md)  
> **Proposal:** [`../../analysis/proposal-pgdur-stories-2026-11-27.md`](../../analysis/proposal-pgdur-stories-2026-11-27.md) (**Approved + Materialized**)  
> **Package INDEX:** [INDEX.md](INDEX.md)  
> **Roadmap:** [ROADMAP.md](../ROADMAP.md) · Target Phase 3  
> **Materialized:** `2026-11-27T17:47:34Z`

## Goal

Postgres (Supabase) as primary durable SoT for family/membership/invite, verified AddressProof audit, and activity/advance/debt journals — closing EDGE-08 redeploy Residual. Pending challenge + Bearer stay ephemeral. Client = existing `@supabase/supabase-js` service. Not dual-write-as-goal. Not MCP / rebind / Express CRUD.

## Stories

`PGDUR-01 → (02 ∥ 03 ∥ 04) → 05` — see package INDEX.

| Key | Title | Status |
|-----|-------|--------|
| PGDUR-01 | Git-owned migrations + locked table names | 🟢 Done Soft≠Live (pkg-000098) |
| PGDUR-02 | Membership+Invite Postgres adapters; host fail-closed | 🟢 Done Soft≠Live (pkg-000099) |
| PGDUR-03 | Persist verified AddressProof | 🟢 Done Soft≠Live (pkg-000100 · P3 2026-11-27T18:33:58Z) |
| PGDUR-04 | Journals Postgres primary | 🟢 Done Soft≠Live (pkg-000101 · P3 2026-11-27T18:44:04Z) |
| PGDUR-05 | Live redeploy + journal evidence honesty | 🟢 Done Soft≠Live Residual (pkg-000102 · P3 2026-11-27T18:51:59Z) |

## Operator / arch locks

| Topic | Decision |
|-------|----------|
| Migrations dir | `capybara/supabase/migrations/` |
| Tables | `families` · `memberships` · `invites` · `verified_address_proofs` · `activity_journal_entries` · `advance_journal_entries` · `debt_journal_entries` |
| Mode | `mock` \| `gfl_reality` |
| Client | supabase-js service; reuse Auth env keys |
| Proofs | verified only; `familyId` optional |
| NDJSON | archive residual; import not Accept gate |

## Out of epic

REQ-08 ACL · pending challenge/Bearer durability · Phase 4 MCP · address rebind.
