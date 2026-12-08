# STORY-SCR-CAPY-MDB-01 — Mongo schema + connection

## Meta
- **Key:** `STORY-SCR-CAPY-MDB-01-mongo-schema`
- **Epic:** `EPIC-SCR-CAPY-DATA`
- **Status:** ⛔ Cancelled Soft≠Live · Mongo journals superseded by Postgres Soft≠Live
- **Depends:** CAPY-06
- **Blocks:** MDB-02, MDB-03
- **Execution skill:** `javascript-pro`

## Scope
- `mongodb` driver 6.x in core or server
- `CAPYBARA_MONGODB_URI` env
- Collection `ledger_entries` schema mirroring journal v2
- Indexes: `{ wallet: 1, operation: 1, timestamp: -1 }`, `{ txHash: 1 }`
- Connection module with graceful no-op when URI absent

## Acceptance Criteria
- [ ] Schema documented in ARCHITECTURE or DATA epic
- [ ] Connect/disconnect lifecycle tested
- [ ] Index creation idempotent on startup

## Validation Gate
- [ ] Unit test with mongodb-memory-server or mock
- [ ] ROADMAP.md #32 → validated
**Validated:** _pending_

## Mockup mapping
| mockup-03 online journal | ledger_entries shape |
