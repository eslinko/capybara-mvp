# STORY-SCR-CAPY-ACT-03 — CAPYBARA_ACTION=4 Payouts CLI

## Meta
- **Key:** `STORY-SCR-CAPY-ACT-03-action4-payouts-cli`
- **Epic:** `EPIC-SCR-CAPY-ACT`
- **Status:** 🟢 Done (P3 2026-09-28T14:16:37Z)
- **Depends:** ACT-01, ACT-02
- **Concept:** [concept-activity-payouts-family-catalog-2026-09-28.md](../../../../../analysis/concept-activity-payouts-family-catalog-2026-09-28.md)
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-act/STORY-SCR-CAPY-ACT-03-action4-payouts-cli.md`
- **decision_ref:**
  - `capybara/docs/tasks/backlog-stories/capybara-act/STORY-SCR-CAPY-ACT-03-action4-payouts-cli.md`
  - `capybara/docs/analysis/concept-activity-payouts-family-catalog-2026-09-28.md`
  - `capybara/docs/tasks/epics/EPIC-SCR-CAPY-ACT/EPIC-SCR-CAPY-ACT.md`
- **Package:** `pkg-000010-20260928-capy-act-03-action4`
- **P5 handoff (GAP-CAPYACT01-I2):** when implementing auto amount, treat score as **string** input; pad fractional digits to ≥2 only when fractional part is **absent** (concept §5 numbered rules). Do **not** assume `score × 100` for short fractions like `"7.2"` (→ digits `72`, not 720). Cite: [`audit-STORY-SCR-CAPY-ACT-01-2026-09-28.md`](../../../../../../scripts/docs/analysis/audit-STORY-SCR-CAPY-ACT-01-2026-09-28.md) §4 I2.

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
- Обновить [USER-MANUAL.md](../../../../../manuals/USER-MANUAL.md) § действие 4; LOGGING.md при наличии новых type.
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
- новый `…/actions/ActivityPayoutAction.js` (имя уточнить в P1.3) → **ActivityPayoutAction.js**
- `capybara/cli/capybara.js`
- `capybara/docs/manuals/USER-MANUAL.md`

## Task queue (pkg-000010)

| # | Task | Status |
|---|------|--------|
| t01 | [task-scr-capybara-t01-action4-registry-handler-scaffold](task-scr-capybara-t01-action4-registry-handler-scaffold/README.md) | ✅ Done |
| t02 | [task-scr-capybara-t02-env-catalog-amount-resolve](task-scr-capybara-t02-env-catalog-amount-resolve/README.md) | ✅ Done |
| t03 | [task-scr-capybara-t03-journal-transfer-rollback-wire](task-scr-capybara-t03-journal-transfer-rollback-wire/README.md) | ✅ Done |
| t04 | [task-scr-capybara-t04-tty-confirm-mock-gates](task-scr-capybara-t04-tty-confirm-mock-gates/README.md) | ✅ Done |
| t05 | [task-scr-capybara-t05-cli-wallet-precheck-action4](task-scr-capybara-t05-cli-wallet-precheck-action4/README.md) | ✅ Done |
| t06 | [task-scr-capybara-t06-action4-unit-mock-e2e](task-scr-capybara-t06-action4-unit-mock-e2e/README.md) | ✅ Done |
| t07 | [task-scr-capybara-t07-user-manual-logging-docs](task-scr-capybara-t07-user-manual-logging-docs/README.md) | ✅ Done |
| t08 | [task-scr-capybara-t08-story-acceptance-verification](task-scr-capybara-t08-story-acceptance-verification/README.md) | ✅ Done |

## Validation Gate
- [x] `cd capybara && npm test`
- [x] Manual smoke: action 4 mock + action 0 health
**Validated:** PASS 2026-09-28T14:16:37Z · 146 passing  
**Gate stub:** [story-acceptance-gate-STORY-SCR-CAPY-ACT-03-action4-payouts-cli.md](story-acceptance-gate-STORY-SCR-CAPY-ACT-03-action4-payouts-cli.md)
