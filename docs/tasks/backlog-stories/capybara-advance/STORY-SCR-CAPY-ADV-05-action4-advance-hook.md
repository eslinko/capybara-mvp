# STORY-SCR-CAPY-ADV-05 — Action 4 ADVANCE_ID hook + preflight

## Meta
- **Key:** `STORY-SCR-CAPY-ADV-05-action4-advance-hook`
- **Epic:** `EPIC-SCR-CAPY-ADV`
- **Status:** 🟢 Done (P3 2026-11-10T17:27:09Z) · pkg-000048 · gate PASS · [pipeline](../../epics/EPIC-SCR-CAPY-ADV/stories/STORY-SCR-CAPY-ADV-05-action4-advance-hook/STORY-SCR-CAPY-ADV-05-action4-advance-hook.md)
- **Parent REQ:** [`../../requirements/02-activity-payout-advance.md`](../../requirements/02-activity-payout-advance.md) FR-05, FR-02 embedded; AC-03,04,05
- **Architecture:** [`../../architecture/02-activity-payout-advance/02-cli-surface-and-action4-hook.md`](../../architecture/02-activity-payout-advance/02-cli-surface-and-action4-hook.md)
- **Depends:** ADV-04
- **Blocks:** ADV-06
- **Execution skill:** `javascript-pro`

## Scope
- Optional logical `ADVANCE_ID` / env на action 4 (имя env TBD).
- Без ID: behavior unchanged (AC-03).
- С ID: preflight (open/scope/child + `balance_now + payout ≥ remainder`) → combined preview → payout → settle-helper.
- Preflight fail → ни payout, ни settle (AC-05).
- Activity/payment journal = full payout; advance closed via settle (AC-04).
- Action 4 не трогает Debt (AC-11).

## Out of scope
- Изменение payout amount math / catalog; UI; ручной settle (уже ADV-04).

## Verified current state
- `ActivityPayoutAction.js` — нет `ADVANCE_ID`.
- Settle-helper — из ADV-04.

## Acceptance Criteria
- [x] AC-03, AC-04, AC-05
- [x] Combined preview shows payout + clawback

## Точки в коде
- `ActivityPayoutAction.js`, actions registry action 4, settle-helper (ADV-04)

## Dependencies
ADV-04.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Read optional ADVANCE_ID | Env/logical binding; absent → noop. **Arch:** Action 4 table |
| t02 | Preflight formula | `balance_now + payout ≥ remainder` + open/scope/child. **Arch:** Embedded preflight |
| t03 | Combined preview/confirm | Одно preview: payout + clawback. **Arch:** F10 lock |
| t04 | Payout then settle-helper | After success receipt → shared settle. **Arch:** AC-04 |
| t05 | Fail closed on preflight | No payout / no settle on fail (AC-05). **Arch:** AC-05 |
| t06 | Unit hook matrix | AC-03/04/05 mock; Debt untouched. **Arch:** Verify |

## Validation Gate
- [x] Unit/CLI: with/without ADVANCE_ID; preflight reject; successful payout+clawback mock
