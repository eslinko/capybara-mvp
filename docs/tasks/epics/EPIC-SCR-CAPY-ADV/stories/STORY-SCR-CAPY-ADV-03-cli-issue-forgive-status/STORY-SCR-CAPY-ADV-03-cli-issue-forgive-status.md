# STORY-SCR-CAPY-ADV-03 — CLI action 7 + issue / forgive / summary / show

## Meta
- **Key:** `STORY-SCR-CAPY-ADV-03-cli-issue-forgive-status`
- **Epic:** `EPIC-SCR-CAPY-ADV`
- **Status:** 🟢 Done (P3 2026-11-10T15:42:28Z)
- **Parent REQ:** [`../../../../../requirements/02-activity-payout-advance.md`](../../../../../requirements/02-activity-payout-advance.md) FR-01, FR-03, FR-04, §7; AC-01,07,08,10,11
- **Architecture:** [`../../../../../architecture/02-activity-payout-advance/02-cli-surface-and-action4-hook.md`](../../../../../architecture/02-activity-payout-advance/02-cli-surface-and-action4-hook.md)
- **Depends:** ADV-01, ADV-02
- **Blocks:** ADV-04, ADV-05, ADV-06
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-advance/STORY-SCR-CAPY-ADV-03-cli-issue-forgive-status.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-advance/STORY-SCR-CAPY-ADV-03-cli-issue-forgive-status.md`
- **Package:** `pkg-000046-20261110-capy-adv-03-cli-issue-forgive-status`

Modules stay CommonJS. Do not freeze env key strings as acceptance criteria. `settle` and the action 4 hook stay out of this story.

## Scope
- Зарегистрировать candidate **`CAPYBARA_ACTION=7`** + env sub-op (имена env TBD): `issue`, `forgive`, `summary`, `show` (`settle` → ADV-04).
- Issue: limits → preview/confirm → pool→child via `CapyToken` → journal issue only after receipt (AC-01).
- Forgive: reason required; no transfer; remainder 0 (AC-07); closed → error (AC-08).
- `summary`/`show`: no confirm; JSON **stdout** + human **stderr** (arch lock); open list + show history (AC-10).
- Human amounts / `token_raw` как DEBT-07 / action 4 (без отдельной ADV-story).

## Out of scope
- settle / action 4 hook (ADV-04/05); изменения Debt.

## Acceptance Criteria
- [x] Action 7 routes; invalid sub-op → clear error
- [x] AC-01, AC-07, AC-08 (forgive path), AC-10, AC-11 (Debt untouched)
- [x] AC-09 mock issue/forgive: no live tx; prod advance journal untouched

## Точки в коде
- `actions/index.js`, `cli/capybara.js`, `CapyToken.js`, advance domain from ADV-01/02

## Dependencies
ADV-01, ADV-02.

## Task queue (pkg-000046)

| # | Task | Status |
|---|------|--------|
| t01 | [task-scr-capybara-t01-register-action-7](task-scr-capybara-t01-register-action-7/README.md) | 🟢 Done |
| t02 | [task-scr-capybara-t02-ledger-action-env](task-scr-capybara-t02-ledger-action-env/README.md) | 🟢 Done |
| t03 | [task-scr-capybara-t03-issue-transfer](task-scr-capybara-t03-issue-transfer/README.md) | 🟢 Done |
| t04 | [task-scr-capybara-t04-forgive](task-scr-capybara-t04-forgive/README.md) | 🟢 Done |
| t05 | [task-scr-capybara-t05-summary-show](task-scr-capybara-t05-summary-show/README.md) | 🟢 Done |
| t06 | [task-scr-capybara-t06-env-example](task-scr-capybara-t06-env-example/README.md) | 🟢 Done |
| t07 | [task-scr-capybara-t07-unit-cli-dispatch](task-scr-capybara-t07-unit-cli-dispatch/README.md) | 🟢 Done |
| t08 | [task-scr-capybara-t08-audit-h1-receipt-status](task-scr-capybara-t08-audit-h1-receipt-status/README.md) | 🟢 Done |
| t09 | [task-scr-capybara-t09-audit-m1-outstanding-raw](task-scr-capybara-t09-audit-m1-outstanding-raw/README.md) | 🟢 Done |

## Validation Gate
- [x] Unit + CLI dispatch tests for action 7 issue/forgive/status

**Gate stub:** [story-acceptance-gate-STORY-SCR-CAPY-ADV-03-cli-issue-forgive-status.md](story-acceptance-gate-STORY-SCR-CAPY-ADV-03-cli-issue-forgive-status.md)
