# P7 Re-audit — STORY-SCR-CAPY-LPOST-08 (`reads-new-tables-only`)

- **Тип:** P7 gap-wave re-audit Soft≠Live · analysis.mdc · code-first
- **UTC run:** 2026-12-11 (P7 VAL local)
- **builder_project:** capybara
- **run_mode:** `capylpost08_dec11_audit_followup` (P6 closed `2026-12-11T11:17:15Z`)
- **$auditReport:** [`audit-STORY-SCR-CAPY-LPOST-08-reads-new-tables-only-2026-12-11.md`](./audit-STORY-SCR-CAPY-LPOST-08-reads-new-tables-only-2026-12-11.md)
- **P5 SSOT:** [`p5-lpost08-gap-decision-20261211.md`](../tasks/run-reports/p5-lpost08-gap-decision-20261211.md) · Utc APPLY `2026-12-11T11:15:46Z`
- **$planFile:** `.cursor/plans/Capybara_builder.plan.md` · §safe-override LPOST-08 audit follow-up
- **$priorReaudit:** (unset)
- **Pkg tip:** `pkg-000153-20261211-capy-lpost-08-reads-new-tables-only` · immutable Soft≠Live
- Soft≠Live: Soft AC/gate PASS ≠ invent Live read/DROP Pass / REQ-17 Done / full suite green · **≠ mark story lifecycle DONE** (OP **P8** only)

## Disposition completeness (P5)

| Check | Result |
|-------|--------|
| Disposition Present for all P4 gaps | **yes** (9 rows) |
| P6 claimed CLOSED for TASKED gaps | **yes** (t06–t08) |
| follow_up | **complete** (`new_story` → LPOST-10 Present) |
| Missing disposition | **0** |

→ P5 disposition+follow_up **complete** · ≠ `P5_DISPOSITION_INCOMPLETE`

## Commands (VAL)

```bash
cd capybara && npm test -- --grep LPOST-08
# 5 passing @ P7 VAL

cd capybara && npm test 2>&1 | rg '(passing|failing)'
# 728 passing · 149 failing @ P7 VAL (F-REG-01 WAIVED → LPOST-10)
```

## Disposition verify (P5 → P7)

| Gap | Sev | P5 | P6 claim | P7 result | Evidence |
|-----|-----|-----|----------|-----------|----------|
| F-08b-01 | Med | **TASKED** → t06 | **CLOSED** | **CLOSED** | `debtAvailability.js` L85–98 refuse without `listDebtPayloads` · no `readDebtEvents` |
| F-08b-02 | Med | **TASKED** → t06 | **CLOSED** | **CLOSED** | `advanceAvailability.js` L78–90 · `AdvanceLedgerAction` L435 `journalStore` |
| F-FALLBACK-01 | Low | **TASKED** → t07 | **CLOSED** | **CLOSED** | `ndjsonLogReader.js` L57–63 только `listAllowanceLines` · test L205–213 rejects `listActivityPayloads`-only |
| F-COV-01 | Low | **TASKED** → t07 | **CLOSED** | **CLOSED** | `lpost08-…-soft.test.js` L162–255 eventsFor + availability |
| F-DOC-01 | Low | **TASKED** → t08 | **CLOSED** | **CLOSED** | pipeline STORY-08 §Verified L24–37 · backlog L18–22 · AC `[x]` |
| F-INFO-03 | Info | **TASKED** → t07 | **CLOSED** | **CLOSED** | `DebtLedgerAction.js` — no `readDebtEvents` import |
| F-REG-01 | Med | **WAIVED** `out-of-DoD` | **new_story** | **WAIVED** (unchanged) | suite **149** fail · [`STORY-SCR-CAPY-LPOST-10-unit-suite-journal-store-inject.md`](../tasks/backlog-stories/capybara-ledger-postings-and-documents/STORY-SCR-CAPY-LPOST-10-unit-suite-journal-store-inject.md) Present |
| F-INFO-01 | Info | **WAIVED** | — | **WAIVED** (unchanged) | `LEGACY_JOURNAL_TABLES` export only |
| F-INFO-02 | Info | **WAIVED** `out-of-DoD` | — | **WAIVED** (unchanged) | `readExistingDayDates` writer helper OOS AC-08a |

**P6 run-summary:** [`run-summary-20261211-1117-capy-lpost-08-audit-followup.md`](../tasks/run-reports/run-summary-20261211-1117-capy-lpost-08-audit-followup.md) — **Confirmed on disk**

## Product AC spot-check Soft≠Live (≠ P8 lifecycle)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-LPOST-08a–d | §4 store reads + fail-closed availability · **5** LPOST-08 tests | Pass Soft≠Live |
| Gate PASS disk | gate `2026-12-11` + P6 reconcile | Pass Soft≠Live |
| Live PG read/DROP | residual · not run VAL | Residual OK · ≠ invent |
| Full `npm test` green | **149** failing | **Residual** · F-REG-01 **WAIVED** · LPOST-10 |

**Product AC/DoD (gate on disk):** **yes** Soft≠Live  
**VAL code-backed AC (post-P6):** **yes** Soft≠Live  
**OPEN actionable gap-list:** **empty**  
**Non-empty residual (documented):** full suite red · WAIVED **F-REG-01**  
**Builder story lifecycle DONE (post-P8):** **not asserted by VAL P7** — await **OP P8** Soft≠Live

## Counts

| OPEN (actionable) | incomplete TASKED | WAIVED recorded |
|-------------------|-------------------|-----------------|
| **0** | **0** | **3** (F-REG-01 · F-INFO-01 · F-INFO-02) |

OPEN invent product Med+ = **0**.

**Wave complete:** **yes** (0 OPEN · 0 incomplete TASKED).

## Verdict

**P7 PASS Soft≠Live** — **правки по actionable gap-листу выполнены** (F-08b-01/02 · F-FALLBACK-01 · F-COV-01 · F-DOC-01 · F-INFO-03 **CLOSED** via P6 **t06–t08**); **WAIVED recorded** for F-REG-01 (LPOST-10 Present) · F-INFO-01 · F-INFO-02.

**Stop-rule:** `$priorReaudit` unset · first P7 pass · ≠ `WAVE_STALLED_NO_DELTA`.

## Bullrun

Обновлено: `capybara/docs/tasks/bullrun-launch-index.md` — шапка LPOST-08 · chronology P7 · таблица story/t06–t08.