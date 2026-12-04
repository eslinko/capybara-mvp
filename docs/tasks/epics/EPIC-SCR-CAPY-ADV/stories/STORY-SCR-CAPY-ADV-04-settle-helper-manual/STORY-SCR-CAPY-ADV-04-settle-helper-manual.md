# STORY-SCR-CAPY-ADV-04 — Settle-helper + manual settle + intent

## Meta
- **Key:** `STORY-SCR-CAPY-ADV-04-settle-helper-manual`
- **Epic:** `EPIC-SCR-CAPY-ADV`
- **Status:** 🟢 Done (P3 2026-11-10T17:01:29Z)
- **Parent REQ:** [`../../../../../requirements/02-activity-payout-advance.md`](../../../../../requirements/02-activity-payout-advance.md) FR-02 (ручной), §6 intent; AC-06,08,09,11
- **Architecture:** [`../../../../../architecture/02-activity-payout-advance/02-cli-surface-and-action4-hook.md`](../../../../../architecture/02-activity-payout-advance/02-cli-surface-and-action4-hook.md)
- **Depends:** ADV-01, ADV-03
- **Blocks:** ADV-05, ADV-06
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-advance/STORY-SCR-CAPY-ADV-04-settle-helper-manual.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-advance/STORY-SCR-CAPY-ADV-04-settle-helper-manual.md`
- **Package:** `pkg-000047-20261110-capy-adv-04-settle-helper-manual`

Modules stay CommonJS. Do not freeze env key strings as acceptance criteria. Action 4 preflight stays ADV-05. Reconcile stays inside `settle`; do not add a reconcile sub-op.

## Scope
- Shared settle-helper: open check, full remainder clawback, child→pool via `CapyToken` (**не** `ChargeToPoolAction`), no payment `charge`, no Debt writes.
- Manual `settle` sub-op: balance rule `баланс_сейчас ≥ remainder`; preview/confirm; intent/pending/settled + `operation_id`.
- Repeat settle/forgive on closed → error (AC-08).
- Reconcile-паттерн переиспользовать где feasible (REQ §6); точный API — выбрать при P1.3 по Debt etalon без invent сверх REQ.

## Out of scope
- Action 4 embedded preflight (ADV-05); partial settle; mass settle.

## Acceptance Criteria
- [x] AC-06 manual settle after payout without ID
- [x] AC-08, AC-09, AC-11
- [x] Insufficient balance → error, advance stays open

## Точки в коде
- `CapyToken.js`, Debt repay patterns (`DebtLedgerAction.js` / `debt/debtRepay.js`), `ChargeToPoolAction.js` (anti-pattern)

## Dependencies
ADV-01, ADV-03.

## Task queue (pkg-000047)

| # | Task | Status |
|---|------|--------|
| t01 | [task-scr-capybara-t01-settle-helper](task-scr-capybara-t01-settle-helper/README.md) | 🟢 Done |
| t02 | [task-scr-capybara-t02-intent-before-send](task-scr-capybara-t02-intent-before-send/README.md) | 🟢 Done |
| t03 | [task-scr-capybara-t03-capytoken-child-to-pool](task-scr-capybara-t03-capytoken-child-to-pool/README.md) | 🟢 Done |
| t04 | [task-scr-capybara-t04-no-charge-no-debt](task-scr-capybara-t04-no-charge-no-debt/README.md) | 🟢 Done |
| t05 | [task-scr-capybara-t05-manual-settle](task-scr-capybara-t05-manual-settle/README.md) | 🟢 Done |
| t06 | [task-scr-capybara-t06-unit-settle-intent](task-scr-capybara-t06-unit-settle-intent/README.md) | 🟢 Done |
| t07 | [task-scr-capybara-t07-audit-h1-pending-receipt](task-scr-capybara-t07-audit-h1-pending-receipt/README.md) | 🟢 Done |

## Validation Gate
- [x] Unit: intent → mock clawback → settle; no charge NDJSON; Debt untouched

**Gate stub:** [story-acceptance-gate-STORY-SCR-CAPY-ADV-04-settle-helper-manual.md](story-acceptance-gate-STORY-SCR-CAPY-ADV-04-settle-helper-manual.md)
