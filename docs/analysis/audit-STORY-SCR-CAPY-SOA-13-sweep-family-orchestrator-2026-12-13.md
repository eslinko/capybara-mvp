# P4 Audit — STORY-SCR-CAPY-SOA-13 (`sweep-family-orchestrator`)

- **Тип:** hard audit Soft≠Live · analysis.mdc · **code-first**
- **Дата:** 2026-12-13
- **UTC run:** 2026-12-13T19:34:24Z (P4 VAL local)
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · **≠ mark story lifecycle DONE** · **≠ invent REQ-20 Accept / Live Pass**)
- **Story (pipeline):** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-DMRG/stories/STORY-SCR-CAPY-SOA-13-sweep-family-orchestrator/STORY-SCR-CAPY-SOA-13-sweep-family-orchestrator.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-parent-soa-domain-merge/STORY-SCR-CAPY-SOA-13-sweep-family-orchestrator.md`
- **AC:** REQ-20 AC-D01 · D03 · D04 · D07 · D08 · arch DP-B/C/E/F/H step 4
- **Pkg tip:** `pkg-000173-20261213-capy-soa-13-sweep-family-orchestrator` (active)
- **Gate (post-P4):** `…/story-acceptance-gate-STORY-SCR-CAPY-SOA-13-sweep-family-orchestrator.md` — **PASS** · `2026-12-13T19:34:24Z`
- **Run-summary:** `capybara/docs/tasks/run-reports/run-summary-20261213-1933-capy-soa-13-sweep-family-orchestrator.md`
- **U1 / U2 (P3 lock):** `sweepOrchestratorService.js` · `sweepCommand.js`
- Soft≠Live: Live Pass / REQ-20 Accept / story lifecycle DONE ≠ invent

## Scope

Sweep family U1 orchestrator · unwrap `sweepSoaService` · `executeSweepFromEnv` transport · thin `SweepToParentAction` · `soa13-sweep-family-orchestrator-soa-soft.test.js`. OOS: SOA-14 · REQ-20 Accept · Live Pass.

## Commands (VAL)

```bash
cd capybara && npm test -- --grep "SOA-13"
# 8 passing @ 2026-12-13T19:34:24Z

cd capybara && npm test -- --grep "SOA-08"
# 8 passing (capy.sweep shared facade regression)
```

## Facts (code vs AC)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-D01: facade ≠ `new SweepToParentAction` wrap | grep **Absent** in `packages/core/src/soa/sweepSoaService.js`; test L46–53 | Pass Soft≠Live |
| AC-D01: rules in U1 orchestrator | `sweepOrchestratorService.js` L64–357 `SweepOrchestrator.run` | Pass Soft≠Live |
| U1 `runSweepFromCommand` | `sweepOrchestratorService.js` L348–356; test L55–59 | Pass Soft≠Live |
| AC-D03: orchestrator ≠ `process.env` | grep **Absent** in `sweepOrchestratorService.js`; test L61–67 | Pass Soft≠Live |
| AC-D03: U2 + FromEnv mapping | `sweepCommand.js` · `executeSweepFromEnv.js` L68–73 · test L78–84 | Pass Soft≠Live |
| AC-D04: thin Action | `SweepToParentAction.js` L4–55 `runSweepFromCommand`; test L69–76 | Pass Soft≠Live |
| Hot path `runSweepOp` → U1 | `sweepSoaService.js` L28–34; test L86–107 | Pass documented · **F-COV-01** |
| AC-D07/D08: FromEnv soft + zero_balance | test L109–120 · `out.soft` · SOA-08 **8** pass | Pass documented · **F-COV-01** |
| CLI action 1 → shared FromEnv | `packages/core/src/actions/index.js` L68–78 | Pass Soft≠Live |
| SOA-08 regression | **8** pass | No regression |

**OPEN invent product code (Crit/High/Med) = 0**

**Verdict: PASS Soft≠Live**

**Product AC/DoD (gate on disk):** **yes** (`2026-12-13T19:34:24Z`) Soft≠Live · **VAL code-backed AC:** **yes** (**8** grep SOA-13).

**REQ-20 Accept / story lifecycle DONE / Live Pass:** **not asserted** (await OP **P5/P8** Soft≠Live).

## Findings counts

Crit **0** · High **0** · Med **0** · Low **5** · Info **1**

### Gaps (product · Med+)

_None._

### Gaps (Low / doc / coverage)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-COV-01 | Low | AC-D07 test L86–107 **sinon-stubs** `runSweepFromCommand`; L122–141 stubs `runSweepOp` in invoker — не end-to-end transfer path через U1 | Расширить `soa13-…-soft.test.js` без stub или P5 waive FromEnv/invoker proxy |
| F-ARCH-01 | Low | Legacy `dispatchSweep(action)` → `action.runCore()` (`sweepSoaService.js` L16–17); SOA-08 test L109–117; hot path `runSweepOp` → orchestrator coexist | P5 TASKED retire/coexist doc или waive |
| F-DOC-01 | Low | Backlog §Verified wrap L26 · unchecked AC · INDEX L503 await P4 | backlog/INDEX reconcile post-P4 |
| F-DOC-02 | Low | Pipeline story L31–40 §Verified stale wrap · epic row 13 «gate OPEN» | SSOT sync pipeline story · epic |
| F-DOC-03 | Low | t02 README still cites L20 wrap **Present** | Update task facts post-P4 |

### Regressions / residual

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-INFO-01 | Info | Full `npm test` suite not run VAL P4 | CI / operator residual · ≠ P4 blocker |

## Task / gate alignment (disk)

| Artifact | P3 | P4 VAL |
|----------|----|--------|
| t01 U1 orchestrator | Done | **confirmed** `sweepOrchestratorService.js` |
| t02 unwrap wrap | Done | **confirmed** facade → `runSweepFromCommand` |
| t03 FromEnv U2 | Done | **confirmed** `sweepCommand.js` · `executeSweepFromEnv.js` |
| t04 thin Action | Done | **confirmed** `SweepToParentAction.js` delegate |
| t05 soft verify | Done | **confirmed** **8** pass · **F-COV-01** |
| t06 story acceptance | OPEN gate | **confirmed** gate **PASS** aligns VAL |
| Gate | OPEN pre-P4 | **PASS** Soft≠Live |

## Bullrun

Обновлено: `capybara/docs/tasks/bullrun-launch-index.md` — шапка DMRG/SOA-13 · chronology P4 · таблица §SOA-13 story/gate/t01–t06.