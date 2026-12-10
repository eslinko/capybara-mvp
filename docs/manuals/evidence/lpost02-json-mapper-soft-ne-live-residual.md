# LPOST-02 Soft≠Live residual — JSON migrate plan mapper

- **Story:** `STORY-SCR-CAPY-LPOST-02-json-mapper-rules`
- **REQ:** [`17-ledger-postings-and-documents.md`](../../requirements/17-ledger-postings-and-documents.md) §6–§7.3
- **Architecture:** [`03-migration-cli.md`](../../architecture/17-ledger-postings-and-documents/03-migration-cli.md)
- **Soft≠Live:** in-repo pure function + unit tests · ≠ invent Live Pass / REQ-17 Done Soft≠Live

## Present (soft)

- `packages/core/src/journals/ledgerJsonMigratePlan.js` — `buildLedgerMigratePlan`, keys/merge, trial skip, payment/allowance/assessment/debt/advance handlers Soft≠Live
- `packages/core/src/journals/index.js` re-exports mapper API · **does not** wire mapper into remigrate runner Soft≠Live
- `tests/unit/lpost02-json-mapper-soft.test.js` — AC-LPOST-02a…e coverage without DB Soft≠Live

## Absent (operator / later stories)

- `capybara/scripts/migrate-ledger-from-json.js` **Absent** (LPOST-03) Soft≠Live
- PG insert / `npm run migrate-ledger` live apply **Absent** Soft≠Live
- Import `remigrateNormalizedRunner` from mapper module **Absent** Soft≠Live
- REQ-17 lifecycle Done **Absent** Soft≠Live

## Operator

- P4+ audit as directed · P8 commits when requested Soft≠Live