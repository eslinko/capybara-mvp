# STORY-SCR-CAPY-ADV-03 — CLI action 7 + issue / forgive / summary / show

## Meta
- **Key:** `STORY-SCR-CAPY-ADV-03-cli-issue-forgive-status`
- **Epic:** `EPIC-SCR-CAPY-ADV`
- **Status:** 🟢 Done (P3 2026-11-10T15:42:28Z) · pkg-000046 · gate PASS · [pipeline](../../epics/EPIC-SCR-CAPY-ADV/stories/STORY-SCR-CAPY-ADV-03-cli-issue-forgive-status/STORY-SCR-CAPY-ADV-03-cli-issue-forgive-status.md)
- **Parent REQ:** [`../../requirements/02-activity-payout-advance.md`](../../requirements/02-activity-payout-advance.md) FR-01, FR-03, FR-04, §7; AC-01,07,08,10,11
- **Architecture:** [`../../architecture/02-activity-payout-advance/02-cli-surface-and-action4-hook.md`](../../architecture/02-activity-payout-advance/02-cli-surface-and-action4-hook.md)
- **Depends:** ADV-01, ADV-02
- **Blocks:** ADV-04, ADV-05, ADV-06
- **Execution skill:** `javascript-pro`

## Scope
- Зарегистрировать candidate **`CAPYBARA_ACTION=7`** + env sub-op (имена env TBD): `issue`, `forgive`, `summary`, `show` (`settle` → ADV-04).
- Issue: limits → preview/confirm → pool→child via `CapyToken` → journal issue only after receipt (AC-01).
- Forgive: reason required; no transfer; remainder 0 (AC-07); closed → error (AC-08).
- `summary`/`show`: no confirm; JSON **stdout** + human **stderr** (arch lock); open list + show history (AC-10).
- Human amounts / `token_raw` как DEBT-07 / action 4 (без отдельной ADV-story).

## Out of scope
- settle / action 4 hook (ADV-04/05); изменения Debt.

## Verified current state
- Registry: `packages/core/src/actions/index.js:30-38` — нет action 7; есть 6 Debt.
- Payout transfer pattern: `ActivityPayoutAction.js` `_transferParentToChild` (~370–378).
- Confirm: `daily-payments/confirmPayment.js`.

## Acceptance Criteria
- [x] Action 7 routes; invalid sub-op → clear error
- [x] AC-01, AC-07, AC-08 (forgive path), AC-10, AC-11 (Debt untouched)
- [x] AC-09 mock issue/forgive: no live tx; prod advance journal untouched

## Точки в коде
- `actions/index.js`, `cli/capybara.js`, `CapyToken.js`, advance domain from ADV-01/02

## Dependencies
ADV-01, ADV-02.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Register action 7 | `actions/index.js` map `[7, …]`; не трогать 5/6/51/52. **Arch:** [`02-cli…`](../../../architecture/02-activity-payout-advance/02-cli-surface-and-action4-hook.md) |
| t02 | AdvanceLedgerAction + env sub-op | issue/forgive/summary/show (без settle). **Arch:** CLI surface |
| t03 | Issue transfer pool→child | Preview/TTY; journal only after receipt; limits via ADV-02. **Arch:** Issue seam |
| t04 | Forgive | Reason; no transfer; closed → error. **Arch:** REQ FR-03 |
| t05 | summary/show JSON+human | stdout JSON + stderr human; no confirm. **Arch:** Read-ops |
| t06 | `.env.example` comments | Документировать logical env (имена TBD). **Arch:** Runtime env |
| t07 | Unit/CLI dispatch | AC-01/07/08/09/10/11 offline/mock. **Arch:** Verify |

## Validation Gate
- [x] Unit + CLI dispatch tests for action 7 issue/forgive/status
