# P7 Re-audit — STORY-SCR-CAPY-SOA-15 (`format-amount-human-soa`)

- **Тип:** P7 gap-wave re-audit Soft≠Live · analysis.mdc · code-first
- **UTC run:** 2026-12-14T13:03:11Z (P7 VAL local)
- **builder_project:** capybara
- **run_mode:** `wave-20261214-capy-soa15-p5-gap` (P6 closed `2026-12-14T13:02:12Z`)
- **$auditReport:** [`audit-STORY-SCR-CAPY-SOA-15-format-amount-human-soa-2026-12-14.md`](./audit-STORY-SCR-CAPY-SOA-15-format-amount-human-soa-2026-12-14.md)
- **P5 SSOT:** [`p5-soa15-gap-decision-20261214.md`](../tasks/run-reports/p5-soa15-gap-decision-20261214.md) · Utc APPLY `2026-12-14T13:00:57Z`
- **$planFile:** `.cursor/plans/Capybara_builder.plan.md` · §safe-override SOA-15 P5 gap (`run_mode=wave-20261214-capy-soa15-p5-gap`)
- **$priorReaudit:** (unset)
- **Pkg tip:** `pkg-000177-20261214-capy-soa-15-format-amount-human-soa` · immutable pointer · **pkg-000178** `activation: none`
- Soft≠Live: Soft AC/gate PASS ≠ invent Live Pass / REQ-21 Accept · **≠ mark story lifecycle DONE** (OP **P8** only)

## Disposition completeness (P5)

| Check | Result |
|-------|--------|
| Disposition Present for all P4 gaps | **yes** (7 rows) |
| P6 claimed CLOSED for TASKED gaps | **yes** (t07 · t08 · t09) |
| follow_up | **complete** (`none` all TASKED) |
| Missing disposition | **0** |

→ P5 disposition+follow_up **complete** · ≠ `P5_DISPOSITION_INCOMPLETE`

## Delta vs P4 audit (gap evidence)

| Gap | P4 audit | P7 | Delta |
|-----|----------|-----|-------|
| F-COV-01 | OPEN (2 golden cases) | **CLOSED** | test L33–36 thousands/trim · **8** grep |
| F-COV-02 | OPEN (grep only debtAmount) | **CLOSED** | `formatRawAmount` assert L38–41 |
| F-ARCH-01 | OPEN (triple re-export) | **CLOSED** | `sweepOrchestratorService.js` header L5–6 · t08 |
| F-DOC-01 | OPEN | **CLOSED** | backlog checked AC · INDEX L514 |
| F-DOC-02 | OPEN | **CLOSED** | pipeline · bullrun §SOA-15 t07–t09 |
| F-REG-01 | Info → P5 WAIVED | **WAIVED** (valid) | journalStore integration ≠ formatter |
| F-INFO-01 | Info → P5 WAIVED | **WAIVED** (valid) | full suite not run VAL P7 |

→ **≠** `WAVE_STALLED_NO_DELTA` (TASKED gaps closed with evidence delta)

## Commands (VAL)

```bash
cd capybara && npm test -- --grep "SOA-15"
# 8 passing @ 2026-12-14T13:03:11Z
```

## Disposition verify (P5 → P7)

| Gap | Sev | P5 | P6 claim | P7 result | Evidence |
|-----|-----|-----|----------|-----------|----------|
| F-COV-01 | Low | **TASKED** → t07 | **CLOSED** | **CLOSED** | `soa15-…-soft.test.js` L33–36 |
| F-COV-02 | Low | **TASKED** → t07 | **CLOSED** | **CLOSED** | L38–41 `formatRawAmount` |
| F-ARCH-01 | Low | **TASKED** → t08 | **CLOSED** | **CLOSED** | sweep orch JSDoc L5–6 |
| F-DOC-01 | Low | **TASKED** → t09 | **CLOSED** | **CLOSED** | backlog · INDEX |
| F-DOC-02 | Low | **TASKED** → t09 | **CLOSED** | **CLOSED** | pipeline · bullrun |
| F-REG-01 | Info | **WAIVED** | — | **WAIVED** (valid) | info-nonblocking |
| F-INFO-01 | Info | **WAIVED** | — | **WAIVED** (valid) | info-nonblocking |

**P6 run-summary:** [`run-summary-20261214-1302-capy-soa-15-p5-gap.md`](../tasks/run-reports/run-summary-20261214-1302-capy-soa-15-p5-gap.md) — **confirmed on disk**

## Product AC spot-check Soft≠Live (≠ P8 lifecycle)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-H07…H09 | gate PASS · **8** grep post-P6 · **U-fmt** `soa/lib/formatAmountHuman.js` | Pass Soft≠Live |
| Product gate on disk | `2026-12-14T12:59:07Z` retained | Pass Soft≠Live |
| REQ-21 Accept / Live Pass | not asserted | Documented |

**Product AC/DoD (gate on disk):** **yes** Soft≠Live  
**OPEN actionable gap-list:** **empty**  
**WAIVED recorded:** **F-REG-01** · **F-INFO-01**  
**REQ-21 Accept / story lifecycle DONE:** **not asserted** — await **OP P8** Soft≠Live

## Counts

| OPEN (actionable) | incomplete TASKED | WAIVED recorded |
|-------------------|-------------------|-----------------|
| **0** | **0** | **2** |

OPEN invent product Med+ = **0**.

**Wave complete:** **yes**

## Verdict

**P7 PASS Soft≠Live** — **правки по actionable gap-листу выполнены** (**F-COV-01** · **F-COV-02** · **F-ARCH-01** · **F-DOC-01** · **F-DOC-02** **CLOSED** via P6 **t07**–**t09**); **WAIVED recorded** F-REG-01 · F-INFO-01.

**Stop-rule:** `$priorReaudit` unset · first P7 gap pass · evidence delta vs P4 present · ≠ stall.

## Bullrun

Обновлено: `capybara/docs/tasks/bullrun-launch-index.md` — шапка SOA-15 · chronology P7 · таблица §SOA-15 story/gate/t07–t09.