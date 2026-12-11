# P7 Re-audit — STORY-SCR-CAPY-LPOST-07 (`writes-new-tables-only`)

- **Тип:** P7 gap-wave re-audit Soft≠Live · analysis.mdc · code-first
- **UTC run:** 2026-12-11 (P7 VAL local)
- **builder_project:** capybara
- **run_mode:** `capylpost07_dec11_audit_followup` (P6 closed `2026-12-11T11:08:16Z`)
- **$auditReport:** [`audit-STORY-SCR-CAPY-LPOST-07-writes-new-tables-only-2026-12-11.md`](./audit-STORY-SCR-CAPY-LPOST-07-writes-new-tables-only-2026-12-11.md)
- **P5 SSOT:** [`p5-lpost07-gap-decision-20261211.md`](../tasks/run-reports/p5-lpost07-gap-decision-20261211.md) · Utc APPLY `2026-12-11T11:06:53Z`
- **$planFile:** `.cursor/plans/Capybara_builder.plan.md` · §safe-override LPOST-07 audit follow-up
- **$priorReaudit:** (unset)
- **Pkg tip:** `pkg-000152-20261211-capy-lpost-07-writes-new-tables-only` · immutable Soft≠Live
- Soft≠Live: Soft AC/gate PASS ≠ invent Live Pass / REQ-17 Done / full suite green · **≠ mark story lifecycle DONE** (OP **P8** only)

## Disposition completeness (P5)

| Check | Result |
|-------|--------|
| Disposition Present for all P4 gaps | **yes** (6 rows) |
| P6 claimed CLOSED for TASKED gaps | **yes** (t06 · t07) |
| follow_up | **complete** (`new_story` → LPOST-10 draft on disk) |
| Missing disposition | **0** |

→ P5 disposition+follow_up **complete** · ≠ `P5_DISPOSITION_INCOMPLETE`

## Commands (VAL)

```bash
cd capybara && npm test -- --grep LPOST-07
# 9 passing @ P7 VAL

cd capybara && npm test 2>&1 | rg '(passing|failing)'
# 743 passing · 129 failing @ P7 VAL
```

## Disposition verify (P5 → P7)

| Gap | Sev | P5 | P6 claim | P7 result | Evidence |
|-----|-----|-----|----------|-----------|----------|
| F-COV-01 | Low | **TASKED** → t06 | **CLOSED** | **CLOSED** | `lpost07-writes-new-tables-only-soft.test.js` L216–249 `appendAdvanceEvent` · `_writeSweepJournal` · `EJOURNAL_STORE_REQUIRED` |
| F-TEST-01 | Low | **TASKED** → t06 | **CLOSED** | **CLOSED** | same file L187–214 create→`set-due` chain · `due_on` + `set_due` · 0 postings |
| F-DOC-01 | Low | **TASKED** → t07 | **CLOSED** | **CLOSED** | pipeline `STORY-SCR-CAPY-LPOST-07-….md` §Verified L24–33 · backlog STORY-07 §Verified L18–25 · no stale `fs.appendFile` hole text |
| F-SUITE-01 | Info | **WAIVED** `out-of-DoD` | **new_story** | **WAIVED** (unchanged) | full suite **129** fail @ P7 · draft [`STORY-SCR-CAPY-LPOST-10-unit-suite-journal-store-inject.md`](../tasks/backlog-stories/capybara-ledger-postings-and-documents/STORY-SCR-CAPY-LPOST-10-unit-suite-journal-store-inject.md) Present |
| F-INFO-01 | Info | **WAIVED** `out-of-DoD` | — | **WAIVED** (unchanged) | `PostgresJournalStore` list/upsert legacy · handoff LPOST-08 |
| F-REG-01 | Info | **WAIVED** `info-nonblocking` | — | **WAIVED** (unchanged) | residual suite red expected until LPOST-10 |

**P6 run-summary:** [`run-summary-20261211-1108-capy-lpost-07-audit-followup.md`](../tasks/run-reports/run-summary-20261211-1108-capy-lpost-07-audit-followup.md) — **Confirmed on disk**

## Product AC spot-check Soft≠Live (≠ P8 lifecycle)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-LPOST-07a–d (grep scope) | writers fail-closed + §4 set-due · **9** LPOST-07 tests | Pass Soft≠Live |
| Gate PASS disk | `story-acceptance-gate-…` `2026-12-11T11:03:06Z` | Pass Soft≠Live |
| Pipeline Target AC `[ ]` unchecked | epic STORY-07 L35–39 · backlog L27–31 | **Info** lifecycle/doc · ≠ OPEN P5 gap |
| Full `npm test` green | **129** failing | **Residual** · F-SUITE-01 WAIVED · LPOST-10 |

**Product AC/DoD (gate on disk):** **yes** Soft≠Live  
**VAL code-backed AC (post-P6):** **yes** Soft≠Live (`grep LPOST-07` **9** pass)  
**OPEN actionable gap-list:** **empty** (0 OPEN · 0 incomplete TASKED)  
**Builder story lifecycle DONE (post-P8):** **not asserted by VAL P7** — await **OP P8** Soft≠Live

## Counts

| OPEN (actionable) | incomplete TASKED | WAIVED recorded |
|-------------------|-------------------|-----------------|
| **0** | **0** | **3** (F-SUITE-01 · F-INFO-01 · F-REG-01) |

OPEN invent product Med+ = **0**.

**Wave complete:** **yes** (0 OPEN · 0 incomplete TASKED).

## Verdict

**P7 PASS Soft≠Live** — **правки по actionable gap-листу выполнены** (F-COV-01 · F-TEST-01 · F-DOC-01 **CLOSED** via P6 **t06–t07**); **WAIVED recorded** for F-SUITE-01 (LPOST-10 draft Present) · F-INFO-01 · F-REG-01.

**Stop-rule:** `$priorReaudit` unset · first P7 pass · ≠ `WAVE_STALLED_NO_DELTA`.

## Bullrun

Обновлено: `capybara/docs/tasks/bullrun-launch-index.md` — шапка LPOST-07 · chronology P7 · таблица story/t06–t07.