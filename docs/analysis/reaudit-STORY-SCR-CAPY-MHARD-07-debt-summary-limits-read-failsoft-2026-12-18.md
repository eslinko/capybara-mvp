# P7 Re-audit — STORY-SCR-CAPY-MHARD-07 (`debt-summary-limits-read-failsoft`)

- **Тип:** P7 gap-wave re-audit Soft≠Live · analysis.mdc · code-first
- **UTC run:** 2026-12-18T15:12:15Z (P7 VAL local)
- **builder_project:** capybara
- **run_mode:** `capymhard07_dec18_p5_gap` (P6 closed `2026-12-18T15:10:37Z`)
- **$auditReport:** [`audit-STORY-SCR-CAPY-MHARD-07-debt-summary-limits-read-failsoft-2026-12-18.md`](./audit-STORY-SCR-CAPY-MHARD-07-debt-summary-limits-read-failsoft-2026-12-18.md)
- **P5 SSOT:** [`p5-mhard07-gap-decision-20261218.md`](../tasks/run-reports/p5-mhard07-gap-decision-20261218.md) · Utc APPLY `2026-12-18T15:09:51Z`
- **$planFile:** `.cursor/plans/Capybara_builder.plan.md` · §safe-override MHARD-07 P5 gap (`run_mode=capymhard07_dec18_p5_gap`)
- **$priorReaudit:** (unset)
- **Pkg tip:** `pkg-000194-20261218-capy-mhard-07-debt-summary-limits-read-failsoft` · immutable · **pkg-000195** gap `activation: none`
- Soft≠Live: Soft AC/gate PASS ≠ invent Live Pass / REQ-15 Accept · **≠ mark story lifecycle DONE** (OP **P8** only)

## Disposition completeness (P5)

| Check | Result |
|-------|--------|
| Disposition Present for all P4 gaps | **yes** (5 rows) |
| P6 claimed CLOSED for TASKED gaps | **yes** (t06 · F-DOC-01 · F-DOC-02) |
| follow_up | **complete** (`none` on TASKED; F-COV-01 optional repay grep) |
| Missing disposition | **0** |

→ P5 disposition+follow_up **complete** · ≠ `P5_DISPOSITION_INCOMPLETE`

## Delta vs P4 audit (gap evidence)

| Gap | P4 audit | P7 | Delta |
|-----|----------|-----|-------|
| F-DOC-01 | OPEN (backlog §Verified pre-P3) | **CLOSED** | backlog L26–30 post-P3 fail-soft facts |
| F-DOC-02 | OPEN (pipeline table 🔵 Todo) | **CLOSED** | pipeline story L59–66 · t01–t06 aligned |
| F-COV-01 | OPEN (only `debt.create` unit) | **WAIVED** (valid) | shared `loadDebtLimitsFile` orch · P5 |
| F-INFO-01 | Info | **WAIVED** (valid) | gadget `60` assert optional |
| F-INFO-02 | Info | **WAIVED** (valid) | full suite — info-nonblocking |

→ **≠** `WAVE_STALLED_NO_DELTA` (F-DOC-01/02 closed — doc SSOT)

**Actionable gap wave:** правки по actionable gap-листу **выполнены** (P6 t06 backlog/pipeline SSOT fact-verified) · **F-COV-01** · **F-INFO-01** · **F-INFO-02** WAIVED recorded

## Commands (VAL)

```bash
cd capybara && npm test -- --grep "MHARD-07"
# 3 passing @ 2026-12-18T15:12:15Z
```

## Disposition verify (P5 → P7)

| Gap | Sev | P5 | P6 claim | P7 result | Evidence |
|-----|-----|-----|----------|-----------|----------|
| F-DOC-01 | Low | **TASKED** → t06 | **CLOSED** | **CLOSED** | `STORY-SCR-CAPY-MHARD-07-…md` backlog L26–30 |
| F-DOC-02 | Low | **TASKED** → t06 | **CLOSED** | **CLOSED** | pipeline story subtask table L59–66 |
| F-COV-01 | Low | **WAIVED** | — | **WAIVED** (valid) | orch `loadDebtLimitsFile` shared · **3** grep retained |
| F-INFO-01 | Info | **WAIVED** | — | **WAIVED** (valid) | nonblocking |
| F-INFO-02 | Info | **WAIVED** | — | **WAIVED** (valid) | nonblocking |

**P6 run-summary:** [`run-summary-20261218-1510-capy-mhard-07-p5-gap.md`](../tasks/run-reports/run-summary-20261218-1510-capy-mhard-07-p5-gap.md) — **confirmed on disk**

## Product AC spot-check Soft≠Live (≠ P8 lifecycle)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-H07-01…04 | gate PASS `2026-12-18T15:10:22Z` · **3** grep · `debtLedgerReadService.js` L205–216 | Pass Soft≠Live |
| Product gate on disk | PASS retained | Pass Soft≠Live |
| Product Done (builder) | backlog/pipeline meta **Product Done** | Documented · **≠** lifecycle DONE |
| Live Pass / REQ-15 Accept | not asserted | Documented |

**Product AC/DoD (gate on disk):** **yes** Soft≠Live  
**OPEN actionable gap-list:** **empty**  
**WAIVED recorded:** **F-COV-01** · **F-INFO-01** · **F-INFO-02**  
**REQ-15 Accept / Live Pass / story lifecycle DONE:** **not asserted** — await **OP P8** Soft≠Live

## Counts

| OPEN (actionable) | incomplete TASKED | WAIVED recorded |
|-------------------|-------------------|-----------------|
| **0** | **0** | **3** |

OPEN invent product Med+ = **0**.

**Wave complete:** **yes**

## Verdict

**P7 PASS** Soft≠Live · gap wave complete · OPEN **0** · await **OP P8** · ≠ invent Live Pass / REQ-15 · ≠ story lifecycle DONE

## Bullrun

Обновлено: `capybara/docs/tasks/bullrun-launch-index.md` — шапка MHARD-07 · chronology P7 · §MHARD-07 t06 P7 CLOSED