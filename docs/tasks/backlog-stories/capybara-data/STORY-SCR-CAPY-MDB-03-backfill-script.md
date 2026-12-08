# STORY-SCR-CAPY-MDB-03 — Backfill NDJSON → Mongo

## Meta
- **Key:** `STORY-SCR-CAPY-MDB-03-backfill-script`
- **Epic:** `EPIC-SCR-CAPY-DATA`
- **Status:** ⛔ Cancelled Soft≠Live · Mongo track cancelled Soft≠Live
- **Depends:** MDB-01
- **Execution skill:** `javascript-pro`

## Scope
- Script `capybara/scripts/migrate-ndjson-to-mongo.js`
- Parse all `logs/capybara/*.ndjson` (+ mock subdir option)
- Idempotent upsert by `wallet + txHash + type + timestamp` (or composite key)
- Dry-run flag `--dry-run`
- Progress logging per file

## Acceptance Criteria
- [ ] Backfill imports existing bastian/tristan logs
- [ ] Re-run does not duplicate rows
- [ ] Dry-run reports counts without writes

## Validation Gate
- [ ] `node scripts/migrate-ndjson-to-mongo.js --dry-run`
- [ ] ROADMAP.md #34 → validated
**Validated:** _pending_

## Mockup mapping
—
