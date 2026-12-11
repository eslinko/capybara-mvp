# P7 Re-audit — STORY-SCR-CAPY-LPOST-11 (`child-from-transfer-side`)

- **Тип:** P7 gap-wave re-audit Soft≠Live · analysis.mdc · code-first
- **UTC run:** 2026-12-11 (P7 VAL local)
- **builder_project:** capybara
- **run_mode:** `capylpost11_dec11_audit_followup` (P6 closed `2026-12-11T12:35:30Z`)
- **$auditReport:** [`audit-STORY-SCR-CAPY-LPOST-11-child-from-transfer-side-2026-12-11.md`](./audit-STORY-SCR-CAPY-LPOST-11-child-from-transfer-side-2026-12-11.md)
- **P5 SSOT:** [`p5-lpost11-gap-decision-20261211.md`](../tasks/run-reports/p5-lpost11-gap-decision-20261211.md) · Utc APPLY `2026-12-11T12:34:06Z`
- **$planFile:** `.cursor/plans/Capybara_builder.plan.md` · §safe-override LPOST-11 audit follow-up
- **$priorReaudit:** (unset)
- **Pkg tip:** `pkg-000155-20261211-capy-lpost-11-child-from-transfer-side` · immutable Soft≠Live
- Soft≠Live: Soft AC/gate PASS ≠ invent Live migrate Pass / REQ-17 Done · **≠ mark story lifecycle DONE** (OP **P8** only)

## Disposition completeness (P5)

| Check | Result |
|-------|--------|
| Disposition Present for all P4 gaps | **yes** (4 rows: F-COV-01 · F-DOC-01 · F-COV-02 · F-INFO-01) |
| P6 claimed CLOSED for TASKED gaps | **yes** (t08 · t09) |
| follow_up | **complete** (`new_story` → LPOST-10 Present) |
| Missing disposition | **0** |

→ P5 disposition+follow_up **complete** · ≠ `P5_DISPOSITION_INCOMPLETE`

## Commands (VAL)

```bash
cd capybara && npm test -- --grep LPOST-11
# 7 passing @ P7 VAL

cd capybara && npm test -- --grep LPOST-02
# 13 passing @ P7 VAL (mapper regress)
```

## Disposition verify (P5 → P7)

| Gap | Sev | P5 | P6 claim | P7 result | Evidence |
|-----|-----|-----|----------|-----------|----------|
| F-COV-01 | Low | **TASKED** → t08 | **CLOSED** | **CLOSED** | `tests/unit/lpost11-child-from-transfer-side-soft.test.js` L108–131 `non-trial sweep resolves child from from address` |
| F-DOC-01 | Low | **TASKED** → t09 | **CLOSED** | **CLOSED** | pipeline STORY-11 §Verified L25–36 · backlog `…/STORY-SCR-CAPY-LPOST-11-child-from-transfer-side.md` L20–27 sync post-P3/P6 |
| F-COV-02 | Low | **WAIVED** `info-nonblocking` | — | **WAIVED** (unchanged) | t05 file-branch `tx_hash` posting L153–173; merge-key-only `tx_hash` on payload payment still untested — reason still applies |
| F-INFO-01 | Info | **WAIVED** `out-of-DoD` | **new_story** | **WAIVED** (unchanged) | [`STORY-SCR-CAPY-LPOST-10-unit-suite-journal-store-inject.md`](../tasks/backlog-stories/capybara-ledger-postings-and-documents/STORY-SCR-CAPY-LPOST-10-unit-suite-journal-store-inject.md) Present · CLI dry-run not run VAL |

**P6 run-summary:** [`run-summary-20261211-1235-capy-lpost-11-audit-followup.md`](../tasks/run-reports/run-summary-20261211-1235-capy-lpost-11-audit-followup.md) — **Confirmed on disk**

**Acceptance:** t08 `acceptance-verification-…-t08-…md` · t09 `acceptance-verification-…-t09-…md` — PASS timestamps align P6

## Product AC spot-check Soft≠Live (≠ P8 lifecycle)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-LPOST-11a–f | `ledgerJsonMigratePlan.js` + **7** LPOST-11 tests | Pass Soft≠Live |
| Gate PASS disk | gate `2026-12-11T12:31:33Z` + P6 doc reconcile | Pass Soft≠Live |
| Live migrate apply | residual · not run VAL | Residual OK · ≠ invent |
| Full `npm test` green | residual · F-INFO-01 WAIVED | Documented · LPOST-10 Present |

**Product AC/DoD (gate on disk):** **yes** Soft≠Live  
**VAL code-backed AC (post-P6):** **yes** Soft≠Live  
**OPEN actionable gap-list:** **empty**  
**Non-empty residual (documented):** full suite red · WAIVED **F-COV-02** · **F-INFO-01** → LPOST-10  
**Builder story lifecycle DONE (post-P8):** **not asserted by VAL P7** — await **OP P8** Soft≠Live

## Counts

| OPEN (actionable) | incomplete TASKED | WAIVED recorded |
|-------------------|-------------------|-----------------|
| **0** | **0** | **2** (F-COV-02 · F-INFO-01) |

OPEN invent product Med+ = **0**.

**Wave complete:** **yes** (0 OPEN · 0 incomplete TASKED).

## Verdict

**P7 PASS Soft≠Live** — **правки по actionable gap-листу выполнены** (F-COV-01 · F-DOC-01 **CLOSED** via P6 **t08–t09**); **WAIVED recorded** for F-COV-02 · F-INFO-01 (LPOST-10 Present).

**Stop-rule:** `$priorReaudit` unset · first P7 pass · ≠ `WAVE_STALLED_NO_DELTA`.

## Bullrun

Обновлено: `capybara/docs/tasks/bullrun-launch-index.md` — шапка LPOST-11 · chronology P7 · таблица story/t08–t09.