# STORY-SCR-CAPY-06 — Journal v2 schema + writers/readers

## Meta
- **Key:** `STORY-SCR-CAPY-06-journal-v2-schema`
- **Epic:** `EPIC-SCR-CAPY-CORE`
- **Status:** ⛔ Cancelled Soft≠Live · superseded by REQ-16 / JNORM Soft≠Live
- **Depends:** MIG-04
- **Blocks:** CAPY-12, CAPY-13, SRV-03, MDB-01
- **Closes:** T1, D10, O5, G1
- **Mockup:** [mockup-03 §2, §6.3](../UX/mockups/mockup-03-capybara-ui-log-viewer.md)
- **Execution skill:** `javascript-pro`

## Зачем простыми словами
Журнал должен хранить UX operation labels, comment и group_id для mockup-03 Journal, сохраняя совместимость с существующим NDJSON.

## Scope
- Extend `appendTypedLedgerEntry` / payment row with: `operation`, `comment`, `group_id`, `entrega_id` (optional)
- `operation` enum: `exchange_to_fiat|payment|daily_payment|pay_entrega|abstract_payment`
- Reader export for UI: **exclude** `type:day` rows (G1)
- Backward compat: read old rows without `operation` (infer from `type` where possible)
- Unit tests for write/read roundtrip

## Out of scope
- Mongo (MDB-01)
- HTTP API (SRV-03)

## Change propagation
| File | Change |
|------|--------|
| `daily-payments/ndjsonLogWriter.js` | v2 fields |
| `daily-payments/ndjsonLogReader.js` | UI export filter |
| new `journal/journalTypes.js` | operation enum + mappers |

## Acceptance Criteria
- [ ] Tx rows persist `operation`, `comment`, `group_id` when provided
- [ ] Old NDJSON files still parse without error
- [ ] UI export API helper excludes `type:day`
- [ ] Unit tests cover legacy + v2 rows

## Validation Gate
- [ ] `cd capybara && npm test` → 113+ passing
- [ ] ROADMAP.md #12 → validated
**Validated:** _pending_

## Mockup mapping
| Mockup section | AC |
|----------------|-----|
| §2.1 one row = one tx | exclude day rows |
| §6.3 operation filter | operation enum |
| Comment column | comment field |
