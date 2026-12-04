# STORY-SCR-CAPY-ACT-01 — Family catalog: systems.json + metric/payout rules

## Meta
- **Key:** `STORY-SCR-CAPY-ACT-01-family-catalog`
- **Epic:** `EPIC-SCR-CAPY-ACT`
- **Status:** 🟢 Done (P3 2026-09-28T13:44:06Z) · pipeline: [`epics/EPIC-SCR-CAPY-ACT/stories/STORY-SCR-CAPY-ACT-01-family-catalog/`](../../epics/EPIC-SCR-CAPY-ACT/stories/STORY-SCR-CAPY-ACT-01-family-catalog/) · pkg-000008 · gate PASS
- **Depends:** —
- **Blocks:** ACT-02, ACT-03, ACT-04
- **Concept:** [concept-activity-payouts-family-catalog-2026-09-28.md](../../../analysis/concept-activity-payouts-family-catalog-2026-09-28.md)
- **Execution skill:** `javascript-pro`

## Зачем простыми словами
Общий JSON-каталог семьи: системы (CIDEAD, русская), типы/подтипы работ, правила метрик и выплат. CLI и будущие вызовы ссылаются на **коды**, а не копируют шкалы каждый раз.

## Scope
- Создать `capybara/config/family-catalog/systems.json` (path SSOT из концепта L15).
- Seed systems: `cidead`, `ru`.
- `activityTypes`: `control` (subtypes: `dictant`, `samostoyatelnaya`, `controlnaya`, `entrega`), `exam` (без subtype).
- Metric rules + payout rules с **cascade + override** (template → subtype → type → system).
- CIDEAD: metric `score_0_10` (`higher_better`); payout algorithm `score_digit_scale` (концепт §5).
- RU: payout `custom_only`; metric rules минимум для `error_count` (`lower_better`) и `percent` (`higher_better`) — на subtype/system уровне.
- Loader/module в `packages/core` (или `config/`) + unit tests на cascade и digit-scale (без CLI action 4).
- Пустой или минимальный массив `templates[]` (наполнение — ACT-04).

## Acceptance Criteria
- [x] Файл `capybara/config/family-catalog/systems.json` существует и валиден (схема/парсер не падает)
- [x] Unit: cascade override (subtype перебивает system) — green
- [x] Unit: `score_digit_scale` — `10`→1000, `7.22`→722, `7.2226`→72226, `0`→ no payout amount
- [x] Unit: `ru` payout mode = custom_only (auto throws / returns null по контракту loader)
- [x] Документация ссылки: concept + README-однострочник рядом с каталогом (опц. `family-catalog/README.md`)

## Вне scope
- CLI action 4, journal writers, transfer, USER-MANUAL, UI, Supabase, `system=family`

## Точки в коде (ожидаемые)
- `capybara/config/family-catalog/systems.json` — **создать** ✅
- `capybara/packages/core/src/` — loader + resolve (`packages/core/src/family-catalog/`) ✅
- `capybara/tests/unit/` — новые тесты каталога (`family-catalog.test.js`) ✅

## Validation Gate
- [x] `cd capybara && npm test` (новые unit + без регрессии baseline) — **122 passing**
**Validated:** PASS (gate Date `2026-09-28T13:44:06Z`; P6 t07 sync 2026-09-28T13:51:25Z)
