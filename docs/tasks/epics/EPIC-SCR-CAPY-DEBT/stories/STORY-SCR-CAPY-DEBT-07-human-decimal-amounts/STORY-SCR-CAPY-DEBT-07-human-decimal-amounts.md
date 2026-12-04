# STORY-SCR-CAPY-DEBT-07 — Human decimal amounts (token raw ledger)

## Meta
- **Key:** `STORY-SCR-CAPY-DEBT-07-human-decimal-amounts`
- **Epic:** `EPIC-SCR-CAPY-DEBT`
- **Status:** 🟢 Done (P3 2026-10-28T11:19:34Z)
- **Parent REQ:** [`../../../../../requirements/01-child-debt-accounting.md`](../../../../../requirements/01-child-debt-accounting.md) §3, FR-01/02/03/05, §9
- **Architecture:** [`../../../../../architecture/01-child-debt-accounting/00-overview.md`](../../../../../architecture/01-child-debt-accounting/00-overview.md)
- **Depends:** DEBT-01…06
- **Blocks:** operator fractional repay/create (e.g. `5.555`)
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-debt/STORY-SCR-CAPY-DEBT-07-human-decimal-amounts.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-debt/STORY-SCR-CAPY-DEBT-07-human-decimal-amounts.md`
- **Package:** `pkg-000041-20261028-capy-debt-07-human-decimal-amounts`

Modules stay CommonJS. Do not use JS `Number` for money math. Do not convert payment NDJSON.

## Scope
- Accept **human decimal** `CAPYBARA_DEBT_AMOUNT` strings (e.g. `5`, `5.555`) at CLI boundary; max fractional digits = token `decimals` (typically 8).
- Internally compute/store/compare as **token raw** bigint; journal amounts = integer strings of raw; mark new events with `amount_unit: "token_raw"` (or equivalent schema bump).
- Reuse `parseAmountHuman` (+ format for TTY preview).
- Align create / fine / forgive / repay / reconcile / portion / availability / limits outstanding with raw.
- Fix repay→transfer scale mismatch (portion raw → `CapyToken.transfer`).
- Percent stays integer 1–100; `floor(remainder_raw × p / 100)`.
- Legacy migrate: pre-DEBT-07 journals (e.g. `debt-001-260901` remainder `"15000"`) = **human whole CAPY** → × `10^decimals` raw; idempotent; no silent corruption.
- Docs: USER-MANUAL §6 + `.env.example` — fractional examples; remove “integers only”.

## Out of scope
- Float in ledger math; changing on-chain token decimals.
- Auto-conversion of payment NDJSON (actions 2/3/4).
- New smart contracts / UI.

## Acceptance Criteria
- [x] `CAPYBARA_DEBT_AMOUNT=5.555` valid when decimals≥3; round-trip without float drift
- [x] Too many fractional digits (e.g. 9 places at decimals=8) → clear validation error
- [x] repay `5.555` (mock/`gfl_reality`) transfers raw = `parseUnits("5.555", decimals)`
- [x] create / fine / forgive / percent / all consistent in raw
- [x] Legacy `"15000"` human-whole migrates to raw `15000 × 10^decimals`
- [x] USER-MANUAL §6 + `.env.example` document fractional amounts
- [x] Unit matrix green; story gate PASS

## Точки в коде
- `packages/core/src/debt/debtPortion.js`, `debtWriter.js`, `debtAvailability.js`, `debtLimits.js`
- `packages/core/src/actions/DebtLedgerAction.js`
- `packages/core/src/charge-pool/splitAllocation.js` (`parseAmountHuman`)
- `docs/manuals/USER-MANUAL.md`, `capybara/.env.example`

## Dependencies
DEBT-01…06 Done.

## Task queue (pkg-000041)

| # | Task | Status |
|---|------|--------|
| t01 | [task-scr-capybara-t01-amount-codec](task-scr-capybara-t01-amount-codec/README.md) | 🟢 Done |
| t02 | [task-scr-capybara-t02-portion-writer-raw](task-scr-capybara-t02-portion-writer-raw/README.md) | 🟢 Done |
| t03 | [task-scr-capybara-t03-cli-create-fine](task-scr-capybara-t03-cli-create-fine/README.md) | 🟢 Done |
| t04 | [task-scr-capybara-t04-cli-forgive-repay-reconcile](task-scr-capybara-t04-cli-forgive-repay-reconcile/README.md) | 🟢 Done |
| t05 | [task-scr-capybara-t05-limits-outstanding-raw](task-scr-capybara-t05-limits-outstanding-raw/README.md) | 🟢 Done |
| t06 | [task-scr-capybara-t06-legacy-human-whole-migrate](task-scr-capybara-t06-legacy-human-whole-migrate/README.md) | 🟢 Done |
| t07 | [task-scr-capybara-t07-docs-fractional-amounts](task-scr-capybara-t07-docs-fractional-amounts/README.md) | 🟢 Done |
| t08 | [task-scr-capybara-t08-tests-and-story-gate](task-scr-capybara-t08-tests-and-story-gate/README.md) | 🟢 Done |

## Validation Gate
- [x] Unit: human↔raw codec; portion; create/fine/forgive; repay mock transfer raw; migrate idempotent
- [x] Docs AC checked
- [x] Story acceptance gate PASS

**Gate stub:** [story-acceptance-gate-STORY-SCR-CAPY-DEBT-07-human-decimal-amounts.md](story-acceptance-gate-STORY-SCR-CAPY-DEBT-07-human-decimal-amounts.md)
