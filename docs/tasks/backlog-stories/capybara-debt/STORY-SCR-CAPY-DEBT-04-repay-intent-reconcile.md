# STORY-SCR-CAPY-DEBT-04 — Repay + intent + reconcile

## Meta
- **Key:** `STORY-SCR-CAPY-DEBT-04-repay-intent-reconcile`
- **Epic:** `EPIC-SCR-CAPY-DEBT`
- **Status:** 🟢 Done (P3 2026-10-26T21:04:23Z) · pkg-000038 · gate PASS
- **Parent REQ:** [`../../requirements/01-child-debt-accounting.md`](../../requirements/01-child-debt-accounting.md) FR-02, §9 repay/reconcile, §10.7–11
- **Architecture:** [`../../architecture/01-child-debt-accounting/02-cli-surface-and-repay.md`](../../architecture/01-child-debt-accounting/02-cli-surface-and-repay.md)
- **Depends:** DEBT-01, DEBT-03
- **Blocks:** DEBT-06 (и close → DEBT-05 resolve)
- **Execution skill:** `javascript-pro`

## Scope
- repay: один `debt_id`; amount|percent|all; preview; insufficient → no tx / no remainder (AC-03).
- Transfer: reuse `CapyToken` + confirm/mock; **не** `ChargeToPoolAction`; pool = existing parent config; **не** писать payment `charge` для settle.
- Pre-send intent + `operation_id` в том же child Debt NDJSON; pending блокирует конфликтующие ops; `reconcile` доводит исходную tx один раз (AC-20/21).
- Success receipt → settle once; idempotent `operation_id` / tx hash.
- Остаток 0 → handoff к resolve-closure (DEBT-05) / pending flag в summary.

## Out of scope
- Sanctions dialog (DEBT-05); изменение поведения action 3.

## Verified current state
- Transfer: `packages/core/src/CapyToken.js`.
- Charge: `packages/core/src/actions/ChargeToPoolAction.js` (не вызывать).
- `operation_id` в payment path: не найден → Debt вводит паттерн.

## Acceptance Criteria
- [x] AC-02, AC-03, AC-04, AC-20, AC-21, AC-22 (lock/unit где feasible)
- [x] AC-24: action 3 unchanged; charge alone does not settle debt

## Точки в коде
- `CapyToken.js`, `confirmPayment.js`, Debt journal (DEBT-01), action 6 sub-ops repay/reconcile

## Dependencies
DEBT-01, DEBT-03.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | repay-intent before send | Append intent + `operation_id` в child Debt NDJSON до transfer. **Arch:** [`02-cli…`](../../../architecture/01-child-debt-accounting/02-cli-surface-and-repay.md) Repay §7; [`01-journal…`](../../../architecture/01-child-debt-accounting/01-journal-and-projection.md) decision 4 |
| t02 | CapyToken transfer path | confirm/mock/receipt; **не** `ChargeToPoolAction`; pool = parent config. **Arch:** [`02-cli…`](../../../architecture/01-child-debt-accounting/02-cli-surface-and-repay.md) Repay §1–3 |
| t03 | No payment charge row | Settle только в Debt journal; payment NDJSON без `type: charge` за debt. **Arch:** [`02-cli…`](../../../architecture/01-child-debt-accounting/02-cli-surface-and-repay.md) §5; [`00-overview`](../../../architecture/01-child-debt-accounting/00-overview.md) diagram |
| t04 | settle/failed/pending | Confirmed settle once; pending блокирует конфликтующие ops. **Arch:** [`02-cli…`](../../../architecture/01-child-debt-accounting/02-cli-surface-and-repay.md) §7; [`01-journal…`](../../../architecture/01-child-debt-accounting/01-journal-and-projection.md) decision 5 |
| t05 | reconcile op | Доводит исходный `operation_id`/tx; без нового transfer. **Arch:** [`01-journal…`](../../../architecture/01-child-debt-accounting/01-journal-and-projection.md) decision 5 |
| t06 | Insufficient balance | required/available/shortfall; no tx; no remainder change. **Arch:** [`02-cli…`](../../../architecture/01-child-debt-accounting/02-cli-surface-and-repay.md) §6 |
| t07 | Unit repay/reconcile | AC-02/03/04/20/21 + assert no charge NDJSON. **Arch:** [`00-overview`](../../../architecture/01-child-debt-accounting/00-overview.md) Verify |

## Validation Gate
- [x] Unit: intent → mock transfer → settle; reconcile idempotency; no charge NDJSON row
