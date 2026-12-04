# STORY-SCR-CAPY-DEBT-04 — Repay + intent + reconcile

## Meta
- **Key:** `STORY-SCR-CAPY-DEBT-04-repay-intent-reconcile`
- **Epic:** `EPIC-SCR-CAPY-DEBT`
- **Status:** 🟢 Done (P3 2026-10-26T21:04:23Z)
- **Parent REQ:** [`../../../../../requirements/01-child-debt-accounting.md`](../../../../../requirements/01-child-debt-accounting.md) FR-02, §9 repay/reconcile, §10.7–11
- **Architecture:** [`../../../../../architecture/01-child-debt-accounting/02-cli-surface-and-repay.md`](../../../../../architecture/01-child-debt-accounting/02-cli-surface-and-repay.md)
- **Depends:** DEBT-01, DEBT-03
- **Blocks:** DEBT-06 (и close → DEBT-05 resolve)
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-debt/STORY-SCR-CAPY-DEBT-04-repay-intent-reconcile.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-debt/STORY-SCR-CAPY-DEBT-04-repay-intent-reconcile.md`
- **Package:** `pkg-000038-20261026-capy-debt-04-repay-intent-reconcile`

Debt modules stay CommonJS. Do not mix ESM. Do not edit `ndjsonLogWriter.js` or `ChargeToPoolAction.js` behavior.

## Scope
- repay: один `debt_id`; amount|percent|all; preview; insufficient → no tx / no remainder (AC-03).
- Transfer: reuse `CapyToken` + confirm/mock; **не** `ChargeToPoolAction`; pool = existing parent config; **не** писать payment `charge` для settle.
- Pre-send intent + `operation_id` в том же child Debt NDJSON; pending блокирует конфликтующие ops; `reconcile` доводит исходную tx один раз (AC-20/21).
- Success receipt → settle once; idempotent `operation_id` / tx hash.
- Остаток 0 → handoff к resolve-closure (DEBT-05) / pending flag в summary.

## Out of scope
- Sanctions dialog (DEBT-05); изменение поведения action 3.

## Acceptance Criteria
- [x] AC-02, AC-03, AC-04, AC-20, AC-21, AC-22 (lock/unit где feasible)
- [x] AC-24: action 3 unchanged; charge alone does not settle debt

## Точки в коде
- `CapyToken.js`, `confirmPayment.js`, Debt journal (DEBT-01), action 6 sub-ops repay/reconcile

## Dependencies
DEBT-01, DEBT-03.

## Task queue (pkg-000038)

| # | Task | Status |
|---|------|--------|
| t01 | [task-scr-capybara-t01-repay-intent-before-send](task-scr-capybara-t01-repay-intent-before-send/README.md) | ✅ Done |
| t02 | [task-scr-capybara-t02-capytoken-transfer-path](task-scr-capybara-t02-capytoken-transfer-path/README.md) | ✅ Done |
| t03 | [task-scr-capybara-t03-no-payment-charge-row](task-scr-capybara-t03-no-payment-charge-row/README.md) | ✅ Done |
| t04 | [task-scr-capybara-t04-settle-failed-pending](task-scr-capybara-t04-settle-failed-pending/README.md) | ✅ Done |
| t05 | [task-scr-capybara-t05-reconcile-op](task-scr-capybara-t05-reconcile-op/README.md) | ✅ Done |
| t06 | [task-scr-capybara-t06-insufficient-balance](task-scr-capybara-t06-insufficient-balance/README.md) | ✅ Done |
| t07 | [task-scr-capybara-t07-unit-repay-reconcile](task-scr-capybara-t07-unit-repay-reconcile/README.md) | ✅ Done |
| t08 | [task-scr-capybara-t08-story-acceptance-verification](task-scr-capybara-t08-story-acceptance-verification/README.md) | ✅ Done |
| t09 | [task-scr-capybara-t09-reconcile-reads-receipt](task-scr-capybara-t09-reconcile-reads-receipt/README.md) | ✅ Done |
| t10 | [task-scr-capybara-t10-missing-hash-closes](task-scr-capybara-t10-missing-hash-closes/README.md) | ✅ Done |
| t11 | [task-scr-capybara-t11-pending-exit-distinct](task-scr-capybara-t11-pending-exit-distinct/README.md) | ✅ Done |

## Validation Gate
- [x] Unit: intent → mock transfer → settle; reconcile idempotency; no charge NDJSON row
**Validated:** PASS 2026-10-26T21:04:23Z · npm test 247 passing

**Gate stub:** [story-acceptance-gate-STORY-SCR-CAPY-DEBT-04-repay-intent-reconcile.md](story-acceptance-gate-STORY-SCR-CAPY-DEBT-04-repay-intent-reconcile.md)
