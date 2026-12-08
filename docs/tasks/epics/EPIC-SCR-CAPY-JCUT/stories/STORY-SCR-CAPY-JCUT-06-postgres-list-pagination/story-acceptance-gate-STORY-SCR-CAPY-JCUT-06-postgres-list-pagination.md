# Acceptance gate — STORY-SCR-CAPY-JCUT-06-postgres-list-pagination

- **Story:** Postgres journal list pagination Soft≠Live
- **Package:** `pkg-000122-20261201-capy-jcut-06-postgres-list-pagination.yaml`
- **Result:** **PASS Soft≠Live ** (Live Pass Absent residual)
- **Date:** 2026-12-01T15:28:04Z
- **Skill:** javascript-pro
- **OPEN:** Live Pass / Live redeploy Tristan residual → JCUT-05 / OP Live
- **Lock:** Soft≠Live · ≠ invent Live Pass / REQ-14 Done / Phase 3 Done alone
- **npm test:** **687** passing Soft≠Live

## AC checklist

| Criterion | | Evidence |
|-----------|------|----------|
| `_listPayloads` pages via `.range` until short page | PASS | PostgresJournalStore Soft≠Live |
| Soft unit >1000 rows → full list | PASS | jcut06 Soft≠Live |
| truncate-baseline honesty | PASS | jcut06 t03 Soft≠Live |
| Soft≠Live Live redeploy pointer residual | PASS residual | gate · Live Pass Absent Soft≠Live |

## OPEN residual Soft≠Live

Live Pass / Live Railway redeploy / Tristan `payout.daily` period `2026-11-12` remediation — **Absent ** Soft≠Live → JCUT-05 / OP Live. Soft unit ≠ invent REQ-14 Done.

## Commands

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
cd capybara && npm test
```
