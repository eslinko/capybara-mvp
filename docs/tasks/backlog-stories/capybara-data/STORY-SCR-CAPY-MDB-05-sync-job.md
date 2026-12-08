# STORY-SCR-CAPY-MDB-05 — Sync job local → cloud

## Meta
- **Key:** `STORY-SCR-CAPY-MDB-05-sync-job`
- **Epic:** `EPIC-SCR-CAPY-DATA`
- **Status:** ⛔ Cancelled Soft≠Live · Mongo track cancelled Soft≠Live
- **Depends:** MDB-04
- **Blocks:** MDB-06
- **Closes:** T5 (partial)
- **Execution skill:** `javascript-pro`

## Scope
- Scheduled or manual sync: local Mongo/NDJSON → cloud Mongo (readonly deploy DB)
- Incremental by `timestamp` or `_id`
- Config: `CAPYBARA_SYNC_TARGET_URI` or reuse cloud URI
- Document operator runbook

## Acceptance Criteria
- [ ] Sync pushes new rows since last sync marker
- [ ] Idempotent on re-sync
- [ ] Readonly deploy receives updates without local files

## Validation Gate
- [ ] Manual sync dry-run + count verification
- [ ] ROADMAP.md #36 → validated
**Validated:** _pending_

## Mockup mapping
—
