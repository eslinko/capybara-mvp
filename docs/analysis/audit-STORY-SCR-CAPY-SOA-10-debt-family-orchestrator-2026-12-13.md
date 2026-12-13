# P4 Audit — STORY-SCR-CAPY-SOA-10 (`debt-family-orchestrator`)

- **Тип:** hard audit Soft≠Live · analysis.mdc · **code-first**
- **Дата:** 2026-12-13
- **UTC run:** 2026-12-13T19:05:18Z (P4 VAL local)
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · **≠ mark story lifecycle DONE** · **≠ invent REQ-20 Accept / Live Pass**)
- **Story (pipeline):** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-DMRG/stories/STORY-SCR-CAPY-SOA-10-debt-family-orchestrator/STORY-SCR-CAPY-SOA-10-debt-family-orchestrator.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-parent-soa-domain-merge/STORY-SCR-CAPY-SOA-10-debt-family-orchestrator.md`
- **AC:** REQ-20 AC-D01…D04 · D07 · D08 · arch DP-B/C/D/E/F/G/H step 1
- **Pkg tip:** `pkg-000167-20261213-capy-soa-10-debt-family-orchestrator` (active)
- **Gate (post-P4):** `…/story-acceptance-gate-STORY-SCR-CAPY-SOA-10-debt-family-orchestrator.md` — **PASS** · `2026-12-13T19:05:18Z`
- **Run-summary:** `capybara/docs/tasks/run-reports/run-summary-20261213-1904-capy-soa-10-debt-family-orchestrator.md`
- **U1 / U2 (P3 lock):** `debtLedgerOrchestratorService.js` · `debtLedgerCommand.js`
- Soft≠Live: Live Pass / REQ-20 Accept / story lifecycle DONE ≠ invent

## Scope

Debt family merge: **U1** orchestrator (mutate domain via `packages/core/src/debt/*` + `journalStore`) · **U2** `debtLedgerCommand` · thin `DebtLedgerAction` · `debtLedgerMutateService` facade · grouped `executeDebtAdvance*` · `soa10-debt-family-orchestrator-soa-soft.test.js`. OOS: SOA-11+ · REQ-20 Accept · Live Pass · remove thin Action.

## Commands (VAL)

```bash
cd capybara && npm test -- --grep "SOA-10"
# 5 passing @ 2026-12-13T19:05:18Z
```

## Facts (code vs AC)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-D01: mutate SOA ≠ `new DebtLedgerAction` wrap | `debtLedgerMutateService.js` → orchestrator only; grep `new DebtLedgerAction` **Absent** in `packages/core/src/soa/`; test L44–53 | Pass Soft≠Live |
| AC-D01: orchestrator rules via debt lib | `debtLedgerOrchestratorService.js` L4–20 imports `debt/*` · `appendDebtEvent` L10 · mutate paths L564+ | Pass Soft≠Live |
| AC-D02: read+write public API in U1 | `runDebtLedgerOpFromCommand` L1453–1464 · re-export `runDebtSummaryRead`/`runDebtShowRead` L1477–1478 | Pass documented · **F-ARCH-01** |
| AC-D03: orchestrator ≠ `process.env` contract | grep `process.env` **Absent** in `debtLedgerOrchestratorService.js`; ctor requires `command` or `env` **bag** L131–140; FromEnv builds `debtLedgerCommandFromEnv` (`executeDebtAdvanceMutateFromEnv.js` L122+) | Pass Soft≠Live |
| AC-D04: thin `DebtLedgerAction` | `DebtLedgerAction.js` L37–58 `execute()` → `runDebtLedgerOpFromCommand`; op methods L77–163 delegate `_orch()` only | Pass Soft≠Live |
| DP-C grouped FromEnv transport | `executeDebtAdvanceReadFromEnv.js` debt contracts L108–122; advance branches L124–127 unchanged; test L93–111 | Pass Soft≠Live |
| DP-G confirm port | forgive test L76–87 `confirmFn` + `isTty` via mutate FromEnv → orchestrator L1436 | Pass Soft≠Live · **F-COV-01** |
| AC-D07/D08: compose + invoker Soft | test L114–136 `composeSharedSoaServicesFromEnv` · `executeFamilyAction` summary | Pass Soft≠Live |
| MCP debt kinds | `actionInvoker.js` L233–262 · L456–473 `debt_advance_*` → FromEnv (unchanged SOA-09 path) | Pass Soft≠Live |

**OPEN invent product code (Crit/High/Med) = 0**

**Verdict: PASS Soft≠Live**

**Product AC/DoD (gate on disk):** **yes** (`2026-12-13T19:05:18Z`) Soft≠Live · **VAL code-backed AC:** **yes** (**5** grep SOA-10).

**REQ-20 Accept / story lifecycle DONE / Live Pass:** **not asserted** (await OP **P5/P8** Soft≠Live).

## Findings counts

Crit **0** · High **0** · Med **0** · Low **5** · Info **1**

### Gaps (product · Med+)

_None._

### Gaps (Low / doc / coverage)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-ARCH-01 | Low | AC-D02 literal «один сервис»: read hot path `executeDebtAdvanceReadFromEnv.js` L109–121 вызывает `debtLedgerReadService` напрямую, не `runDebtLedgerOpFromCommand` / единую точку входа U1 | P5 TASKED route read через orchestrator API или waive «fold = re-export + mutate in U1» |
| F-COV-01 | Low | **5** grep; нет static assert `process.env` absent в orchestrator; нет dedicated AC-D04 grep `DebtLedgerAction`; t06 confirm only via forgive integration | Расширить `soa10-…-soft.test.js` или gate narrative |
| F-DOC-01 | Low | Backlog `decision_ref`: §Verified still «wrap L63» · unchecked AC · INDEX L500 «Scaffolded · await P2/P3» | backlog/INDEX reconcile post-P3/P4 |
| F-DOC-02 | Low | Epic `EPIC-SCR-CAPY-DMRG.md` L7–11 L21 «Scaffolded · wire Absent · await P2/P3» vs P3 U1/U2 Present | SSOT sync epic + pipeline story §Verified |
| F-DOC-03 | Low | Pipeline story L34–39 §Verified stale wrap; t02 README L21 «Present L63 wrap» | Updated pipeline story/t02 this audit; backlog epic follow-up |

### Regressions / residual

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-INFO-01 | Info | Full `npm test` · P3 claim SOA-05/06/09 scoped 23 pass not re-run VAL P4 | CI / operator residual · ≠ P4 blocker |

## Task / gate alignment (disk)

| Artifact | P3 | P4 VAL |
|----------|----|--------|
| t01 fold read+write U1 | Done | **confirmed** `debtLedgerOrchestratorService.js` · `runDebtLedgerOpFromCommand` · **F-ARCH-01** |
| t02 unwrap mutate | Done | **confirmed** no `new DebtLedgerAction` in mutate facade |
| t03 structured U2 | Done | **confirmed** `debtLedgerCommand.js` |
| t04 grouped FromEnv | Done | **confirmed** read/mutate FromEnv + advance branches |
| t05 thin Action | Done | **confirmed** `DebtLedgerAction.js` delegate-only |
| t06 confirm port | Done | **confirmed** `confirmFn`/`isTty` wiring · **F-COV-01** |
| t07 soft verify | Done | **confirmed** **5** pass · compose/invoker |
| t08 story acceptance | OPEN gate | **confirmed** gate **PASS** aligns VAL |
| Gate | OPEN pre-P4 | **PASS** Soft≠Live |

## Bullrun

Обновлено: `capybara/docs/tasks/bullrun-launch-index.md` — шапка DMRG/SOA-10 · chronology P4 · таблица §SOA-10 story/gate/t01–t08.