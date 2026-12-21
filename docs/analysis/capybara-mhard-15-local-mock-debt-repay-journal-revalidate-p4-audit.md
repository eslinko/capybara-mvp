# P4 Audit — STORY-SCR-CAPY-MHARD-15 (`local-mock-debt-repay-journal-revalidate`)

- **Тип:** hard audit Soft≠Live · analysis.mdc · **evidence + execute script** (no full matrix re-run)
- **UTC run:** `2026-12-21T11:08:09Z` (`builder_resolve_queue.py --print-utc-now`)
- **builder_project:** capybara
- **ROLE:** VAL-capybara · RO · **≠ mark story lifecycle DONE** · **≠ invent Live Pass / REQ-15 Accept**
- **Story (pipeline):** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate/STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate.md`
- **Pkg tip:** `pkg-000215-20261221-capy-mhard-15-local-mock-debt-repay-journal-revalidate` (active)
- **Gate (post-P3):** **PASS** Soft≠Live (local) · `2026-12-21T11:05:42Z`
- **Run-summary (P3):** `capybara/docs/tasks/run-reports/run-summary-20261221-1105-capy-mhard-15-p3.md`
- **Depends pointer:** LPOST-15 P7 gap **PASS** / product gate unit — **not** re-audited here

## Scope

Local `55322` mock `repay` NULL backfill or no-op; after LPOST-15 seam `debt.summary` bastian/tristan without `EDEBT_CORRUPT` on repay rows; **new** full matrix evidence E00–E71; E32–E40 run or honest FAIL; E41/E71 skip ≠ Pass; historical MHARD-12 files **not rewritten** by this story; MHARD-12/13 **BLOCKED**; prod untouched.

## Commands (VAL)

```bash
# Read-only: evidence + /tmp dump (no matrix mutator re-run)
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
# ok 6 paths pkg-000215 @ P4 VAL

cd capybara && git diff --stat docs/manuals/evidence/mhard12-local-mock-mcp-e2e-rerun-after-lpost14.md
# 0 lines (unchanged)

cd capybara && git diff --stat docs/manuals/evidence/mhard12-local-mock-mcp-e2e-execute-evidence.md
# dirty (+9/-1) — MHARD-14 probe appendix, not MHARD-15 script
```

## Disk vs backlog (contradictions)

| Artifact | Backlog / dashboard | VAL on disk |
|----------|---------------------|-------------|
| Pipeline Meta L14 | «gate **OPEN**» | gate file **PASS** `11:05:42Z` |
| Backlog Verified L41–47 | mapper `type repay` · LPOST-15 execute Absent | `section4JournalRead.js` L18 `repay-settled` · LPOST-15 P6/P7 Done |
| Backlog Validation Gate L80–85 | `[ ]` unchecked | P3 execute Present |
| Dashboard L200 epic row | **MHARD-15 Todo** | L171 row **Product Done** P3 |

## Facts (evidence / dump vs AC verbatim)

| AC | Evidence | P4 VAL |
|----|----------|--------|
| AC-H15-01 | `mhard15-…-evidence.md` L15 · dump `backfill.action=no-op` `nullBefore=0` | **Pass** |
| AC-H15-02 | Matrix **E10/E11 pass** L36–37 · evidence L17–18 · **≠** `EDEBT_CORRUPT` on repay · dump L51–59 | **Pass** (matrix contour) · standalone probe L16 **FAIL unknown** (session) |
| AC-H15-03 | New file `mhard15-local-mock-debt-repay-journal-revalidate-evidence.md` · 43/43 · E10/E11/E31 **pass** · E36/E39 **fail** · dump `/tmp/mhard15-matrix-2026-12-21T110529368Z.json` | **Pass** · **≠** overall product Pass (fails/skips honest) |
| AC-H15-04 | Evidence L23–24 BLOCKED · backlog MHARD-12/13 Meta unchanged | **Pass** re-gate lock · **see F-REG-01** execute-evidence dirty |
| AC-H15-05 | local 55322 only L12 · no prod line | **Pass** |
| tip no flip | MHARD-12 product BLOCKED · MHARD-13 Overall BLOCKED (spot backlog) | **Pass** |
| Scope E32–E40 | Story L23: run **or** honest FAIL | **Partial** — E35/E37/E40 **skip** (dump L152–180) · E36/E39 **fail** with host codes · **≠** all run/fail |
| E41/E71 | skip L62–72 · honesty L77 | **Pass** (skip ≠ Pass labeled) |
| E24 matrix | pass L48 · **≠** MHARD-12 Status flip | **Pass** lock |
| LPOST-15 seam | `section4JournalRead.js` L18 on disk | **Present** (code path; not re-probed live @ P4) |

**OPEN invent product code (Crit/High/Med) = 0**

**Verdict: PASS** Soft≠Live (local execute evidence) · **≠** Live Pass / REQ-15 Accept · **≠** lifecycle DONE · **≠** MHARD-12 product Pass

**Product AC/DoD (VAL evidence-backed):** **yes** (matrix contour · no EDEBT_CORRUPT repay residual)  
**Gate on disk:** **PASS** — backlog Meta L14 **desync** F-DOC-02

## Findings counts

Crit **0** · High **0** · Med **0** · Low **6** · Info **1**

### Gaps (Low / hygiene / scope doc)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-DOC-01 | Low | Backlog **Verified current state** stale (mapper pre-LPOST-15 · LPOST-15 execute Absent) | P5 backlog SSOT sync |
| F-DOC-02 | Low | Backlog Meta L14 «gate OPEN» · Validation Gate L80–85 `[ ]` vs gate **PASS** on disk | P5 backlog Meta + Validation Gate sync |
| F-DOC-03 | Low | Dashboard epic row L200 **MHARD-15 Todo** vs L171 Product Done | P5 dashboard/epic row sync |
| F-SCOPE-01 | Low | Scope «E32–E40 run or honest FAIL» — **3** rows **skip** (E35 `no fineId` · E37 `no sanctionId` · E40 `EDEBT_VALIDATION` label only) | P5 waive cascade-skip honesty or extend matrix preconditions |
| F-REG-01 | Low | `mhard12-local-mock-mcp-e2e-execute-evidence.md` **working tree dirty** (+MHARD-14 probe block) · rerun-after-lpost14 **clean** · MHARD-15 script **does not** write MHARD-12 files | P5 revert/commit left-over MHARD-14 hygiene · evidence claim «not rewritten» = no MHARD-15 mutator |
| F-EVID-01 | Low | Evidence table uses word **Bearer** (L13–14 · E71 note) — VAL lock «no Bearer in evidence» | P5 redact to «auth» / «dual-auth token» wording |

### Info

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-INFO-01 | Info | Standalone `debtSummaryChecks` FAIL `unknown` vs matrix E10/E11 **pass** — AC-H15-02 satisfied on matrix only | Document in backlog t02 · optional fix probe session init |

## Task / gate alignment

| Artifact | Bullrun P3 | P4 VAL |
|----------|------------|--------|
| t01 backfill | P3 Done | **confirmed** AC-H15-01 no-op |
| t02 summary | P3 Done | **confirmed** AC-H15-02 E10/E11 · F-INFO-01 |
| t03 matrix | P3 Done | **confirmed** AC-H15-03 new file + dump |
| t04 skip honesty | P3 Done | **confirmed** partial **F-SCOPE-01** |
| t05 locks | P3 Done | **confirmed** · **F-REG-01** caveat |
| t06 gate | P3 Done | gate **PASS** · F-DOC-02 backlog desync |
| Pipeline Meta | await P4 | **P4 PASS** · await **P5** / **P8** |

## Bullrun (`capybara/docs/tasks/bullrun-launch-index.md` — актуализация для отчёта)

| Key | Status (post-P4 VAL) | Notes |
|-----|----------------------|-------|
| STORY-SCR-CAPY-MHARD-15 | P4 **PASS** Soft≠Live `11:08:09Z` | [audit](./capybara-mhard-15-local-mock-debt-repay-journal-revalidate-p4-audit.md) · matrix 43/43 · ≠ DONE |
| GATE | **PASS** local | Verified `11:05:42Z` |
| t01–t06 | P4 **confirmed** | local revalidate execute |
| pkg-000215 | active | verify **6** paths |
| EPIC-SCR-CAPY-MHARD MHARD-15 | P3 Done → **P4 PASS** | dashboard epic row still Todo **F-DOC-03** |

**Suggested §Now:** P4 VAL PASS · doc/hygiene gaps · await **P5** or **P8** · MHARD-12 re-gate **not** flipped · ≠ Live Pass

## Next (label only)

**P5** (doc/disposition) **or** **P8** (lifecycle) — **do not execute** from VAL.