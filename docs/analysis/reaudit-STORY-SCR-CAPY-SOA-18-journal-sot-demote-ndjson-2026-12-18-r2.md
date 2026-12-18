# P7 Re-audit r2 — STORY-SCR-CAPY-SOA-18 (`journal-sot-demote-ndjson`)

- **Тип:** P7 gap-wave re-audit r2 Soft≠Live · analysis.mdc · code-first
- **UTC run:** 2026-12-18T10:27:42Z (P7 VAL local)
- **builder_project:** capybara
- **run_mode:** `wave-20261218-capy-soa18-p5-gap-r2` (P6 r2 closed `2026-12-18T10:27:00Z`)
- **$auditReport:** [`audit-STORY-SCR-CAPY-SOA-18-journal-sot-demote-ndjson-2026-12-18.md`](./audit-STORY-SCR-CAPY-SOA-18-journal-sot-demote-ndjson-2026-12-18.md)
- **P5 SSOT (r2):** [`p5-soa18-gap-r2-decision-20261218.md`](../tasks/run-reports/p5-soa18-gap-r2-decision-20261218.md) · Utc APPLY `2026-12-18T10:26:29Z`
- **$planFile:** `.cursor/plans/Capybara_builder.plan.md` · §safe-override SOA-18 P5 gap **r2** (`run_mode=wave-20261218-capy-soa18-p5-gap-r2`)
- **$priorReaudit:** [`reaudit-STORY-SCR-CAPY-SOA-18-journal-sot-demote-ndjson-2026-12-18.md`](./reaudit-STORY-SCR-CAPY-SOA-18-journal-sot-demote-ndjson-2026-12-18.md) · P7 **FAIL** `2026-12-18T10:24:41Z`
- **Pkg tip:** `pkg-000183-20261218-capy-soa-18-journal-sot-demote-ndjson` · immutable · **pkg-000185** gap r2 `activation: none`
- Soft≠Live: Soft AC/gate PASS ≠ invent Live Pass / REQ-21 Accept · **≠ mark story lifecycle DONE** (OP **P8** only)

## Disposition completeness (P5 r2)

| Check | Result |
|-------|--------|
| Disposition Present for P7 residual | **yes** (F-DOC-01 TASKED · others CLOSED/WAIVED) |
| P6 r2 claimed CLOSED | **yes** (t09 F-DOC-01) |
| follow_up | F-ARCH-01 OOS retain WAIVED |
| Missing disposition | **0** |

→ P5 r2 disposition **complete** · ≠ `P5_DISPOSITION_INCOMPLETE`

## Delta vs $priorReaudit (pass N-1)

| Gap | Prior P7 `2026-12-18T10:24:41Z` | P7 r2 | Delta |
|-----|--------------------------------|-------|-------|
| F-DOC-01 | **OPEN** (test fail) | **CLOSED** | `ndjsonLogWriter.js` L221–223 rephrased · grep **Absent** `appendFile` · test L76–84 pass |
| F-COV-01 | **CLOSED** | **CLOSED** (unchanged) | orch smoke retained |
| F-ARCH-01 | **WAIVED** | **WAIVED** (valid) | — |
| F-INFO-01 | **WAIVED** | **WAIVED** (valid) | — |
| SOA-18 tests | 10 pass · 1 fail | **11 pass** | +1 pass t07 |

→ **≠** `WAVE_STALLED_NO_DELTA` (F-DOC-01 closed; suite green)

**Cumulative wave (P4 → P7 r2):** правки по actionable gap-листу **выполнены** (F-COV-01 t06 · F-DOC-01 t09) · **F-ARCH-01** · **F-INFO-01** WAIVED recorded

## Commands (VAL)

```bash
cd capybara && npm test -- --grep "SOA-18"
# 11 passing @ 2026-12-18T10:27:42Z
```

## Disposition verify (P5 r2 → P7 r2)

| Gap | Sev | P5 r2 | P6 r2 | P7 r2 result | Evidence |
|-----|-----|-------|-------|--------------|----------|
| F-DOC-01 | Low | **TASKED** → t09 | **CLOSED** | **CLOSED** | JSDoc L221–223 · test L76–84 |
| F-COV-01 | Low | **CLOSED** (P7) | — | **CLOSED** (valid) | t06 smoke L108–175 |
| F-ARCH-01 | Low | **WAIVED** | — | **WAIVED** (valid) | OOS bank-core |
| F-INFO-01 | Info | **WAIVED** | — | **WAIVED** (valid) | info-nonblocking |

**P6 r2 run-summary:** [`run-summary-20261218-1026-capy-soa-18-p5-gap-r2.md`](../tasks/run-reports/run-summary-20261218-1026-capy-soa-18-p5-gap-r2.md) — **confirmed on disk**

## Product AC spot-check Soft≠Live (≠ P8 lifecycle)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-H03 · H08 · H09 | gate PASS · **11** grep post-r2 | Pass Soft≠Live |
| Product gate on disk | PASS `2026-12-18T10:20:37Z` retained | Pass Soft≠Live |
| Live Pass / REQ-21 Accept | not asserted | Documented |

**Product AC/DoD (gate on disk):** **yes** Soft≠Live  
**OPEN actionable gap-list:** **empty**  
**WAIVED recorded:** **F-ARCH-01** · **F-INFO-01**  
**REQ-21 Accept / story lifecycle DONE:** **not asserted** — await **OP P8** Soft≠Live

## Counts

| OPEN (actionable) | incomplete TASKED | WAIVED recorded |
|-------------------|-------------------|-----------------|
| **0** | **0** | **2** |

OPEN invent product Med+ = **0**.

**Wave complete:** **yes**

## Verdict

**P7 PASS** Soft≠Live (r2) · gap wave complete · OPEN **0** · await **OP P8** · prior FAIL reaudit retained on disk

## Bullrun

Обновлено: `capybara/docs/tasks/bullrun-launch-index.md` — P7 r2 PASS · §SOA-18 t09 · link **r2** reaudit