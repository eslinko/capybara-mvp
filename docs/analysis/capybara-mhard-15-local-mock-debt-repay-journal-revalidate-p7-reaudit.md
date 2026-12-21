# P7 Re-audit — STORY-SCR-CAPY-MHARD-15 (`local-mock-debt-repay-journal-revalidate`)

- **Тип:** P7 gap-wave re-audit Soft≠Live · analysis.mdc
- **UTC run:** `2026-12-21T11:15:51Z` (`builder_resolve_queue.py --print-utc-now`)
- **builder_project:** capybara
- **run_mode:** `capymhard15_dec21_p5_gap` (P6 closed `2026-12-21T11:14:31Z`)
- **$auditReport:** [`capybara-mhard-15-local-mock-debt-repay-journal-revalidate-p4-audit.md`](./capybara-mhard-15-local-mock-debt-repay-journal-revalidate-p4-audit.md)
- **$priorReaudit:** (unset — first P7 wave)
- **P5 SSOT:** [`p5-mhard15-gap-decision-20261221.md`](../tasks/run-reports/p5-mhard15-gap-decision-20261221.md) · Utc APPLY `2026-12-21T11:11:35Z`
- **$planFile:** `.cursor/plans/Capybara_builder.plan.md` · §safe-override `capymhard15_dec21_p5_gap`
- **Pkg tip:** `pkg-000215-20261221-capy-mhard-15-local-mock-debt-repay-journal-revalidate` · **pkg-000216** gap `activation: none`
- Soft≠Live: product gate **PASS** (local) · **≠** Live Pass / REQ-15 Accept · **≠** lifecycle DONE · MHARD-12/13 **BLOCKED**

## Disposition completeness (P5)

| Check | Result |
|-------|--------|
| Disposition Present for all P4 gaps | **yes** (7 IDs) |
| P6 claimed CLOSED for TASKED gaps | **claimed yes** (t07 · t08 · t09) |
| follow_up | **complete** (`none`) |
| Missing disposition | **0** |

→ P5 disposition+follow_up **complete** · ≠ `P5_DISPOSITION_INCOMPLETE`

## Delta vs P4 audit (gap evidence)

| Gap | P4 audit | P7 | Delta |
|-----|----------|-----|-------|
| F-DOC-01 | Low OPEN | **OPEN** | Verified L37–44 synced · **Nested T t02 L70** still stale |
| F-DOC-02 | Low OPEN | **CLOSED** | Meta L14 gate PASS · Validation Gate L78–83 `[x]` |
| F-DOC-03 | Low OPEN | **CLOSED** | dashboard L200 Product Done · Updated `11:14:31Z` |
| F-SCOPE-01 | Low OPEN | **CLOSED** | dump `111418640Z` E32–E40 **0** skip · all pass/fail |
| F-REG-01 | Low OPEN | **CLOSED** | MHARD-15 script ≠ write MHARD-12 · dirty execute-evidence documented P6 |
| F-EVID-01 | Low OPEN | **CLOSED** | `rg -i bearer` MHARD-15 evidence **0** · dual-auth wording |
| F-INFO-01 | Info WAIVED | **WAIVED** | matrix E10/E11 satisfies AC-H15-02 |

→ **≠** `WAVE_STALLED_NO_DELTA` (gaps moved · one partial doc OPEN)

## Disposition verify (P5 → P7)

| Gap | Sev | P5 | P6 claim | P7 result | Evidence |
|-----|-----|-----|----------|-----------|----------|
| F-DOC-01 | Low | **TASKED** t07 | **CLOSED** | **OPEN** | [`STORY-SCR-CAPY-MHARD-15-…`](../../backlog-stories/capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate.md) L37–44 **ok** · L70 `mapper L68 type repay` **≠** L18 `repay-settled` |
| F-DOC-02 | Low | **TASKED** t07 | **CLOSED** | **CLOSED** | Meta L14–15 · Validation Gate synced |
| F-DOC-03 | Low | **TASKED** t07 | **CLOSED** | **CLOSED** | [`capybara-backlog-dashboard.md`](../tasks/capybara-backlog-dashboard.md) L200 |
| F-SCOPE-01 | Low | **TASKED** t08 | **CLOSED** | **CLOSED** | evidence L21 · [`/tmp/mhard15-matrix-2026-12-21T111418640Z.json`](/tmp/mhard15-matrix-2026-12-21T111418640Z.json) E35–E40 **fail** (not skip) |
| F-REG-01 | Low | **TASKED** t09 | **CLOSED** | **CLOSED** | evidence L24–27 · `git diff` execute-evidence still +9/-1 **documented** · rerun-after-lpost14 unchanged |
| F-EVID-01 | Low | **TASKED** t09 | **CLOSED** | **CLOSED** | evidence L13–14 dual-auth · E71 «dual-auth token» |
| F-INFO-01 | Info | **WAIVED** | n/a | **WAIVED** | standalone probe unknown · matrix contour **pass** |

**P6 run-summary:** [`run-summary-20261221-1114-capy-mhard-15-p6-gap.md`](../tasks/run-reports/run-summary-20261221-1114-capy-mhard-15-p6-gap.md) — **confirmed**

**t07/t08/t09 README:** P6 Done `2026-12-21T11:14:31Z` on disk — **confirmed**

**Actionable gap wave:** P6 executed t07–t09; **правки по actionable gap-листу выполнены** except **F-DOC-01** partial (Nested T row).

## Product AC / gate (≠ gap-only lens)

| Lens | Result |
|------|--------|
| Backlog AC L47–52 | **all `[x]`** |
| Product gate on disk | **PASS** Soft≠Live local · Verified `2026-12-21T11:05:42Z` (unchanged post-P6 re-run) |
| Product Meta «Product Done» / P3 execute | **yes** |
| Story lifecycle DONE | **not asserted** — await **OP P8** |
| MHARD-12 / MHARD-13 | **BLOCKED** (evidence L22–23 · backlog Meta) |
| Live Pass / REQ-15 Accept | **not asserted** |
| E24 matrix | **pass** · **≠** MHARD-12 Status flip |

## Out-of-disposition observation

| Artifact | Fact |
|----------|------|
| Gate Verified L7 | still «Bearer not logged» · MHARD-15 evidence uses dual-auth — **≠** P5 gap ID · optional gate line hygiene |

## Counts

| OPEN (actionable, disposition set) | incomplete TASKED | WAIVED recorded |
|-----------------------------------|-------------------|-----------------|
| **1** | **0** | **1** (F-INFO-01) |

OPEN invent product Med+ = **0**

**Gap wave complete:** **no** (F-DOC-01 partial OPEN)

## Verdict

**P7 FAIL** Soft≠Live · **gap wave** incomplete · OPEN **1** (F-DOC-01 Nested T t02) · product gate **PASS** local · handoff OP micro doc sync or **P5** follow-up · await **P8** · **≠** invent Live Pass / REQ-15 Accept · **≠** lifecycle DONE

## Next (label only)

**P5** (close F-DOC-01 Nested T) **or** **P8** after micro sync — **do not execute** from VAL.