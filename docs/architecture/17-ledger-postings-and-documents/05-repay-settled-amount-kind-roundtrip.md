# 05 — repay-settled amount and kind roundtrip

**UTC:** `2026-12-21T10:38:51Z` · slug `17-ledger-postings-and-documents` · Soft≠Live  
**Package:** [`00-overview.md`](./00-overview.md)  
**Follow-on of:** LPOST-04 writers · LPOST-08 reads · LPOST-14 persist plan  
**Stories (backlog, name≠create pipeline):** LPOST-15 · MHARD-15 · [`../../tasks/backlog-stories/capybara-ledger-postings-and-documents/INDEX.md`](../../tasks/backlog-stories/capybara-ledger-postings-and-documents/INDEX.md) · [`../../tasks/backlog-stories/capybara-mcp-live-hardening/INDEX.md`](../../tasks/backlog-stories/capybara-mcp-live-hardening/INDEX.md)  
**MHARD verify:** [`../15-mcp-live-hardening/04-runtime-image-host-e2e-orphan-disposition.md`](../15-mcp-live-hardening/04-runtime-image-host-e2e-orphan-disposition.md)

Nested tech for the repay-settled roundtrip wave. Requirements live in STORY Scope/AC, not a second REQ.

## Seams

Запись суммы, чтение kind `repay` и уже лежащие mock-строки — три поверхности. Код roundtrip и local backfill не равны друг другу.

```mermaid
flowchart LR
  repaySettled["journal repay-settled"]
  writer["LPOST writer"]
  debtEvent["debt_event kind repay plus amount_raw"]
  mapper["read mapper repay to repay-settled"]
  projection["projectDebtRemainder"]
  matrix["MHARD local mock matrix"]
  repaySettled --> writer --> debtEvent --> mapper --> projection
  projection --> matrix
```

| Поверхность | Что доказывает | Что не доказывает |
|-------------|----------------|-------------------|
| Writer [`ledgerWriterFromJournalPayload.js`](../../../packages/core/src/journals/ledgerWriterFromJournalPayload.js) L151–163 | Persist `repay-settled` кормит план суммой | Что `debt_event.amount_raw` записан |
| Plan [`ledgerJsonMigratePlan.js`](../../../packages/core/src/journals/ledgerJsonMigratePlan.js) L680 · L724 · L739–740 | REQ-17 §7.2 type→kind `repay`; проводка и `amount_raw` берут `amounts.amount ?? amount` (LPOST-15 P3 unit) | Live postgres SoT · prod contour |
| Mapper [`section4JournalRead.js`](../../../packages/core/src/journals/section4JournalRead.js) L5–18 | `DEBT_TYPE_BY_KIND.repay` → `repay-settled` (LPOST-15 P3) | Local mock backfill only |
| Remainder [`debtProjection.js`](../../../packages/core/src/debt/debtProjection.js) L91–103 | Fail-closed: integer string и type `repay-settled` | Ослабление `EDEBT_CORRUPT` не входит в шов |
| Statement [`v_statement_debt`](../../../supabase/migrations/20261211203000_drop_v_child_ledger_columns.sql) L88–109 | Выписка читает `debt_event.amount_raw` | Mapper journal type |
| Local mock backfill | Заполняет уже лежащие NULL из связанной проводки | Code fix записи/чтения |

## REQ-17 type → kind

REQ-17 §7.2: journal `repay-settled` → `debt_event.kind` `repay`, проводка `debt_repay`, сумма события. DDL kind list: [`20261210161530_lpost01_empty_ledger_tables.sql`](../../../supabase/migrations/20261210161530_lpost01_empty_ledger_tables.sql) L99–109. Plan map L680 already writes kind `repay`. Reverse map must emit journal type `repay-settled`.

## Write fallback

Runtime writer L151–163 puts top-level `amount` and no nested `amounts`. Posting amount L724 already uses `amounts.amount ?? amount`. Event amount L739–740 currently uses only `amounts.amount`. After the seam, `debt_event.amount_raw` uses the same fallback as the posting. Files migrate fixtures with nested `amounts.amount` keep writing both the event and the posting.

## Read map

`listDebtPayloads` ([`PostgresJournalStore.js`](../../../packages/core/src/journals/PostgresJournalStore.js) L298–300 · L326–341) calls `debtEventRowToJournalPayload`. Amount fields already come from `amount_raw` (mapper L85–90) when the column is filled. Type must be `repay-settled` for kind `repay`. `repay_settled` is not a DDL kind; keeping that map key does not cover `repay`.

## Remainder and statement

REQ-01 remainder subtracts confirmed repay. `projectDebtRemainder` adds `repay-settled` amounts into `settled`. Statement view subtracts kind `repay` using `debt_event.amount_raw`. Both read the event amount. Neither is the write/read mapper fix.

## Local backfill ≠ code fix

MHARD-15 may fill local mock `55322` `kind=repay` rows that still have `amount_raw NULL` from the linked `posting.amount_raw`. That does not repair the writer or the mapper. A later persist without the write fallback writes NULL again. A filled amount with mapper type `repay` still fails remainder as unknown type.

Materialize read `2026-12-21T10:38:51Z`: two mock repay rows already have `amount_raw=100000000`. Mapper still emits type `repay`. MHARD-15 records no-op if no NULL repay remains, then revalidates after LPOST-15.

## Honesty

| Green / Present | ≠ |
|-----------------|---|
| LPOST-04 unit posting `debt_repay` | `amount_raw` written · mapper roundtrip |
| Filled mock `amount_raw` | type `repay-settled` on read |
| Fail-closed `EDEBT_CORRUPT` | bug in `debtProjection` |
| Local mock backfill / no-op | code seam closed |
| Local mock matrix after execute | Live `gfl_reality` Pass · REQ-15 Accept · MHARD-12 product Pass |

## Explicit not in this doc

NEW REQ · epic pipeline trees · product code in materialize · SQL backfill in materialize · weaken `EDEBT_CORRUPT` · restore local DB · prod / Railway mutate · MHARD-12/13 Status flip · invent Live Pass
