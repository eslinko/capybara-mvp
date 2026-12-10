# P4 Audit — STORY-SCR-CAPY-LPOST-03 (Сухой прогон и запись переноса)

- **Тип:** hard audit Soft≠Live · analysis.mdc claims-from-disk only · **code-first**
- **Дата:** 2026-12-10
- **UTC run:** 2026-12-10T16:43:18Z
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · no invent AC)
- **Story (pipeline):** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-LPOST/stories/STORY-SCR-CAPY-LPOST-03-migrate-cli-dry-run-apply/STORY-SCR-CAPY-LPOST-03-migrate-cli-dry-run-apply.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-ledger-postings-and-documents/STORY-SCR-CAPY-LPOST-03-migrate-cli-dry-run-apply.md`
- **AC:** AC-LPOST-03a–d · REQ-17 §7.4–§7.5 · `03-migration-cli.md` · `04-runtime-packaging-verify-residual.md`
- **Pkg tip:** `pkg-000148-20261210-capy-lpost-03-migrate-cli-dry-run-apply` (`capybara/docs/tasks/capybara-active-package.current.yaml` **active**)
- **Gate:** `…/story-acceptance-gate-STORY-SCR-CAPY-LPOST-03-migrate-cli-dry-run-apply.md` — PASS Soft≠Live · `2026-12-10T16:42:17Z`
- **Run-summary:** `capybara/docs/tasks/run-reports/run-summary-20261210-1642-capy-lpost-03-migrate-cli-dry-run-apply.md`
- Soft≠Live: Live migrate ≠ invent Pass · REQ-17 Done ≠ invent · `--drop-old` OOS LPOST-06

## Scope

CLI `capybara/scripts/migrate-ledger-from-json.js` + `ledgerMigrateRunner` / `ledgerMigrateSources` / `ledgerMigrateApply` · LPOST-02 plan. OOS: `--drop-old` · Live PG apply proof · REQ §8 archive **script file** import.

## Commands (VAL)

```bash
cd capybara && npm test -- --grep LPOST-03
# 6 passing (2026-12-10T16:43:18Z)
```

## Facts (code vs AC)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-LPOST-03a dry-run stdout counts + skipped | `formatDryRunReport` `ledgerMigrateRunner.js` L23–37 · test `t01` · trial skip test | Partial Pass Soft≠Live |
| AC-LPOST-03a dry-run **no DB write** | `migrate-ledger-from-json.js` L97–108 client only on `--apply` · `runLedgerMigrate` dry path L73–74 | Pass Soft≠Live |
| AC-LPOST-03a both sources (files + `payload`) on dry-run | `loadLedgerMigrateSources` L82–84: `includePayload` only if `apply \|\| client` · CLI dry-run **no** client (`migrate-ledger-from-json.js` L97–115) · arch `03-migration-cli.md` L14–19 | **Fail** |
| AC-LPOST-03b apply §4 tables only | `createSupabaseLedgerMigrateStore` inserts `posting`…`advance` L319–515 · **no** `drop` in apply modules | Pass Soft≠Live (insert-only seam) |
| AC-LPOST-03b posting recount vs JSON-with-transfer | `countPostingSourceEvents` L307–312 = unique `posting._key` vs `plan.postings.length` only · **not** merged event count · `04-runtime-packaging-verify-residual.md` L33 | **Fail** |
| AC-LPOST-03b legacy tables untouched | no `drop table` / delete on `activity_journal_entries` in migrate apply path | Pass Soft≠Live |
| AC-LPOST-03c idempotent second apply | `MemoryLedgerMigrateStore` + test `t02/t05` · Supabase `batch_id` / `lpost-key:` lookups | Pass Soft≠Live |
| AC-LPOST-03c env missing → stop before write | `migrate-ledger-from-json.js` L99–105 exit **2** · test reads script source | Pass Soft≠Live |
| AC-LPOST-03c parse error no destructive ops | `buildLedgerMigratePlan` fail → `ok:false` before apply L52–58 · no DROP on error | Pass Soft≠Live |
| AC-LPOST-03c parse-fail test strength | test `AC-LPOST-03c parse error` — empty `tmpRoot`, no bogus JSON, no `--apply` | Weak · Low doc |
| AC-LPOST-03d no REQ §8 **archive scripts** import | `migrate-ledger-from-json.js` → `ledgerMigrateRunner` only · grep `packages/core/src/journals/ledgerMigrate*` — no `scripts/remigrate-journals` | Pass Soft≠Live |
| AC-LPOST-03d `--drop-old` rejected | `parseArgs` L71–74 throws · test t03 | Pass Soft≠Live |
| LPOST-02 wiring | `buildLedgerMigratePlan` in runner L51 | Pass Soft≠Live |
| Live `--apply` against Supabase | residual doc · **no** VAL Live run | Residual OK Soft≠Live |

**OPEN invent product code (Crit/High/Med) = 2**

**Verdict: FAIL Soft≠Live**

**Product AC/DoD (gate on disk):** **yes** (gate PASS `2026-12-10T16:42:17Z`) Soft≠Live · **VAL code-backed AC:** **partial** — AC-LPOST-03a (payload on dry-run), AC-LPOST-03b (recount semantics).

**Story lifecycle DONE after P8:** OP only Soft≠Live (VAL does not mark).

## Findings counts

Crit **0** · High **0** · Med **2** · Low **2** · Info **1**

### Gaps (product · Med+)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-CLI-01 | Med | `--dry-run` читает только NDJSON с диска; `payload` трёх journal-таблиц не merges — счётчики ≠ `--apply` · AC-LPOST-03a / REQ §7 / arch `03-migration-cli.md` L14–19 | Read-only payload fetch for dry-run (or document+implement operator preflight with credentials) + test |
| F-CLI-02 | Med | «Сверка проводок» = internal `_key` uniq vs length; нет сравнения с числом JSON-событий с переводом · AC-LPOST-03b / arch `04-runtime-packaging-verify-residual.md` L33 | Implement `countExpectedPostingEvents(merged, plan)` per REQ §7 + fail apply on mismatch + test |

### Gaps (doc / test · Low)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-DOC-01 | Low | Backlog `STORY-SCR-CAPY-LPOST-03-*.md` Status **Todo**, AC `[ ]`, §Verified «Файла скрипта нет» vs Present | TASKED backlog sync or P5 WAIVE |
| F-TEST-01 | Low | Test «parse error does not apply» не воспроизводит parse fail при apply | TASKED stronger fixture or WAIVE with note |

| ID | Sev | Finding | Note |
|----|-----|---------|------|
| F-INFO-01 | Info | Нет автоматического Live PG `--apply` в repo | Expected Soft≠Live · residual `lpost03-migrate-cli-soft-ne-live-residual.md` |

## Regressions

- **None observed** — новые модули migrate; legacy journal writers / `importJournalsRunner` append path not invoked by migrate CLI (only `readNdjsonLines` shared).

## Bullrun touchpoints (P4 · `$bullrun`)

| Key | Pre-audit bullrun | VAL audit status |
|-----|-------------------|------------------|
| STORY-SCR-CAPY-LPOST-03 | Done P3 · await P4 | **Confirmed** P3 `2026-12-10T16:42:17Z` · **P4 this file FAIL** · await **OP P5** |
| GATE | PASS | Disk PASS · VAL **partial** (F-CLI-01/02) |
| t01–t06 | Done P3 | **Confirmed** on disk · **P4 gaps** t01/t02/t05 follow-up |

## Disposition readiness

- OPEN invent product Med+ = **2** → **FAIL** Soft≠Live
- Low OPEN: F-DOC-01 · F-TEST-01
- **Next (VAL does not advance phase):** OP **P5** gap disposition LPOST-03 Soft≠Live

**P5 APPLY:** `2026-12-10T16:45:36Z` · F-CLI-01/02 · F-TEST-01 · F-DOC-01 → **t07–t10** TASKED · F-INFO-01 **WAIVED** · [`p5-lpost03-gap-decision-20261210.md`](../tasks/run-reports/p5-lpost03-gap-decision-20261210.md) Soft≠Live

**P6 gap close:** `2026-12-10T16:47:41Z` · F-CLI/DOC/TEST **CLOSED** (t07–t10) · [`run-summary-20261210-1647-capy-lpost-03-audit-followup.md`](../tasks/run-reports/run-summary-20261210-1647-capy-lpost-03-audit-followup.md) Soft≠Live · LPOST-03 **8** tests Soft≠Live

**P7 reaudit:** [`reaudit-STORY-SCR-CAPY-LPOST-03-migrate-cli-dry-run-apply-2026-12-10.md`](./reaudit-STORY-SCR-CAPY-LPOST-03-migrate-cli-dry-run-apply-2026-12-10.md) · PASS `2026-12-10T16:48:35Z` · OPEN **0** · await OP **P8** Soft≠Live