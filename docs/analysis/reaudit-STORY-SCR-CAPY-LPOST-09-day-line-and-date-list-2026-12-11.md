# P7 Re-audit — STORY-SCR-CAPY-LPOST-09 (`day-line-and-date-list`)

- **Тип:** P7 gap-wave re-audit Soft≠Live · analysis.mdc · code-first
- **UTC run:** 2026-12-11 (P7 VAL local)
- **builder_project:** capybara
- **run_mode:** `capylpost09_dec11_audit_followup` (P6 closed `2026-12-11T11:27:18Z`)
- **$auditReport:** [`audit-STORY-SCR-CAPY-LPOST-09-day-line-and-date-list-2026-12-11.md`](./audit-STORY-SCR-CAPY-LPOST-09-day-line-and-date-list-2026-12-11.md)
- **P5 SSOT:** [`p5-lpost09-gap-decision-20261211.md`](../tasks/run-reports/p5-lpost09-gap-decision-20261211.md) · Utc APPLY `2026-12-11T11:24:33Z`
- **$planFile:** `.cursor/plans/Capybara_builder.plan.md` · §safe-override LPOST-09 audit follow-up
- **$priorReaudit:** (unset)
- **Pkg tip:** `pkg-000154-20261211-capy-lpost-09-day-line-and-date-list` · immutable Soft≠Live
- Soft≠Live: Soft AC/gate PASS ≠ invent Live migrate Pass / REQ-17 Done · **≠ mark story lifecycle DONE** (OP **P8** only)

## Disposition completeness (P5)

| Check | Result |
|-------|--------|
| Disposition Present for all P4 gaps | **yes** (4 rows: F-COV-01/02 · F-DOC-01 · F-INFO-01) |
| P6 claimed CLOSED for TASKED gaps | **yes** (t06 · t07) |
| follow_up | **complete** (`new_story` → LPOST-10 Present) |
| Missing disposition | **0** |

→ P5 disposition+follow_up **complete** · ≠ `P5_DISPOSITION_INCOMPLETE`

## Commands (VAL)

```bash
cd capybara && npm test -- --grep LPOST-09
# 5 passing @ P7 VAL
```

## Disposition verify (P5 → P7)

| Gap | Sev | P5 | P6 claim | P7 result | Evidence |
|-----|-----|-----|----------|-----------|----------|
| F-COV-01 | Low | **TASKED** → t06 | **CLOSED** | **CLOSED** | `lpost09-day-line-and-date-list-soft.test.js` L125–165 `mixed expected in one payment` |
| F-DOC-01 | Low | **TASKED** → t07 | **CLOSED** | **CLOSED** | pipeline STORY-09 §Verified L24–34 · backlog L18–19 sync P6 t07 |
| F-COV-02 | Low | **WAIVED** `info-nonblocking` | — | **WAIVED** (unchanged) | LPOST-02 orphan midnight regress · OOS LPOST-09 grep |
| F-INFO-01 | Info | **WAIVED** `out-of-DoD` | **new_story** | **WAIVED** (unchanged) | [`STORY-SCR-CAPY-LPOST-10-unit-suite-journal-store-inject.md`](../tasks/backlog-stories/capybara-ledger-postings-and-documents/STORY-SCR-CAPY-LPOST-10-unit-suite-journal-store-inject.md) Present |

**P6 run-summary:** [`run-summary-20261211-1127-capy-lpost-09-audit-followup.md`](../tasks/run-reports/run-summary-20261211-1127-capy-lpost-09-audit-followup.md) — **Confirmed on disk**

## Product AC spot-check Soft≠Live (≠ P8 lifecycle)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-LPOST-09a–d | `ledgerJsonMigratePlan.js` + **5** LPOST-09 tests | Pass Soft≠Live |
| Gate PASS disk | gate `2026-12-11` + P6 doc reconcile | Pass Soft≠Live |
| Live migrate apply | residual · not run VAL | Residual OK · ≠ invent |
| Full `npm test` green | residual · F-INFO-01 WAIVED | Documented · LPOST-10 |

**Product AC/DoD (gate on disk):** **yes** Soft≠Live  
**VAL code-backed AC (post-P6):** **yes** Soft≠Live  
**OPEN actionable gap-list:** **empty**  
**Non-empty residual (documented):** full suite red · WAIVED **F-INFO-01** → LPOST-10  
**Builder story lifecycle DONE (post-P8):** **not asserted by VAL P7** — await **OP P8** Soft≠Live

## Counts

| OPEN (actionable) | incomplete TASKED | WAIVED recorded |
|-------------------|-------------------|-----------------|
| **0** | **0** | **2** (F-COV-02 · F-INFO-01) |

OPEN invent product Med+ = **0**.

**Wave complete:** **yes** (0 OPEN · 0 incomplete TASKED).

## Verdict

**P7 PASS Soft≠Live** — **правки по actionable gap-листу выполнены** (F-COV-01 · F-DOC-01 **CLOSED** via P6 **t06–t07**); **WAIVED recorded** for F-COV-02 · F-INFO-01 (LPOST-10 Present).

**Stop-rule:** `$priorReaudit` unset · first P7 pass · ≠ `WAVE_STALLED_NO_DELTA`.

## Bullrun

Обновлено: `capybara/docs/tasks/bullrun-launch-index.md` — шапка LPOST-09 · chronology P7 · таблица story/t06–t07.