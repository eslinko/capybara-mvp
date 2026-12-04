# STORY-SCR-CAPY-DEBT-03 — CLI action 6 + ledger ops (no repay)

## Meta
- **Key:** `STORY-SCR-CAPY-DEBT-03-cli-ledger-ops`
- **Epic:** `EPIC-SCR-CAPY-DEBT`
- **Status:** 🟢 Done (P3 2026-10-26T20:49:26Z)
- **Parent REQ:** [`../../../../../requirements/01-child-debt-accounting.md`](../../../../../requirements/01-child-debt-accounting.md) §4 FR-01/03–05, §8–§9, §3
- **Architecture:** [`../../../../../architecture/01-child-debt-accounting/02-cli-surface-and-repay.md`](../../../../../architecture/01-child-debt-accounting/02-cli-surface-and-repay.md)
- **Depends:** DEBT-01, DEBT-02
- **Blocks:** DEBT-04, DEBT-05, DEBT-06
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-debt/STORY-SCR-CAPY-DEBT-03-cli-ledger-ops.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-debt/STORY-SCR-CAPY-DEBT-03-cli-ledger-ops.md`
- **Package:** `pkg-000037-20261026-capy-debt-03-cli-ledger-ops`

Debt modules stay CommonJS. Do not mix ESM. Do not edit `ndjsonLogWriter.js` or `dateUtils.js`.

## Scope
- Зарегистрировать **`CAPYBARA_ACTION=6`** + env sub-op (имена env TBD; логический контракт REQ §9).
- Ops: create, forgive, set-due, fine, cancel-fine (правила FR-05), summary, show.
- Preview + TTY confirm на мутации; чтение без confirm.
- Percent / `all` / amount — взаимное исключение; floor percent; AC-19.
- Create: on-chain баланс не менять (AC-01); лимиты через DEBT-02; override path.
- cancel-fine только до последующих repay/forgive (FR-05 / AC-26).

## Out of scope
- repay / reconcile (DEBT-04); sanction-add/cancel/resolve-closure (DEBT-05).

## Acceptance Criteria
- [x] Action **6** routes to Debt handler; unknown/invalid sub-op → clear error
- [x] AC-01, AC-05–07, AC-09, AC-19, AC-25, AC-26 (offline/mock where possible)
- [x] Exit codes: validation vs cancel vs success (prep REQ §10.11)

## Точки в коде
- `packages/core/src/actions/index.js`
- `cli/capybara.js` (если нужны wallet rules для action 6)
- TBD: DebtAction + domain ops

## Dependencies
DEBT-01, DEBT-02.

## Task queue (pkg-000037)

| # | Task | Status |
|---|------|--------|
| t01 | [task-scr-capybara-t01-register-action-6](task-scr-capybara-t01-register-action-6/README.md) | ✅ Done |
| t02 | [task-scr-capybara-t02-debt-action-op](task-scr-capybara-t02-debt-action-op/README.md) | ✅ Done |
| t03 | [task-scr-capybara-t03-percent-amount-all](task-scr-capybara-t03-percent-amount-all/README.md) | ✅ Done |
| t04 | [task-scr-capybara-t04-ledger-mutations](task-scr-capybara-t04-ledger-mutations/README.md) | ✅ Done |
| t05 | [task-scr-capybara-t05-summary-show](task-scr-capybara-t05-summary-show/README.md) | ✅ Done |
| t06 | [task-scr-capybara-t06-env-example-debt-op](task-scr-capybara-t06-env-example-debt-op/README.md) | ✅ Done |
| t07 | [task-scr-capybara-t07-unit-dispatch](task-scr-capybara-t07-unit-dispatch/README.md) | ✅ Done |
| t08 | [task-scr-capybara-t08-story-acceptance-verification](task-scr-capybara-t08-story-acceptance-verification/README.md) | ✅ Done |

## Validation Gate
- [x] Unit + CLI dispatch tests for action 6 ledger ops
**Validated:** PASS 2026-10-26T20:49:26Z · npm test 241 passing

**Gate stub:** [story-acceptance-gate-STORY-SCR-CAPY-DEBT-03-cli-ledger-ops.md](story-acceptance-gate-STORY-SCR-CAPY-DEBT-03-cli-ledger-ops.md)
