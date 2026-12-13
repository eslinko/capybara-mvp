# P7 Re-audit — STORY-SCR-CAPY-SOA-07 (`money-daily-charge-activity-soa`)

- **Тип:** P7 gap-wave re-audit Soft≠Live · analysis.mdc · code-first
- **UTC run:** 2026-12-13T16:27:47Z (P7 VAL local)
- **builder_project:** capybara
- **run_mode:** `capysoa07_dec13_audit_followup` (P6 closed `2026-12-13T16:28:00Z`)
- **$auditReport:** [`audit-STORY-SCR-CAPY-SOA-07-money-daily-charge-activity-soa-2026-12-13.md`](./audit-STORY-SCR-CAPY-SOA-07-money-daily-charge-activity-soa-2026-12-13.md)
- **P5 SSOT:** [`p5-soa07-gap-decision-20261213.md`](../tasks/run-reports/p5-soa07-gap-decision-20261213.md) · Utc APPLY `2026-12-13T16:26:11Z`
- **$planFile:** `.cursor/plans/Capybara_builder.plan.md` · §safe-override SOA-07 audit follow-up (disposition L1059–1069)
- **$priorReaudit:** (unset)
- **Pkg tip:** `pkg-000164-20261213-capy-soa-07-money-daily-charge-activity-soa` · immutable · pointer unchanged P6 Soft≠Live
- Soft≠Live: Soft AC/gate PASS ≠ invent Live Pass / REQ-19 Accept · **≠ mark story lifecycle DONE** (OP **P8** only)

## Disposition completeness (P5)

| Check | Result |
|-------|--------|
| Disposition Present for all P4 gaps | **yes** (7 rows) |
| P6 claimed CLOSED for TASKED gaps | **claimed yes** (t09 · t10 · t11) |
| follow_up | **complete** (`none` on all rows) |
| Missing disposition | **0** |

→ P5 disposition+follow_up **complete** · ≠ `P5_DISPOSITION_INCOMPLETE`

## Delta vs P4 audit (gap evidence)

| Gap | P4 audit | P7 | Delta |
|-----|----------|-----|-------|
| F-COV-02 | OPEN (stub-heavy) | **CLOSED** | `soa07-…-soft.test.js` L122–134 `runCore` delegate · L211–`capybara.js` main · gate **8** grep L19 |
| F-COV-03 | OPEN (mislabeled invoker test) | **CLOSED** | L136–157 `payout.daily` invoker · L159–187 `activity.validate_payout` SSOT title |
| F-DOC-01 | OPEN | **CLOSED** | backlog Meta/AC `[x]` · §Verified Present · `INDEX.md` L488 |
| F-DOC-02 | OPEN | **OPEN** (residual) | pipeline story L18 wire Done · epic L7 active pkg/gate — but epic L11 «wire **Absent**» stale |
| F-DOC-03 | OPEN | **OPEN** (residual) | header P6 + t09–t11 rows; story table L1802 still await **P5** · t06 notes **6** grep vs **8** · t01/t06/t07 README **Статус:** Todo await P3 |
| F-COV-01 | OPEN → P5 WAIVED | **WAIVED** | `payoutDailyService.js` L7–8 `runCore()` delegate unchanged |
| F-INFO-01 | Info → P5 WAIVED | **WAIVED** | full suite not run VAL |

→ **≠** `WAVE_STALLED_NO_DELTA` (F-COV + partial DOC delta vs P4)

## Commands (VAL)

```bash
cd capybara && npm test -- --grep SOA-07
# 8 passing @ 2026-12-13T16:27:47Z
```

## Disposition verify (P5 → P7)

| Gap | Sev | P5 | P6 claim | P7 result | Evidence |
|-----|-----|-----|----------|-----------|----------|
| F-COV-02 | Low | **TASKED** → t09 | **CLOSED** | **CLOSED** | tests L122–134 · L211+ · acceptance t09 PASS `16:28:00Z` |
| F-COV-03 | Low | **TASKED** → t09 | **CLOSED** | **CLOSED** | tests L136–187 · same acceptance |
| F-DOC-01 | Low | **TASKED** → t10 | **CLOSED** | **CLOSED** | `backlog-stories/…/STORY-SCR-CAPY-SOA-07-…md` L6–32 · `INDEX.md` L488 |
| F-DOC-02 | Low | **TASKED** → t10 | **CLOSED** | **OPEN** | `EPIC-SCR-CAPY-MSOA/EPIC-SCR-CAPY-MSOA.md` L11 «wire Absent» vs L7 gate PASS |
| F-DOC-03 | Low | **TASKED** → t11 | **CLOSED** | **OPEN** | `bullrun-launch-index.md` L1802 await P5 · L1809 **6** grep · t01 README L9 Todo |
| F-COV-01 | Low | **WAIVED** SOA-09 | — | **WAIVED** (valid) | thin slice `runCore` on hot path via service |
| F-INFO-01 | Info | **WAIVED** operator residual | — | **WAIVED** (valid) | full `npm test` not run VAL P7 |

**P6 run-summary:** [`run-summary-20261213-1628-capy-soa-07-audit-followup.md`](../tasks/run-reports/run-summary-20261213-1628-capy-soa-07-audit-followup.md) — **on disk** (P6 disposition claim vs P7 verify: **F-DOC-02/03** residual OPEN)

## Product AC spot-check Soft≠Live (≠ P8 lifecycle)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-M01–M04/M08 money slice | **8** SOA-07 grep · gate PASS disk · post-P6 gate L19 | Pass Soft≠Live |
| SOA-06 regression | not re-run VAL P7 (P4 **8** SOA-06) | Documented · ≠ blocker |
| Live Pass / REQ-19 Accept | not asserted | Documented |

**Product AC/DoD (gate on disk):** **yes** (`2026-12-13T16:23:48Z` product · gate AC row **8** grep post-P6) Soft≠Live  
**OPEN actionable gap-list:** **F-DOC-02** · **F-DOC-03** (Low doc SSOT)  
**WAIVED recorded:** **F-COV-01** · **F-INFO-01**  
**REQ-19 Accept / story lifecycle DONE:** **not asserted** — await **OP P8** Soft≠Live

## Counts

| OPEN (actionable) | incomplete TASKED | WAIVED recorded |
|-------------------|-------------------|-----------------|
| **2** | **2** (F-DOC-02 · F-DOC-03) | **2** |

OPEN invent product Med+ = **0**.

**Wave complete:** **no** (doc SSOT residual · how to close: sync epic L11 · bullrun story/t06 rows · t01/t06/t07 README **Статус** Done or OP waive as working-doc)

## Verdict

**P7 PASS Soft≠Live** (gap verify · product AC) — **частично:** **F-COV-02** · **F-COV-03** · **F-DOC-01** **CLOSED** via P6 **t09**–**t10**; **F-DOC-02** · **F-DOC-03** **OPEN** после fact-verify (**≠** полное «правки по actionable gap-листу выполнены»); **WAIVED recorded** F-COV-01 · F-INFO-01.

**Stop-rule:** `$priorReaudit` unset · first P7 gap pass · evidence delta vs P4 present · ≠ stall · **≠** wave complete.

## Bullrun

Обновлено: `capybara/docs/tasks/bullrun-launch-index.md` — шапка SOA-07 · chronology P7 · таблица story/gate/t06/t09–t11 (wave incomplete).