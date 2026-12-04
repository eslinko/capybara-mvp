# STORY-SCR-CAPY-ACT-03 — CAPYBARA_ACTION=4 Payouts CLI

## Meta
- **Key:** `STORY-SCR-CAPY-ACT-03-action4-payouts-cli`
- **Epic:** `EPIC-SCR-CAPY-ACT`
- **Status:** 🟢 Done → [pipeline](../../epics/EPIC-SCR-CAPY-ACT/stories/STORY-SCR-CAPY-ACT-03-action4-payouts-cli/) · pkg-000010 · gate PASS (source retained)
- **Depends:** ACT-01, ACT-02
- **Concept:** [concept-activity-payouts-family-catalog-2026-09-28.md](../../../analysis/concept-activity-payouts-family-catalog-2026-09-28.md)
- **Execution skill:** `javascript-pro`
- **P5 handoff (GAP-CAPYACT01-I2):** when implementing auto amount, treat score as **string** input; pad fractional digits to ≥2 only when fractional part is **absent** (concept §5 numbered rules). Do **not** assume `score × 100` for short fractions like `"7.2"` (→ digits `72`, not 720). Cite: [`audit-STORY-SCR-CAPY-ACT-01-2026-09-28.md`](../../../../../scripts/docs/analysis/audit-STORY-SCR-CAPY-ACT-01-2026-09-28.md) §4 I2.

## Зачем простыми словами
Одно действие в терминале: родитель указывает ребёнка, работу (коды каталога), метрику и — если нужно — сумму (или auto для CIDEAD). Скрипт валидирует активность, при необходимости платит $CAPY, пишет журнал. Внутри — шаги submission/validation/payout; снаружи один `CAPYBARA_ACTION=4`.

## Scope
- Зарегистрировать action `4` в `CapybaraActionsManager` / `actions/index.js`.
- Класс handler (напр. `ActivityPayoutAction`): per-child only (`tristan`|`bastian`).
- Env-контракт (имена зафиксировать в README/USER-MANUAL; смысл):
  - wallet, system, level, period?, subject, activityType, subtype?, templateId / work id
  - metric value
  - amount: omit/auto для CIDEAD rule; custom обязателен для `ru` если payout нужен; `0` или явный skip → только metrics
- Порядок: resolve catalog → compute amount → `_warnGflRealityBeforeWrite` → staging validation → transfer parent→child если amount>0 → commit journal; fail transfer → rollback.
- TTY confirm перед реальной выплатой (как action 2/3) — да для amount>0 в gfl_reality.
- Уважать `CAPY_MODE` mock gate.
- CLI precheck в `cli/capybara.js` при необходимости (wallet required for 4).
- Unit + mock E2E tests.
- Обновить [USER-MANUAL.md](../../../manuals/USER-MANUAL.md) § действие 4; LOGGING.md при наличии новых type.
- **Не** реализовывать через CAPY-10 ProductAction.

## Acceptance Criteria
- [x] `CAPYBARA_ACTION=4` … в mock: journal `activity_validated` (+ `payout` если amount>0)
- [x] CIDEAD auto: score `8.5` → amount по `score_digit_scale`; score `0` → нет payout row
- [x] RU: без custom amount при запросе payout → понятная ошибка; с custom — ok
- [x] Transfer fail path → rollback (unit/mock)
- [x] Actions 0–3 regression: baseline tests still green
- [x] USER-MANUAL documents action 4

## Вне scope
- Полный seed всех семейных template (ACT-04)
- Child app / parent validation queue
- Supabase, агрегаты профиля
- `system=family`

## Точки в коде (ожидаемые)
- `capybara/packages/core/src/actions/index.js`
- новый `…/actions/ActivityPayoutAction.js` (имя уточнить в P1.3)
- `capybara/cli/capybara.js`
- `capybara/docs/manuals/USER-MANUAL.md`

## Validation Gate
- [x] `cd capybara && npm test`
- [x] Manual smoke: action 4 mock + action 0 health
**Validated:** PASS 2026-09-28T14:16:37Z · 146 passing
