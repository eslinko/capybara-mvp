# STORY-SCR-CAPY-ACT-02 — Journal: activity_validated + payout (staging/commit)

## Meta
- **Key:** `STORY-SCR-CAPY-ACT-02-journal-activity-events`
- **Epic:** `EPIC-SCR-CAPY-ACT`
- **Status:** 🟢 Done (P3 2026-09-28T14:00:07Z)
- **Depends:** ACT-01
- **Blocks:** ACT-03
- **Concept:** [concept-activity-payouts-family-catalog-2026-09-28.md](../../../../../analysis/concept-activity-payouts-family-catalog-2026-09-28.md) §6
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-act/STORY-SCR-CAPY-ACT-02-journal-activity-events.md`
- **decision_ref:**
  - `capybara/docs/tasks/backlog-stories/capybara-act/STORY-SCR-CAPY-ACT-02-journal-activity-events.md`
  - `capybara/docs/analysis/concept-activity-payouts-family-catalog-2026-09-28.md` §6
  - `capybara/docs/tasks/epics/EPIC-SCR-CAPY-ACT/EPIC-SCR-CAPY-ACT.md`
- **Package:** `pkg-000009-20260928-capy-act-02-journal`

## Зачем простыми словами
Каждый зачёт — это запись «активность валидирована» (снимок метрик). Если ещё платим токены — вторая запись `payout` с тем же `submission_id`. Если перевод упал — в журнале не должно остаться «висящей» validation.

## Scope
- Расширить typed NDJSON writer: типы `activity_validated` и `payout`.
- Поля `activity_validated` (минимум): `submission_id`, child wallet name, system, level, period?, subject, activityType, subtype?, templateId, metricDef snapshot, value, direction, validatedBy, ts, mode.
- Поля `payout`: `submission_id`, amount, from, to, txHash? / mock marker, mode, ts.
- API staging → commit (или эквивалент: писать оба только после успеха transfer; при amount=0 — commit только validation).
- Rollback: при ошибке transfer staging не попадает в боевой/mock journal file.
- Совместимость: существующие `day`/`payment`/`sweep`/`charge` и `readLastLogDate` (фильтр `day`) не ломаются.
- Unit tests на commit pair, amount=0 single event, rollback.

## Acceptance Criteria
- [x] Mock write: `activity_validated` + `payout` share identical `submission_id`
- [x] amount=0 / skip payout → ровно одна строка `activity_validated` в journal
- [x] Simulated transfer failure → **0** новых committed journal lines (rollback)
- [x] `readLastLogDate` / day filter unchanged for CAPY-02
- [x] Unit tests green

## Вне scope
- Action 4 CLI wiring, catalog seed templates, on-chain transfer implementation (использовать существующий transfer helper из ACT-03), Supabase

## Точки в коде (ожидаемые)
- `capybara/packages/core/src/daily-payments/ndjsonLogWriter.js` (или наследник typed writer)
- journal path SSOT: `capybara/logs/capybara/` (+ mock/)
- unit tests рядом с journal/charge tests

## Task queue (pkg-000009)

| # | Task | Status |
|---|------|--------|
| t01 | [task-scr-capybara-t01-activity-payout-event-schemas](task-scr-capybara-t01-activity-payout-event-schemas/README.md) | ✅ Done |
| t02 | [task-scr-capybara-t02-journal-staging-commit-api](task-scr-capybara-t02-journal-staging-commit-api/README.md) | ✅ Done |
| t03 | [task-scr-capybara-t03-journal-rollback-on-transfer-fail](task-scr-capybara-t03-journal-rollback-on-transfer-fail/README.md) | ✅ Done |
| t04 | [task-scr-capybara-t04-readLastLogDate-day-compat](task-scr-capybara-t04-readLastLogDate-day-compat/README.md) | ✅ Done |
| t05 | [task-scr-capybara-t05-journal-activity-unit-tests](task-scr-capybara-t05-journal-activity-unit-tests/README.md) | ✅ Done |
| t06 | [task-scr-capybara-t06-story-acceptance-verification](task-scr-capybara-t06-story-acceptance-verification/README.md) | ✅ Done |
| t07 | [task-scr-capybara-t07-audit-l1-atomic-journal-commit](task-scr-capybara-t07-audit-l1-atomic-journal-commit/README.md) | ✅ Done (P6 2026-09-28T14:06:36Z · GAP-CAPYACT02-L1) |

## Validation Gate
- [x] `cd capybara && npm test`
**Validated:** PASS 2026-09-28T14:00:07Z  
**Gate stub:** [story-acceptance-gate-STORY-SCR-CAPY-ACT-02-journal-activity-events.md](story-acceptance-gate-STORY-SCR-CAPY-ACT-02-journal-activity-events.md)
