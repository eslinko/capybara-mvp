# P4 Audit — STORY-SCR-CAPY-SOA-07 (`money-daily-charge-activity-soa`)

- **Тип:** hard audit Soft≠Live · analysis.mdc · **code-first**
- **Дата:** 2026-12-13
- **UTC run:** 2026-12-13T16:25:01Z (P4 VAL local)
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · **≠ mark story lifecycle DONE** · **≠ invent REQ-19 Accept / Live Pass**)
- **Story (pipeline):** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-MSOA/stories/STORY-SCR-CAPY-SOA-07-money-daily-charge-activity-soa/STORY-SCR-CAPY-SOA-07-money-daily-charge-activity-soa.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-parent-money-journal-soa-strangler/STORY-SCR-CAPY-SOA-07-money-daily-charge-activity-soa.md`
- **AC:** REQ-19 §2 `payout.daily` / `pool.charge` / `activity.validate_payout` · AC-M01…M04 · AC-M08 · arch DP1 step 3
- **Pkg tip:** `pkg-000164-20261213-capy-soa-07-money-daily-charge-activity-soa` (active)
- **Gate (disk):** `…/story-acceptance-gate-STORY-SCR-CAPY-SOA-07-money-daily-charge-activity-soa.md` — **PASS** · `2026-12-13T16:23:48Z`
- **Run-summary:** `capybara/docs/tasks/run-reports/run-summary-20261213-1623-capy-soa-07-money-daily-charge-activity-soa.md`
- Soft≠Live: Live Pass / REQ-19 Accept / story lifecycle DONE ≠ invent

## Scope

Money tools actions 2–4: `payoutDailyService` · `poolChargeService` · `activityValidatePayoutService` · `moneyToolsContracts.js` · `executeMoneyToolsFromEnv` · MCP `money_tools` · CLI `moneyToolsCli` / `capybara.js` · manager `actions/index.js` short-circuit. OOS: action 1 sweep (SOA-08) · debt/advance SOA-05/06 unchanged.

## Commands (VAL)

```bash
cd capybara && npm test -- --grep SOA-07
# 6 passing @ 2026-12-13T16:25:01Z

cd capybara && npm test -- --grep SOA-06
# 8 passing (SOA-06 hard-dep regression)

npx mocha tests/unit/mcp05-mode-confirm-token-ram.test.js \
  tests/unit/mhard05-live-debt-advance-limits-residual-honesty-soft.test.js \
  --config tests/.mocharc.json
# 9 passing (AC-M04 confirm Soft suites)
```

## Facts (code vs AC)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-M01 three-tool shared API | `executeMoneyToolsFromEnv.js` L122–130 dispatches by contract | Pass Soft≠Live |
| AC-M02 CLI+MCP same entry | `moneyToolsInvoke.js` · `moneyToolsCli.js` · tests AC-M02 + `capybara.js` L95–125 | Pass Soft≠Live |
| AC-M03 money family mapping | `moneyToolsContracts.js` 3 U1 keys · `composeSharedSoaServices.js` L91–92 | Pass Soft≠Live |
| MCP invoker money → service | `actionInvoker.js` L246–248 `money_tools` · L523–536 · test `DailyPaymentsAction.prototype.execute` not called | Pass Soft≠Live |
| AC-M04 confirm on facade | `executeFamilyAction` confirm_token L420–478 · `actionNeedsConfirmToken` action 2/3 always · mcp05 `payout.daily`/`pool.charge`/`activity.validate_payout` · **9** suite pass | Pass Soft≠Live |
| CLI thin actions 2–4 | `capybara.js` L95–96 `isMoneyToolsSoa` | Pass Soft≠Live |
| Manager action2/3/4 short-circuit | `actions/index.js` L77–115 | Pass Soft≠Live |
| Domain in Action runCore (thin slice) | `payoutDailyService.js` L20–31 `DailyPaymentsAction` + `runCore()` · аналог charge/activity | Pass documented · **F-COV-01** |
| SOA-06 regression | **8** grep pass | No regression |

**OPEN invent product code (Crit/High/Med) = 0**

**Verdict: PASS Soft≠Live**

**Product AC/DoD (gate on disk):** **yes** (`2026-12-13T16:23:48Z`) Soft≠Live · **VAL code-backed AC:** **yes** (**6** grep SOA-07 + SOA-06 + mcp05/mhard **9**).

**REQ-19 Accept / story lifecycle DONE / Live Pass:** **not asserted** (await OP **P5/P8** Soft≠Live).

## Findings counts

Crit **0** · High **0** · Med **0** · Low **5** · Info **1**

### Gaps (product · Med+)

_None._

### Gaps (Low / doc / coverage)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-COV-01 | Low | Money SOA services вызывают `*Action.runCore` / op dispatch (`payoutDailyService.js` L22–31), не извлечённый чистый domain; invoker bypass `Action.execute()` | Документировать DP2 step-3 thin slice; OP **P5** waive до SOA-09 |
| F-COV-02 | Low | SOA-07 grep частично **stub**-based (`runPayoutDailyOp`/`runPoolChargeOp` sinon L85–118); нет полного unstubbed E2E для всех трёх tools | Добавить integration soft tests или cross-ref dedicated action unit suites в gate |
| F-COV-03 | Low | Тест invoker L122 title `payout.daily` но `toolId: activity.validate_payout` — misleading SSOT | Переименовать test claim или добавить отдельный `payout.daily` invoker case |
| F-DOC-01 | Low | Backlog `decision_ref`: Todo · unchecked AC · §Verified «SOA money services: Absent» | backlog/INDEX reconcile с pipeline P3/P4 |
| F-DOC-02 | Low | Pipeline Meta L18 «wire **Absent**» vs P3 Done; `EPIC-SCR-CAPY-MSOA.md` L7 gate OPEN | SSOT sync pipeline/epic Meta post-P3 |
| F-DOC-03 | Low | Bullrun §SOA-07 t02–t08 still «scaffolded · await P3» vs header P3 Done | sync bullrun task rows (this P4 pass) |

### Regressions / residual

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-INFO-01 | Info | Full `npm test` suite not run VAL P4 | CI / operator residual · ≠ P4 blocker |

## Task / gate alignment (disk)

| Artifact | P3 | P4 VAL |
|----------|----|--------|
| t01 money services | Done | **confirmed** `payoutDailyService` · `poolChargeService` · `activityValidatePayoutService` |
| t02 family mapping | Done | **confirmed** `moneyToolsContracts.js` · compose L91–92 |
| t03 shared execute | Done | **confirmed** `executeMoneyToolsFromEnv.js` |
| t04 MCP invoker | Done | **confirmed** `money_tools` · confirm phases |
| t05 CLI thin | Done | **confirmed** `moneyToolsCli.js` · `capybara.js` L95–125 |
| t06 soft unit + confirm | Done | **confirmed** **6** pass · mcp05+mhard **9** · **F-COV-02/03** |
| t07 thin Action paths | Done | **confirmed** manager + invoker · **F-COV-01** |
| t08 story-acceptance-verification | Done PASS | **confirmed** gate aligns VAL |
| Gate | PASS disk | **confirmed** Soft≠Live |

## Bullrun

Обновлено: `capybara/docs/tasks/bullrun-launch-index.md` — шапка SOA-07 · chronology P4 · таблица story/t01–t08.