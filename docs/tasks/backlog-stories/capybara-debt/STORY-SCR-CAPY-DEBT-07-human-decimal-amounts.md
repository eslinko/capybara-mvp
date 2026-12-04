# STORY-SCR-CAPY-DEBT-07 — Human decimal amounts (token raw ledger)

## Meta
- **Key:** `STORY-SCR-CAPY-DEBT-07-human-decimal-amounts`
- **Epic:** `EPIC-SCR-CAPY-DEBT`
- **Status:** 🟢 Done (P3 2026-10-28T11:19:34Z) · pkg-000041 · gate PASS · [pipeline](../../epics/EPIC-SCR-CAPY-DEBT/stories/STORY-SCR-CAPY-DEBT-07-human-decimal-amounts/STORY-SCR-CAPY-DEBT-07-human-decimal-amounts.md)
- **Parent REQ:** [`../../requirements/01-child-debt-accounting.md`](../../requirements/01-child-debt-accounting.md) §3 (token precision / 8 decimals, no float), FR-01/02/03/05 amount paths, §9 amount strings
- **Architecture:** [`../../architecture/01-child-debt-accounting/00-overview.md`](../../architecture/01-child-debt-accounting/00-overview.md) · [`02-cli-surface-and-repay.md`](../../architecture/01-child-debt-accounting/02-cli-surface-and-repay.md)
- **Depends:** DEBT-01…06 (Done)
- **Blocks:** operator fractional repay/create (e.g. `5.555`)
- **Execution skill:** `javascript-pro`
- **Incident / gap:** V1 CLI rejects non-integers (`/^[0-9]+$/` in `debtPortion.js`, create/fine); REQ already requires token-scale arithmetic. `repay` passes human-whole bigint into `CapyToken.transfer` which expects **raw** units (charge/activity already use `parseAmountHuman`).

## Scope
- Accept **human decimal** `CAPYBARA_DEBT_AMOUNT` strings (e.g. `5`, `5.555`) at CLI boundary; max fractional digits = token `decimals` (typically 8).
- Internally compute/store/compare as **token raw** bigint; journal amounts = integer strings of raw; mark new events with `amount_unit: "token_raw"` (or equivalent schema bump).
- Reuse [`parseAmountHuman`](../../../packages/core/src/charge-pool/splitAllocation.js) (+ format for TTY preview).
- Align create / fine / forgive / repay / reconcile / portion / availability / limits outstanding with raw.
- Fix repay→transfer scale mismatch (portion raw → `CapyToken.transfer`).
- Percent stays integer 1–100; `floor(remainder_raw × p / 100)`.
- Legacy migrate: pre-DEBT-07 journals (e.g. `debt-001-260901` remainder `"15000"`) = **human whole CAPY** → × `10^decimals` raw; idempotent; no silent corruption.
- Docs: USER-MANUAL §6 + `.env.example` — fractional examples; remove “integers only”.

## Out of scope
- Float in ledger math; changing on-chain token decimals.
- Auto-conversion of payment NDJSON (actions 2/3/4).
- New smart contracts / UI.

## Verified current state (2026-10-28)
- Amount gate: `packages/core/src/debt/debtPortion.js` — positive integer string only.
- Create/fine: `DebtLedgerAction.js` — `CAPYBARA_DEBT_AMOUNT must be a positive integer string`.
- Repay: `resolveDebtPortion` → `sendTransfer(child, portion)` without `parseAmountHuman`.
- Charge path: `parseAmountHuman` → raw before transfer.
- Live debt example: `logs/capybara/debt/gfl_reality--…/tristan.ndjson` — `debt-001-260901` amount/remainder `"15000"` (human-whole v1).

## Canonical rules (implement)

| Layer | Rule |
|-------|------|
| CLI env | Human decimal string; reject > token decimals |
| Parse | `parseAmountHuman` / format helper; no JS `Number` for money math |
| Journal | Raw integer string + `amount_unit: "token_raw"` on new events |
| Remainder / portion / limits | bigint raw only |
| repay transfer | raw bigint |
| Percent | integer 1–100; floor on raw |
| Legacy | human-whole → × 10^decimals once; marker so migrate is idempotent |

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
- `packages/core/src/actions/DebtLedgerAction.js` (create/fine/forgive/repay/reconcile/preview)
- `packages/core/src/charge-pool/splitAllocation.js` (`parseAmountHuman`)
- `packages/core/src/CapyToken.js` (transfer expects raw)
- `docs/manuals/USER-MANUAL.md` § действие 6
- `capybara/.env.example` (debt amount comments)
- Debt NDJSON under `logs/capybara/debt/` (local; migrate)

## Dependencies
DEBT-01…06 Done.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Amount codec | Helper human string ↔ raw bigint; reject excess decimals; wrap/reuse `parseAmountHuman` + format for preview; unit tests. **Arch:** [`00-overview`](../../../architecture/01-child-debt-accounting/00-overview.md) Debt domain; REQ §3 |
| t02 | Portion + writer | `resolveDebtPortion` / `debtWriter` / availability operate on raw; human only at CLI edge. **Arch:** [`01-journal…`](../../../architecture/01-child-debt-accounting/01-journal-and-projection.md) |
| t03 | CLI create/fine | Parse human → raw; TTY preview shows human; journal writes raw + `amount_unit`. **Arch:** [`02-cli…`](../../../architecture/01-child-debt-accounting/02-cli-surface-and-repay.md) |
| t04 | CLI forgive/repay/reconcile | Portion + balance + transfer in raw; fix human-whole→transfer scale bug. **Arch:** [`02-cli…`](../../../architecture/01-child-debt-accounting/02-cli-surface-and-repay.md) Repay |
| t05 | Limits outstanding | `max_outstanding` / env: **human in JSON example**, parse to raw at load (align charge UX). **Arch:** [`03-limits-config-and-ownership.md`](../../../architecture/01-child-debt-accounting/03-limits-config-and-ownership.md) |
| t06 | Legacy migrate | Detect pre-DEBT-07 journals; scale amounts/remainders × 10^decimals; idempotent; cover `debt-001-260901`. **Arch:** [`01-journal…`](../../../architecture/01-child-debt-accounting/01-journal-and-projection.md) |
| t07 | Docs | USER-MANUAL §6 + `.env.example`: `5.555` examples; remove integers-only wording. **Arch:** [`00-overview`](../../../architecture/01-child-debt-accounting/00-overview.md) Runtime env |
| t08 | Tests + gate | Matrix: `5.555`, `0.00000001`, too many decimals, exceed remainder; mock repay raw assert; story AC / gate. **Arch:** [`00-overview`](../../../architecture/01-child-debt-accounting/00-overview.md) Verify |

## Validation Gate
- [ ] Unit: human↔raw codec; portion; create/fine/forgive; repay mock transfer raw; migrate idempotent
- [ ] Docs AC checked
- [ ] Story acceptance gate PASS
