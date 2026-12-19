# 05 — Daily payout persist vs LPOST plan

**UTC:** `2026-12-19T14:59:03Z` · slug `15-mcp-live-hardening` · Soft≠Live  
**Package:** [`00-overview.md`](./00-overview.md)  
**Follow-on of:** [`04-runtime-image-host-e2e-orphan-disposition.md`](./04-runtime-image-host-e2e-orphan-disposition.md) MHARD-12/13  
**Stories (backlog, name≠create pipeline):** LPOST-14 · MHARD-14 · [`../../tasks/backlog-stories/capybara-ledger-postings-and-documents/INDEX.md`](../../tasks/backlog-stories/capybara-ledger-postings-and-documents/INDEX.md) · [`../../tasks/backlog-stories/capybara-mcp-live-hardening/INDEX.md`](../../tasks/backlog-stories/capybara-mcp-live-hardening/INDEX.md)  
**LPOST sibling verify:** [`../17-ledger-postings-and-documents/04-runtime-packaging-verify-residual.md`](../17-ledger-postings-and-documents/04-runtime-packaging-verify-residual.md)

Nested tech for the persist-plan close wave. Requirements live in STORY Scope/AC, not a second REQ.

## Seams

Batch migrate and runtime persist are two verify surfaces. LPOST-02 is one gate. The planner sees only the events of the plan it is given.

```mermaid
flowchart TD
  batchMigrate[runLedgerMigrate_files]
  batchPlan[buildLedgerMigratePlan_allEvents]
  payoutB[payoutDaily_PhaseB]
  batchAppend[appendActivityBatch_daysPlusPayment]
  batchPlanRuntime[buildLedgerMigratePlan_action2Batch]
  gate[LPOST02_orphanDay]
  batchMigrate --> batchPlan
  batchPlan --> gate
  payoutB --> batchAppend
  batchAppend --> batchPlanRuntime
  batchPlanRuntime --> gate
```

| Surface | Input to planner | Proves | Does not prove |
|---------|------------------|--------|----------------|
| Files migrate [`ledgerMigrateRunner.js`](../../../packages/core/src/journals/ledgerMigrateRunner.js) L54 | All loaded NDJSON events | LPOST-02 on a complete file batch | Runtime `appendActivity` of one `day` |
| Runtime persist [`writeActivityJournalPayloadBatch`](../../../packages/core/src/journals/ledgerWriterFromJournalPayload.js) · [`appendActivityBatch`](../../../packages/core/src/journals/PostgresJournalStore.js) | All day rows + payment of action 2 in one plan | Covered `owed > 0` + `payment.days[]` in same LPOST-02 plan | Files-only migrate of incomplete archive |
| Memory store [`MemoryJournalStore.js`](../../../packages/core/src/journals/MemoryJournalStore.js) L64–66 | Map append | Unit memory write | Postgres/LPOST writer |
| Postgres store [`PostgresJournalStore.js`](../../../packages/core/src/journals/PostgresJournalStore.js) L155–169 | Delegates to LPOST writer | Runtime persist seam | MemoryJournalStore tests |

## Runtime persist seam

[`appendDailyPaymentsLog`](../../../packages/core/src/daily-payments/ndjsonLogWriter.js) builds all day + payment appends for action 2, then calls [`PostgresJournalStore.appendActivityBatch`](../../../packages/core/src/journals/PostgresJournalStore.js) when Present (fallback: per-day `appendActivity` for stores without batch).

Batch path: [`writeActivityJournalPayloadBatch`](../../../packages/core/src/journals/ledgerWriterFromJournalPayload.js) → one `buildLedgerMigratePlan` over all events. Plan fail → `EJOURNAL_PERSIST_FAILED` (same code as single-event writer).

[`collectPaymentDaysByChild`](../../../packages/core/src/journals/ledgerJsonMigratePlan.js) L344–362 reads `payment.days[]` only from payment events in the same merged plan. [`orphan` check](../../../packages/core/src/journals/ledgerJsonMigratePlan.js) L851–870: a `day` with `owed > 0` and no matching payment day in that plan → `LPOST-02: orphan day with positive debt`.

Phase B with `owedTotal > 0` writes days then payment ([`payoutDailyOrchestratorService.js`](../../../packages/core/src/soa/payoutDailyOrchestratorService.js) L317–338 mock transfer then `appendDailyPaymentsLog` with payment metadata L138–146 `days: params.period.days`). Postgres journal store batches those appends into one planner input. Lone-day persist without covering payment in the same batch still fails LPOST-02.

`owedTotal === 0` writes days with `payment: null` (L260–270). A `day` with `owed === 0` is allowed as orphan by the gate (L868–872). Covered `owed > 0` still requires the covering payment day in the same plan.

## LPOST-02 lock

LPOST-02 stays intentional. Silent disable is forbidden. Migrate/files fixtures that feed a lone `day` with debt stay red:

- [`lpost02-json-mapper-soft.test.js`](../../../tests/unit/lpost02-json-mapper-soft.test.js) L272–289
- [`lpost09-day-line-and-date-list-soft.test.js`](../../../tests/unit/lpost09-day-line-and-date-list-soft.test.js) L54–71

[`mhard13-daily-orphan-root-cause-disposition-soft.test.js`](../../../tests/unit/mhard13-daily-orphan-root-cause-disposition-soft.test.js) L35–70 proves a lone `day` writer persist fail. [`lpost14-daily-payout-persist-plan-soft.test.js`](../../../tests/unit/lpost14-daily-payout-persist-plan-soft.test.js) proves covered day+payment via `appendDailyPaymentsLog` → `PostgresJournalStore.appendActivityBatch` (LPOST-14 execute).

[`lpost07-writes-new-tables-only-soft.test.js`](../../../tests/unit/lpost07-writes-new-tables-only-soft.test.js) L154–169 proves `appendDailyPaymentsLog` without store → `EJOURNAL_STORE_REQUIRED`. That is not persist success of a covered day.

## Honesty

| Green / Present | ≠ |
|-----------------|---|
| `buildLedgerMigratePlan` batch on archive files | Runtime persist of one `day` |
| MemoryJournalStore.appendActivity | Postgres LPOST writer |
| MHARD-13 disposition **data** on disk | Persist-time one-event plan of action 2 |
| MHARD-12 matrix 43/43 with E24 residual | Product Pass · Live Pass · REQ-15 Accept |
| Local mock persist ok after execute | `gfl_reality` Live Pass |

MHARD-13 evidence [`mhard13-daily-orphan-root-cause-disposition-evidence.md`](../../manuals/evidence/mhard13-daily-orphan-root-cause-disposition-evidence.md) recorded root **data** at `2026-12-19T13:59:16.751Z`. This sibling does not rewrite that row. LPOST-14 / MHARD-14 own the persist-plan requirement and a later disposition of class **code / persist seam**.

## Explicit not in this doc

NEW REQ · epic pipeline trees · persist code change in materialize · silent LPOST-02 disable · invent Live Pass · Railway `CAPY_MODE` flip · prod dump
