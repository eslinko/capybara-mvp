# P4 Audit — STORY-SCR-CAPY-LPOST-08 (`reads-new-tables-only`)

- **Тип:** hard audit Soft≠Live · analysis.mdc claims-from-disk only · **code-first**
- **Дата:** 2026-12-11
- **UTC run:** 2026-12-11 (P4 VAL local)
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · no invent AC · **≠ mark story lifecycle DONE**)
- **Story (pipeline):** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-LPOST/stories/STORY-SCR-CAPY-LPOST-08-reads-new-tables-only/STORY-SCR-CAPY-LPOST-08-reads-new-tables-only.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-ledger-postings-and-documents/STORY-SCR-CAPY-LPOST-08-reads-new-tables-only.md`
- **AC:** AC-LPOST-08a–d · REQ-17 §2, §4 · `01-target-store-and-seams.md`
- **Pkg tip:** `pkg-000153-20261211-capy-lpost-08-reads-new-tables-only` (`capybara-active-package.current.yaml` **active**)
- **Gate (disk):** `…/story-acceptance-gate-STORY-SCR-CAPY-LPOST-08-reads-new-tables-only.md` — PASS Soft≠Live · `2026-12-11`
- **Run-summary:** `capybara/docs/tasks/run-reports/run-summary-20261211-1113-capy-lpost-08-reads-new-tables-only.md` (`2026-12-11T11:13:26Z`)
- Soft≠Live: Live PG read/DROP ≠ invent Pass · REQ-17 Done ≠ invent · full suite green ≠ invent

## Scope

§4 read seams: `allowance_line` cursor/reconcile · `debt`/`debt_event`/`advance` lists · снятие legacy write с `PostgresJournalStore` для `collectLegacyJournalStoreWriteHits`. OOS: LPOST-07 write · `remigrateNormalizedRunner` · Live `DROP` · `MemoryJournalStore` archive paths.

## Commands (VAL)

```bash
cd capybara && npm test -- --grep LPOST-08
# 3 passing @ P4 VAL

cd capybara && npm test 2>&1 | rg '(passing|failing)'
# 730 passing · 145 failing @ P4 VAL (was 129 fail post-LPOST-07 P7)
```

## Facts (code vs AC)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-LPOST-08a `readLastLogDate` / `actualByDayFromJournal` → `allowance_line` | `ndjsonLogReader.js` L53–73, L115–147 · `PostgresJournalStore.listAllowanceLines` L238–247 · t01 | Pass Soft≠Live |
| AC-LPOST-08a no file for cursor/reconcile | `void logDir` · fail-closed без store L59–62, L133–136 · t01 rejects `journalStore: null` | Pass Soft≠Live |
| AC-LPOST-08a `listActivityPayloads` removed from cursor path | still **fallback** `listAllowanceLines ?? listActivityPayloads` L57–58, L131–132 | Pass narrow · **F-FALLBACK-01** Low |
| AC-LPOST-08a `readExistingDayDates` | `ndjsonLogReader.js` L81–104 `fs.readFile` ndjson | **Out of AC-08a title** · **F-INFO-02** Info (writer dedup helper) |
| AC-LPOST-08b `DebtLedgerAction.eventsFor` store-only | L265–280 `listDebtPayloads` · `EJOURNAL_STORE_REQUIRED` | Pass Soft≠Live |
| AC-LPOST-08b `AdvanceLedgerAction.eventsFor` store-only | L186–197 `listAdvancePayloads` · fail-closed | Pass Soft≠Live |
| AC-LPOST-08b `PostgresJournalStore` debt/advance §4 | `_listDebtEventsFromSection4` L282–297 · `_listAdvanceFromSection4` L265–279 · t02 | Pass Soft≠Live |
| AC-LPOST-08b `checkNewDebt` §4 | with `journalStore` L86–95 · `DebtLedgerAction.create` passes store L529 | Pass **on action path** |
| AC-LPOST-08b `checkNewDebt` **without** store | L96–103 `readDebtEvents(filePath)` | **Gap** · backlog t02 «readDebtEvents уходит» · **F-08b-01** |
| AC-LPOST-08b `checkNewAdvance` | `advanceAvailability.js` L78–84 **always** `readAdvanceEvents(filePath)` · `AdvanceLedgerAction` L427–436 **no** `journalStore` | **Gap** · **F-08b-02** |
| AC-LPOST-08b fail-closed read policy | backlog §Technical «Нет склада — чтение закрывается отказом» | **Partial** (availability still file) |
| AC-LPOST-08c legacy writes removed `PostgresJournalStore` | grep no `upsertNormalized(` / `updateNormalizedColumns` / `async _append` · t03 | Pass Soft≠Live |
| AC-LPOST-08c list `.from` legacy journals | no `.from('activity_journal_entries'|'debt_journal_entries'|'advance_journal_entries')` in store L310–312 §4 only | Pass Soft≠Live |
| AC-LPOST-08c `LEGACY_JOURNAL_TABLES` export | L10–14, L403 `JOURNAL_TABLES` — names remain in module, not read SQL | **F-INFO-01** Info |
| AC-LPOST-08c `listActivityPayloads` alias | L258–262 → `listAllowanceLines` | Pass compat · not legacy SQL |
| AC-LPOST-08d `collectLegacyJournalStoreWriteHits` `[]` | `ledgerMigrateDropOld.js` L80–84 early exit (no `const TABLES =`) · t03 | Pass Soft≠Live |
| AC-LPOST-08d grep tests | `lpost08-reads-new-tables-only-soft.test.js` **3** pass | Pass Soft≠Live |
| Gate vs VAL | gate PASS disk | Partial vs **F-08b-*** |

**OPEN invent product code (Crit/High/Med) = 1** (theme: availability file read)

**Verdict: FAIL Soft≠Live**

**Product AC/DoD (gate on disk):** **yes** (`2026-12-11`) Soft≠Live · **VAL code-backed AC:** **partial** — §4 store lists + cursor/reconcile + drop-old gate OK; **availability** (`checkNewDebt` without store · `checkNewAdvance`) ещё читает файлы.

**Story lifecycle DONE:** **not asserted** (await OP **P5/P8** Soft≠Live).

## Findings counts

Crit **0** · High **0** · Med **1** · Low **2** · Info **3**

### Gaps (product · Med+)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-08b-01 | **Med** | `checkNewDebt` без `journalStore` вызывает `readDebtEvents` (файл) · `checkNewAdvance` всегда `readAdvanceEvents` — против backlog t02 / fail-closed read | P5: TASKED t02 follow-up или waive с explicit scope · `journalStore` + refuse без store · grep/tests |

### Gaps (Low / residual)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-FALLBACK-01 | Low | `ndjsonLogReader` fallback на `listActivityPayloads` | Убрать fallback или document+waiver |
| F-COV-01 | Low | Нет grep-тестов `eventsFor` / `checkNewDebt` fail-closed без store | Расширить `lpost08-…-soft.test.js` |
| F-DOC-01 | Low | Backlog §Verified current state vs post-P3 код (stale в meta subtasks Todo) | SSOT sync OP/P8 |

### Regressions

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-REG-01 | **Med** | Full suite **145** failing (+**16** vs LPOST-07 P7 **129**); failures include `readLastLogDate` без `journalStore` (`charge-to-pool.test.js`, `daily-payments.test.js`, …) | LPOST-10 / inject store in legacy tests · document residual in gate |
| F-INFO-02 | Info | `readExistingDayDates` still ndjson | Waive OOS writer dedup или follow LPOST-10 |
| F-INFO-03 | Info | `DebtLedgerAction.js` imports `readDebtEvents` unused L7 | Cleanup Low |

## Task / gate alignment (disk)

| Artifact | P3 | P4 VAL |
|----------|----|--------|
| t01 cursor-from-allowance-line | Done | **confirmed** · F-FALLBACK-01 |
| t02 debt-and-advance-from-tables | Done | **partial** · **F-08b-01** availability |
| t03 drop-old-names-from-store | Done | **confirmed** |
| t04 read-path tests | Done | **confirmed** 3 pass · **F-COV-01** |
| t05 gate verification | Done PASS disk | **partial** vs VAL **F-08b-01** |
| Gate | PASS disk | **partial** VAL |

## Bullrun

Обновлено: `capybara/docs/tasks/bullrun-launch-index.md` — шапка LPOST-08 · chronology P4 · таблица story/t01–t05.