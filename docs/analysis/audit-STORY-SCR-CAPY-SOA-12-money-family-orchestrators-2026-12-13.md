# P4 Audit — STORY-SCR-CAPY-SOA-12 (`money-family-orchestrators`)

- **Тип:** hard audit Soft≠Live · analysis.mdc · **code-first**
- **Дата:** 2026-12-13
- **UTC run:** 2026-12-13T19:26:19Z (P4 VAL local)
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · **≠ mark story lifecycle DONE** · **≠ invent REQ-20 Accept / Live Pass**)
- **Story (pipeline):** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-DMRG/stories/STORY-SCR-CAPY-SOA-12-money-family-orchestrators/STORY-SCR-CAPY-SOA-12-money-family-orchestrators.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-parent-soa-domain-merge/STORY-SCR-CAPY-SOA-12-money-family-orchestrators.md`
- **AC:** REQ-20 AC-D01 · D03 · D04 · D07 · D08 · arch DP-B/C/E/F/G/H step 3
- **Pkg tip:** `pkg-000171-20261213-capy-soa-12-money-family-orchestrators` (active)
- **Gate (post-P4):** `…/story-acceptance-gate-STORY-SCR-CAPY-SOA-12-money-family-orchestrators.md` — **PASS** · `2026-12-13T19:26:19Z`
- **Run-summary:** `capybara/docs/tasks/run-reports/run-summary-20261213-1925-capy-soa-12-money-family-orchestrators.md`
- **U1 / U2 (P3 lock):** `payoutDailyOrchestratorService.js` · `poolChargeOrchestratorService.js` · `activityPayoutOrchestratorService.js` · `moneyFamilyCommand.js`
- Soft≠Live: Live Pass / REQ-20 Accept / story lifecycle DONE ≠ invent

## Scope

Three money family orchestrators + **U2** `moneyFamilyCommand` · unwrap facades · grouped `executeMoneyToolsFromEnv` · thin three Actions · `soa12-money-family-orchestrators-soa-soft.test.js`. OOS: SOA-13+ · REQ-20 Accept · Live Pass.

## Commands (VAL)

```bash
cd capybara && npm test -- --grep "SOA-12"
# 8 passing @ 2026-12-13T19:26:19Z

cd capybara && npm test -- --grep "SOA-07"
# 9 passing (money-tools regression)
```

## Facts (code vs AC)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-D01: three facades ≠ `new *Action` wrap | grep **Absent** in `packages/core/src/soa/payoutDailyService.js` · `poolChargeService.js` · `activityValidatePayoutService.js`; tests L54–82 | Pass Soft≠Live |
| AC-D01: orchestrators via domain libs | `payoutDailyOrchestratorService.js` · `poolChargeOrchestratorService.js` · `activityPayoutOrchestratorService.js` headers SOA-12 | Pass Soft≠Live |
| Three U1 APIs (не MoneyGod) | `runPayoutDailyFromCommand` · `runPoolChargeFromCommand` · `runActivityPayoutFromCommand`; test L84–91 | Pass Soft≠Live |
| AC-D03: orchestrators ≠ `process.env` | grep **Absent** in three `*OrchestratorService.js`; test L93–105 | Pass Soft≠Live |
| AC-D03: FromEnv + `moneyFamilyCommand` | `executeMoneyToolsFromEnv.js` · test L123–135 | Pass Soft≠Live |
| AC-D04: thin three Actions | `DailyPaymentsAction.js` · `ChargeToPoolAction.js` · `ActivityPayoutAction.js`; test L107–120 | Pass Soft≠Live |
| DP-C grouped FromEnv retained | single `executeMoneyToolsFromEnv.js` (не три FromEnv) | Pass Soft≠Live |
| AC-D07/D08: compose + invoker | test L137–179 · SOA-07 **9** pass | Pass documented · **F-COV-01** · **F-ARCH-01** |
| SOA-07 regression | **9** pass | No regression |

**OPEN invent product code (Crit/High/Med) = 0**

**Verdict: PASS Soft≠Live**

**Product AC/DoD (gate on disk):** **yes** (`2026-12-13T19:26:19Z`) Soft≠Live · **VAL code-backed AC:** **yes** (**8** grep SOA-12).

**REQ-20 Accept / story lifecycle DONE / Live Pass:** **not asserted** (await OP **P5/P8** Soft≠Live).

## Findings counts

Crit **0** · High **0** · Med **0** · Low **5** · Info **1**

### Gaps (product · Med+)

_None._

### Gaps (Low / doc / coverage)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-COV-01 | Low | AC-D07 test L145–178 **sinon-stubs** `runPayoutDailyOp`/`runPoolChargeOp` — не end-to-end через U1 orchestrator; activity family не в invoker branch | Расширить `soa12-…-soft.test.js` без stub или P5 waive FromEnv proxy |
| F-ARCH-01 | Low | Legacy export `dispatchPayoutDaily(action)` → `action.runCore()` (`payoutDailyService.js` L13–14) · SOA-07 test L122; hot path `runPayoutDailyOp` → orchestrator L27–36 coexist | P5 TASKED retire/coexist doc или waive |
| F-DOC-01 | Low | Backlog §Verified wrap L23–26 · unchecked AC · INDEX L502 await P4 | backlog/INDEX reconcile post-P3/P4 |
| F-DOC-02 | Low | Pipeline story L31–43 §Verified stale wrap · epic row 12 «gate OPEN» | SSOT sync pipeline story · epic |
| F-DOC-03 | Low | t02 README still cites L23/L26/L44 wrap Present | Update task facts post-P3 |

### Regressions / residual

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-INFO-01 | Info | Full `npm test` suite not run VAL P4 | CI / operator residual · ≠ P4 blocker |

## Task / gate alignment (disk)

| Artifact | P3 | P4 VAL |
|----------|----|--------|
| t01 three U1 orchestrators | Done | **confirmed** three `*OrchestratorService.js` |
| t02 unwrap wraps | Done | **confirmed** facades → orchestrator |
| t03 money FromEnv U2 | Done | **confirmed** `moneyFamilyCommand.js` |
| t04 thin Actions | Done | **confirmed** three Action delegates |
| t05 confirm/DualAuth | Done | **confirmed** `confirmFn`/`isTty` in test L160–171 |
| t06 soft verify | Done | **confirmed** **8** pass · **F-COV-01** |
| t07 story acceptance | OPEN gate | **confirmed** gate **PASS** aligns VAL |
| Gate | OPEN pre-P4 | **PASS** Soft≠Live |

## Bullrun

Обновлено: `capybara/docs/tasks/bullrun-launch-index.md` — шапка DMRG/SOA-12 · chronology P4 · таблица §SOA-12 story/gate/t01–t07.