# STORY-SCR-CAPY-DEBT-02 — Limits config + overdue (Tallinn)

## Meta
- **Key:** `STORY-SCR-CAPY-DEBT-02-limits-and-overdue`
- **Epic:** `EPIC-SCR-CAPY-DEBT`
- **Status:** 🟢 Done (P3 2026-10-26T20:32:25Z) · pkg-000036 · gate PASS
- **Parent REQ:** [`../../requirements/01-child-debt-accounting.md`](../../requirements/01-child-debt-accounting.md) §5–§6
- **Architecture:** [`../../architecture/01-child-debt-accounting/03-limits-config-and-ownership.md`](../../architecture/01-child-debt-accounting/03-limits-config-and-ownership.md)
- **Depends:** DEBT-01
- **Blocks:** DEBT-03
- **Execution skill:** `javascript-pro`

## Scope
- File SSOT лимитов + optional env overrides; example в Git, working file local/gitignore.
- Параметры: `max_outstanding`, `max_open_debts` (start 2), `block_on_overdue` (true), per-child override; gadget minutes в config (FR-06 default 60).
- Fail-closed: нет явного `max_outstanding` (сумма или explicit disable) → ошибка.
- Overdue: due `YYYY-MM-DD` Europe/Tallinn; просрочка с начала следующего местного дня; без due → не просрочен (AC-08).
- Availability: все причины отказа; запас ≠ разрешение при блоке (REQ §5).
- One-shot create override с причиной (AC-13) — событие в Debt journal при вызове из DEBT-03.

## Out of scope
- Полный CLI create UX (DEBT-03); repay; sanctions assign UI.

## Verified current state
- Limits file: отсутствует.
- Timezone: проверить `daily-payments/dateUtils.js`; при необходимости debt-local Tallinn logic.

## Acceptance Criteria
- [x] AC-08, AC-09 (пересчёт due API), AC-10…14 (unit + fixture journal)
- [x] AC-19: invalid limit config → clear error
- [x] Example template committed; no family secrets

## Точки в коде
- Debt: `packages/core/src/debt/debtLimits.js`, `debtOverdue.js`, `debtAvailability.js`
- Git example path TBD at implement (gitignore working file)

## Dependencies
DEBT-01.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Load file SSOT + env overrides | Чтение working limits + precedence optional env overrides (smoke/CI). **Arch:** [`03-limits-config-and-ownership.md`](../../../architecture/01-child-debt-accounting/03-limits-config-and-ownership.md) Limits |
| t02 | Example + gitignore | Git: `capybara/config/debt-limits.example.json`; local working `capybara/config/debt-limits.json` в gitignore; без семейных секретов. **Arch:** [`03-limits…`](../../../architecture/01-child-debt-accounting/03-limits-config-and-ownership.md) Ownership |
| t03 | Fail-closed max_outstanding | Нет явной суммы/disable → ошибка; zero = forbid, не unlimited. **Arch:** [`03-limits…`](../../../architecture/01-child-debt-accounting/03-limits-config-and-ownership.md) |
| t04 | Overdue Tallinn helper | Due `YYYY-MM-DD` Europe/Tallinn; просрочка со следующего местного дня. **Arch:** domain в [`00-overview`](../../../architecture/01-child-debt-accounting/00-overview.md); REQ §6 |
| t05 | Availability check | Все причины отказа + headroom; override с причиной (лог в journal при create). **Arch:** [`03-limits…`](../../../architecture/01-child-debt-accounting/03-limits-config-and-ownership.md) create-time checks |
| t06 | Unit matrix | AC-08…14 + fail-closed config. **Arch:** [`00-overview`](../../../architecture/01-child-debt-accounting/00-overview.md) Verify |

## Validation Gate
- [x] Unit tests for limits + overdue matrix
