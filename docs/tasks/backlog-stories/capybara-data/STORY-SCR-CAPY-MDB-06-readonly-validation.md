# STORY-SCR-CAPY-MDB-06 — Readonly deploy validation

## Meta
- **Key:** `STORY-SCR-CAPY-MDB-06-readonly-validation`
- **Epic:** `EPIC-SCR-CAPY-DATA`
- **Status:** ⛔ Cancelled Soft≠Live · Mongo track cancelled Soft≠Live
- **Depends:** MDB-05, CAPYUI-01
- **Closes:** T5
- **Mockup:** [mockup-03](../UX/mockups/mockup-03-capybara-ui-log-viewer.md)
- **Execution skill:** `javascript-pro`

## Scope
- Parity test script: compare local NDJSON tx count vs cloud Mongo count
- E2E smoke: readonly CAPYBARA_UI_MODE instance shows Journal identical to local
- Document validation checklist in story Validation Gate
- Gate for Phase D epic completion

## Acceptance Criteria
- [ ] Parity script exits 0 when counts match
- [ ] Readonly UI Journal shows sample rows from mockup-03 examples
- [ ] No POST routes exposed on readonly deploy

## Validation Gate
- [ ] Parity script pass
- [ ] Manual readonly smoke Journal
- [ ] ROADMAP.md #37 → validated
**Validated:** _pending_

## Mockup mapping
| mockup-03 sample rows | visual parity check |
