# STORY-SCR-CAPY-MDB-04 — Mongo primary read in /api/logs

## Meta
- **Key:** `STORY-SCR-CAPY-MDB-04-mongo-primary-read`
- **Epic:** `EPIC-SCR-CAPY-DATA`
- **Status:** ⛔ Cancelled Soft≠Live · Postgres primary Soft≠Live
- **Depends:** MDB-02, SRV-03
- **Blocks:** MDB-05
- **Execution skill:** `javascript-pro`

## Scope
- `logReaderService` reads Mongo when URI set and collection non-empty
- Fallback to NDJSON if Mongo empty/unavailable
- Same filter/pagination API as SRV-03
- Feature flag or auto-detect

## Acceptance Criteria
- [ ] GET /api/logs returns Mongo data when populated
- [ ] Fallback to NDJSON verified
- [ ] Filter semantics unchanged vs SRV-03

## Validation Gate
- [ ] Integration test mongo vs ndjson fallback
- [ ] ROADMAP.md #35 → validated
**Validated:** _pending_

## Mockup mapping
| mockup-03 readonly | cloud journal source |
