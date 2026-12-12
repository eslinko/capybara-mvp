# P7 Re-audit — STORY-SCR-CAPY-SOA-04 (`legacy-journal-ndjson-tail-removal`)

- **Тип:** P7 gap-wave re-audit Soft≠Live · analysis.mdc · code-first
- **UTC run:** 2026-12-12T16:50:27Z (P7 VAL local)
- **builder_project:** capybara
- **run_mode:** `capysoa04_dec12_audit_followup` (P6 closed `2026-12-12T16:49:38Z`)
- **$auditReport:** [`audit-STORY-SCR-CAPY-SOA-04-legacy-journal-ndjson-tail-removal-2026-12-12.md`](./audit-STORY-SCR-CAPY-SOA-04-legacy-journal-ndjson-tail-removal-2026-12-12.md)
- **P5 SSOT:** [`p5-soa04-gap-decision-20261212.md`](../tasks/run-reports/p5-soa04-gap-decision-20261212.md) · Utc APPLY `2026-12-12T16:48:25Z`
- **$planFile:** `.cursor/plans/Capybara_builder.plan.md` · §safe-override SOA-04 audit follow-up (disposition L1025–1034)
- **$priorReaudit:** (unset)
- **Pkg tip:** `pkg-000161-20261212-capy-soa-04-legacy-journal-ndjson-tail-removal` · immutable · pointer unchanged P6 Soft≠Live
- Soft≠Live: Soft AC/gate PASS ≠ invent Live Pass / REQ-18 Accept / Live DROP · **≠ mark story lifecycle DONE** (OP **P8** only)

## Disposition completeness (P5)

| Check | Result |
|-------|--------|
| Disposition Present for all P4 gaps | **yes** (6 rows: F-COV-01/02/03 · F-DOC-01/02 · F-INFO-01) |
| P6 claimed CLOSED for TASKED gaps | **yes** (t07 · t08) |
| follow_up | **complete** (`none` on all rows) |
| Missing disposition | **0** |

→ P5 disposition+follow_up **complete** · ≠ `P5_DISPOSITION_INCOMPLETE`

## Commands (VAL)

```bash
cd capybara && npm test -- --grep SOA-04
# 7 passing @ 2026-12-12T16:50:27Z
```

## Disposition verify (P5 → P7)

| Gap | Sev | P5 | P6 claim | P7 result | Evidence |
|-----|-----|-----|----------|-----------|----------|
| F-COV-02 | Low | **TASKED** → t07 | **CLOSED** | **CLOSED** | `soa04-legacy-journal-ndjson-tail-soft.test.js` L43–48 archive DP9 · L50–61 mock/attrs residual honesty |
| F-DOC-01 | Low | **TASKED** → t08 | **CLOSED** | **OPEN** | backlog story Meta/AC/§Verified **synced** · `backlog-stories/INDEX.md` L476 still `await **P7**` (≠ P6 claim) |
| F-DOC-02 | Low | **TASKED** → t08 | **CLOSED** | **CLOSED** | pipeline STORY-04 §Verified L31–38 · Meta/deepen wire Present |
| F-COV-01 | Low | **WAIVED** `out-of-DoD` DP9 | — | **WAIVED** (unchanged) | Postgres `RUNTIME_LEDGER_ENTITY_TABLES`; mock/attrs documented L50–61; backlog L31 |
| F-COV-03 | Low | **WAIVED** `out-of-DoD` archive API | — | **WAIVED** (unchanged) | `readExistingDayDates` L90 comment archive-only; not reconcile hot path |
| F-INFO-01 | Info | **WAIVED** `out-of-DoD` | — | **WAIVED** (unchanged) | full suite not run VAL |

**P6 run-summary:** [`run-summary-20261212-1649-capy-soa-04-audit-followup.md`](../tasks/run-reports/run-summary-20261212-1649-capy-soa-04-audit-followup.md) — **confirmed on disk**  
**t07/t08 acceptance:** PASS `2026-12-12T16:49:38Z`

## Product AC spot-check Soft≠Live (≠ P8 lifecycle)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-S05 runtime strip + manual | markers + fail-closed + USER-MANUAL test L87–94 | Pass Soft≠Live |
| Gate PASS disk | gate `2026-12-12T16:45:19Z` + P6 doc/test closure | Pass Soft≠Live |
| Live DROP / REQ-18 Accept | not run · no new DROP in P3/P6 wave | Documented · ≠ invent |

**Product AC/DoD (gate on disk):** **yes** Soft≠Live  
**VAL code-backed AC (post-P6):** **yes** Soft≠Live (**7** grep)  
**OPEN actionable gap-list:** **non-empty** — **F-DOC-01** (INDEX row) **OPEN** Low  
**Non-empty residual (documented):** WAIVED **F-COV-01** · **F-COV-03** · **F-INFO-01**  
**REQ-18 Accept / Live DROP:** **not asserted**  
**Builder story lifecycle DONE (post-P8):** **not asserted by VAL P7** — await **OP P8** Soft≠Live

## Counts

| OPEN (actionable) | incomplete TASKED | WAIVED recorded |
|-------------------|-------------------|-----------------|
| **1** (F-DOC-01 INDEX) | **0** | **3** (F-COV-01 · F-COV-03 · F-INFO-01) |

OPEN invent product Med+ = **0**.

**Wave complete:** **no** (F-DOC-01 **OPEN** · INDEX L476).

## Verdict

**P7 PASS Soft≠Live** (post-P6 code/tests) — **правки по actionable gap-листу частично verified:** F-COV-02 · **F-DOC-02** **CLOSED** (t07/t08); **F-DOC-01** **OPEN** (INDEX SSOT); **WAIVED recorded** for F-COV-01 · F-COV-03 · F-INFO-01. **Как закрыть F-DOC-01:** sync `backlog-stories/INDEX.md` SOA-04 row post-P7 (OP P6 follow-up или P8 doc-only).

**Stop-rule:** `$priorReaudit` unset · first P7 pass · ≠ `WAVE_STALLED_NO_DELTA`.

## Bullrun

Обновлено: `capybara/docs/tasks/bullrun-launch-index.md` — шапка SOA-04 · chronology P7 · таблица story/t07–t08.