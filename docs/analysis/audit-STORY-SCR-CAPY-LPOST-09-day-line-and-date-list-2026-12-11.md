# P4 Audit — STORY-SCR-CAPY-LPOST-09 (`day-line-and-date-list`)

- **Тип:** hard audit Soft≠Live · analysis.mdc claims-from-disk only · **code-first**
- **Дата:** 2026-12-11
- **UTC run:** 2026-12-11 (P4 VAL local)
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · no invent AC · **≠ mark story lifecycle DONE**)
- **Story (pipeline):** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-LPOST/stories/STORY-SCR-CAPY-LPOST-09-day-line-and-date-list/STORY-SCR-CAPY-LPOST-09-day-line-and-date-list.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-ledger-postings-and-documents/STORY-SCR-CAPY-LPOST-09-day-line-and-date-list.md`
- **AC:** AC-LPOST-09a–d · REQ-17 §7.1 · `03-migration-cli.md`
- **Pkg tip:** `pkg-000154-20261211-capy-lpost-09-day-line-and-date-list` (`capybara-active-package.current.yaml` **active**)
- **Gate (disk):** `…/story-acceptance-gate-STORY-SCR-CAPY-LPOST-09-day-line-and-date-list.md` — PASS Soft≠Live · `2026-12-11`
- **Run-summary:** `capybara/docs/tasks/run-reports/run-summary-20261211-1121-capy-lpost-09-day-line-and-date-list.md` (`2026-12-11T11:21:57Z`)
- Soft≠Live: Live migrate apply / DB write ≠ invent Pass · REQ-17 Done ≠ invent · ndjson rewrite ≠ claimed

## Scope

`buildLedgerMigratePlan` в `ledgerJsonMigratePlan.js`: день без времени внутри `payment.days`; `payment.days` как YYYY-MM-DD; сохранение LPOST-02 stops; без правки `*.ndjson`. OOS: CLI `--apply` · `--drop-old` · payload-column read · archive import.

## Commands (VAL)

```bash
cd capybara && npm test -- --grep LPOST-09
# 4 passing @ P4 VAL

cd capybara && npm test -- --grep LPOST-02
# 13 passing @ P4 VAL

cd capybara && npm test 2>&1 | rg '(passing|failing)'
# 732 passing · 149 failing @ P4 VAL (LPOST-10 residual · OOS)
```

## Facts (code vs AC)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-LPOST-09a day in `payment.days` skips per-day time | `ledgerJsonMigratePlan.js` L427–432 `continue` when covered · payment uses `resolveRecordedAt` L435 · t01 happy | Pass Soft≠Live |
| AC-LPOST-09a `created_at` / `posted_at` from payment ts chain | `resolveRecordedAt` L116–122 · allowances L539 · posting L525 · t01 `TS` not `payment.date` | Pass Soft≠Live |
| AC-LPOST-09b date-string `days` join `day` rows | `paymentDayYmd` L288–297 · `dayRowIndex` L304–313 · payment L476–482 | Pass Soft≠Live |
| AC-LPOST-09b `expected_raw` / `actual_raw` from day | `allowanceLines` L505–510 · no `owed` field on lines | Pass Soft≠Live |
| AC-LPOST-09b fail missing day / sum mismatch | L478–479 · L512–513 · t04 tests 2–3 | Pass Soft≠Live |
| AC-LPOST-09b mixed `expected` in one payment | L487–501 `mixed expected in one payment` | Pass code · **F-COV-01** (no grep test) |
| AC-LPOST-09c orphan day positive debt stop | L821–823 · t04 test 1 | Pass Soft≠Live |
| AC-LPOST-09c zero-debt orphan allowance midnight | L847–855 `created_at: ${periodTo}T00:00:00.000Z` · no posting | Pass code · **F-COV-02** (LPOST-02 grep covers) |
| AC-LPOST-09c LPOST-02 monetary stops | `resolveRecordedAt` on non-day L435 · `resolveLedgerEventMode` L110–112 · LPOST-02 **13** pass | Pass regress Soft≠Live |
| AC-LPOST-09c ndjson unchanged | mapper-only · no fs writes in module | Pass Soft≠Live |
| AC-LPOST-09d unit tests | `lpost09-day-line-and-date-list-soft.test.js` **4** pass | Pass Soft≠Live |
| Epic §Verified pre-P3 drift | pipeline L24–34 still описывает старые падения | **F-DOC-01** Low |
| Full unit suite | **149** failing | **F-INFO-01** Info · LPOST-10 residual |

**OPEN invent product code (Crit/High/Med) = 0**

**Verdict: PASS Soft≠Live**

**Product AC/DoD (gate on disk):** **yes** (`2026-12-11`) Soft≠Live · **VAL code-backed AC:** **yes** (mapper + **4** grep tests + LPOST-02 regression).

**Story lifecycle DONE:** **not asserted** (await OP **P5/P8** Soft≠Live).

## Findings counts

Crit **0** · High **0** · Med **0** · Low **2** · Info **1**

### Gaps (product · Med+)

_None._

### Gaps (Low / doc / coverage)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-COV-01 | Low | `mixed expected in one payment` stop не в `grep LPOST-09` | Добавить t04b или OP P5 waive |
| F-DOC-01 | Low | pipeline §Verified current state vs post-P3 код (AC `[x]` но текст «скрипт падает») | SSOT sync t08-style / P8 doc |
| F-COV-02 | Low | zero-debt orphan midnight только в LPOST-02 grep, не LPOST-09 | Accept LPOST-02 regression или extend grep |

### Regressions

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-INFO-01 | Info | Full suite **149** fail — pre-existing LPOST-08/10 residual · не атрибут LPOST-09 grep | LPOST-10 · документировать |

## Task / gate alignment (disk)

| Artifact | P3 | P4 VAL |
|----------|----|--------|
| t01 day-time-from-payment | Done | **confirmed** |
| t02 days-are-date-strings | Done | **confirmed** |
| t03 real-stops-stay | Done | **confirmed** (LPOST-02 regress) |
| t04 mapper-shape-tests | Done | **confirmed** 4 pass · **F-COV-01** |
| t05 gate verification | Done PASS | **confirmed** aligns code |
| Gate | PASS disk | **confirmed** Soft≠Live |

## Bullrun

Обновлено: `capybara/docs/tasks/bullrun-launch-index.md` — шапка LPOST-09 · chronology P4 · таблица story/t01–t05.