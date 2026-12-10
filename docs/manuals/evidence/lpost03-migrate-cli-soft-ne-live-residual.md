# LPOST-03 migrate CLI — Soft≠Live residual

- **Date:** 2026-12-10T16:42:17Z
- **Story:** `STORY-SCR-CAPY-LPOST-03-migrate-cli-dry-run-apply`

## Present Soft≠Live

- `capybara/scripts/migrate-ledger-from-json.js` — `--dry-run` / `--apply` · rejects `--drop-old`
- `packages/core/src/journals/ledgerMigrateRunner.js` — LPOST-02 plan + stdout
- `packages/core/src/journals/ledgerMigrateApply.js` — Memory + Supabase apply seam
- `tests/unit/lpost03-migrate-cli-soft.test.js` — 8 tests (P6 audit follow-up)

## Absent / honesty Soft≠Live

- Live Postgres `--apply` on operator corpus — not evidenced in CI Soft≠Live
- REQ-17 lifecycle Done — **not** claimed Soft≠Live
- `--drop-old` — LPOST-06 only Soft≠Live