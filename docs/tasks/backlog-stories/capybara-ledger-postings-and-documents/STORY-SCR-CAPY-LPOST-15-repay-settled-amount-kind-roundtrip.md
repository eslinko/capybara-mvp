# STORY-SCR-CAPY-LPOST-15 — repay-settled amount and kind roundtrip

## Meta
- **Key:** `STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip`
- **Epic:** `EPIC-SCR-CAPY-LPOST`
- **Status:** 🟢 Product Done Soft≠Live · P6 gap closed `2026-12-21T10:56:30Z` · gate **PASS** (unit) · **7** tests · OPEN TASKED **0** · **pkg-000213** · **≠** lifecycle DONE · **≠** LPOST Pass · **≠** REQ-17 Accept · **≠** Live Pass
- **Parent REQ:** [`../../../requirements/17-ledger-postings-and-documents.md`](../../../requirements/17-ledger-postings-and-documents.md) §7.2 (`repay-settled` → kind `repay`, сумма события) · remainder [`../../../requirements/01-child-debt-accounting.md`](../../../requirements/01-child-debt-accounting.md) · **no new REQ** (story-wave)
- **Architecture (Nested tech):** [`../../../architecture/17-ledger-postings-and-documents/05-repay-settled-amount-kind-roundtrip.md`](../../../architecture/17-ledger-postings-and-documents/05-repay-settled-amount-kind-roundtrip.md) · [`../../../architecture/17-ledger-postings-and-documents/00-overview.md`](../../../architecture/17-ledger-postings-and-documents/00-overview.md) · [`../../../architecture/17-ledger-postings-and-documents/01-target-store-and-seams.md`](../../../architecture/17-ledger-postings-and-documents/01-target-store-and-seams.md) · [`../../../architecture/17-ledger-postings-and-documents/04-runtime-packaging-verify-residual.md`](../../../architecture/17-ledger-postings-and-documents/04-runtime-packaging-verify-residual.md)
- **Related:** LPOST-02 mapper · LPOST-04 writers · LPOST-08 reads · MHARD-15 local mock revalidate
- **Depends:** LPOST-02 Done · LPOST-04 Done Soft≠Live · LPOST-08 Present Soft≠Live
- **Blocks:** MHARD-15 local mock debt summary after seam
- **Execution skill:** `javascript-pro`
- **Materialized:** `2026-12-21T10:38:51Z`
- **Pipeline:** [STORY pipeline](../../epics/EPIC-SCR-CAPY-LPOST/stories/STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip/) · **pkg-000213** · gate PASS unit
- **Fence:** tip no flip LPOST-02 · LPOST-04 · LPOST-08 · LPOST-14 · Soft≠Live · `projectDebtRemainder` fail-closed not weakened

## Problem (verified)
Запись `repay-settled` и обратное чтение `debt_event.kind=repay` — один контракт roundtrip Soft≠Live. Writer кладёт сумму в верхний `amount` без вложенного `amounts`. План переноса (P3) пишет `debt_event.amount_raw` из `amounts.amount ?? amount`, как и posting `debt_repay`. Обратный mapper (P3) явно мапит DDL kind `repay` → journal `repay-settled`. `PostgresJournalStore.listDebtPayloads` → `debtEventRowToJournalPayload` → `projectDebtRemainder` считает погашение (unit mock, **≠** live postgres). LPOST-04 unit по-прежнему проверяет posting `debt_repay`, не полный store chain. DEBT-10 не заводится: fail-closed проекция верная.

## Scope
- Persist `repay-settled` пишет `debt_event.amount_raw` той же суммой, что уже уходит в `posting.debt_repay`.
- Read mapper отдаёт journal `type: repay-settled` для DDL kind `repay`.
- Roundtrip Postgres/LPOST: запись → `listDebtPayloads` → `projectDebtRemainder` считает погашение.
- Файловый migrate с NDJSON `amounts.amount` сохраняет текущее поведение.

## Out of scope
- Правка `debtProjection` fail-closed
- Restore всей local DB
- Prod / Railway mutate
- MHARD-12/13 Status flip
- Pipeline trees
- Код в materialize
- Child REQ
- Invent LPOST Pass · REQ-17 Accept · Live Pass

## Verified current state (Code Facts Soft≠Live)
- [`ledgerWriterFromJournalPayload.js`](../../../../packages/core/src/journals/ledgerWriterFromJournalPayload.js) L151–163: `repay-settled` migrateJson кладёт `amount: payload.amounts?.amount ?? payload.amount_raw` без `amounts` · **Present**
- [`ledgerJsonMigratePlan.js`](../../../../packages/core/src/journals/ledgerJsonMigratePlan.js) L680: `'repay-settled': 'repay'` · L724: posting amount `json.amounts?.amount ?? json.amount` · L739–742: `amountPart` `amounts?.amount ?? amount` · **Present** (P3)
- [`section4JournalRead.js`](../../../../packages/core/src/journals/section4JournalRead.js) L5–18: `DEBT_TYPE_BY_KIND` · L18 `repay: 'repay-settled'` · L85–90: `amounts.amount` из `amount_raw` · **Present** (P3)
- [`PostgresJournalStore.js`](../../../../packages/core/src/journals/PostgresJournalStore.js) L298–300 · L326–341: `listDebtPayloads` → `debtEventRowToJournalPayload` · **Present**
- [`debtProjection.js`](../../../../packages/core/src/debt/debtProjection.js) L37–40: amount must be integer string · L91–103: только `repay-settled`; иначе `unknown debt event type` · **Present** fail-closed
- DDL kind `repay`: [`20261210161530_lpost01_empty_ledger_tables.sql`](../../../../supabase/migrations/20261210161530_lpost01_empty_ledger_tables.sql) L99–109 · repay requires `posting_id` L124 · **Present**
- Statement [`v_statement_debt`](../../../../supabase/migrations/20261211203000_drop_v_child_ledger_columns.sql) L88–109: `event_amount_raw` = `debt_event.amount_raw`; kind `repay` минус эта сумма · **Present**
- LPOST-04 unit [`lpost04-writers-soft.test.js`](../../../../tests/unit/lpost04-writers-soft.test.js) L166–191: проверяет posting `debt_repay`, не `amount_raw` и не обратный mapper · **Present**
- Lone uncovered LPOST-02 orphan gate [`ledgerJsonMigratePlan.js`](../../../../packages/core/src/journals/ledgerJsonMigratePlan.js) L851–870 · **Present** · не ослаблять

## Acceptance Criteria
- [x] AC-L15-01: после persist `repay-settled` у новой строки `kind=repay` заполнен `amount_raw`, `posting_id` есть
- [x] AC-L15-02: `debtEventRowToJournalPayload({kind:'repay', amount_raw})` даёт `type:'repay-settled'` и `amounts.amount`
- [x] AC-L15-03: roundtrip remainder уменьшается на сумму погашения; нет `EDEBT_CORRUPT`
- [x] AC-L15-04: migrate fixture с вложенным `amounts.amount` по-прежнему пишет сумму в событие и в проводку
- [x] AC-L15-05: lone uncovered LPOST-02 orphan gate не ослаблять
- [x] tip no flip: LPOST-02 · LPOST-04 · LPOST-08 · LPOST-14 Status unchanged by this materialize

## Nested tech (слой 2 · arch sibling/extend)

Sibling (shared with MHARD-15):
- [`05-repay-settled-amount-kind-roundtrip.md`](../../../architecture/17-ledger-postings-and-documents/05-repay-settled-amount-kind-roundtrip.md)

Extend:
- [`17/00-overview.md`](../../../architecture/17-ledger-postings-and-documents/00-overview.md) — siblings table
- [`17/01-target-store-and-seams.md`](../../../architecture/17-ledger-postings-and-documents/01-target-store-and-seams.md) — write/read `debt_event`
- [`17/04-runtime-packaging-verify-residual.md`](../../../architecture/17-ledger-postings-and-documents/04-runtime-packaging-verify-residual.md) — verify row

No second REQ. How amount and kind roundtrip is assembled stays in project focus dialogs.

## Nested T + Code Facts (слой 3 · в этой STORY)

| ID | Название | Кратко | Code Facts |
|----|----------|--------|------------|
| t01 | Write amount on repay event | Persist `repay-settled` пишет `debt_event.amount_raw` той же суммой, что `posting.debt_repay` | [`ledgerWriterFromJournalPayload.js`](../../../../packages/core/src/journals/ledgerWriterFromJournalPayload.js) L151–163 top-level `amount` без `amounts` · plan posting L724 `amounts.amount ?? amount` |
| t02 | Plan amount fallback | `debt_event.amount_raw` берёт `amounts.amount ?? amount`, как posting | [`ledgerJsonMigratePlan.js`](../../../../packages/core/src/journals/ledgerJsonMigratePlan.js) L724 · L739–742 · kind L680 |
| t03 | Read map `repay` → `repay-settled` | Mapper journal `repay-settled` для DDL kind `repay` | [`section4JournalRead.js`](../../../../packages/core/src/journals/section4JournalRead.js) L18 `repay` key · AC-L15-02 unit |
| t04 | Roundtrip unit | `listDebtPayloads` mock → `projectDebtRemainder`; нет `EDEBT_CORRUPT` | [`lpost15-repay-settled-amount-kind-roundtrip-soft.test.js`](../../../../tests/unit/lpost15-repay-settled-amount-kind-roundtrip-soft.test.js) AC-L15-03 mapper + store chain · P6 F-COV-01 |
| t05 | Migrate `amounts.amount` regression | Fixture с вложенным `amounts.amount` пишет сумму в событие и в проводку | L724 · L739–742 · AC-L15-04 |
| t06 | Arch honesty | 17/05 Soft≠Live; local backfill ≠ code fix | Nested tech sibling Present · write/read seam named |

## Dependencies
Hard: LPOST-02 · LPOST-04 Soft≠Live · LPOST-08 Present. Soft: MHARD-15 after this execute. Soft≠Live: roundtrip contract ≠ Live Pass / REQ-17 Accept.

## Validation Gate
- [x] AC above Soft≠Live after P3+P6 gap wave · gate [`story-acceptance-gate-STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip.md`](../../epics/EPIC-SCR-CAPY-LPOST/stories/STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip/story-acceptance-gate-STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip.md) PASS (unit)
- [x] No claim LPOST Pass / REQ-17 Accept / Live Pass
- [x] `projectDebtRemainder` fail-closed unchanged
- [x] Lone uncovered LPOST-02 orphan gate unchanged
- [x] **pkg-000213** active · P6 gap closed post-P4 audit · unit **≠** live postgres (F-INFO-01 honesty)

## Handoff
P3 execute `2026-12-21T10:48:58Z` · P4 PASS · P6 gap wave post-audit · **pkg-000213** · backlog/pipeline/gate SSOT synced · feeds MHARD-15 · tip no flip · **≠** lifecycle DONE · **≠** LPOST Pass
