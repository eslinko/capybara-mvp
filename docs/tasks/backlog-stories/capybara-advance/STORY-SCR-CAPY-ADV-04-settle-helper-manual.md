# STORY-SCR-CAPY-ADV-04 — Settle-helper + manual settle + intent

## Meta
- **Key:** `STORY-SCR-CAPY-ADV-04-settle-helper-manual`
- **Epic:** `EPIC-SCR-CAPY-ADV`
- **Status:** 🟢 Done (P3 2026-11-10T17:01:29Z) · pkg-000047 · gate PASS · [pipeline](../../epics/EPIC-SCR-CAPY-ADV/stories/STORY-SCR-CAPY-ADV-04-settle-helper-manual/STORY-SCR-CAPY-ADV-04-settle-helper-manual.md)
- **Parent REQ:** [`../../requirements/02-activity-payout-advance.md`](../../requirements/02-activity-payout-advance.md) FR-02 (ручной), §6 intent; AC-06,08,09,11
- **Architecture:** [`../../architecture/02-activity-payout-advance/02-cli-surface-and-action4-hook.md`](../../architecture/02-activity-payout-advance/02-cli-surface-and-action4-hook.md)
- **Depends:** ADV-01, ADV-03
- **Blocks:** ADV-05, ADV-06
- **Execution skill:** `javascript-pro`

## Scope
- Shared settle-helper: open check, full remainder clawback, child→pool via `CapyToken` (**не** `ChargeToPoolAction`), no payment `charge`, no Debt writes.
- Manual `settle` sub-op: balance rule `баланс_сейчас ≥ remainder`; preview/confirm; intent/pending/settled + `operation_id`.
- Repeat settle/forgive on closed → error (AC-08).
- Reconcile-паттерн переиспользовать где feasible (REQ §6); точный API — выбрать при P1.3 по Debt etalon без invent сверх REQ.

## Out of scope
- Action 4 embedded preflight (ADV-05); partial settle; mass settle.

## Verified current state
- Child→pool exists in `ChargeToPoolAction.js` (не вызывать целиком); Debt repay uses `CapyToken` without charge row.
- Advance settle: отсутствует.

## Acceptance Criteria
- [x] AC-06 manual settle after payout without ID
- [x] AC-08, AC-09, AC-11
- [x] Insufficient balance → error, advance stays open

## Точки в коде
- `CapyToken.js`, Debt repay patterns (`DebtLedgerAction.js` / `debt/debtRepay.js`), `ChargeToPoolAction.js` (anti-pattern)

## Dependencies
ADV-01, ADV-03.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Settle-helper API | Open/scope/child; full remainder; shared for manual + later hook. **Arch:** Settle-helper |
| t02 | Intent before send | Append intent + `operation_id` до transfer. **Arch:** REQ §6; Twin Debt |
| t03 | CapyToken child→pool | confirm/mock/receipt; **не** ChargeToPoolAction. **Arch:** [`02-cli…`](../../../architecture/02-activity-payout-advance/02-cli-surface-and-action4-hook.md) |
| t04 | No charge / no Debt row | Assert payment NDJSON и Debt journal не меняются. **Arch:** AC-11 |
| t05 | Manual settle sub-op | Balance `now ≥ remainder`; closed → error. **Arch:** Manual settle |
| t06 | Unit settle/intent | AC-06/08/09/11 offline/mock. **Arch:** Verify |

## Validation Gate
- [x] Unit: intent → mock clawback → settle; no charge NDJSON; Debt untouched
