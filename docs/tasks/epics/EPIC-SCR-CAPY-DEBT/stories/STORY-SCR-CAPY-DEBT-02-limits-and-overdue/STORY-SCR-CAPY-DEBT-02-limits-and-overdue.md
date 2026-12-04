# STORY-SCR-CAPY-DEBT-02 — Limits config + overdue (Tallinn)

## Meta
- **Key:** `STORY-SCR-CAPY-DEBT-02-limits-and-overdue`
- **Epic:** `EPIC-SCR-CAPY-DEBT`
- **Status:** 🟢 Done (P3 2026-10-26T20:32:25Z)
- **Parent REQ:** [`../../../../../requirements/01-child-debt-accounting.md`](../../../../../requirements/01-child-debt-accounting.md)
- **Architecture:** [`../../../../../architecture/01-child-debt-accounting/03-limits-config-and-ownership.md`](../../../../../architecture/01-child-debt-accounting/03-limits-config-and-ownership.md)
- **Depends:** DEBT-01
- **Blocks:** DEBT-03
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-debt/STORY-SCR-CAPY-DEBT-02-limits-and-overdue.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-debt/STORY-SCR-CAPY-DEBT-02-limits-and-overdue.md`
- **Package:** `pkg-000036-20261026-capy-debt-02-limits-and-overdue`

Debt modules stay CommonJS. Do not mix ESM. Do not edit `dateUtils.js` or the payment NDJSON writer.

## Scope
- File SSOT лимитов + optional env overrides; example в Git, working file local/gitignore.
- Параметры: `max_outstanding`, `max_open_debts` (start 2), `block_on_overdue` (true), per-child override; gadget minutes в config (FR-06 default 60).
- Fail-closed: нет явного `max_outstanding` (сумма или explicit disable) → ошибка.
- Overdue: due `YYYY-MM-DD` Europe/Tallinn; просрочка с начала следующего местного дня; без due → не просрочен (AC-08).
- Availability: все причины отказа; запас ≠ разрешение при блоке (REQ §5).
- One-shot create override с причиной (AC-13) — событие в Debt journal при вызове из DEBT-03.

## Out of scope
- Полный CLI create UX (DEBT-03); repay; sanctions assign UI.

## Acceptance Criteria
- [x] AC-08, AC-09 (пересчёт due API), AC-10…14 (unit + fixture journal)
- [x] AC-19: invalid limit config → clear error
- [x] Example template committed; no family secrets

## Точки в коде
- Known: `packages/core/src/daily-payments/dateUtils.js` (UTC only)
- Known: `packages/core/src/debt/debtProjection.js`, `debtWriter.js`
- Limits: `packages/core/src/debt/debtLimits.js`, `debtOverdue.js`, `debtAvailability.js`
- Example: `config/debt-limits.example.json`

## Task queue (pkg-000036)

| # | Task | Status |
|---|------|--------|
| t01 | [task-scr-capybara-t01-debt-limits-load](task-scr-capybara-t01-debt-limits-load/README.md) | ✅ Done |
| t02 | [task-scr-capybara-t02-debt-limits-example-gitignore](task-scr-capybara-t02-debt-limits-example-gitignore/README.md) | ✅ Done |
| t03 | [task-scr-capybara-t03-debt-limits-fail-closed](task-scr-capybara-t03-debt-limits-fail-closed/README.md) | ✅ Done |
| t04 | [task-scr-capybara-t04-debt-overdue-tallinn](task-scr-capybara-t04-debt-overdue-tallinn/README.md) | ✅ Done |
| t05 | [task-scr-capybara-t05-debt-availability-check](task-scr-capybara-t05-debt-availability-check/README.md) | ✅ Done |
| t06 | [task-scr-capybara-t06-debt-limits-unit-matrix](task-scr-capybara-t06-debt-limits-unit-matrix/README.md) | ✅ Done |
| t07 | [task-scr-capybara-t07-story-acceptance-verification](task-scr-capybara-t07-story-acceptance-verification/README.md) | ✅ Done |

## Validation Gate
- [x] Unit tests for limits + overdue matrix
**Validated:** PASS 2026-10-26T20:32:25Z · npm test 231 passing  
**Gate stub:** [story-acceptance-gate-STORY-SCR-CAPY-DEBT-02-limits-and-overdue.md](story-acceptance-gate-STORY-SCR-CAPY-DEBT-02-limits-and-overdue.md)
