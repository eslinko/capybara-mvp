# STORY-SCR-CAPY-ACT-02 — Journal: activity_validated + payout (staging/commit)

## Meta
- **Key:** `STORY-SCR-CAPY-ACT-02-journal-activity-events`
- **Epic:** `EPIC-SCR-CAPY-ACT`
- **Status:** 🟢 Done → [pipeline](../../epics/EPIC-SCR-CAPY-ACT/stories/STORY-SCR-CAPY-ACT-02-journal-activity-events/) · pkg-000009 · gate PASS (source retained)
- **Depends:** ACT-01
- **Blocks:** ACT-03
- **Concept:** [concept-activity-payouts-family-catalog-2026-09-28.md](../../../analysis/concept-activity-payouts-family-catalog-2026-09-28.md) §6
- **Execution skill:** `javascript-pro`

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

## Validation Gate
- [x] `cd capybara && npm test`
**Validated:** PASS 2026-09-28T14:00:07Z · 131 passing
