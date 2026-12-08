# Package INDEX — capybara-postgres-family-identity-and-journals

**Epic:** [EPIC-SCR-CAPY-PGDUR.md](EPIC-SCR-CAPY-PGDUR.md)
**Parent REQ:** [`../../requirements/12-postgres-family-identity-and-journals.md`](../../requirements/12-postgres-family-identity-and-journals.md)
**Architecture:** [`../../architecture/12-postgres-family-identity-and-journals/00-overview.md`](../../architecture/12-postgres-family-identity-and-journals/00-overview.md)
**Proposal (approved):** [`../../analysis/proposal-pgdur-stories-2026-11-27.md`](../../analysis/proposal-pgdur-stories-2026-11-27.md)
**Materialized:** `2026-11-27T17:47:34Z`

| Key | Title | Status | Depends |
|-----|-------|--------|---------|
| PGDUR-01 | Git-owned migrations + locked table names | 🟢 Done Soft≠Live | — |
| PGDUR-02 | Membership+Invite Postgres adapters; host fail-closed | 🟢 Done Soft≠Live | PGDUR-01 |
| PGDUR-03 | Persist verified AddressProof | 🟢 Done Soft≠Live | soft PGDUR-01 |
| PGDUR-04 | Journals Postgres primary (activity/advance/debt) | 🟢 Done Soft≠Live (P3 2026-11-27T18:44:04Z) | PGDUR-01 |
| PGDUR-05 | Live redeploy + journal evidence honesty | 🟢 Done Soft≠Live · 🟡 Residual Soft≠Live · process-ready Soft≠Live · queue #2 Soft≠Live | PGDUR-02, PGDUR-03, PGDUR-04 · soft EDGE-10 Soft≠Live |
| PGDUR-06 | Durable cast path assert (bootstrap+invite+verify-bind) | 🟢 Done Soft≠Live (pipeline pkg-000104 · gate PASS Soft≠Live · await OP P4) | soft PGDUR-02/03 |

**Порядок:** `01 → (02 ∥ 03 ∥ 04) → 05` · **01…06 Done Soft≠Live**.

**Operator lock:** migrations `capybara/supabase/migrations/` · tables locked in proposal §4 · supabase-js only · challenge/Bearer ephemeral · §Now stays REQ-08 ACL · tip no flip Done 01…05.  
**Residual SSOT Soft≠Live:** [`../../residual-live-pass-queue.md`](../../residual-live-pass-queue.md) Soft≠Live
