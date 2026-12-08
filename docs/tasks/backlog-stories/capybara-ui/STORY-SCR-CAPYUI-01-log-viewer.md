# STORY-SCR-CAPYUI-01 — Journal (mockup-03)

> **Supersedes** interview 2026-07-02: CLI types charge/sweep/day → 5 UX operation labels; RU → EN; row expand removed per mockup-03.

## Meta
- **Key:** `STORY-SCR-CAPYUI-01-log-viewer`
- **Epic:** `EPIC-SCR-CAPYUI`
- **Status:** ⛔ Cancelled Soft≠Live · SPA Journal UI superseded Soft≠Live · journal read = store/MCP Soft≠Live
- **Depends:** SRV-03, CAPYUI-00
- **Closes:** C2, D10, T1, G1
- **Mockup:** [mockup-03](../UX/mockups/mockup-03-capybara-ui-log-viewer.md)
- **Execution skill:** `vue-expert`

## Зачем простыми слovами
Journal — таблица tx-строк с фильтрами по UX operations, comment search, grouping связанных tx, explorer link.

## Scope
- **Frontend only** — data from `GET /api/logs` (SRV-03)
- Filters: operation (5 labels), child, period, amount range, search (comment/txHash)
- Sort: Date & Time, Amount, Operation (mockup-03 §10)
- Grouping: shared `group_id` → soft background (rows 2+3 example)
- Columns: Date & Time, Operation, Child, Amount, Comment, explorer ↗
- **No row expand** (mockup-03)
- Empty state per mockup-02a

## Out of scope
- Backend log reader (SRV-03)
- Mongo read path (MDB-04)

## Acceptance Criteria
- [ ] Operation filter shows 5 UX labels only
- [ ] Grouped rows share visual background
- [ ] Search finds comment text
- [ ] Explorer icon links to polygonscan tx URL
- [ ] Works in readonly mode

## Validation Gate
- [ ] Manual smoke vs mockup-03 sample rows
- [ ] ROADMAP.md #28 → validated
**Validated:** _pending_

## Mockup mapping
| mockup-03 § | AC |
|-------------|-----|
| §2 one row = one tx | no day rows |
| §6 filters | all filter controls |
| §9 grouping | group_id background |
| §10 sorting | column sort |
