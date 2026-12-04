# Story acceptance gate — STORY-SCR-CAPY-ACT-02-journal-activity-events

- **Story:** Journal: activity_validated + payout (staging/commit)
- **Package:** `pkg-000009-20260928-capy-act-02-journal.yaml`
- **Result:** PASS
- **Date:** 2026-09-28T14:00:07Z

## AC checklist (verbatim from backlog / pipeline story)

| AC | Status | Evidence |
|----|--------|----------|
| Mock write: `activity_validated` + `payout` share identical `submission_id` | PASS | `stageAndCommitActivityJournal` in `activityJournal.js`; unit staging pair |
| amount=0 / skip payout → ровно одна строка `activity_validated` в journal | PASS | amount=0 skips `transferFn`; unit amount=0 |
| Simulated transfer failure → **0** новых committed journal lines (rollback) | PASS | transfer throw → `rolledBack: true`, `committed: 0`; unit rollback |
| `readLastLogDate` / day filter unchanged for CAPY-02 | PASS | `ndjsonLogReader.js` still `type === 'day'`; unit day compat |
| Unit tests green | PASS | `tests/unit/journal-activity.test.js`; **131 passing** full suite |

## Commands (live verification 2026-09-28T14:00:07Z)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
cd capybara && npm test
# → 131 passing
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
