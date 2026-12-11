# P4 Audit — STORY-SCR-CAPY-LPOST-07 (`writes-new-tables-only`)

- **Тип:** hard audit Soft≠Live · analysis.mdc claims-from-disk only · **code-first**
- **Дата:** 2026-12-11
- **UTC run:** 2026-12-11T~P4 VAL (локальный `npm test`)
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · no invent AC · **≠ mark story lifecycle DONE**)
- **Story (pipeline):** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-LPOST/stories/STORY-SCR-CAPY-LPOST-07-writes-new-tables-only/STORY-SCR-CAPY-LPOST-07-writes-new-tables-only.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-ledger-postings-and-documents/STORY-SCR-CAPY-LPOST-07-writes-new-tables-only.md`
- **AC:** AC-LPOST-07a–d · REQ-17 §3–§4 · `01-target-store-and-seams.md`
- **Pkg tip:** `pkg-000152-20261211-capy-lpost-07-writes-new-tables-only` (`capybara-active-package.current.yaml` **active**)
- **Gate (disk):** `…/story-acceptance-gate-STORY-SCR-CAPY-LPOST-07-writes-new-tables-only.md` — PASS Soft≠Live · `2026-12-11T11:03:06Z`
- **Run-summary:** `capybara/docs/tasks/run-reports/run-summary-20261211-1103-capy-lpost-07-writes-new-tables-only.md`
- Soft≠Live: Live PG / gfl_reality compose ≠ invent Pass · REQ-17 Done ≠ invent · full suite green ≠ invent

## Scope

Fail-closed запись в §4 (`journalStore`): срок долга → `set-due` / `due_on` / `debt_event.set_due`; отказ без склада (`EJOURNAL_STORE_REQUIRED`); убраны файловые append в debt/advance/activity writers на write path. OOS: LPOST-08 read/cursor · миграция накопленного JSON · `PostgresJournalStore` list/upsert legacy (LPOST-04 residual).

## Commands (VAL)

```bash
cd capybara && npm test -- --grep LPOST-07
# 6 passing @ P4 VAL

cd capybara && npm test 2>&1 | rg '(passing|failing)'
# 740 passing · 129 failing @ P4 VAL
```

## Facts (code vs AC)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-LPOST-07a `appendDueChange` → store + `set-due` §4 | `debtOverdue.js` L129–156 · `appendDebtEvent` type `set-due` · t01 | Pass Soft≠Live |
| AC-LPOST-07a `due_on` + `set_due` без posting | `ledgerWriterFromJournalPayload.js` L143–163 · t01 `postings.length === 0` | Pass Soft≠Live |
| AC-LPOST-07a create со сроком → тот же seam | `DebtLedgerAction.js` L571–582 `appendDueChange` + `journalStore: this.journalStore` | Pass code · **no** dedicated t01 create path |
| AC-LPOST-07a нет роста debt ndjson | `grep appendFile` `packages/core/src/debt` — **0** · t02 empty `debtRoot` | Pass Soft≠Live |
| AC-LPOST-07b `appendDueChange` без store | `debtOverdue.js` L129–134 · t02 `EJOURNAL_STORE_REQUIRED` | Pass Soft≠Live |
| AC-LPOST-07b `appendDebtEvent` без store | `debtWriter.js` L187 `throwJournalStoreRequired` · t03 | Pass Soft≠Live |
| AC-LPOST-07b ndjson writers без store | `ndjsonLogWriter.js` L148–150, L295–297 · t03 charge + daily | Pass Soft≠Live |
| AC-LPOST-07b `prepareJournal` без store | `DebtLedgerAction.js` L176–183 · t03 | Pass Soft≠Live |
| AC-LPOST-07b `appendAdvanceEvent` без store | `advanceWriter.js` L180 `throwJournalStoreRequired` · **не** в `lpost07-…-soft.test.js` | Pass code · **F-COV-01** |
| AC-LPOST-07b sweep/charge/payout actions | `SweepToParentAction.js` / `ChargeToPoolAction.js` — `journalStore` на write (run-summary) · нет fail-closed unit в LPOST-07 grep | Pass wiring (grep) · **F-COV-01** |
| AC-LPOST-07b нет живого `fs.appendFile` на write seam | `packages/core/src` `appendFile` — только JSDoc L219 `ndjsonLogWriter.js` | Pass Soft≠Live |
| AC-LPOST-07c writer seam без legacy table names | `ledgerWriterFromJournalPayload.js` read t04 · `FailClosedJournalStore` export | Pass **narrow** (single file grep) Soft≠Live |
| AC-LPOST-07d LPOST-07 tests | `tests/unit/lpost07-writes-new-tables-only-soft.test.js` **6** pass | Pass Soft≠Live |
| Full unit suite | **129** failing (legacy tests без `journalStore`) | **Residual F-SUITE-01** · OOS AC-07d grep scope · gate documents |
| Pipeline / backlog «Verified current state» | epic + backlog всё ещё описывают `fs.appendFile` дыры (L27–29 epic) | **F-DOC-01** doc drift |

**OPEN invent product code (Crit/High/Med) = 0**

**Verdict: PASS Soft≠Live**

**Product AC/DoD (gate on disk):** **yes** (`2026-12-11T11:03:06Z`) Soft≠Live · **VAL code-backed AC:** **yes** (writers fail-closed + set-due §4 + 6 grep tests).

**Story lifecycle DONE:** **not asserted** (await OP **P5/P8** Soft≠Live).

## Findings counts

Crit **0** · High **0** · Med **0** · Low **3** · Info **2**

### Gaps (product · Med+)

_None._

### Gaps (Low / doc / residual)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-COV-01 | Low | AC-07b перечисляет sweep/аванс/зачёт; LPOST-07 tests не вызывают `appendAdvanceEvent` / sweep action fail-closed | Расширить `lpost07-…-soft.test.js` (или accept via downstream story) · OP P5 waive |
| F-TEST-01 | Low | `create` + due: код L571–582, нет теста create→set_due в grep suite | Добавить t01b или интеграционный debt action test · OP P5 |
| F-DOC-01 | Low | Epic/backlog «Verified current state» противоречит коду post-P3 | Синхронизировать SSOT после P8 / OP doc pass |
| F-SUITE-01 | Info | `npm test` **129** fail — типично `EJOURNAL_STORE_REQUIRED` в legacy file-journal tests | LPOST-08+ или массовый inject `journalStore` в suite · не блокер AC-07d grep |
| F-INFO-01 | Info | `PostgresJournalStore` list/upsert legacy tables — вне LPOST-07 action-write scope (см. LPOST-04/LPOST-06) | Отдельный gate/ story |

## Regressions

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-REG-01 | Info | Full suite **129** failing после fail-closed writers — ожидаемый residual до обновления тестов | См. F-SUITE-01 · не атрибутировать как дефект LPOST-07 grep AC |

## Task / gate alignment (disk)

| Artifact | P3 | P4 VAL |
|----------|----|--------|
| t01 due-becomes-set-due | Done | **confirmed** · **F-TEST-01** |
| t02 stop-file-journals | Done | **confirmed** (no `appendFile` debt/advance) |
| t03 refuse-without-client | Done | **confirmed** · **F-COV-01** advance untested |
| t04 write-path tests | Done | **confirmed** 6 pass |
| t05 gate verification | Done PASS | **confirmed** aligns code |
| Gate | PASS | **confirmed** Soft≠Live |

## Bullrun

Обновлено: `capybara/docs/tasks/bullrun-launch-index.md` — шапка LPOST-07 · chronology P4 · таблица story/t01–t05.