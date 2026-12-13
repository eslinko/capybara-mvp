# P4 Audit — STORY-SCR-CAPY-SOA-08 (`capy-sweep-soa`)

- **Тип:** hard audit Soft≠Live · analysis.mdc · **code-first**
- **Дата:** 2026-12-13
- **UTC run:** 2026-12-13T16:31:40Z (P4 VAL local)
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · **≠ mark story lifecycle DONE** · **≠ invent REQ-19 Accept / Live Pass**)
- **Story (pipeline):** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-MSOA/stories/STORY-SCR-CAPY-SOA-08-capy-sweep-soa/STORY-SCR-CAPY-SOA-08-capy-sweep-soa.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-parent-money-journal-soa-strangler/STORY-SCR-CAPY-SOA-08-capy-sweep-soa.md`
- **AC:** REQ-19 §2 `capy.sweep` · AC-M01…M03 · AC-M08 · arch DP1 step 4 (AC-M04 confirm **OOS** for action 1 · `actionInvoker.js` L116)
- **Pkg tip:** `pkg-000165-20261213-capy-soa-08-capy-sweep-soa` (active)
- **Gate (disk):** `…/story-acceptance-gate-STORY-SCR-CAPY-SOA-08-capy-sweep-soa.md` — **PASS** · `2026-12-13T16:31:45Z`
- **Run-summary:** `capybara/docs/tasks/run-reports/run-summary-20261213-1631-capy-soa-08-capy-sweep-soa.md`
- Soft≠Live: Live Pass / REQ-19 Accept / story lifecycle DONE ≠ invent

## Scope

`capy.sweep` / action 1: `sweepSoaService.js` · `sweepContracts.js` · `executeSweepFromEnv.js` · MCP `sweep_soa` · `sweepInvoke.js` · CLI `sweepCli.js` / `cli/capybara.js` · manager `actions/index.js` `action1SweepToParent` · `SweepToParentAction` thin `execute`→`dispatchSweep`/`runCore`. OOS: SOA-09 global retire · Live Pass.

## Commands (VAL)

```bash
cd capybara && npm test -- --grep SOA-08
# 7 passing @ 2026-12-13T16:31:40Z

cd capybara && npm test -- --grep SOA-07
# 8 passing (SOA-07 hard-dep regression)
```

## Facts (code vs AC)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-M01 shared sweep API | `executeSweepFromEnv.js` L67–71 `runSweepOp` · `CAPY_SWEEP_CONTRACT` | Pass Soft≠Live |
| AC-M02 CLI+MCP same entry | `sweepInvoke.js` · `sweepCli.js` · tests AC-M02 · `capybara.js` L97–120 | Pass Soft≠Live |
| AC-M03 money-sweep mapping | `sweepContracts.js` L7–24 · `composeSharedSoaServices.js` L98–99 | Pass Soft≠Live |
| MCP invoker sweep → service | `actionInvoker.js` L235–236 `sweep_soa` · L530–536 · test `SweepToParentAction.prototype.execute` not called L110–128 | Pass Soft≠Live |
| CLI thin action 1 | `capybara.js` L97 `isSweepSoa` | Pass Soft≠Live |
| Manager action1 short-circuit | `actions/index.js` L68–72 `executeSweepFromEnv` | Pass Soft≠Live |
| Thin Action execute leg | `SweepToParentAction.js` L80–82 `dispatchSweep` → `runCore` L88+ | Pass documented · **F-COV-01** |
| AC-M08 soft facade | **7** grep · `dispatchSweep`/`runCore` test L96–107 · invoker + CLI + `main` | Pass Soft≠Live |
| SOA-07 regression | **8** grep pass | No regression |

**OPEN invent product code (Crit/High/Med) = 0**

**Verdict: PASS Soft≠Live**

**Product AC/DoD (gate on disk):** **yes** (`2026-12-13T16:31:45Z`) Soft≠Live · **VAL code-backed AC:** **yes** (**7** grep SOA-08 + SOA-07 **8**).

**REQ-19 Accept / story lifecycle DONE / Live Pass:** **not asserted** (await OP **P5/P8** Soft≠Live).

## Findings counts

Crit **0** · High **0** · Med **0** · Low **4** · Info **1**

### Gaps (product · Med+)

_None._

### Gaps (Low / doc / coverage)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-COV-01 | Low | `sweepSoaService.js` L17–25 instantiates `SweepToParentAction` + `runCore()`; invoker bypass `Action.execute()` на hot path | Документировать DP2 thin slice; OP **P5** waive до SOA-09 |
| F-COV-02 | Low | SOA-08 grep в основном **stub** `runSweepOp` (sinon L65–147); нет unstubbed sweep domain path в gate | Cross-ref legacy sweep unit suites или добавить representative unstubbed case в gate |
| F-DOC-01 | Low | Backlog `decision_ref`: **Todo** · unchecked AC · §Verified «SOA sweep service: **Absent**» | backlog/INDEX reconcile с pipeline P3/P4 |
| F-DOC-02 | Low | Epic `EPIC-SCR-CAPY-MSOA.md` L11 «SOA-08…09 **backlog**» vs P3 wire Present; L23 SOA-07 row stale vs P7 r2 | SSOT sync epic Deepened + story table post-P3/P4 |

### Regressions / residual

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-INFO-01 | Info | Full `npm test` suite not run VAL P4 | CI / operator residual · ≠ P4 blocker |

## Task / gate alignment (disk)

| Artifact | P3 | P4 VAL |
|----------|----|--------|
| t01 sweep service | Done | **confirmed** `sweepSoaService.js` |
| t02 family mapping | Done | **confirmed** `sweepContracts.js` · compose L98–99 |
| t03 shared execute | Done | **confirmed** `executeSweepFromEnv.js` |
| t04 MCP invoker | Done | **confirmed** `sweep_soa` · `sweepInvoke.js` |
| t05 CLI thin | Done | **confirmed** `sweepCli.js` · `capybara.js` L97–120 |
| t06 soft unit AC-M08 | Done | **confirmed** **7** pass · **F-COV-02** |
| t07 thin Action path | Done | **confirmed** manager + invoker · **F-COV-01** |
| t08 story-acceptance-verification | Done PASS | **confirmed** gate aligns VAL |
| Gate | PASS disk | **confirmed** Soft≠Live |

## Bullrun

Обновлено: `capybara/docs/tasks/bullrun-launch-index.md` — шапка SOA-08 · chronology P4 · таблица story/t01–t08.