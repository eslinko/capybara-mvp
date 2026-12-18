# P7 Re-audit — STORY-SCR-CAPY-SOA-17 (`command-first-debt-advance`)

- **Тип:** P7 gap-wave re-audit Soft≠Live · analysis.mdc · code-first
- **UTC run:** 2026-12-18T10:15:06Z (P7 VAL local)
- **builder_project:** capybara
- **run_mode:** `wave-20261218-capy-soa17-p5-gap` (P6 closed `2026-12-18T10:14:18Z`)
- **$auditReport:** [`audit-STORY-SCR-CAPY-SOA-17-command-first-debt-advance-2026-12-18.md`](./audit-STORY-SCR-CAPY-SOA-17-command-first-debt-advance-2026-12-18.md)
- **P5 SSOT:** [`p5-soa17-gap-decision-20261218.md`](../tasks/run-reports/p5-soa17-gap-decision-20261218.md) · Utc APPLY `2026-12-18T10:13:22Z`
- **$planFile:** `.cursor/plans/Capybara_builder.plan.md` · §safe-override SOA-17 P5 gap (`run_mode=wave-20261218-capy-soa17-p5-gap`)
- **$priorReaudit:** (unset)
- **Pkg tip:** `pkg-000181-20261214-capy-soa-17-command-first-debt-advance` · immutable pointer · **pkg-000182** `activation: none`
- Soft≠Live: Soft AC/gate PASS ≠ invent Live Pass / REQ-21 Accept · **≠ mark story lifecycle DONE** (OP **P8** only)

## Disposition completeness (P5)

| Check | Result |
|-------|--------|
| Disposition Present for all P4 gaps | **yes** (5 rows) |
| P6 claimed CLOSED for TASKED gaps | **yes** (t07 · t08 · t09) |
| follow_up | **complete** (`none` on TASKED rows) |
| Missing disposition | **0** |

→ P5 disposition+follow_up **complete** · ≠ `P5_DISPOSITION_INCOMPLETE`

## Delta vs P4 audit (gap evidence)

| Gap | P4 audit | P7 | Delta |
|-----|----------|-----|-------|
| F-COV-01 | OPEN (grep-only) | **CLOSED** | test L97–117 `runDebtLedgerOpFromCommand` + `emptyDebtCommand` · **6** grep |
| F-ARCH-01 | OPEN (transport fallbacks) | **CLOSED** (documented) | debt L149 · advance L142/L155 JSDoc F-ARCH-01 |
| F-DOC-01 | OPEN | **CLOSED** | backlog L6–8 · `backlog-stories/INDEX.md` |
| F-DOC-02 | OPEN | **CLOSED** | pipeline story · bullrun §SOA-17 · epic row 17 |
| F-INFO-01 | Info → P5 WAIVED | **WAIVED** (valid) | full suite not run VAL P7 |

→ **≠** `WAVE_STALLED_NO_DELTA` (TASKED gaps closed with evidence delta)

**Actionable gap wave:** правки по actionable gap-листу **выполнены** (P6 t07–t09 fact-verified) · **F-INFO-01** WAIVED recorded

## Commands (VAL)

```bash
cd capybara && npm test -- --grep "SOA-17"
# 6 passing @ 2026-12-18T10:15:06Z
```

## Disposition verify (P5 → P7)

| Gap | Sev | P5 | P6 claim | P7 result | Evidence |
|-----|-----|-----|----------|-----------|----------|
| F-COV-01 | Low | **TASKED** → t07 | **CLOSED** | **CLOSED** | `soa17-…-soft.test.js` L97–117 |
| F-ARCH-01 | Low | **TASKED** → t08 | **CLOSED** | **CLOSED** (documented boundary) | `debtLedgerOrchestratorService.js` L149 · `advanceLedgerOrchestratorService.js` L142 |
| F-DOC-01 | Low | **TASKED** → t09 | **CLOSED** | **CLOSED** | backlog · INDEX |
| F-DOC-02 | Low | **TASKED** → t09 | **CLOSED** | **CLOSED** | pipeline · bullrun §SOA-17 |
| F-INFO-01 | Info | **WAIVED** | — | **WAIVED** (valid) | info-nonblocking |

**P6 run-summary:** [`run-summary-20261218-1014-capy-soa-17-p5-gap.md`](../tasks/run-reports/run-summary-20261218-1014-capy-soa-17-p5-gap.md) — **confirmed on disk**

## Product AC spot-check Soft≠Live (≠ P8 lifecycle)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-H01 · H08 · H09 | gate PASS `2026-12-18T10:11:05Z` · **6** grep post-P6 | Pass Soft≠Live |
| Product gate on disk | retained | Pass Soft≠Live |
| Live Pass / REQ-21 Accept | not asserted | Documented |

**Product AC/DoD (gate on disk):** **yes** Soft≠Live  
**OPEN actionable gap-list:** **empty**  
**WAIVED recorded:** **F-INFO-01**  
**REQ-21 Accept / story lifecycle DONE:** **not asserted** — await **OP P8** Soft≠Live

## Counts

| OPEN (actionable) | incomplete TASKED | WAIVED recorded |
|-------------------|-------------------|-----------------|
| **0** | **0** | **1** |

OPEN invent product Med+ = **0**.

**Wave complete:** **yes**

## Verdict

**P7 PASS** Soft≠Live · gap wave complete · OPEN **0** · await **OP P8** · ≠ invent story lifecycle DONE

## Bullrun

Обновлено: `capybara/docs/tasks/bullrun-launch-index.md` — шапка HYGN/SOA-17 · chronology P7 · §SOA-17 story/t07–t09 P7 CLOSED