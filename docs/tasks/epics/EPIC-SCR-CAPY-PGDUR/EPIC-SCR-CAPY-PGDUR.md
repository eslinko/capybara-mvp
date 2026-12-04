# EPIC-SCR-CAPY-PGDUR — Postgres family identity + journals (Phase 3)

> **Профиль:** postgres-family-identity · **Префикс story:** `STORY-SCR-CAPY-PGDUR-01..06`  
> **Backlog source:** [EPIC-SCR-CAPY-PGDUR.md](../../backlog-stories/capybara-postgres-family-identity-and-journals/EPIC-SCR-CAPY-PGDUR.md)  
> **Parent REQ:** [`../../../requirements/12-postgres-family-identity-and-journals.md`](../../../requirements/12-postgres-family-identity-and-journals.md)  
> **Architecture:** [`../../../architecture/12-postgres-family-identity-and-journals/00-overview.md`](../../../architecture/12-postgres-family-identity-and-journals/00-overview.md)  
> **Proposal:** [`../../../analysis/proposal-pgdur-stories-2026-11-27.md`](../../../analysis/proposal-pgdur-stories-2026-11-27.md) (**Approved**)  
> **Active pkg (PGDUR-06 P3 Done Soft≠Live Residual 2026-11-27T20:19:13Z):** `pkg-000104-20261127-capy-pgdur-06-durable-cast-invite-path-assert`  
> **Scaffolded:** `2026-11-27T17:52:09Z` · **REUSE epic** · story 06 Done Soft≠Live · Live cast Residual OK

## Зачем

Postgres (Supabase) as primary durable SoT for family/membership/invite, verified AddressProof audit, and activity/advance/debt journals — closing EDGE-08 redeploy Residual. Pending challenge + Bearer stay ephemeral. Client = existing `@supabase/supabase-js` service. Soft≠Live — migrations alone ≠ invent REQ-12 Done / Live Pass.

## Stories

| # | Story | Depends | Pipeline | Status |
|---|-------|---------|----------|--------|
| 01 | [PGDUR-01 — Git-owned migrations + locked table names](stories/STORY-SCR-CAPY-PGDUR-01-git-migrations-schema/STORY-SCR-CAPY-PGDUR-01-git-migrations-schema.md) | — | pipeline Done Soft≠Live | 🟢 Done Soft≠Live |
| 02 | [PGDUR-02 — Membership+Invite Postgres adapters](stories/STORY-SCR-CAPY-PGDUR-02-membership-invite-postgres-adapters/STORY-SCR-CAPY-PGDUR-02-membership-invite-postgres-adapters.md) | soft PGDUR-01 | pipeline Done Soft≠Live | 🟢 Done Soft≠Live |
| 03 | [PGDUR-03 — Persist verified AddressProof](stories/STORY-SCR-CAPY-PGDUR-03-verified-proof-persist/STORY-SCR-CAPY-PGDUR-03-verified-proof-persist.md) | soft PGDUR-01 | pipeline Done Soft≠Live | 🟢 Done Soft≠Live |
| 04 | [PGDUR-04 — Journals Postgres primary](stories/STORY-SCR-CAPY-PGDUR-04-journals-postgres-primary/STORY-SCR-CAPY-PGDUR-04-journals-postgres-primary.md) | soft PGDUR-01 | pipeline Done Soft≠Live | 🟢 Done Soft≠Live (pkg-000101) |
| 05 | [PGDUR-05 — Live redeploy + journal honesty](stories/STORY-SCR-CAPY-PGDUR-05-live-redeploy-journal-honesty/STORY-SCR-CAPY-PGDUR-05-live-redeploy-journal-honesty.md) | soft 02∥03∥04 | pipeline Done Soft≠Live Residual | 🟢 Done Soft≠Live Residual (P3 2026-11-27T18:51:59Z · ≠ invent Live Pass) |
| 06 | [PGDUR-06 — Durable cast path assert](stories/STORY-SCR-CAPY-PGDUR-06-durable-cast-invite-path-assert/STORY-SCR-CAPY-PGDUR-06-durable-cast-invite-path-assert.md) | soft 02 · 03 · INV-04/05 | pipeline Done Soft≠Live Residual | 🟢 Done Soft≠Live Residual (P3 2026-11-27T20:19:13Z · ≠ invent Live Pass) |

## Epic Goal

- [x] Git-owned migrations + seven locked tables (PGDUR-01) · Soft≠Live (P3 Done · ≠ invent REQ-12 Done)
- [x] Membership+Invite Postgres adapters; host fail-closed (PGDUR-02) · Soft≠Live (P3 Done · ≠ invent REQ-12 Done)
- [x] Persist verified AddressProof (PGDUR-03) · Soft≠Live (P3 Done · ≠ invent Live Pass / REQ-12 Done)
- [x] Journals Postgres primary (PGDUR-04) · Soft≠Live (P3 Done · ≠ invent Live Pass / REQ-12 Done)
- [x] Live redeploy + journal evidence honesty (PGDUR-05) · Soft≠Live Residual (≠ invent Live Pass / REQ-12 Done)
- [x] Durable cast path assert bootstrap+invite+verify-bind (PGDUR-06) · Soft≠Live Residual (≠ invent Live Pass / REQ-12 Done)

## Operator locks

Migrations dir `capybara/supabase/migrations/` · tables `families` · `memberships` · `invites` · `verified_address_proofs` · `activity_journal_entries` · `advance_journal_entries` · `debt_journal_entries` · mode `mock` \| `gfl_reality` · same Supabase project family as Auth · no challenge/bearer/sign_token tables · Soft≠Live · no invent Live Pass.

## Out of epic

REQ-08 ACL invent · pending challenge/Bearer durability · Phase 4 MCP · address rebind · invent new Supabase project · empty stub SQL.

## Порядок

`01 → (02 ∥ 03 ∥ 04) → 05 → 06`
