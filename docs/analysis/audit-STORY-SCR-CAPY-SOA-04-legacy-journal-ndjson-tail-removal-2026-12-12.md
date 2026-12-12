# P4 Audit — STORY-SCR-CAPY-SOA-04 (`legacy-journal-ndjson-tail-removal`)

- **Тип:** hard audit Soft≠Live · analysis.mdc claims-from-disk only · **code-first**
- **Дата:** 2026-12-12
- **UTC run:** 2026-12-12T16:46:26Z (P4 VAL local)
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · no invent AC · **≠ mark story lifecycle DONE** · **≠ invent DROP** Live)
- **Story (pipeline):** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-SOA/stories/STORY-SCR-CAPY-SOA-04-legacy-journal-ndjson-tail-removal/STORY-SCR-CAPY-SOA-04-legacy-journal-ndjson-tail-removal.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-parent-soa-statement-wave/STORY-SCR-CAPY-SOA-04-legacy-journal-ndjson-tail-removal.md`
- **AC:** REQ-18 AC-S05 · AC-S08 · arch DP5/DP9
- **Pkg tip:** `pkg-000161-20261212-capy-soa-04-legacy-journal-ndjson-tail-removal` (`capybara/docs/tasks/capybara-active-package.current.yaml` **active**)
- **Gate (disk):** `…/story-acceptance-gate-STORY-SCR-CAPY-SOA-04-legacy-journal-ndjson-tail-removal.md` — PASS Soft≠Live · `2026-12-12T16:45:19Z`
- **Run-summary:** `capybara/docs/tasks/run-reports/run-summary-20261212-1645-capy-soa-04-legacy-journal-ndjson-tail-removal.md`
- Soft≠Live: Live Pass / REQ-18 Accept / story lifecycle DONE / re-DROP ≠ invent

## Scope

Runtime SoT strip: `archiveLegacyJournalTableNames.js` · `PostgresJournalStore.js` `RUNTIME_LEDGER_ENTITY_TABLES` L14–18 · NDJSON markers `ndjsonLogReader.js` / `ndjsonLogWriter.js` · `ledgerMigrateRunner.js` `ARCHIVE_LOGS_ROOT` · `docs/manuals/USER-MANUAL.md` L21–23. OOS: Live PG DROP deploy · MCP-07 Live Pass · delete historical SQL.

## Commands (VAL)

```bash
cd capybara && npm test -- --grep SOA-04
# 6 passing @ 2026-12-12T16:46:26Z

cd capybara && npm test -- --grep SOA-03
# 7 passing (SOA-03 regression)
```

## Facts (code vs AC)

| Claim | Evidence | Result |
|-------|----------|--------|
| Postgres runtime tables §4 not legacy names | `PostgresJournalStore.js` — no `activity_journal_entries` in source · `RUNTIME_LEDGER_ENTITY_TABLES` | Pass Soft≠Live |
| Legacy names archived | `archiveLegacyJournalTableNames.js` L8–12 | Pass Soft≠Live |
| NDJSON not write SoT without journalStore | `RUNTIME_LEDGER_WRITES_REQUIRE_JOURNAL_STORE` L302 · `appendTypedLedgerEntries` L296–298 throw · test L56–66 | Pass Soft≠Live |
| Runtime reads use journalStore not files | `readLastLogDate` / `actualByDayFromJournal` L67–69 · L145+ `throwJournalStoreRequired` | Pass Soft≠Live |
| Actions pass journalStore on writes | `ChargeToPoolAction.js` L407–412 `journalStore: this.journalStore` | Pass Soft≠Live |
| Archive migrate carve-out | `ARCHIVE_LOGS_ROOT` `ledgerMigrateRunner.js` L19 · `readExistingDayDates` comment L90 archive-only | Pass Soft≠Live |
| USER-MANUAL SoT honesty | `USER-MANUAL.md` L21–23 · test L74–80 | Pass Soft≠Live |
| **≠** re-DROP migration in P3 wave | no new DROP SQL in P3 run-summary; existing LPOST-06 RPC on disk only | Pass documented · ≠ invent Live DROP |
| Residual legacy strings non-Postgres | `MemoryJournalStore.js` · `journalEntryAttrs.js` · deprecated `JOURNAL_TABLES` export L409 | Pass postgres path · **F-COV-01** |
| Test scope honesty | «only archive module» (test L43) vs `journalEntryAttrs` / `MemoryJournalStore` | **F-COV-02** Low |
| `readExistingDayDates` file read | exported · used in unit test; not runtime reconcile path | **F-COV-03** Low (archive API surface) |
| Backlog SSOT | backlog Todo · unchecked AC · §Verified pre-P3 | **F-DOC-01** Low |
| Pipeline §Verified / deepen | L32–36 LEGACY in Postgres · L18 «wire Absent» vs P3 Present | **F-DOC-02** Low |
| Full `npm test` suite | not run VAL P4 | **F-INFO-01** Info |
| SOA-03 regression | 7 grep pass | No regression |

**OPEN invent product code (Crit/High/Med) = 0**

**Verdict: PASS Soft≠Live**

**Product AC/DoD (gate on disk):** **yes** (`2026-12-12T16:45:19Z`) Soft≠Live · **VAL code-backed AC:** **yes** (markers + fail-closed + manual + **6** grep tests).

**REQ-18 Accept / story lifecycle DONE / Live DROP:** **not asserted** (await OP **P5/P8** Soft≠Live).

## Findings counts

Crit **0** · High **0** · Med **0** · Low **5** · Info **1**

### Gaps (product · Med+)

_None._

### Gaps (Low / doc / coverage)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-COV-01 | Low | Legacy table **strings** остаются в `MemoryJournalStore.js`, `journalEntryAttrs.js`, backfill runners; runtime Postgres path — §4 | Документировать carve-out mock/migrate vs runtime или сузить в follow-up; OP P5 waive как DP9 residual |
| F-COV-02 | Low | Тест «live only in archive module» (L43) не покрывает `journalEntryAttrs` / `MemoryJournalStore` | Расширить assert/grep или уточнить claim в тесте/SSOT |
| F-COV-03 | Low | `readExistingDayDates` всё ещё читает `*.ndjson` (archive API); не на hot reconcile path | Пометить export archive-only в SSOT или gate migrate-only callers; OP P5 waive |
| F-DOC-01 | Low | Backlog decision_ref: Todo · unchecked AC · §Verified stale | backlog/INDEX reconcile с pipeline P3/P4 |
| F-DOC-02 | Low | Pipeline §Verified/deepen частично stale (LEGACY wording · wire Absent) | SSOT sync pipeline Meta/§Verified post-P3 |

### Regressions / residual

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-INFO-01 | Info | Full-suite не в scope SOA-04 grep · operator residual | CI / full `npm test` · ≠ P4 blocker |

## Task / gate alignment (disk)

| Artifact | P3 | P4 VAL |
|----------|----|--------|
| t01 retire-legacy-journal-table-runtime-paths | Done | **confirmed** `archiveLegacyJournalTableNames` + `RUNTIME_LEDGER_ENTITY_TABLES` |
| t02 ndjson-not-runtime-sot | Done | **confirmed** fail-closed writes/reads · **F-COV-03** |
| t03 archive-migrate-ndjson-carve-out | Done | **confirmed** `ARCHIVE_LOGS_ROOT` |
| t04 user-manual-sot-honesty | Done | **confirmed** USER-MANUAL |
| t05 soft-grep-unit-ac-s05-gates | Done | **confirmed** **6** pass · **F-COV-01/02** |
| t06 story-acceptance-verification | Done PASS | **confirmed** gate aligns VAL |
| Gate | PASS disk | **confirmed** Soft≠Live |

## Bullrun

Обновлено: `capybara/docs/tasks/bullrun-launch-index.md` — шапка SOA-04 · chronology P4 · таблица story/t01–t06.