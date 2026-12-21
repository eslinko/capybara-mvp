# STORY-SCR-CAPY-LPOST-15 — repay-settled amount and kind roundtrip

## Meta
- **Key:** `STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip`
- **source:** `backlog-stories/capybara-ledger-postings-and-documents/STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-ledger-postings-and-documents/STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip.md`
- **Epic:** `EPIC-SCR-CAPY-LPOST` (REUSE)
- **Status:** 🟢 Product Done Soft≠Live · P6 gap closed `2026-12-21T10:56:30Z` · gate **PASS** (unit) · **7** LPOST-15 grep · OPEN TASKED **0** · **pkg-000213** · **≠** lifecycle DONE · **≠** LPOST Pass · **≠** REQ-17 Accept · **≠** Live Pass
- **P4 audit:** [`capybara-lpost-15-repay-settled-amount-kind-roundtrip-p4-audit.md`](../../../../../analysis/capybara-lpost-15-repay-settled-amount-kind-roundtrip-p4-audit.md)
- **Parent REQ:** [`../../../../../requirements/17-ledger-postings-and-documents.md`](../../../../../requirements/17-ledger-postings-and-documents.md) §7.2 (`repay-settled` → kind `repay`, сумма события) · remainder [`../../../../../requirements/01-child-debt-accounting.md`](../../../../../requirements/01-child-debt-accounting.md) · **no new REQ** (story-wave)
- **Architecture (Nested tech):** [`../../../../../architecture/17-ledger-postings-and-documents/05-repay-settled-amount-kind-roundtrip.md`](../../../../../architecture/17-ledger-postings-and-documents/05-repay-settled-amount-kind-roundtrip.md) · [`../../../../../architecture/17-ledger-postings-and-documents/00-overview.md`](../../../../../architecture/17-ledger-postings-and-documents/00-overview.md) · [`../../../../../architecture/17-ledger-postings-and-documents/01-target-store-and-seams.md`](../../../../../architecture/17-ledger-postings-and-documents/01-target-store-and-seams.md) · [`../../../../../architecture/17-ledger-postings-and-documents/04-runtime-packaging-verify-residual.md`](../../../../../architecture/17-ledger-postings-and-documents/04-runtime-packaging-verify-residual.md)
- **Related:** LPOST-02 mapper · LPOST-04 writers · LPOST-08 reads · MHARD-15 local mock revalidate
- **Depends:** LPOST-02 Done · LPOST-04 Done Soft≠Live · LPOST-08 Present Soft≠Live
- **Blocks:** MHARD-15 local mock debt summary after seam
- **Execution skill:** `javascript-pro`
- **Package:** `pkg-000213-20261221-capy-lpost-15-repay-settled-amount-kind-roundtrip`
- **Scaffolded:** `2026-12-21T10:45:08Z`
- **Fence:** tip no flip LPOST-02 · LPOST-04 · LPOST-08 · LPOST-14 · Soft≠Live · `projectDebtRemainder` fail-closed not weakened

## Problem (verified)
Запись `repay-settled` и обратное чтение `debt_event.kind=repay` — один контракт roundtrip. Writer кладёт сумму в верхний `amount` без вложенного `amounts`. План переноса берёт сумму проводки из `amounts.amount ?? amount`, а `debt_event.amount_raw` пишет только из `amounts.amount`. Обратный mapper знает ключ `repay_settled` и не знает DDL kind `repay`; fallback отдаёт type `repay`. `projectDebtRemainder` принимает только `repay-settled` и integer string. LPOST-04 unit проверяет проводку `debt_repay`, не `amount_raw` и не обратный mapper. DEBT-10 не заводится: fail-closed проекция верная.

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
- [`ledgerWriterFromJournalPayload.js`](../../../../../../packages/core/src/journals/ledgerWriterFromJournalPayload.js) L151–163: `repay-settled` migrateJson кладёт `amount: payload.amounts?.amount ?? payload.amount_raw` без `amounts` · **Present**
- [`ledgerJsonMigratePlan.js`](../../../../../../packages/core/src/journals/ledgerJsonMigratePlan.js) L680: `'repay-settled': 'repay'` · L724 posting amount `json.amounts?.amount ?? json.amount` · L739–742: `amountPart` same fallback (P3) · **Present**
- [`section4JournalRead.js`](../../../../../../packages/core/src/journals/section4JournalRead.js) L5–19: `DEBT_TYPE_BY_KIND` · L18 `repay: 'repay-settled'` (P3) · L68 fallback для прочих kinds · L86–91: `amounts.amount` из `amount_raw` · **Present**
- [`PostgresJournalStore.js`](../../../../../../packages/core/src/journals/PostgresJournalStore.js) L298–300 · L326–341: `listDebtPayloads` → `debtEventRowToJournalPayload` · **Present**
- [`debtProjection.js`](../../../../../../packages/core/src/debt/debtProjection.js) L37–40: amount must be integer string · L91–103: только `repay-settled`; иначе `unknown debt event type` · **Present** fail-closed
- DDL kind `repay`: [`20261210161530_lpost01_empty_ledger_tables.sql`](../../../../../../supabase/migrations/20261210161530_lpost01_empty_ledger_tables.sql) L99–109 · repay requires `posting_id` L124 · **Present**
- Statement [`v_statement_debt`](../../../../../../supabase/migrations/20261211203000_drop_v_child_ledger_columns.sql) L88–109: `event_amount_raw` = `debt_event.amount_raw`; kind `repay` минус эта сумма · **Present**
- LPOST-04 unit [`lpost04-writers-soft.test.js`](../../../../../../tests/unit/lpost04-writers-soft.test.js) L166–191: проверяет posting `debt_repay`, не `amount_raw` и не обратный mapper · **Present**
- Lone uncovered LPOST-02 orphan gate [`ledgerJsonMigratePlan.js`](../../../../../../packages/core/src/journals/ledgerJsonMigratePlan.js) L851–870 · **Present** · не ослаблять

## Acceptance Criteria
- [x] AC-L15-01: после persist `repay-settled` у новой строки `kind=repay` заполнен `amount_raw`, `posting_id` есть
- [x] AC-L15-02: `debtEventRowToJournalPayload({kind:'repay', amount_raw})` даёт `type:'repay-settled'` и `amounts.amount`
- [x] AC-L15-03: roundtrip remainder уменьшается на сумму погашения; нет `EDEBT_CORRUPT`
- [x] AC-L15-04: migrate fixture с вложенным `amounts.amount` по-прежнему пишет сумму в событие и в проводку
- [x] AC-L15-05: lone uncovered LPOST-02 orphan gate не ослаблять
- [x] tip no flip: LPOST-02 · LPOST-04 · LPOST-08 · LPOST-14 Status unchanged by this materialize

## Nested tech (слой 2 · arch sibling/extend)

Sibling (shared with MHARD-15):
- [`05-repay-settled-amount-kind-roundtrip.md`](../../../../../architecture/17-ledger-postings-and-documents/05-repay-settled-amount-kind-roundtrip.md)

Extend:
- [`17/00-overview.md`](../../../../../architecture/17-ledger-postings-and-documents/00-overview.md) — siblings table
- [`17/01-target-store-and-seams.md`](../../../../../architecture/17-ledger-postings-and-documents/01-target-store-and-seams.md) — write/read `debt_event`
- [`17/04-runtime-packaging-verify-residual.md`](../../../../../architecture/17-ledger-postings-and-documents/04-runtime-packaging-verify-residual.md) — verify row

No second REQ. How amount and kind roundtrip is assembled stays in project focus dialogs.

## Technical subtasks (pipeline)

| ID | Path | Status |
|----|------|--------|
| t01 | task-scr-capybara-t01-write-amount-on-repay-event | 🟢 P3 CLOSED · P4 **confirmed** |
| t02 | task-scr-capybara-t02-plan-amount-fallback | 🟢 P3 CLOSED · P4 **confirmed** |
| t03 | task-scr-capybara-t03-read-map-repay-to-repay-settled | 🟢 P3 CLOSED · P4 **confirmed** |
| t04 | task-scr-capybara-t04-roundtrip-unit | 🟢 P3 CLOSED · P4 **confirmed** |
| t05 | task-scr-capybara-t05-migrate-amounts-amount-regression | 🟢 P3 CLOSED · P4 **confirmed** |
| t06 | task-scr-capybara-t06-arch-honesty | 🟢 P3 CLOSED · P4 **confirmed** |
| t07 | task-scr-capybara-t07-story-acceptance-verification | 🟢 P3 CLOSED · P4 **confirmed** |
| t08 | task-scr-capybara-t08-backlog-pipeline-gate-ssot-sync | 🟢 P6 CLOSED `2026-12-21T10:56:30Z` · F-DOC-01/02/03 · F-INFO-02 |
| t09 | task-scr-capybara-t09-audit-f-cov-01-list-debt-payloads-roundtrip | 🟢 P6 CLOSED `2026-12-21T10:56:30Z` · F-COV-01 |

## Dependencies
Hard: LPOST-02 · LPOST-04 Soft≠Live · LPOST-08 Present. Soft: MHARD-15 after this execute. Soft≠Live: roundtrip contract ≠ Live Pass / REQ-17 Accept.

## Validation Gate
- [x] AC above Soft≠Live after P3+P6 (P4 VAL · **7** unit tests · F-COV-01 `listDebtPayloads`)
- [x] No claim LPOST Pass / REQ-17 Accept / Live Pass
- [x] `projectDebtRemainder` fail-closed unchanged (`debtProjection.js` L37–40 · L98–103)
- [x] Lone uncovered LPOST-02 orphan gate unchanged (`ledgerJsonMigratePlan.js` L871–872)
- [x] Product present P3 · **pkg-000213** active · P4 audit PASS · **≠** lifecycle DONE