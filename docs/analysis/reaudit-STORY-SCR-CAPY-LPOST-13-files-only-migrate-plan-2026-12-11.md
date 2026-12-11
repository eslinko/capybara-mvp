# P7 Re-audit — STORY-SCR-CAPY-LPOST-13 (`files-only-migrate-plan`)

- **Тип:** P7 gap-wave re-audit Soft≠Live · analysis.mdc · code-first
- **UTC run:** 2026-12-11 (P7 VAL local)
- **builder_project:** capybara
- **run_mode:** `capylpost13_dec11_audit_followup` (P6 closed `2026-12-11T13:45:52Z`)
- **$auditReport:** [`audit-STORY-SCR-CAPY-LPOST-13-files-only-migrate-plan-2026-12-11.md`](./audit-STORY-SCR-CAPY-LPOST-13-files-only-migrate-plan-2026-12-11.md)
- **P5 SSOT:** [`p5-lpost13-gap-decision-20261211.md`](../tasks/run-reports/p5-lpost13-gap-decision-20261211.md) · Utc APPLY `2026-12-11T13:44:43Z`
- **$planFile:** `.cursor/plans/Capybara_builder.plan.md` · §safe-override LPOST-13 audit follow-up
- **$priorReaudit:** (unset)
- **Pkg tip:** `pkg-000157-20261211-capy-lpost-13-files-only-migrate-plan` · immutable Soft≠Live
- Soft≠Live: Soft AC/gate PASS ≠ invent Live migrate Pass / REQ-17 Done · **≠ mark story lifecycle DONE** (OP **P8** only)

## Disposition completeness (P5)

| Check | Result |
|-------|--------|
| Disposition Present for all P4 gaps | **yes** (5 rows: F-COV-01 · F-DOC-01/02 · F-DOC-03 · F-INFO-01) |
| P6 claimed CLOSED for TASKED gaps | **yes** (t06 · t07) |
| follow_up | **complete** (all `none`) |
| Missing disposition | **0** |

→ P5 disposition+follow_up **complete** · ≠ `P5_DISPOSITION_INCOMPLETE`

## Commands (VAL)

```bash
cd capybara && npm test -- --grep LPOST-13
# 5 passing @ P7 VAL (4 story + LPOST-03 t07 cross-ref)
```

## Disposition verify (P5 → P7)

| Gap | Sev | P5 | P6 claim | P7 result | Evidence |
|-----|-----|-----|----------|-----------|----------|
| F-COV-01 | Low | **TASKED** → t06 | **CLOSED** | **CLOSED** | `lpost13-files-only-migrate-plan-soft.test.js` L70–90 `mergeLedgerEventsByKey` payload wins on same key |
| F-DOC-01 | Low | **TASKED** → t07 | **CLOSED** | **CLOSED** | pipeline STORY-13 §Точки L41 `includePayload = false` post-P6 |
| F-DOC-02 | Low | **TASKED** → t07 | **CLOSED** | **CLOSED** | backlog Meta P6 · AC `[x]` L24–28 · §Verified L19–22 · §Точки L30–31 |
| F-DOC-03 | Info | **WAIVED** `info-nonblocking` | — | **WAIVED** (unchanged) | grep label 3 vs 5 mocha pattern · non-blocking |
| F-INFO-01 | Info | **WAIVED** `out-of-DoD` | — | **WAIVED** (unchanged) | live migrate CLI not run VAL |

**P6 run-summary:** [`run-summary-20261211-1345-capy-lpost-13-audit-followup.md`](../tasks/run-reports/run-summary-20261211-1345-capy-lpost-13-audit-followup.md) — **Confirmed on disk**

## Product AC spot-check Soft≠Live (≠ P8 lifecycle)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-LPOST-13a–d | `ledgerMigrateRunner.js` + **4** story tests · LPOST-03 t07 align | Pass Soft≠Live |
| Gate PASS disk | gate `2026-12-11T13:41:47Z` + P6 doc reconcile | Pass Soft≠Live |
| Live migrate apply | residual · F-INFO-01 WAIVED | Documented · ≠ invent |

**Product AC/DoD (gate on disk):** **yes** Soft≠Live  
**VAL code-backed AC (post-P6):** **yes** Soft≠Live  
**OPEN actionable gap-list:** **empty**  
**Non-empty residual (documented):** WAIVED **F-DOC-03** · **F-INFO-01**  
**Builder story lifecycle DONE (post-P8):** **not asserted by VAL P7** — await **OP P8** Soft≠Live

## Counts

| OPEN (actionable) | incomplete TASKED | WAIVED recorded |
|-------------------|-------------------|-----------------|
| **0** | **0** | **2** (F-DOC-03 · F-INFO-01) |

OPEN invent product Med+ = **0**.

**Wave complete:** **yes** (0 OPEN · 0 incomplete TASKED).

## Verdict

**P7 PASS Soft≠Live** — **правки по actionable gap-листу выполнены** (F-COV-01 · F-DOC-01 · F-DOC-02 **CLOSED** via P6 **t06–t07**); **WAIVED recorded** for F-DOC-03 · F-INFO-01.

**Stop-rule:** `$priorReaudit` unset · first P7 pass · ≠ `WAVE_STALLED_NO_DELTA`.

## Bullrun

Обновлено: `capybara/docs/tasks/bullrun-launch-index.md` — шапка LPOST-13 · chronology P7 · таблица story/t06–t07.