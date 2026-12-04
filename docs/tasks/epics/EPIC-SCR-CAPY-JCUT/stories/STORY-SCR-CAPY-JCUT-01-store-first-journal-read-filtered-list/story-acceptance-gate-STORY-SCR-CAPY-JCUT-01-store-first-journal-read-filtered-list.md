# Story acceptance gate — STORY-SCR-CAPY-JCUT-01-store-first-journal-read-filtered-list

- **Story:** Store-first journal read + filtered list
- **Package:** `pkg-000113-20261128-capy-jcut-01-store-first-journal-read-filtered-list.yaml`
- **Result:** **PASS Soft**
- **Date:** 2026-11-28T09:40:48Z
- **Skill:** javascript-pro
- **OPEN:** 0 TASKED · Soft residual (Live Pass Absent → JCUT-05 · Host/CLI/MCP inject → JCUT-02 · filter after select Soft MVP)
- **Lock:** Soft≠Live · store-first · filtered mode+child · Soft coexistence · ≠ invent REQ-14 Done / Live Pass / Phase 3 Done · Live → JCUT-05
- **npm test:** **650** passing Soft

## AC checklist (verbatim)

| AC | Status | Evidence |
|----|--------|----------|
| Filtered list API Present for debt/advance/(activity as needed) by mode + child | PASS Soft | `journalListFilter.js` · Memory/Postgres `list*Payloads(filter)` Soft residual after `select('*')` |
| With store inject in Soft harness: `debt.summary` / advance show-class / daily last-payment projection reads store payloads | PASS Soft | Debt/Advance `eventsFor` · ndjsonLogReader Soft≠Live |
| Without store in unit: file/memory path unchanged Soft coexistence | PASS Soft | jcut01 t05 Soft |
| Soft unit green; Soft≠Live ≠ invent REQ-14 Done | PASS Soft | npm 650 · Soft≠Live |

## OPEN

gap IDs: none TASKED. Soft residual honesty: Live Pass Absent · Host inject Absent (JCUT-02) · Postgres pushdown Absent (Soft in-process filter).

## Commands

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
cd capybara && npm test
```
