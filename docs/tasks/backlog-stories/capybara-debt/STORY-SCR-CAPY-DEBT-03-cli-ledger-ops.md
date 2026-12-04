# STORY-SCR-CAPY-DEBT-03 — CLI action 6 + ledger ops (no repay)

## Meta
- **Key:** `STORY-SCR-CAPY-DEBT-03-cli-ledger-ops`
- **Epic:** `EPIC-SCR-CAPY-DEBT`
- **Status:** 🟢 Done (P3 2026-10-26T20:49:26Z) · pkg-000037 · gate PASS
- **Parent REQ:** [`../../requirements/01-child-debt-accounting.md`](../../requirements/01-child-debt-accounting.md) §4 FR-01/03–05, §8–§9, §3
- **Architecture:** [`../../architecture/01-child-debt-accounting/02-cli-surface-and-repay.md`](../../architecture/01-child-debt-accounting/02-cli-surface-and-repay.md)
- **Depends:** DEBT-01, DEBT-02
- **Blocks:** DEBT-04, DEBT-05, DEBT-06
- **Execution skill:** `javascript-pro`

## Scope
- Зарегистрировать **`CAPYBARA_ACTION=6`** + env sub-op (имена env TBD; логический контракт REQ §9).
- Ops: create, forgive, set-due, fine, cancel-fine (правила FR-05), summary, show.
- Preview + TTY confirm на мутации; чтение без confirm.
- Percent / `all` / amount — взаимное исключение; floor percent; AC-19.
- Create: on-chain баланс не менять (AC-01); лимиты через DEBT-02; override path.
- cancel-fine только до последующих repay/forgive (FR-05 / AC-26).

## Out of scope
- repay / reconcile (DEBT-04); sanction-add/cancel/resolve-closure (DEBT-05).

## Verified current state
- Registry: `packages/core/src/actions/index.js` (0–4, 51–52).
- CLI rejects action 5: `cli/capybara.js`.
- Confirm: `daily-payments/confirmPayment.js`.
- Debt action: отсутствует.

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

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Register action 6 | `actions/index.js` map `[6, …]`; не трогать 5/51/52. **Arch:** [`02-cli-surface-and-repay.md`](../../../architecture/01-child-debt-accounting/02-cli-surface-and-repay.md) CLI; [`00-overview`](../../../architecture/01-child-debt-accounting/00-overview.md) Coexistence |
| t02 | DebtAction + CAPYBARA_DEBT_OP | Enum ledger ops: create/forgive/set-due/fine/cancel-fine/summary/show (без repay/reconcile/sanctions). **Arch:** [`02-cli…`](../../../architecture/01-child-debt-accounting/02-cli-surface-and-repay.md) sub-op table |
| t03 | Percent/amount/all + floor | Взаимное исключение; `floor(остаток×p/100)`; AC-19. **Arch:** [`00-overview`](../../../architecture/01-child-debt-accounting/00-overview.md) Debt domain |
| t04 | Ledger mutations → journal | create/forgive/set-due/fine/cancel-fine + preview/TTY confirm. **Arch:** [`01-journal…`](../../../architecture/01-child-debt-accounting/01-journal-and-projection.md) event kinds; [`02-cli…`](../../../architecture/01-child-debt-accounting/02-cli-surface-and-repay.md) mutations |
| t05 | summary/show | Чтение без confirm; карточка/сводка из проекции. **Arch:** [`02-cli…`](../../../architecture/01-child-debt-accounting/02-cli-surface-and-repay.md) reads |
| t06 | `.env.example` debt comments | Документировать `CAPYBARA_DEBT_OP` и параметры (numeric strings). **Arch:** [`00-overview`](../../../architecture/01-child-debt-accounting/00-overview.md) Runtime env |
| t07 | Unit dispatch | Action 6 + AC-01/05–07/19/26 offline. **Arch:** [`00-overview`](../../../architecture/01-child-debt-accounting/00-overview.md) Verify |

## Validation Gate
- [x] Unit + CLI dispatch tests for action 6 ledger ops
