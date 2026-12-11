# P4 Audit — STORY-SCR-CAPY-LPOST-12 (`payload-read-all-pages`)

- **Тип:** hard audit Soft≠Live · analysis.mdc claims-from-disk only · **code-first**
- **Дата:** 2026-12-11
- **UTC run:** 2026-12-11 (P4 VAL local)
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · no invent AC · **≠ mark story lifecycle DONE**)
- **Story (pipeline):** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-LPOST/stories/STORY-SCR-CAPY-LPOST-12-payload-read-all-pages/STORY-SCR-CAPY-LPOST-12-payload-read-all-pages.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-ledger-postings-and-documents/STORY-SCR-CAPY-LPOST-12-payload-read-all-pages.md`
- **AC:** AC-LPOST-12a–d · REQ-17 §7 · `03-migration-cli.md`
- **Pkg tip:** `pkg-000156-20261211-capy-lpost-12-payload-read-all-pages` (`capybara-active-package.current.yaml` **active**)
- **Gate (disk):** `…/story-acceptance-gate-STORY-SCR-CAPY-LPOST-12-payload-read-all-pages.md` — PASS Soft≠Live · `2026-12-11T13:32:18Z`
- **Run-summary:** `capybara/docs/tasks/run-reports/run-summary-20261211-1332-capy-lpost-12-payload-read-all-pages.md`
- Soft≠Live: Live `migrate-ledger-from-json` dry-run counts 80/26/352/1 ≠ invent Pass · REQ-17 Done ≠ invent

## Scope

`ledgerMigrateSources.js`: `loadLedgerPayloadEvents` — цикл по `PAYLOAD_TABLES`, PostgREST `.range` страницами `PAYLOAD_PAGE_SIZE` (1000), `.order('id')`, stop при `page.length < 1000`, `offset += 1000`. OOS: CLI `--dry-run`/`--apply`/`--drop-old` в верификации стори · operator numeric dry-run.

## Commands (VAL)

```bash
cd capybara && npm test -- --grep LPOST-12
# 2 passing @ P4 VAL

cd capybara && npm test -- --grep LPOST-03
# 8 passing @ P4 VAL
```

## Facts (code vs AC)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-LPOST-12a page 1000 + short stop | `ledgerMigrateSources.js` L64–88 · `PAYLOAD_PAGE_SIZE` L18–19 | Pass Soft≠Live · **F-COV-01** (grep не ловит `order id`) |
| AC-LPOST-12a `order` по `id` | L71 `.order('id', { ascending: true })` | Pass code · не покрыто mock-assert |
| AC-LPOST-12b три таблицы | `PAYLOAD_TABLES` L12–16 · loop L64 | Pass code · **F-COV-02** (multi-page grep только activity) |
| AC-LPOST-12c two-page + short | `lpost12-payload-read-all-pages-soft.test.js` L56–82 | Pass Soft≠Live **2** tests |
| AC-LPOST-12c short all tables 1 range | L71–82 `PAYLOAD_TABLES` each `rangeCalls === 1` | Pass Soft≠Live |
| AC-LPOST-12d no CLI in story verify | gate t04 · LPOST-12 tests без `migrate-ledger-from-json` | Pass Soft≠Live |
| LPOST-03 regress | **8** pass grep | Pass Soft≠Live |
| `loadLedgerMigrateSources` contract | L96–102 unchanged gate | Pass Soft≠Live |
| Pipeline §Verified pre-P3 single-select | STORY pipeline L24–27 vs post-P3 L64–88 | **F-DOC-01** Low |
| Backlog SSOT | backlog file Status Todo · AC `[ ]` · §Verified single-select L18–21 | **F-DOC-02** Low |
| Operator dry-run 80/26/352/1 | story t04 OOS · **not** re-run VAL | **F-INFO-01** Info residual |

**OPEN invent product code (Crit/High/Med) = 0**

**Verdict: PASS Soft≠Live**

**Product AC/DoD (gate on disk):** **yes** (`2026-12-11T13:32:18Z`) Soft≠Live · **VAL code-backed AC:** **yes** (pagination loop + **2** grep tests + LPOST-03 **8**).

**Story lifecycle DONE:** **not asserted** (await OP **P5/P8** Soft≠Live).

## Findings counts

Crit **0** · High **0** · Med **0** · Low **3** · Info **1**

### Gaps (product · Med+)

_None._

### Gaps (Low / doc / coverage)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-COV-01 | Low | Mock в LPOST-12 не фиксирует вызов `.order('id')` — AC-12a порядок только по чтению кода | Расширить mock stats / grep assert · OP P5 waive |
| F-COV-02 | Low | Двухстраничный grep только `activity_journal_entries`; debt/advance multi-page не в тесте | Optional per-table full-page mock · waive (короткий тест бьёт все 3 таблицы) |
| F-DOC-01 | Low | Pipeline §Verified описывает один `select` (pre-P3), при `[x]` AC и пагинации в Scope | SSOT sync pipeline §Verified (P6 doc / P8) |
| F-DOC-02 | Low | Backlog decision_ref: Meta Todo · AC unchecked · §Verified stale vs pipeline P3 | INDEX/backlog reconcile с pipeline |

### Regressions

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-INFO-01 | Info | CLI dry-run counts 80/26/352/1 вне AC-12d · operator residual | Live dry-run после deploy · ≠ P4 blocker |

## Task / gate alignment (disk)

| Artifact | P3 | P4 VAL |
|----------|----|--------|
| t01 pages-ordered-by-id | Done | **confirmed** · **F-COV-01** order assert |
| t02 all-three-tables | Done | **confirmed** code loop |
| t03 two-page-unit-test | Done | **confirmed** 2 pass · **F-COV-02** |
| t04 no-apply-in-story | Done | **confirmed** |
| t05 gate verification | Done PASS | **confirmed** |
| Gate | PASS disk | **confirmed** Soft≠Live |

## Bullrun

Обновлено: `capybara/docs/tasks/bullrun-launch-index.md` — шапка LPOST-12 · chronology P4 · таблица story/t01–t05.