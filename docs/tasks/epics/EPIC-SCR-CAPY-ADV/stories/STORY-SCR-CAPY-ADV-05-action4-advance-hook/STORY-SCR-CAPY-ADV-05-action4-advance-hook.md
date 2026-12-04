# STORY-SCR-CAPY-ADV-05 — Action 4 ADVANCE_ID hook + preflight

## Meta
- **Key:** `STORY-SCR-CAPY-ADV-05-action4-advance-hook`
- **Epic:** `EPIC-SCR-CAPY-ADV`
- **Status:** 🟢 Done (P3 2026-11-10T17:27:09Z)
- **Parent REQ:** [`../../../../../requirements/02-activity-payout-advance.md`](../../../../../requirements/02-activity-payout-advance.md) FR-05, FR-02 embedded; AC-03,04,05
- **Architecture:** [`../../../../../architecture/02-activity-payout-advance/02-cli-surface-and-action4-hook.md`](../../../../../architecture/02-activity-payout-advance/02-cli-surface-and-action4-hook.md)
- **Depends:** ADV-04
- **Blocks:** ADV-06
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-advance/STORY-SCR-CAPY-ADV-05-action4-advance-hook.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-advance/STORY-SCR-CAPY-ADV-05-action4-advance-hook.md`
- **Package:** `pkg-000048-20261110-capy-adv-05-action4-advance-hook`

Modules stay CommonJS. Action 4 reads the existing `CAPYBARA_ADVANCE_ID`. Do not add a second env key and do not put that string on an AC checkbox. The embedded path does not use the manual balance rule and does not open a second confirm.

## Scope
- Optional logical `ADVANCE_ID` / env на action 4 (имя env TBD).
- Без ID: behavior unchanged (AC-03).
- С ID: preflight (open/scope/child + `balance_now + payout ≥ remainder`) → combined preview → payout → settle-helper.
- Preflight fail → ни payout, ни settle (AC-05).
- Activity/payment journal = full payout; advance closed via settle (AC-04).
- Action 4 не трогает Debt (AC-11).

## Out of scope
- Изменение payout amount math / catalog; UI; ручной settle (уже ADV-04).

## Acceptance Criteria
- [x] AC-03, AC-04, AC-05
- [x] Combined preview shows payout + clawback

## Точки в коде
- `ActivityPayoutAction.js`, actions registry action 4, settle-helper (ADV-04)

## Dependencies
ADV-04.

## Task queue (pkg-000048)

| # | Task | Status |
|---|------|--------|
| t01 | [task-scr-capybara-t01-read-optional-advance-id](task-scr-capybara-t01-read-optional-advance-id/README.md) | 🟢 Done |
| t02 | [task-scr-capybara-t02-preflight-formula](task-scr-capybara-t02-preflight-formula/README.md) | 🟢 Done |
| t03 | [task-scr-capybara-t03-combined-preview-confirm](task-scr-capybara-t03-combined-preview-confirm/README.md) | 🟢 Done |
| t04 | [task-scr-capybara-t04-payout-then-settle](task-scr-capybara-t04-payout-then-settle/README.md) | 🟢 Done |
| t05 | [task-scr-capybara-t05-fail-closed-preflight](task-scr-capybara-t05-fail-closed-preflight/README.md) | 🟢 Done |
| t06 | [task-scr-capybara-t06-unit-hook-matrix](task-scr-capybara-t06-unit-hook-matrix/README.md) | 🟢 Done |
| t07 | [task-scr-capybara-t07-audit-m1-open-settle-before-payout](task-scr-capybara-t07-audit-m1-open-settle-before-payout/README.md) | 🟢 Done |

## Validation Gate
- [x] Unit/CLI: with/without ADVANCE_ID; preflight reject; successful payout+clawback mock

**Gate stub:** [story-acceptance-gate-STORY-SCR-CAPY-ADV-05-action4-advance-hook.md](story-acceptance-gate-STORY-SCR-CAPY-ADV-05-action4-advance-hook.md)
