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
| PGDUR-05 | Live redeploy + journal evidence honesty | 🟢 Done Soft≠Live Residual (P3 2026-11-27T18:51:59Z) | PGDUR-02, PGDUR-03, PGDUR-04 |
| PGDUR-06 | Durable cast path assert (bootstrap+invite+verify-bind) | 🔵 Todo (Story-wave Soft≠Live) | soft PGDUR-02/03 |

**Порядок:** `01 → (02 ∥ 03 ∥ 04) → 05` · **06** Todo Soft≠Live.

**Operator lock:** migrations `capybara/supabase/migrations/` · tables locked in proposal §4 · supabase-js only · challenge/Bearer ephemeral · §Now stays REQ-08 ACL · tip no flip Done 01…05.
