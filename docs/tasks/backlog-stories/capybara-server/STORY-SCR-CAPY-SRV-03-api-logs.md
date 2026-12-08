# STORY-SCR-CAPY-SRV-03 — GET /api/logs

## Meta
- **Key:** `STORY-SCR-CAPY-SRV-03-api-logs`
- **Epic:** `EPIC-SCR-CAPY-SRV`
- **Status:** ⛔ Cancelled Soft≠Live · Express /api/logs cancelled · journals via PostgresJournalStore / MCP Soft≠Live
- **Depends:** SRV-01, CAPY-06
- **Blocks:** CAPYUI-01, MDB-04
- **Mockup:** [mockup-03](../UX/mockups/mockup-03-capybara-ui-log-viewer.md)
- **Execution skill:** `javascript-pro`

## Scope
- `GET /api/logs?wallet=&operation=&child=&from=&to=&amountMin=&amountMax=&search=&sort=&page=&limit=`
- `logReaderService.js` — NDJSON parse, filter, paginate (tail-first)
- Exclude `type:day` rows
- Filters: operation (5 UX labels), child, period, amount range, search comment/txHash
- Response: `{ items, total, page }` with human-readable amounts

## Acceptance Criteria
- [ ] Pagination works on large NDJSON
- [ ] Operation filter matches 5 UX enum values
- [ ] Search matches comment and txHash
- [ ] Integration test with fixture NDJSON

## Validation Gate
- [ ] Integration test pass
- [ ] ROADMAP.md #22 → validated
**Validated:** _pending_

## Mockup mapping
| mockup-03 §6 | filters |
| mockup-03 §7 | sort columns |
| mockup-03 §2 | one row = one tx |
