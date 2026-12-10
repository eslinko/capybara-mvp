# LPOST-04 writers — Soft≠Live residual

- **Date:** 2026-12-10T17:08:13Z
- **Story:** `STORY-SCR-CAPY-LPOST-04-writers-posting-documents`

## Present Soft≠Live

- `packages/core/src/journals/ledgerWriterFromJournalPayload.js` — append* → LPOST-02 plan + §4 tables
- `PostgresJournalStore.appendActivity/Debt/Advance` delegate to writer seam
- `advanceWriter.js` / `debtWriter.js` / `ndjsonLogWriter.js` — `postgres:ledger` / `postgres:advance` / `postgres:debt_event` paths
- `tests/unit/lpost04-writers-soft.test.js` — **14** tests (P6 + reaudit follow-up)

## Absent / honesty Soft≠Live

- Live Supabase `append*` on operator corpus — not evidenced in CI Soft≠Live
- `PostgresJournalStore` list/upsert — still `LEGACY_JOURNAL_TABLES` until LPOST-06 (**F-INFO-01** WAIVED)
- REQ-17 lifecycle Done — **not** claimed Soft≠Live