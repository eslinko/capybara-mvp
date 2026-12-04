# STORY-SCR-CAPY-ADV-02 — Advance limits config (fail-closed)

## Meta
- **Key:** `STORY-SCR-CAPY-ADV-02-limits-config`
- **Epic:** `EPIC-SCR-CAPY-ADV`
- **Status:** 🟢 Done (P3 2026-11-10T13:58:13Z)
- **Parent REQ:** [`../../../../../requirements/02-activity-payout-advance.md`](../../../../../requirements/02-activity-payout-advance.md) §5, AC-02
- **Architecture:** [`../../../../../architecture/02-activity-payout-advance/03-limits-config-and-ownership.md`](../../../../../architecture/02-activity-payout-advance/03-limits-config-and-ownership.md)
- **Depends:** ADV-01
- **Blocks:** ADV-03
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-advance/STORY-SCR-CAPY-ADV-02-limits-config.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-advance/STORY-SCR-CAPY-ADV-02-limits-config.md`
- **Package:** `pkg-000045-20261110-capy-adv-02-limits-config`

Modules stay CommonJS. Do not add an advance section to `debt-limits.json`. Do not hardcode the operator's starting numbers.

## Scope
- Отдельный file SSOT от Debt: `max_open_advances`, `max_advance_outstanding` (сумма или explicit disabled), override с причиной.
- Git example/template; working local/gitignore; optional env overlay.
- Fail-closed; issue блокируется лимитами; forgive/settle при блоке issue остаются разрешёнными (проверка на уровне CLI в ADV-03/04).
- Стартовые числа — в working config оператора, не hardcode в application source.

## Out of scope
- Overdue/Tallinn (нет в REQ-02); полный CLI UX issue; settle transfer.

## Acceptance Criteria
- [x] AC-02 unit: max_open violation → deny; override+reason → allow + violation recorded (при вызове из issue)
- [x] Invalid/missing required semantics → clear error
- [x] Example in Git; no family secrets; not merged into `debt-limits.json`

## Точки в коде
- Pattern: `debt/debtLimits.js`, `config/debt-limits.json`
- Target: advance limits loader (filename TBD implement)

## Dependencies
ADV-01.

## Task queue (pkg-000045)

| # | Task | Status |
|---|------|--------|
| t01 | [task-scr-capybara-t01-load-file-ssot](task-scr-capybara-t01-load-file-ssot/README.md) | 🟢 Done |
| t02 | [task-scr-capybara-t02-example-gitignore](task-scr-capybara-t02-example-gitignore/README.md) | 🟢 Done |
| t03 | [task-scr-capybara-t03-fail-closed-params](task-scr-capybara-t03-fail-closed-params/README.md) | 🟢 Done |
| t04 | [task-scr-capybara-t04-availability-override](task-scr-capybara-t04-availability-override/README.md) | 🟢 Done |
| t05 | [task-scr-capybara-t05-unit-matrix](task-scr-capybara-t05-unit-matrix/README.md) | 🟢 Done |

## Validation Gate
- [x] Unit tests for advance limits matrix

**Gate stub:** [story-acceptance-gate-STORY-SCR-CAPY-ADV-02-limits-config.md](story-acceptance-gate-STORY-SCR-CAPY-ADV-02-limits-config.md)
