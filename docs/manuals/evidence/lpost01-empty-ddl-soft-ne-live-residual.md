# LPOST-01 Soft≠Live residual — empty ledger DDL

- **Story:** `STORY-SCR-CAPY-LPOST-01-empty-ledger-tables`
- **REQ:** [`17-ledger-postings-and-documents.md`](../../requirements/17-ledger-postings-and-documents.md) §4
- **Architecture:** [`02-logical-schema.md`](../../architecture/17-ledger-postings-and-documents/02-logical-schema.md)
- **Soft≠Live:** repo migration only · ≠ invent Live Pass / REQ-17 Done Soft≠Live

## Present (soft)

- Migration `supabase/migrations/20261210161530_lpost01_empty_ledger_tables.sql` — eight empty tables §4 · FK → `memberships.id` Soft≠Live
- Schema constraints in migration: `amount_raw > 0` · distinct memberships · `repay.posting_id` required+unique · advance issue/settle posting uniqueness Soft≠Live
- `tx_hash` nullable (no blanket NOT NULL) per story Technical solution Soft≠Live
- No `family_id` column on new tables (**AC-LPOST-01c**) Soft≠Live
- Journals file `20261127175331_pgdur01_proof_and_journals.sql` **unchanged** Soft≠Live
- `v_child_ledger_columns` migration **unchanged** Soft≠Live

## Absent (operator / later stories)

- Live Supabase `db push` / apply migration **Absent** Soft≠Live
- JSON remigrate · writers · view body replace · DROP journals **Absent** (LPOST-02…06) Soft≠Live
- `gfl_reality` + `posted` `tx_hash` rule (incl. `activity_payout` without `txHash` exception) — **LPOST-02** migrate + **LPOST-04** writers Soft≠Live
- REQ-17 lifecycle Done **Absent** Soft≠Live

## Operator

- Apply migration on target PG only via operator checklist · reconcile empty tables before backfill Soft≠Live