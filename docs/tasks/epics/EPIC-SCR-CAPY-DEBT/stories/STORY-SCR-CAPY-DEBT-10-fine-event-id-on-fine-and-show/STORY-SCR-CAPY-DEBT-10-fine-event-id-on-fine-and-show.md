# STORY-SCR-CAPY-DEBT-10 — fine event_id on fine() / debt.show card

## Meta
- **Key:** `STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show`
- **source:** `backlog-stories/capybara-debt/STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-debt/STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show.md` · [`../../../../../analysis/gap-local-mock-mcp-matrix-current-code-2026-12-21.md`](../../../../../analysis/gap-local-mock-mcp-matrix-current-code-2026-12-21.md)
- **Epic:** `EPIC-SCR-CAPY-DEBT` (pipeline REUSE)
- **Status:** 🟢 Product Done Soft≠Live (unit) · P3 `2026-12-21T13:19:36Z` · **4** mocha · [run-summary](../../../../run-reports/run-summary-20261221-1319-capy-debt-10-p3.md) · gate PASS (unit) · ≠ REQ-01 Accept · ≠ Live Pass · ≠ lifecycle DONE
- **Parent REQ:** [`../../../../../requirements/01-child-debt-accounting.md`](../../../../../requirements/01-child-debt-accounting.md) FR-05 · cancel-fine id L162 · AC-25 card history
- **Architecture:** [`../../../../../architecture/01-child-debt-accounting/00-overview.md`](../../../../../architecture/01-child-debt-accounting/00-overview.md)
- **Siblings:** DEBT-05 sanctions · SOA-22 FINE_ID map · MHARD-16 E35
- **Depends:** DEBT-05 Done
- **Blocks:** MHARD-16 local mock E35
- **Execution skill:** `javascript-pro`
- **Package:** `pkg-000220-20261221-capy-debt-10-fine-event-id-on-fine-and-show`
- **Materialized:** `2026-12-21T12:53:00Z` (backlog)
- **Scaffolded:** `2026-12-21T13:16:28Z`
- **Fence:** SQL harvest forbidden · dummy UUID forbidden · tip no flip MHARD-12/13 · §Now REQ-08 · name≠create pipeline tree

## Scope
- Host payload после `debt.fine` содержит id штрафа (`event_id` записи writer).
- `debt.show` card даёт id штрафа, достаточный для `debt.cancel_fine`.
- SQL harvest запрещён.

## Out of scope
- FromEnv key map → SOA-22
- Dummy UUID
- Live Pass · journal REQ · REQ-01 Accept

## Verified current state
Refresh `2026-12-21T13:25:18Z` · post-P3 + P6 gap doc sync · P4 PASS [`../../../../../analysis/capybara-debt-10-fine-event-id-on-fine-and-show-p4-audit.md`](../../../../../analysis/capybara-debt-10-fine-event-id-on-fine-and-show-p4-audit.md).
- `fine()` `fineId`: [`debtLedgerOrchestratorService.js`](../../../../../../packages/core/src/soa/debtLedgerOrchestratorService.js) L695
- `debtCardFor` **`activeFines`**: [`debtLedgerReadService.js`](../../../../../../packages/core/src/soa/debtLedgerReadService.js) L129–157 · L218
- `harvestFineId` exported: [`mhard12-matrix-e2e.js`](../../../../../../scripts/mhard12-matrix-e2e.js) L221–233
- Unit **4/4**: [`debt10-fine-event-id-soft.test.js`](../../../../../../tests/unit/debt10-fine-event-id-soft.test.js) incl. `harvestFineId`
- E35 → MHARD-16 OOS · USER-MANUAL L541 `CAPYBARA_DEBT_FINE_ID` = fine `event_id`

## Target / AC
- После успешного fine host JSON содержит непустой fine id
- `debt.show` того же `debtId` позволяет снять этот id без SQL
- `debt.cancel_fine` с этим id доходит до domain (ключ FINE_ID — SOA-22)

## Code / path Facts
- [`../../../../../../packages/core/src/soa/debtLedgerOrchestratorService.js`](../../../../../../packages/core/src/soa/debtLedgerOrchestratorService.js) `fine()`
- [`../../../../../../packages/core/src/soa/debtLedgerReadService.js`](../../../../../../packages/core/src/soa/debtLedgerReadService.js) `debtCardFor` / `runDebtShowRead`
- [`../../../../../../packages/core/src/debt/debtWriter.js`](../../../../../../packages/core/src/debt/debtWriter.js)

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

## Technical subtasks (pipeline)

| Task | Backlog / plan | AC trace |
|------|----------------|----------|
| t01 | `fine()` host payload `fineId` | Target AC 1 · Scope bullet 1 |
| t02 | `debtCardFor` active fines list | Target AC 2 · Scope bullet 2 |
| t03 | Unit payload + harvest contract | backlog T t03 |
| t04 | Story acceptance verification | all Target / AC |

## Task queue (pkg-000220)

| # | Task | Status |
|---|------|--------|
| t01 | [task-scr-capybara-t01-fine-returns-event-id](task-scr-capybara-t01-fine-returns-event-id/README.md) | 🟢 P3 Done |
| t02 | [task-scr-capybara-t02-show-card-fine-id](task-scr-capybara-t02-show-card-fine-id/README.md) | 🟢 P3 Done |
| t03 | [task-scr-capybara-t03-unit-harvest-payload-shape](task-scr-capybara-t03-unit-harvest-payload-shape/README.md) | 🟢 P3 Done |
| t04 | [task-scr-capybara-t04-story-acceptance-verification](task-scr-capybara-t04-story-acceptance-verification/README.md) | 🟢 P3 Done |
| t05 | [task-scr-capybara-t05-backlog-pipeline-ssot-sync](task-scr-capybara-t05-backlog-pipeline-ssot-sync/README.md) | 🟢 P6 Done |
| t06 | [task-scr-capybara-t06-harvest-fine-id-contract-verify](task-scr-capybara-t06-harvest-fine-id-contract-verify/README.md) | 🟢 P6 Done |
| t07 | [task-scr-capybara-t07-pipeline-technical-solution-sync](task-scr-capybara-t07-pipeline-technical-solution-sync/README.md) | 🟢 P6 r2 Done · F-DOC-05 closed |

**P5 gap pkg r1:** `pkg-000221-20261221-capy-debt-10-p5-gap` (`activation: none`) · closed r1  
**P5 gap pkg r2:** `pkg-000222-20261221-capy-debt-10-p5-gap-r2` (`activation: none`) · `run_mode=capydebt10_dec21_p5_gap_r2`

## Validation Gate / Dependencies
- Unit fine + show Soft≠Live
- E35 local mock — MHARD-16 после SOA-22
- Depends: DEBT-05 Done

**Gate stub:** [story-acceptance-gate-STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show.md](story-acceptance-gate-STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show.md)