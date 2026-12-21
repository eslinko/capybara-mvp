# STORY-SCR-CAPY-DEBT-10 — fine event_id on fine() / debt.show card

## Meta
- **Key:** `STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show`
- **Epic:** `EPIC-SCR-CAPY-DEBT`
- **Status:** 🟢 Product Done Soft≠Live (unit) · P3 `2026-12-21T13:19:36Z` · **4** mocha · gate PASS (unit) · wire Present (unit) · ≠ REQ-01 Accept · ≠ Live Pass · ≠ lifecycle DONE
- **Parent REQ:** [`../../../requirements/01-child-debt-accounting.md`](../../../requirements/01-child-debt-accounting.md) FR-05 · cancel-fine id L162 · AC-25 card history
- **Architecture:** [`../../../architecture/01-child-debt-accounting/00-overview.md`](../../../architecture/01-child-debt-accounting/00-overview.md)
- **Source:** [`../../../analysis/gap-local-mock-mcp-matrix-current-code-2026-12-21.md`](../../../analysis/gap-local-mock-mcp-matrix-current-code-2026-12-21.md) · operator locks: new keys · no REQ journal
- **Siblings:** DEBT-05 sanctions · SOA-22 FINE_ID map · MHARD-16 E35
- **Depends:** DEBT-05 Done
- **Blocks:** MHARD-16 local mock E35
- **Execution skill:** `javascript-pro` (`.cursor/skills/sources/jeffallan-claude-skills/skills/javascript-pro/SKILL.md`)
- **Materialized:** `2026-12-21T12:53:00Z`
- **Solution-written:** `2026-12-21T12:55:25Z`
- **Fence:** SQL harvest forbidden · dummy UUID forbidden · tip no flip · name≠create pipeline tree

## Scope
- Host payload после `debt.fine` содержит id штрафа (`event_id` записи writer).
- `debt.show` card даёт id штрафа, достаточный для `debt.cancel_fine`.
- SQL harvest запрещён.

## Out of scope
- FromEnv key map → SOA-22
- Dummy UUID
- Live Pass · journal REQ · REQ-01 Accept

## Verified current state
Refresh `2026-12-21T13:25:18Z` · post-P3 + P6 gap doc sync.
- `fine()` returns `fineId`: [`../../../../packages/core/src/soa/debtLedgerOrchestratorService.js`](../../../../packages/core/src/soa/debtLedgerOrchestratorService.js) L695 `fineId: written.event.event_id`
- writer `event_id`: [`../../../../packages/core/src/debt/debtWriter.js`](../../../../packages/core/src/debt/debtWriter.js) L74 · return `{ event }` L180–184
- `debt.show` card: [`../../../../packages/core/src/soa/debtLedgerReadService.js`](../../../../packages/core/src/soa/debtLedgerReadService.js) L254–265 · `debtCardFor` **`activeFines`** `{ fineId, amount, reason }` L129–157 · L218 · aggregate `fines` unchanged
- `harvestFineId`: [`../../../../scripts/mhard12-matrix-e2e.js`](../../../../scripts/mhard12-matrix-e2e.js) L221–233 · `fineRes?.fineId` first · exported for unit
- Unit **4/4** [`../../../../tests/unit/debt10-fine-event-id-soft.test.js`](../../../../tests/unit/debt10-fine-event-id-soft.test.js) incl. `harvestFineId` contract
- E35 local mock → MHARD-16 (out of scope)
- USER-MANUAL L541: `CAPYBARA_DEBT_FINE_ID` = `event_id` строки fine
- `cancelFine` ищет `event.event_id === fineId` L716 · cancel пишет `operation_id: fineId` L745

## Target / AC
- После успешного fine host JSON содержит непустой fine id
- `debt.show` того же `debtId` позволяет снять этот id без SQL
- `debt.cancel_fine` с этим id доходит до domain (ключ FINE_ID — SOA-22)

## Code / path Facts
- [`../../../../packages/core/src/soa/debtLedgerOrchestratorService.js`](../../../../packages/core/src/soa/debtLedgerOrchestratorService.js) `fine()`
- [`../../../../packages/core/src/soa/debtLedgerReadService.js`](../../../../packages/core/src/soa/debtLedgerReadService.js) `debtCardFor` / `runDebtShowRead`
- [`../../../../packages/core/src/debt/debtWriter.js`](../../../../packages/core/src/debt/debtWriter.js)

## Technical solution
Solution-written UTC: `2026-12-21T12:55:25Z` · executed P3 · Soft≠Live · wire **Present** (unit).

**Seam (closed P3).** Writer создаёт `event_id`. `fine()` exposes `fineId`. Card field **`activeFines`** (not aggregate `fines` string) lists cancellable ids. `harvestFineId` reads `fineRes.fineId` first.

**Shipped (disk):**
1. `fine()` return: `fineId: written.event.event_id` · runner L226 `fineRes.fineId`.
2. `debtCardFor`: **`activeFines`** `{ fineId, amount, reason }` — active `type==='fine'` without matching `cancel-fine` `operation_id`.
3. Не менять harvest runner, если payload уже содержит `fineId`.
4. SQL не использовать. Dummy UUID не использовать.

**Invariants.** Remainder projection не менять. `cancelFine` по-прежнему требует id. Card `sanctions` shape не ломать.

**Out of scope stays.** SOA-22 FromEnv map · Live Pass.

## T

| ID | Название | Files | Steps | Invariant | Check | Mutation | Depends |
|----|----------|-------|-------|-----------|-------|----------|---------|
| t01 | fine() returns event id | `debtLedgerOrchestratorService.js` L678–697 | вернуть `fineId` из `written.event.event_id` | id = journal `event_id` | unit fine payload `fineId` nonempty | нет | — |
| t02 | show card fine id | `debtLedgerReadService.js` L157–182 | card **`activeFines`** with `fineId` | cancel-fine id = card fineId | unit show after fine | нет | t01 |
| t03 | unit harvest shape | `mhard12-matrix-e2e.js` L221–233 | `harvestFineId` export + unit | no dummy UUID | unit calls `harvestFineId` | нет | t01 t02 |

E35 local mock закрывается вместе с SOA-22: без FINE_ID map cancel не дойдёт до domain.

## Validation Gate / Dependencies
- Unit fine + show Soft≠Live
- E35 local mock — MHARD-16 после SOA-22
- Depends: DEBT-05 Done
- Gate PASS (unit) Soft≠Live · E35 local mock → MHARD-16 · pipeline [STORY](../../epics/EPIC-SCR-CAPY-DEBT/stories/STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show/) · [run-summary](../../run-reports/run-summary-20261221-1319-capy-debt-10-p3.md)
