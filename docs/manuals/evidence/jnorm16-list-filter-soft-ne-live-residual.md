# JNORM-16 — List / filter column-only · Soft≠Live residual

- **Story:** `STORY-SCR-CAPY-JNORM-16-list-filter-column-only-no-payload`
- **Date:** 2026-12-09T17:54:50Z
- **Scope:** Soft unit + in-memory list filter paths Soft≠Live

## Verified Soft≠Live

- `matchJournalListFilter` resolves `filter.child` without blob-only: `payload` tokens · `row.attrs` wallet/child · `from_addr`/`to_addr` via `resolveAddressMap()` Soft≠Live.
- `filter.user_id` / `family_id` column-only unchanged Soft≠Live (JNORM-03).
- `payloadPreferNormalizedColumns` null-payload synthesize + attrs merge unchanged (cite JNORM-11) Soft≠Live.
- Soft unit: `tests/unit/jnorm16-list-filter-column-only-no-payload.test.js` **8** passing Soft≠Live.

## Live residual (Absent · OP-gated)

- Live Postgres production list/filter after deploy **not** verified in this wave Soft≠Live.
- ≠ invent **Live Pass** Soft≠Live · ≠ invent **REQ-16 Done** Soft≠Live.

## Commands

```bash
cd capybara && npm test -- --grep JNORM-16
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
```