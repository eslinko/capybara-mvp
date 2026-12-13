# P4 Audit — STORY-SCR-CAPY-SOA-11 (`advance-family-orchestrator`)

- **Тип:** hard audit Soft≠Live · analysis.mdc · **code-first**
- **Дата:** 2026-12-13
- **UTC run:** 2026-12-13T19:16:09Z (P4 VAL local)
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · **≠ mark story lifecycle DONE** · **≠ invent REQ-20 Accept / Live Pass**)
- **Story (pipeline):** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-DMRG/stories/STORY-SCR-CAPY-SOA-11-advance-family-orchestrator/STORY-SCR-CAPY-SOA-11-advance-family-orchestrator.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-parent-soa-domain-merge/STORY-SCR-CAPY-SOA-11-advance-family-orchestrator.md`
- **AC:** REQ-20 AC-D01…D04 · D07 · D08 · arch DP-B/C/D/E/F/G/H step 2
- **Pkg tip:** `pkg-000169-20261213-capy-soa-11-advance-family-orchestrator` (active)
- **Gate (post-P4):** `…/story-acceptance-gate-STORY-SCR-CAPY-SOA-11-advance-family-orchestrator.md` — **PASS** · `2026-12-13T19:16:09Z`
- **Run-summary:** `capybara/docs/tasks/run-reports/run-summary-20261213-1914-capy-soa-11-advance-family-orchestrator.md`
- **U1 / U2 (P3 lock):** `advanceLedgerOrchestratorService.js` · `advanceLedgerCommand.js`
- Soft≠Live: Live Pass / REQ-20 Accept / story lifecycle DONE ≠ invent

## Scope

Advance family merge: **U1** orchestrator (`advance/*` + `journalStore`) · **U2** `advanceLedgerCommand` · thin `AdvanceLedgerAction` · `advanceLedgerMutateService` facade · grouped `executeDebtAdvance*` advance branches · `soa11-advance-family-orchestrator-soa-soft.test.js`. OOS: SOA-12+ · REQ-20 Accept · Live Pass.

## Commands (VAL)

```bash
cd capybara && npm test -- --grep "SOA-11"
# 8 passing @ 2026-12-13T19:16:09Z

cd capybara && npm test -- --grep "SOA-10"
# 8 passing (SOA-10 hard-dep regression)
```

## Facts (code vs AC)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-D01: mutate SOA ≠ `new AdvanceLedgerAction` wrap | `advanceLedgerMutateService.js` → orchestrator; grep `new AdvanceLedgerAction` **Absent** in `packages/core/src/soa/advance*`; test L42–51 | Pass Soft≠Live |
| AC-D01: orchestrator rules via advance lib | `advanceLedgerOrchestratorService.js` L17–28 `advance/*` · `appendAdvanceEvent` L23 | Pass Soft≠Live |
| AC-D02: read+write public API in U1 | `runAdvanceLedgerOpFromCommand` L1037+ · re-export `runAdvanceSummaryRead`/`runAdvanceShowRead` · test L54–59 | Pass Soft≠Live |
| AC-D02: advance read FromEnv via U1 | `executeDebtAdvanceReadFromEnv.js` L123–137 `runAdvanceLedgerOpFromCommand` · test L62–73 | Pass Soft≠Live |
| AC-D03: orchestrator ≠ `process.env` contract | grep `process.env` **Absent** in `advanceLedgerOrchestratorService.js`; test L76–84 | Pass Soft≠Live |
| AC-D04: thin `AdvanceLedgerAction` | `AdvanceLedgerAction.js` L36–55 `runAdvanceLedgerOpFromCommand`; delegates L58+; test L87–97 | Pass Soft≠Live |
| DP-C grouped FromEnv transport | advance read/mutate branches in `executeDebtAdvance*`; debt branches unchanged; test L131–151 | Pass Soft≠Live |
| DP-G confirm port | forgive test L114–126 `confirmFn` + `isTty` | Pass Soft≠Live |
| AC-D07: REQ-02 MCP/invoker parity | FromEnv integration only · **no** `executeFamilyAction` advance grep | Pass documented · **F-COV-01** |
| AC-D08 Soft honesty | test L154–156 tautology only | Pass documented · **F-COV-01** |
| SOA-10 regression | **8** pass SOA-10 | No regression |

**OPEN invent product code (Crit/High/Med) = 0**

**Verdict: PASS Soft≠Live**

**Product AC/DoD (gate on disk):** **yes** (`2026-12-13T19:16:09Z`) Soft≠Live · **VAL code-backed AC:** **yes** (**8** grep SOA-11).

**REQ-20 Accept / story lifecycle DONE / Live Pass:** **not asserted** (await OP **P5/P8** Soft≠Live).

## Findings counts

Crit **0** · High **0** · Med **0** · Low **4** · Info **1**

### Gaps (product · Med+)

_None._

### Gaps (Low / doc / coverage)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-COV-01 | Low | AC-D08 test L154–156 tautology; **no** `composeSharedSoaServicesFromEnv` + `executeFamilyAction` advance summary (SOA-10 parity AC-D07) | Расширить `soa11-…-soft.test.js` или P5 waive with FromEnv proxy |
| F-DOC-01 | Low | Backlog `decision_ref`: §Verified «wrap L43» · unchecked AC · INDEX L501 await P4 | backlog/INDEX reconcile post-P3/P4 |
| F-DOC-02 | Low | Epic `EPIC-SCR-CAPY-DMRG.md` L7 SOA-11 «P1 scaffold · gate OPEN» vs P3 **8** grep Present | SSOT sync epic row 11 |
| F-DOC-03 | Low | Pipeline story L30–33 §Verified stale wrap; t02 README L20 «Present L43 wrap» | Updated pipeline story/t02 this audit; backlog follow-up |

### Regressions / residual

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-INFO-01 | Info | Full `npm test` suite not run VAL P4 | CI / operator residual · ≠ P4 blocker |

## Task / gate alignment (disk)

| Artifact | P3 | P4 VAL |
|----------|----|--------|
| t01 fold read+write U1 | Done | **confirmed** `advanceLedgerOrchestratorService.js` |
| t02 unwrap mutate | Done | **confirmed** no `new AdvanceLedgerAction` in mutate facade |
| t03 structured U2 | Done | **confirmed** `advanceLedgerCommand.js` |
| t04 grouped FromEnv | Done | **confirmed** advance + debt transport |
| t05 thin Action | Done | **confirmed** `AdvanceLedgerAction.js` |
| t06 confirm port | Done | **confirmed** forgive `confirmFn` |
| t07 soft verify | Done | **confirmed** **8** pass · **F-COV-01** |
| t08 story acceptance | OPEN gate | **confirmed** gate **PASS** aligns VAL |
| Gate | OPEN pre-P4 | **PASS** Soft≠Live |

## Bullrun

Обновлено: `capybara/docs/tasks/bullrun-launch-index.md` — шапка DMRG/SOA-11 · chronology P4 · таблица §SOA-11 story/gate/t01–t08.