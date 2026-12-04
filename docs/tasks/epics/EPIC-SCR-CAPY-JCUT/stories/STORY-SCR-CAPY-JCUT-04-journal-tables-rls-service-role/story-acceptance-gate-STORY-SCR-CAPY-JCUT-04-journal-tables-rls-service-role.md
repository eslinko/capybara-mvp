# Story acceptance gate — STORY-SCR-CAPY-JCUT-04-journal-tables-rls-service-role

- **Story:** Journal tables RLS service-role
- **Package:** `pkg-000116-20261128-capy-jcut-04-journal-tables-rls-service-role.yaml`
- **Result:** **PASS Soft**
- **Date:** 2026-11-28T10:06:52Z
- **Skill:** javascript-pro
- **OPEN:** 0 TASKED · Soft residual (Live RLS apply / Live Pass Absent → soft JCUT-05)
- **Lock:** Soft≠Live · AC-J07 Soft · migration RLS Soft · Soft≠Live · ≠ invent REQ-14 Done / Live Pass / Live RLS apply / Phase 3 Done · Live → soft JCUT-05
- **npm test:** **664** passing Soft

## AC checklist (verbatim)

| AC | Status | Evidence |
|----|--------|----------|
| AC-J07: anon/authenticated cannot read/write journal rows as open tables; service-role host path works | PASS Soft | ENABLE RLS + REVOKE anon/authenticated + GRANT service_role Soft · resolveJournalStore Soft≠Live |
| Migration Present in Git; Soft≠Live ≠ invent REQ-14 Done | PASS Soft | `20261128100628_jcut04_…sql` Soft · npm 664 Soft≠Live · Live → soft JCUT-05 |

## OPEN

gap IDs: none TASKED. Soft residual honesty: Live RLS apply / Live Pass Absent → soft JCUT-05.

## Commands

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
cd capybara && npm test
```
