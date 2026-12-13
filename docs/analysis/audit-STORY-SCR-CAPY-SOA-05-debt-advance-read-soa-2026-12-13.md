# P4 Audit — STORY-SCR-CAPY-SOA-05 (`debt-advance-read-soa`)

- **Тип:** hard audit Soft≠Live · analysis.mdc · **code-first**
- **Дата:** 2026-12-13
- **UTC run:** 2026-12-13T15:46:24Z (P4 VAL local)
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · **≠ mark story lifecycle DONE** · **≠ invent REQ-19 Accept / Live Pass**)
- **Story (pipeline):** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-MSOA/stories/STORY-SCR-CAPY-SOA-05-debt-advance-read-soa/STORY-SCR-CAPY-SOA-05-debt-advance-read-soa.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-parent-money-journal-soa-strangler/STORY-SCR-CAPY-SOA-05-debt-advance-read-soa.md`
- **AC:** REQ-19 §2 AC-M01…M03 · AC-M05 · AC-M08 · arch DP1–DP4 / DP8
- **Pkg tip:** `pkg-000162-20261213-capy-soa-05-debt-advance-read-soa` (active)
- **Gate (disk):** `…/story-acceptance-gate-STORY-SCR-CAPY-SOA-05-debt-advance-read-soa.md` — **PASS** · `2026-12-13T15:44:59Z`
- **Run-summary:** `capybara/docs/tasks/run-reports/run-summary-20261213-1544-capy-soa-05-debt-advance-read-soa.md`
- Soft≠Live: Live Pass / REQ-19 Accept / story lifecycle DONE ≠ invent

## Scope

Shared SOA reads: `debt.summary` / `debt.show` / `advance.summary` / `advance.show` under `packages/core/src/soa/` · family mapping (U1 contract keys) · `executeDebtAdvanceReadFromEnv` · MCP `actionInvoker` `debt_advance_read` · CLI `debtAdvanceReadCli` / `capybara.js` · Action/manager short-circuit for read ops · mutate debt/advance remains Action (SOA-06 OOS).

## Commands (VAL)

```bash
cd capybara && npm test -- --grep SOA-05
# 6 passing @ 2026-12-13T15:46:24Z

cd capybara && npm test -- --grep SOA-03
# 7 passing (AC-M05 statement no regress)
```

## Facts (code vs AC)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-M01 read domain in shared services | `debtLedgerReadService.js` · `advanceLedgerReadService.js` · `runDebtSummaryRead` / `runDebtShowRead` | Pass Soft≠Live |
| AC-M02 single entry CLI+MCP | `executeDebtAdvanceReadFromEnv.js` · `debtAdvanceReadInvoke.js` → same fn · `debtAdvanceReadCli.js` · test AC-M02 deep-equal | Pass Soft≠Live |
| AC-M03 mapping/compose registers contracts | `debtAdvanceReadContracts.js` U1 keys · `composeSharedSoaServices.js` L77–78 auto-register · test AC-M03 | Pass Soft≠Live |
| MCP invoker read → service (not Action ctor hot path) | `actionInvoker.js` L296–297 · L525–541 `debt_advance_read` · `READ_ONLY_DEBT_OPS` L94 · test actionInvoker debt.summary | Pass Soft≠Live |
| CLI thin same entry | `capybara.js` L89–104 `isDebtAdvanceRead` → `runDebtAdvanceReadCli` · test action 6 stub path | Pass Soft≠Live |
| Manager action6/7 read short-circuit | `actions/index.js` L173–188 · L229–245 → `executeDebtAdvanceReadFromEnv` | Pass Soft≠Live |
| No service→Action.execute on read | grep `DebtLedgerAction` in `packages/core/src/soa/` → **0** | Pass Soft≠Live |
| AC-M05 statement no regress | SOA-03 **7** grep green VAL | Pass Soft≠Live |
| AC-M08 money-via-SOA modules under `soa/` | test AC-M08 `require.resolve` trio | Pass Soft≠Live |
| Mutate paths unchanged | `actionInvoker.js` L300–313 · L328+ still `DebtLedgerAction` / `AdvanceLedgerAction` for non-read ops | Pass documented |
| Read-only confirm carve-out | `READ_ONLY_DEBT_OPS` · `needsConfirmForTool` L122 | Pass Soft≠Live |
| SOA-03 regression | 7 grep pass | No regression |

**OPEN invent product code (Crit/High/Med) = 0**

**Verdict: PASS Soft≠Live**

**Product AC/DoD (gate on disk):** **yes** (`2026-12-13T15:44:59Z`) Soft≠Live · **VAL code-backed AC:** **yes** (**6** grep SOA-05 + SOA-03 regression).

**REQ-19 Accept / story lifecycle DONE / Live Pass:** **not asserted** (await OP **P5/P8** Soft≠Live).

## Findings counts

Crit **0** · High **0** · Med **0** · Low **4** · Info **1**

### Gaps (product · Med+)

_None._

### Gaps (Low / doc / coverage)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-COV-01 | Low | `DebtLedgerAction.execute` / `AdvanceLedgerAction` still expose `summary`/`show` via thin delegate to `soa/*ReadService` (L390–412 `DebtLedgerAction.js`); invoker/manager bypass Action ctor for reads but direct Action.execute(read) remains | Document DP2 coexistence in SSOT or narrow callers in follow-up; OP **P5** waive as arch-03 residual |
| F-COV-02 | Low | `--grep SOA-05` exercises `debt.summary` + `advance.summary` only; `debt.show` / `advance.show` not end-to-end in SOA-05 file (keys registered only) | Add show-path soft tests or cross-ref `mcp04-debt-advance-tools-journals.test.js` in gate/SSOT |
| F-DOC-01 | Low | Backlog `decision_ref`: Todo · unchecked AC · §Verified pre-P3 (`backlog-stories/…/STORY-SCR-CAPY-SOA-05-…md`) · `INDEX.md` L486 await P4 only | backlog/INDEX reconcile with pipeline P3/P4 |
| F-DOC-02 | Low | Pipeline story: subtask table **🔵 scaffold** L65–72 · §Gate **OPEN** L75 · §Verified L32–34 stale («Action-only reads» / wire Absent) | SSOT sync pipeline Meta/§Verified/subtasks post-P3 |
| F-DOC-03 | Low | Task READMEs t01/t06/t07 **Code Facts** still claim «Absent» services/tests while P3 Done | Update task workspace Code Facts or mark historical |

### Regressions / residual

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-INFO-01 | Info | Full `npm test` suite not run VAL P4 | CI / operator residual · ≠ P4 blocker |

## Task / gate alignment (disk)

| Artifact | P3 | P4 VAL |
|----------|----|--------|
| t01 debt-advance-read-services | Done | **confirmed** `debtLedgerReadService.js` · `advanceLedgerReadService.js` |
| t02 family-mapping-read-ops | Done | **confirmed** `debtAdvanceReadContracts.js` · compose L77–78 |
| t03 shared execute*FromEnv | Done | **confirmed** `executeDebtAdvanceReadFromEnv.js` |
| t04 MCP invoker | Done | **confirmed** `debt_advance_read` branch L525–541 |
| t05 CLI thin | Done | **confirmed** `debtAdvanceReadCli.js` · `capybara.js` L89–104 |
| t06 soft unit AC-M05/M08 | Done | **confirmed** **6** pass · **F-COV-02** |
| t07 thin Action read | Done | **confirmed** manager + invoker short-circuit · Action thin delegate **F-COV-01** |
| t08 story-acceptance-verification | Done PASS | **confirmed** gate aligns VAL |
| Gate | PASS disk | **confirmed** Soft≠Live |

## Bullrun

Обновлено: `capybara/docs/tasks/bullrun-launch-index.md` — шапка SOA-05 · chronology P4 · таблица story/t01–t08.