# JNORM-15 — Writers columns-primary · Soft≠Live residual

- **Story:** `STORY-SCR-CAPY-JNORM-15-writers-columns-primary-stop-blob`
- **Date:** 2026-12-09T17:41:53Z
- **Scope:** Soft unit + in-memory/Postgres mock append paths Soft≠Live

## Verified Soft≠Live

- Bound writers (`debtWriter`, `advanceWriter`, `ndjsonLogWriter` / typed ledger) call `prepareColumnsPrimaryJournalAppend` → `payload: null` when useful columns Present Soft≠Live.
- `PostgresJournalStore` / `MemoryJournalStore` honor explicit `payload: null` + columns Soft≠Live.
- Remigrate `upsertNormalized` passes `payload: null` when mapped columns include `user_id` Soft≠Live (F-W-02).
- `payloadPreferNormalizedColumns` overlays `date` / `paid_total` / `actual` for day·payment reads when blob absent Soft≠Live (JNORM-11 consumer compatibility).

## Live residual (Absent · OP-gated)

- Live Postgres production append after deploy **not** verified in this wave Soft≠Live.
- ≠ invent **Live Pass** Soft≠Live · ≠ invent **REQ-16 Done** Soft≠Live.

## Commands

```bash
cd capybara && npm test -- --grep JNORM-15
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
```