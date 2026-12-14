# P4 Audit — STORY-SCR-CAPY-SOA-14 (`domain-merge-honesty`)

- **Тип:** hard audit Soft≠Live · analysis.mdc · **code-first**
- **Дата:** 2026-12-13
- **UTC run:** 2026-12-13T19:42:29Z (P4 VAL local)
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · **≠ mark story lifecycle DONE** · **≠ invent REQ-20 Accept / Live Pass**)
- **Story (pipeline):** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-DMRG/stories/STORY-SCR-CAPY-SOA-14-domain-merge-honesty/STORY-SCR-CAPY-SOA-14-domain-merge-honesty.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-parent-soa-domain-merge/STORY-SCR-CAPY-SOA-14-domain-merge-honesty.md`
- **AC:** REQ-20 AC-D04 · D05 · D06 · D08 · grep soa wrap residual
- **Pkg tip:** `pkg-000175-20261213-capy-soa-14-domain-merge-honesty` (active)
- **Gate (post-P4):** `…/story-acceptance-gate-STORY-SCR-CAPY-SOA-14-domain-merge-honesty.md` — **PASS** · `2026-12-13T19:42:29Z`
- **Run-summary:** `capybara/docs/tasks/run-reports/run-summary-20261213-1941-capy-soa-14-domain-merge-honesty.md`
- **Honesty suite:** `soa14-domain-merge-honesty-soa-soft.test.js` · `SOA_SOFT_HONESTY_LOCKS` (`soaSoftHonestyLocks.js`)
- Soft≠Live: Live Pass / REQ-20 Accept / story lifecycle DONE ≠ invent

## Scope

Cross-cut honesty after SOA-10…13: soa facades grep · trust on MCP · statement/catalog locks · thin Action sample · DMRG suite line-count guard · OOS: Live Pass · REQ-20 Accept.

## Commands (VAL)

```bash
cd capybara && npm test -- --grep "SOA-14"
# 8 passing @ 2026-12-13T19:42:29Z

cd capybara && npm test -- --grep "SOA-02"
# 10 passing (statement.report regression)
```

## Facts (code vs AC)

| Claim | Evidence | Result |
|-------|----------|--------|
| Grep facades: no `new *Action` wrap | 9 `*Service.js` facades · test L47–52 | Pass Soft≠Live |
| Orchestrator residual `new *Action` | Only `activityPayoutOrchestratorService.js` L217 `new AdvanceLedgerAction` · test L54–65 documents | Pass documented · **F-ARCH-02** |
| AC-D05: no `confirm_token`/DualAuth/RoleGate in `soa/` | test L67–74 grep all `soa/*.js` | Pass Soft≠Live |
| AC-D05: MCP facade has `confirm_token` | `host/mcp/actionInvoker.js` L171–375 · test L75–79 | Pass Soft≠Live |
| AC-D06: statement shared path | `executeStatementReportFromEnv` · mapping `statement.report` · test L82–88 | Pass Soft≠Live |
| AC-D06: 51/52 excluded | `toolRegistry.js` L12–19 · test L91–103 | Pass Soft≠Live |
| AC-D08: honesty locks | `soaSoftHonestyLocks.js` L7–14 · test L114–118 | Pass Soft≠Live |
| AC-D04: thin money Actions | 4 files · test L106–112 | Pass documented · **F-COV-01** |
| AC-D04: thin debt/advance Actions (code) | `DebtLedgerAction.js` · `AdvanceLedgerAction.js` headers + `run*FromCommand` | Pass code · **not in SOA-14 test list** |
| DMRG regression guard | test L120–129 static `it(` counts 8/8/11/10 | Pass brittle · **F-COV-02** |
| SOA-02 statement regression | **10** pass | No regression |

**OPEN invent product code (Crit/High/Med) = 0**

**Verdict: PASS Soft≠Live**

**Product AC/DoD (gate on disk):** **yes** (`2026-12-13T19:42:29Z`) Soft≠Live · **VAL code-backed AC:** **yes** (**8** grep SOA-14).

**REQ-20 Accept / story lifecycle DONE / Live Pass:** **not asserted** (await OP **P5/P8** Soft≠Live).

## Findings counts

Crit **0** · High **0** · Med **0** · Low **6** · Info **1**

### Gaps (product · Med+)

_None._

### Gaps (Low / doc / coverage)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-COV-01 | Low | AC-D04 test L106–112 only **4** money Actions — `DebtLedgerAction.js` / `AdvanceLedgerAction.js` thin on disk but **not** asserted in SOA-14 suite | Extend `soa14-…-soft.test.js` THIN list or P5 waive |
| F-COV-02 | Low | t06 L120–129 counts `it(` statically — does not re-execute SOA-10…13 in P4 VAL | Add npm subprocess in test or P5 waive line-count guard |
| F-ARCH-01 | Low | Money/debt/advance orchestrators accept `confirmFn` option (e.g. `payoutDailyOrchestratorService.js` L78–90) — distinct from MCP `confirm_token` but inside domain layer | P5 TASKED arch note DP-G boundary or waive |
| F-ARCH-02 | Low | `activityPayoutOrchestratorService.advanceLedger()` L216–227 composes `new AdvanceLedgerAction` — allowed residual per test L62–65; not facade wrap | P5 document residual in backlog/arch |
| F-DOC-01 | Low | Backlog unchecked AC · INDEX L504 await P4 | backlog/INDEX reconcile post-P4 |
| F-DOC-02 | Low | Pipeline story L37–42 unchecked AC · bullrun §SOA-14 tasks Todo | SSOT sync pipeline · bullrun |

### Regressions / residual

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-INFO-01 | Info | Full `npm test` suite not run VAL P4 | CI / operator residual · ≠ P4 blocker |

## Task / gate alignment (disk)

| Artifact | P3 | P4 VAL |
|----------|----|--------|
| t01 grep soa no wrap | Done | **confirmed** facades + orchestrator inventory test |
| t02 trust MCP facade | Done | **confirmed** invoker `confirm_token` · soa grep |
| t03 statement no regress | Done | **confirmed** compose + SOA-02 **10** |
| t04 catalog child OOS | Done | **confirmed** `EXCLUDED_MCP_TOOL_NAMES` |
| t05 thin Action cross-cut | Done | **confirmed** 4 money · **F-COV-01** |
| t06 honesty Soft≠Live | Done | **confirmed** locks + **F-COV-02** |
| t07 story acceptance | OPEN gate | **confirmed** gate **PASS** aligns VAL |
| Gate | OPEN pre-P4 | **PASS** Soft≠Live |

## Bullrun

Обновлено: `capybara/docs/tasks/bullrun-launch-index.md` — шапка DMRG/SOA-14 · chronology P4 · таблица §SOA-14 story/gate/t01–t07.