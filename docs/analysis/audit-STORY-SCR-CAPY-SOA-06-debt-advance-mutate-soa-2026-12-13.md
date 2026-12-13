# P4 Audit — STORY-SCR-CAPY-SOA-06 (`debt-advance-mutate-soa`)

- **Тип:** hard audit Soft≠Live · analysis.mdc · **code-first**
- **Дата:** 2026-12-13
- **UTC run:** 2026-12-13T16:05:23Z (P4 VAL local)
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · **≠ mark story lifecycle DONE** · **≠ invent REQ-19 Accept / Live Pass**)
- **Story (pipeline):** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-MSOA/stories/STORY-SCR-CAPY-SOA-06-debt-advance-mutate-soa/STORY-SCR-CAPY-SOA-06-debt-advance-mutate-soa.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-parent-money-journal-soa-strangler/STORY-SCR-CAPY-SOA-06-debt-advance-mutate-soa.md`
- **AC:** REQ-19 §2 AC-M01…M04 · AC-M08 · arch DP1 step 2 · DP2 · DP10
- **Pkg tip:** `pkg-000163-20261213-capy-soa-06-debt-advance-mutate-soa` (active)
- **Gate (disk):** `…/story-acceptance-gate-STORY-SCR-CAPY-SOA-06-debt-advance-mutate-soa.md` — **PASS** · `2026-12-13T16:04:29Z`
- **Run-summary:** `capybara/docs/tasks/run-reports/run-summary-20261213-1603-capy-soa-06-debt-advance-mutate-soa.md`
- Soft≠Live: Live Pass / REQ-19 Accept / story lifecycle DONE ≠ invent

## Scope

Mutate debt/advance (excl. summary/show): `debtLedgerMutateService.js` · `advanceLedgerMutateService.js` · `debtAdvanceMutateContracts.js` (U1 tool keys) · `executeDebtAdvanceMutateFromEnv` · MCP `debt_advance_mutate` + confirm_token phases · CLI `debtAdvanceMutateCli` / `capybara.js` · manager `actions/index.js` short-circuit · SOA-05 read path unchanged.

## Commands (VAL)

```bash
cd capybara && npm test -- --grep SOA-06
# 5 passing @ 2026-12-13T16:05:23Z

cd capybara && npm test -- --grep SOA-05
# 8 passing (SOA-05 regression)

npx mocha tests/unit/mcp05-mode-confirm-token-ram.test.js \
  tests/unit/mhard05-live-debt-advance-limits-residual-honesty-soft.test.js \
  --config tests/.mocharc.json
# 9 passing (AC-M04 confirm Soft suites)
```

## Facts (code vs AC)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-M01 shared mutate API | `executeDebtAdvanceMutateFromEnv.js` · `runDebtLedgerMutateOp` / `runAdvanceLedgerMutateOp` | Pass Soft≠Live |
| AC-M02 CLI+MCP same entry | `debtAdvanceMutateInvoke.js` · `debtAdvanceMutateCli.js` · test AC-M02 | Pass Soft≠Live |
| AC-M03 mapping mutate ops | `debtAdvanceMutateContracts.js` (9 debt + 3 advance keys) · `composeSharedSoaServices.js` L84–86 | Pass Soft≠Live |
| MCP invoker mutate → service (not Action ctor hot path) | `actionInvoker.js` L300–301 · L332–333 · L550–568 · test `DebtLedgerAction.prototype.execute` not called | Pass Soft≠Live |
| confirm_token on facade (AC-M04) | `executeFamilyAction` L420–478 Phase A/B · `actionNeedsConfirmToken` L120–126 · mcp05 `debt.forgive` L313+ · **9** suite pass | Pass Soft≠Live |
| CLI thin mutate | `capybara.js` L92–115 `isDebtAdvanceMutate` → `runDebtAdvanceMutateCli` | Pass Soft≠Live |
| Manager action6/7 mutate short-circuit | `actions/index.js` L190–205 · L258–273 | Pass Soft≠Live |
| Invoker read path unchanged (SOA-05) | SOA-05 **8** grep green VAL | No regression |
| Mutate domain placement | `debtLedgerMutateService.js` L8–78: `DebtLedgerAction` op methods via `dispatchDebtMutateMethod`; **≠** `Action.execute()` on invoker hot path | Pass documented · **F-COV-01** |
| SOA-05 regression | **8** grep pass | No regression |

**OPEN invent product code (Crit/High/Med) = 0**

**Verdict: PASS Soft≠Live**

**Product AC/DoD (gate on disk):** **yes** (`2026-12-13T16:04:29Z`) Soft≠Live · **VAL code-backed AC:** **yes** (**5** grep SOA-06 + SOA-05 + mcp05/mhard **9**).

**REQ-19 Accept / story lifecycle DONE / Live Pass:** **not asserted** (await OP **P5/P8** Soft≠Live).

## Findings counts

Crit **0** · High **0** · Med **0** · Low **5** · Info **1**

### Gaps (product · Med+)

_None._

### Gaps (Low / doc / coverage)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-COV-01 | Low | Mutate «service» всё ещё дергает методы `DebtLedgerAction` / `AdvanceLedgerAction` (`debtLedgerMutateService.js` L63–78; `DebtLedgerAction.execute` L414–415 → `dispatchDebtMutateMethod`) — invoker/manager bypass `execute()` hot path | Документировать DP2 step-2 thin slice в SSOT; OP **P5** waive как arch-03 residual до SOA-09 |
| F-COV-02 | Low | `--grep SOA-06` E2E только `debt.forgive` · `advance.forgive`; остальные 10 U1 mutate contracts только в compose test (DEBT_MUTATE_CONTRACTS loop) | Добавить soft-тесты на representative ops (create/repay/settle) или cross-ref mcp04 debt tool journals в gate |
| F-COV-03 | Low | Нет SOA-06 теста `capybara.js` `main()` mutate dispatch (SOA-05 имеет read stub test) | Добавить stub test или зафиксировать CLI coverage через `runDebtAdvanceMutateCli` only в SSOT |
| F-DOC-01 | Low | Backlog `decision_ref`: Todo · unchecked AC · §Verified Absent · `INDEX.md` L487 **gate OPEN** · await P2/P3 | backlog/INDEX reconcile с pipeline P3/P4 PASS |
| F-DOC-02 | Low | Pipeline Meta L18 «wire **Absent**» vs P3 Done; task READMEs (t01/t06/t07) Code Facts «Absent» / t07 AC `[ ]` | SSOT sync pipeline Meta + task workspace post-P3 |
| F-DOC-03 | Low | Bullrun §SOA-06 table stale (P1 scaffold) vs header P3 Done | sync при этом P4 pass (bullrun update) |

### Regressions / residual

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-INFO-01 | Info | Full `npm test` suite not run VAL P4 | CI / operator residual · ≠ P4 blocker |

## Task / gate alignment (disk)

| Artifact | P3 | P4 VAL |
|----------|----|--------|
| t01 mutate services | Done | **confirmed** `debtLedgerMutateService.js` · `advanceLedgerMutateService.js` |
| t02 mapping mutate ops | Done | **confirmed** `debtAdvanceMutateContracts.js` · compose L84–86 |
| t03 shared execute mutate | Done | **confirmed** `executeDebtAdvanceMutateFromEnv.js` |
| t04 MCP invoker | Done | **confirmed** `debt_advance_mutate` · confirm phases L420–568 |
| t05 CLI thin | Done | **confirmed** `debtAdvanceMutateCli.js` · `capybara.js` L92–115 |
| t06 soft unit + confirm | Done | **confirmed** **5** pass · mcp05+mhard **9** · **F-COV-02** |
| t07 thin Action mutate | Done | **confirmed** invoker short-circuit · **F-COV-01** delegate |
| t08 story-acceptance-verification | Done PASS | **confirmed** gate aligns VAL |
| Gate | PASS disk | **confirmed** Soft≠Live |

## Bullrun

Обновлено: `capybara/docs/tasks/bullrun-launch-index.md` — шапка SOA-06 · chronology P4 · таблица story/t01–t08.