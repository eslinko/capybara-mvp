# P7 Re-audit — STORY-SCR-CAPY-SOA-05 (`debt-advance-read-soa`)

- **Тип:** P7 gap-wave re-audit Soft≠Live · analysis.mdc · code-first
- **UTC run:** 2026-12-13T15:50:59Z (P7 VAL local)
- **builder_project:** capybara
- **run_mode:** `capysoa05_dec13_audit_followup` (P6 closed `2026-12-13T15:49:51Z`)
- **$auditReport:** [`audit-STORY-SCR-CAPY-SOA-05-debt-advance-read-soa-2026-12-13.md`](./audit-STORY-SCR-CAPY-SOA-05-debt-advance-read-soa-2026-12-13.md)
- **P5 SSOT:** [`p5-soa05-gap-decision-20261213.md`](../tasks/run-reports/p5-soa05-gap-decision-20261213.md) · Utc APPLY `2026-12-13T15:48:21Z`
- **$planFile:** `.cursor/plans/Capybara_builder.plan.md` · §safe-override SOA-05 audit follow-up (disposition L1026–1035)
- **$priorReaudit:** (unset)
- **Pkg tip:** `pkg-000162-20261213-capy-soa-05-debt-advance-read-soa` · immutable · pointer unchanged P6 Soft≠Live
- Soft≠Live: Soft AC/gate PASS ≠ invent Live Pass / REQ-19 Accept · **≠ mark story lifecycle DONE** (OP **P8** only)

## Disposition completeness (P5)

| Check | Result |
|-------|--------|
| Disposition Present for all P4 gaps | **yes** (6 rows: F-COV-01/02 · F-DOC-01/02/03 · F-INFO-01) |
| P6 claimed CLOSED for TASKED gaps | **yes** (t09 · t10 · t11) |
| follow_up | **complete** (`none` on all rows) |
| Missing disposition | **0** |

→ P5 disposition+follow_up **complete** · ≠ `P5_DISPOSITION_INCOMPLETE`

## Delta vs P4 audit (gap evidence)

| Gap | P4 audit | P7 | Delta |
|-----|----------|-----|-------|
| F-COV-02 | OPEN (summary-only grep) | **CLOSED** | `soa05-…-soft.test.js` L138–180 `debt.show` / `advance.show` · gate L19 **8** grep |
| F-DOC-01 | OPEN | **CLOSED** | backlog AC `[x]` · §Verified post-P3 · `INDEX.md` L486 |
| F-DOC-02 | OPEN | **CLOSED** | pipeline story subtasks Done · §Verified · Gate **PASS** L79 |
| F-DOC-03 | OPEN | **CLOSED** | t01 README Code Facts Present (e.g. L21–24) |
| F-COV-01 | OPEN (audit) → P5 WAIVED | **WAIVED** | DP2 Action thin delegate unchanged · invoker service path Pass |
| F-INFO-01 | Info OPEN → P5 WAIVED | **WAIVED** | full suite not run VAL |

→ **≠** `WAVE_STALLED_NO_DELTA` (TASKED gaps closed with evidence delta)

## Commands (VAL)

```bash
cd capybara && npm test -- --grep SOA-05
# 8 passing @ 2026-12-13T15:50:59Z
```

## Disposition verify (P5 → P7)

| Gap | Sev | P5 | P6 claim | P7 result | Evidence |
|-----|-----|-----|----------|-----------|----------|
| F-COV-02 | Low | **TASKED** → t09 | **CLOSED** | **CLOSED** | tests L138–180 · acceptance t09 PASS `15:49:51Z` |
| F-DOC-01 | Low | **TASKED** → t10 | **CLOSED** | **CLOSED** | `backlog-stories/…/STORY-SCR-CAPY-SOA-05-…md` Meta/AC/§Verified · `INDEX.md` L486 |
| F-DOC-02 | Low | **TASKED** → t10 | **CLOSED** | **CLOSED** | pipeline `STORY-SCR-CAPY-SOA-05-…md` L32–79 · acceptance t10 PASS |
| F-DOC-03 | Low | **TASKED** → t11 | **CLOSED** | **CLOSED** | t01/t06/t07 README Code Facts · acceptance t11 PASS |
| F-COV-01 | Low | **WAIVED** `out-of-DoD` | — | **WAIVED** (valid) | `DebtLedgerAction.execute` L390–412 delegates to `soa/*ReadService`; hot paths invoker/manager → `executeDebtAdvanceReadFromEnv` |
| F-INFO-01 | Info | **WAIVED** `out-of-DoD` | — | **WAIVED** (valid) | full `npm test` not run VAL P7 |

**P6 chronology:** `bullrun-launch-index.md` Run Reports `2026-12-13T15:49:51Z` · OPEN TASKED **0**  
**Dedicated P6 run-summary:** absent on disk · acceptance t09–t11 + code verify used

## Product AC spot-check Soft≠Live (≠ P8 lifecycle)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-M01–M03/M08 debt/advance reads | **8** SOA-05 grep · gate PASS disk L19 | Pass Soft≠Live |
| AC-M05 statement no regress | not re-run VAL P7 (P4 **7** SOA-03) | Documented · ≠ blocker |
| Live Pass / REQ-19 Accept | not asserted | Documented |

**Product AC/DoD (gate on disk):** **yes** (`2026-12-13T15:44:59Z` product · gate AC row **8** grep post-t09) Soft≠Live  
**OPEN actionable gap-list:** **empty**  
**WAIVED recorded:** **F-COV-01** · **F-INFO-01**  
**REQ-19 Accept / story lifecycle DONE:** **not asserted** — await **OP P8** Soft≠Live

## Counts

| OPEN (actionable) | incomplete TASKED | WAIVED recorded |
|-------------------|-------------------|-----------------|
| **0** | **0** | **2** |

OPEN invent product Med+ = **0**.

**Wave complete:** **yes**

## Verdict

**P7 PASS Soft≠Live** — **правки по actionable gap-листу выполнены** (**F-COV-02** · **F-DOC-01** · **F-DOC-02** · **F-DOC-03** **CLOSED** via P6 **t09**–**t11**); **WAIVED recorded** for F-COV-01 · F-INFO-01.

**Stop-rule:** `$priorReaudit` unset · first P7 gap pass · evidence delta vs P4 audit present · ≠ stall.

## Bullrun

Обновлено: `capybara/docs/tasks/bullrun-launch-index.md` — шапка SOA-05 · chronology P7 · таблица story/t09–t11.