# P4 Audit — STORY-SCR-CAPY-LPOST-13 (`files-only-migrate-plan`)

- **Тип:** hard audit Soft≠Live · analysis.mdc claims-from-disk only · **code-first**
- **Дата:** 2026-12-11
- **UTC run:** 2026-12-11 (P4 VAL local)
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · no invent AC · **≠ mark story lifecycle DONE**)
- **Story (pipeline):** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-LPOST/stories/STORY-SCR-CAPY-LPOST-13-files-only-migrate-plan/STORY-SCR-CAPY-LPOST-13-files-only-migrate-plan.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-ledger-postings-and-documents/STORY-SCR-CAPY-LPOST-13-files-only-migrate-plan.md`
- **AC:** AC-LPOST-13a–d · REQ-17 §7 · `03-migration-cli.md`
- **Pkg tip:** `pkg-000157-20261211-capy-lpost-13-files-only-migrate-plan` (`capybara-active-package.current.yaml` **active**)
- **Gate (disk):** `…/story-acceptance-gate-STORY-SCR-CAPY-LPOST-13-files-only-migrate-plan.md` — PASS Soft≠Live · `2026-12-11T13:41:47Z`
- **Run-summary:** `capybara/docs/tasks/run-reports/run-summary-20261211-1341-capy-lpost-13-files-only-migrate-plan.md`
- Soft≠Live: Live `migrate-ledger-from-json` dry-run/apply ≠ invent Pass · REQ-17 Done ≠ invent

## Scope

`ledgerMigrateRunner.js`: `includePayload = false` (L45–50) на пути `runLedgerMigrate`; `loadLedgerMigrateSources` без `loadLedgerPayloadEvents`. Apply по-прежнему через `opts.client` / store. OOS: живой CLI · строки только в `payload` → файлы.

## Commands (VAL)

```bash
cd capybara && npm test -- --grep "LPOST-13 files-only migrate plan"
# 3 passing @ P4 VAL (file lpost13-files-only-migrate-plan-soft.test.js)

cd capybara && npm test -- --grep LPOST-03
# 8 passing @ P4 VAL (t07 cross-ref LPOST-13 files-only)

cd capybara && npm test -- --grep LPOST-13
# 4 passing @ P4 VAL (3 story + LPOST-03 t07 title substring)
```

## Facts (code vs AC)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-LPOST-13a files-only + `includePayload` false | `ledgerMigrateRunner.js` L45–50 · test forbidden `client.from` L17–23 | Pass Soft≠Live |
| AC-LPOST-13a `loadLedgerPayloadEvents` not on runner | `ledgerMigrateSources.js` L98–99 guard | Pass code · indirect (no direct stub) |
| AC-LPOST-13b no `source: payload` in merged | test L65–89 · `mergeLedgerEventsByKey` payload branch L256–257 unused | Pass Soft≠Live · **F-COV-01** (no file+payload same-key scenario) |
| AC-LPOST-13c apply writes §4 | test L92–120 `MemoryLedgerMigrateStore` · runner L86–110 | Pass Soft≠Live |
| AC-LPOST-13d unit no live CLI | tests only `runLedgerMigrate` · gate t04 | Pass Soft≠Live |
| `payloadIncluded` in dry-run | L82 `false` · test L61 | Pass Soft≠Live |
| LPOST-03 regress | **8** pass · t07 expects payload ignored | Pass **intentional** align LPOST-13 |
| LPOST-12 `loadLedgerPayloadEvents` | separate export · runner не вызывает | Pass isolation Soft≠Live |
| Pipeline §Точки в коде | STORY L41 `Boolean(opts.client)` vs код L46 `false` | **F-DOC-01** Low |
| Backlog SSOT | backlog Meta Todo · AC `[ ]` · §Verified pre-P3 L18–19 | **F-DOC-02** Low |
| Gate grep count «3» vs `--grep LPOST-13` | mocha **4** (includes `lpost03` t07 title) | **F-DOC-03** Info |

**OPEN invent product code (Crit/High/Med) = 0**

**Verdict: PASS Soft≠Live**

**Product AC/DoD (gate on disk):** **yes** (`2026-12-11T13:41:47Z`) Soft≠Live · **VAL code-backed AC:** **yes** (runner + **3** story tests + LPOST-03 **8**).

**Story lifecycle DONE:** **not asserted** (await OP **P5/P8** Soft≠Live).

## Findings counts

Crit **0** · High **0** · Med **0** · Low **3** · Info **1**

### Gaps (product · Med+)

_None._

### Gaps (Low / doc / coverage)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-COV-01 | Low | Нет grep сценария «payload заменил бы файл», когда payload не в events — ветка `mergeLedgerEventsByKey` L256 не исполнена на runner path | Integration mock both sources via direct API · OP P5 waive |
| F-DOC-01 | Low | Pipeline §Точки в коде L41 всё ещё `includePayload = Boolean(opts.client)` при post-P3 `false` | SSOT sync pipeline (P6 doc / P8) |
| F-DOC-02 | Low | Backlog decision_ref: Todo · unchecked AC · §Verified описывает старое поведение с payload | backlog/INDEX reconcile с pipeline P3 |

### Regressions / residual

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-DOC-03 | Info | Gate/run-summary «**3** grep LPOST-13» vs `npm test --grep LPOST-13` → **4** (LPOST-03 t07) | Narrow grep in docs или waive label |
| F-INFO-01 | Info | Живой `--dry-run`/`--apply`/`--drop-old` вне AC-13d · operator residual | OP live CLI · ≠ P4 blocker |

## Task / gate alignment (disk)

| Artifact | P3 | P4 VAL |
|----------|----|--------|
| t01 files-only-plan | Done | **confirmed** |
| t02 payload-does-not-replace-file | Done | **confirmed** · **F-COV-01** narrow |
| t03 client-still-writes-new-tables | Done | **confirmed** |
| t04 files-only-unit-test | Done | **confirmed** |
| t05 gate verification | Done PASS | **confirmed** |
| Gate | PASS disk | **confirmed** Soft≠Live |

## Bullrun

Обновлено: `capybara/docs/tasks/bullrun-launch-index.md` — шапка LPOST-13 · chronology P4 · таблица story/t01–t05.