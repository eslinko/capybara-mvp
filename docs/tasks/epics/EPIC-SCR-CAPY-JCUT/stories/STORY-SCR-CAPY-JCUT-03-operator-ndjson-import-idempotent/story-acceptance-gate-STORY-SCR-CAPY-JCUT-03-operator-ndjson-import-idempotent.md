# Story acceptance gate — STORY-SCR-CAPY-JCUT-03-operator-ndjson-import-idempotent

- **Story:** Operator NDJSON import idempotent
- **Package:** `pkg-000115-20261128-capy-jcut-03-operator-ndjson-import-idempotent.yaml`
- **Result:** **PASS Soft**
- **Date:** 2026-11-28T10:01:45Z
- **Skill:** javascript-pro
- **OPEN:** 0 TASKED · Soft residual (Live apply / Live Pass Absent → JCUT-05)
- **Lock:** Soft≠Live · AC-J01 Soft · dry-run/apply Soft · Soft harness Soft≠Live · ≠ invent REQ-14 Done / Live Pass / Phase 3 Done · Live apply → JCUT-05
- **npm test:** **660** passing Soft

## AC checklist (verbatim)

| AC | Status | Evidence |
|----|--------|----------|
| AC-J01: idempotent import into three journal tables with mode | PASS Soft | importJournalId · importJournalsRunner · MemoryJournalStore Soft≠Live |
| Dry-run reports counts without write; apply then second apply no dup SoT rows | PASS Soft | runImportJournals dry-run/apply Soft · jcut03 t04 Soft≠Live |
| Soft harness and/or documented dry-run; Soft≠Live ≠ invent Live Pass alone | PASS Soft | jcut03 Soft · npm 660 Soft≠Live · Live → JCUT-05 |

## OPEN

gap IDs: none TASKED. Soft residual honesty: Live apply evidence / Live Pass Absent → JCUT-05.

## Commands

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
cd capybara && npm test
```
