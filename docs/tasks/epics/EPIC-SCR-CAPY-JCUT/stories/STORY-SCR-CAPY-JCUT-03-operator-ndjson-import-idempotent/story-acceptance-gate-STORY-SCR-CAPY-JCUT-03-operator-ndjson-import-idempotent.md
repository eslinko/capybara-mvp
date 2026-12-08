# Story acceptance gate — STORY-SCR-CAPY-JCUT-03-operator-ndjson-import-idempotent

- **Story:** Operator NDJSON import idempotent
- **Package:** `pkg-000115-20261128-capy-jcut-03-operator-ndjson-import-idempotent.yaml`
- **Result:** **PASS **
- **Date:** 2026-11-28T10:01:45Z
- **Skill:** javascript-pro
- **OPEN:** 0 TASKED · residual (Live apply / Live Pass Absent → JCUT-05)
- **Lock:** Soft≠Live · AC-J01 · dry-run/apply · harness Soft≠Live · ≠ invent REQ-14 Done / Live Pass / Phase 3 Done · Live apply → JCUT-05
- **npm test:** **660** passing

## AC checklist (verbatim)

| AC | Status | Evidence |
|----|--------|----------|
| AC-J01: idempotent import into three journal tables with mode | PASS | importJournalId · importJournalsRunner · MemoryJournalStore Soft≠Live |
| Dry-run reports counts without write; apply then second apply no dup SoT rows | PASS | runImportJournals dry-run/apply · jcut03 t04 Soft≠Live |
| harness and/or documented dry-run; Soft≠Live ≠ invent Live Pass alone | PASS | jcut03 · npm 660 Soft≠Live · Live → JCUT-05 |

## OPEN

gap IDs: none TASKED. residual honesty: Live apply evidence / Live Pass Absent → JCUT-05.

## Commands

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
cd capybara && npm test
```
