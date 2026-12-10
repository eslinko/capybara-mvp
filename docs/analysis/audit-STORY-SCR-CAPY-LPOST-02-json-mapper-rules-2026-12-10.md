# P4 Audit — STORY-SCR-CAPY-LPOST-02 (Правила разбора JSON в строки)

- **Тип:** hard audit Soft≠Live · analysis.mdc claims-from-disk only · **code-first**
- **Дата:** 2026-12-10
- **UTC run:** 2026-12-10T16:27:42Z
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · no invent AC)
- **Story (pipeline):** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-LPOST/stories/STORY-SCR-CAPY-LPOST-02-json-mapper-rules/STORY-SCR-CAPY-LPOST-02-json-mapper-rules.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-ledger-postings-and-documents/STORY-SCR-CAPY-LPOST-02-json-mapper-rules.md`
- **AC:** AC-LPOST-02a…e · REQ-17 §6–§7.3 · `03-migration-cli.md`
- **Pkg tip:** `pkg-000147-20261210-capy-lpost-02-json-mapper-rules` (`capybara/docs/tasks/capybara-active-package.current.yaml` **active**)
- **Gate (disk):** `…/story-acceptance-gate-STORY-SCR-CAPY-LPOST-02-json-mapper-rules.md` — PASS Soft≠Live · `2026-12-10T16:26:07Z`
- **Run-summary:** `capybara/docs/tasks/run-reports/run-summary-20261210-1626-capy-lpost-02-json-mapper-rules.md`
- Soft≠Live: Live migrate ≠ invent Pass · REQ-17 Done ≠ invent

## Scope

Чистая функция `buildLedgerMigratePlan`: JSON файлов + `payload` → план строк §4 без DB. OOS: `migrate-ledger-from-json.js` (LPOST-03) · `--drop-old` · import `remigrateNormalizedRunner`.

## Commands (VAL)

```bash
cd capybara && npm test -- --grep LPOST-02
# 8 passing (2026-12-10T16:27:42Z)
```

## Facts (code vs AC)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-LPOST-02a payload wins | `mergeLedgerEventsByKey` L228–232 · test `lpost02-json-mapper-soft.test.js` L18–49 | Pass Soft≠Live |
| AC-LPOST-02b dup payment `txHash` | `assertNoDuplicatePaymentTxHash` L262–274 · test L51–73 | Pass Soft≠Live |
| AC-LPOST-02b trial addresses skip | `transferTouchesTrial` · `TRIAL_LEDGER_ADDRESSES` L10–16 · test L75–94 | Pass Soft≠Live |
| AC-LPOST-02b unknown `type` stops plan | `buildLedgerMigratePlan` loop L307–654 — unhandled types **no branch** · node probe `type:'bogus'` → `ok: true` | **Fail** |
| AC-LPOST-02b unknown child/address | `resolveChildName` / `assertKnownTransferEndpoints` throw on sweep/charge/payment paths | Partial (not all event kinds) |
| AC-LPOST-02c raw vs human scale | `parseTokenRawString` · `humanAmountToRaw` · payment/sweep/charge/debt/advance paths · test L96–121 | Pass Soft≠Live |
| AC-LPOST-02c assessment payout without hash | L441–472 · test L160–186 | Pass Soft≠Live |
| AC-LPOST-02c `token_minted`/`token_deployed` excluded | `SKIP_TYPES` L42 · test L101–102 | Pass Soft≠Live |
| AC-LPOST-02d one payment → one allowance | payment block L355–419 · mixed `expected` / `paid_total` checks | Partial Pass |
| AC-LPOST-02d day **outside** `payment.days` | REQ §7.1 L325–326 · arch `03-migration-cli.md` L40 — only `orphan-day` lines L645–652, **no** stop on owed&gt;0 · **no** zero-owed allowance without posting | **Fail** |
| AC-LPOST-02d `day.actual` may be 0 | `type==='day'` uses `parseTokenRawString` on `actual` L650 (requires &gt;0) · node `expected:500,actual:0` **throws** uncaught | **Fail** |
| AC-LPOST-02d same date two payments | REQ §7.1 L323 · node two payments same `days[].date` → `ok:true`, 2 allowances | **Fail** |
| AC-LPOST-02e unit tests no DB | `tests/unit/lpost02-json-mapper-soft.test.js` · 8 passing | Pass (narrow coverage) Soft≠Live |
| No `remigrateNormalizedRunner` import | grep module + test L218–226 · export `index.js` L125 | Pass Soft≠Live |
| `migrate-ledger-from-json.js` | glob **Absent** (OOS LPOST-03) | Residual OK Soft≠Live |
| Family map vs REQ §6 | `LEDGER_FAMILY_SSOT` L19–38 vs REQ table L262–266 | Pass Soft≠Live |
| Debt `set-due` → `due_on` | `set-due` only `debtEvents.push` L548–556 · `debts[]` not updated | Partial / gap |
| `debt_sanction_day` plan rows | `debtSanctionDays` always `[]` · no gadget date extraction | Partial / gap |

**OPEN invent product code (Crit/High/Med) = 4**

**Verdict: FAIL Soft≠Live**

**Product AC/DoD (gate on disk):** **yes** (gate PASS `2026-12-10T16:26:07Z`) Soft≠Live · **VAL code-backed AC:** **partial** — AC-LPOST-02b (unknown type), AC-LPOST-02d (orphan/extra days, duplicate date across payments) **not met**.

**Story lifecycle DONE after P8:** OP only Soft≠Live (VAL does not mark).

## Findings counts

Crit **0** · High **0** · Med **4** · Low **3** · Info **2**

### Gaps (product · Med+)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-MAP-01 | Med | Неизвестный `type` не останавливает план (`ok:true`, пустой вывод) — AC-LPOST-02b / REQ §7 | Fail-closed default после разбора; unit test |
| F-MAP-02 | Med | Отдельные `day` вне `payment.days`: нет stop при owed&gt;0, нет расчёта без проводки при owed=0, `actual=0` ломает `parseTokenRawString` (throw) — AC-LPOST-02d / REQ §7.1 L325–326 | Реализовать orphan-day policy + `parseNonNegativeTokenRaw` на `day.actual` + tests |
| F-MAP-03 | Med | Одна дата в двух `payment` одного ребёнка допускается (`ok:true`) — REQ §7.1 L323 / t03 | Global dedupe by child+day across payments; test |
| F-MAP-04 | Med | `debt_sanction_day` в плане всегда пусто; `set-due` не пишет `debt.due_on` — REQ §7.2 / t05 | Map gadget dates + `due_on` на debt header; tests |

### Gaps (doc · Low)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-DOC-01 | Low | Backlog `STORY-SCR-CAPY-LPOST-02-*.md` — Status Todo, AC `[ ]` vs pipeline P3 Done + module Present | TASKED backlog sync or P5 WAIVE |
| F-DOC-02 | Low | `backlog-stories/…/INDEX.md` LPOST-02 **Todo** vs pkg-000147 P3 | INDEX sync or WAIVE |
| F-DOC-03 | Low | Pipeline story §Technical solution «Файла модуля ещё нет» vs `ledgerJsonMigratePlan.js` Present | SSOT text fix |

| ID | Sev | Finding | Note |
|----|-----|---------|------|
| F-GATE-01 | Low | Gate PASS на диске vs VAL **FAIL** по mapper rules | OP P5 disposition; не переписывать gate в VAL |
| F-INFO-01 | Info | 8 тестов не покрывают unknown type, orphan day, dup date across payments | Закрыть с F-MAP-* |
| F-INFO-02 | Info | `migrate-ledger-from-json.js` Absent | OOS LPOST-03 · residual doc OK |

## Regressions

- **None observed** — новый модуль; `remigrateNormalizedRunner` не импортируется; legacy journal writers не затронуты.

## Bullrun touchpoints (P4 · `$bullrun`)

| Key | Pre-audit bullrun | VAL audit status |
|-----|-------------------|------------------|
| STORY-SCR-CAPY-LPOST-02 | Todo · gate OPEN · await P2 | **P3 Done** `2026-12-10T16:26:07Z` confirmed · **P4 this file FAIL** · await **OP P5** |
| GATE | OPEN | Disk **PASS** · VAL **partial** (F-GATE-01) |
| t01–t06 | Todo | **P3 Done** on disk · **P4 code gaps** t03/t05/t06 follow-up |
| t07 | Todo | Gate aggregate Done disk · VAL flags gate overstated |

## Disposition readiness

- OPEN invent product Med+ = **4** → **FAIL** Soft≠Live
- Low doc OPEN: F-DOC-01…03 · F-GATE-01
- **Next (VAL does not advance phase):** OP **P5** gap disposition LPOST-02 Soft≠Live

**P5 APPLY:** `2026-12-10T16:30:21Z` · F-MAP-01…04 → **t08–t10** TASKED · F-DOC-01…03 · F-GATE-01 → **t11** · F-INFO-01 **WAIVED** · [`p5-lpost02-gap-decision-20261210.md`](../tasks/run-reports/p5-lpost02-gap-decision-20261210.md) Soft≠Live

**P6 gap close:** `2026-12-10T16:33:13Z` · F-MAP/DOC/GATE **CLOSED** (t08–t11) · [`run-summary-20261210-1633-capy-lpost-02-audit-followup.md`](../tasks/run-reports/run-summary-20261210-1633-capy-lpost-02-audit-followup.md) Soft≠Live · LPOST-02 **13** tests Soft≠Live

**P7 reaudit:** [`reaudit-STORY-SCR-CAPY-LPOST-02-json-mapper-rules-2026-12-10.md`](./reaudit-STORY-SCR-CAPY-LPOST-02-json-mapper-rules-2026-12-10.md) · PASS `2026-12-10T16:34:28Z` · OPEN **0** · await OP **P8** Soft≠Live