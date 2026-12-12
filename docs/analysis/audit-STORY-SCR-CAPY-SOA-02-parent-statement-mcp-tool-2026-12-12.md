# P4 Audit — STORY-SCR-CAPY-SOA-02 (`parent-statement-mcp-tool`)

- **Тип:** hard audit Soft≠Live · analysis.mdc claims-from-disk only · **code-first**
- **Дата:** 2026-12-12
- **UTC run:** 2026-12-12T16:24:14Z (P4 VAL local)
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · no invent AC · **≠ mark story lifecycle DONE**)
- **Story (pipeline):** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-SOA/stories/STORY-SCR-CAPY-SOA-02-parent-statement-mcp-tool/STORY-SCR-CAPY-SOA-02-parent-statement-mcp-tool.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-parent-soa-statement-wave/STORY-SCR-CAPY-SOA-02-parent-statement-mcp-tool.md`
- **AC:** REQ-18 AC-S01 · AC-S02 · AC-S06 · AC-S07 · AC-S08 · arch DP3/DP4
- **Pkg tip:** `pkg-000159-20261212-capy-soa-02-parent-statement-mcp-tool` (`capybara/docs/tasks/capybara-active-package.current.yaml` **active**)
- **Gate (disk):** `…/story-acceptance-gate-STORY-SCR-CAPY-SOA-02-parent-statement-mcp-tool.md` — PASS Soft≠Live · `2026-12-12T16:22:54Z`
- **Run-summary:** `capybara/docs/tasks/run-reports/run-summary-20261212-1622-capy-soa-02-parent-statement-mcp-tool.md`
- Soft≠Live: Live Pass / REQ-18 Accept / story lifecycle DONE ≠ invent

## Scope

`statement.report`: `packages/core/src/soa/statementReportService.js` · SOA-01 compose (`composeSharedSoaServices.js` L71 `registerStatementReportMapping`) · `host/mcp/toolRegistry.js` (action 8 · `statementOp: 'report'`) · `host/mcp/statementReportInvoke.js` · `host/mcp/actionInvoker.js` (`statement_report` L312–313 · L504–510) · `host/mcp/mcpHttp.js` (generic `FAMILY_MCP_TOOLS` register L193–223 → `executeFamilyAction`). OOS: Live PG · markdown render · SOA-03 CLI · REQ-18 Accept.

## Commands (VAL)

```bash
cd capybara && npm test -- --grep SOA-02
# 7 passing @ 2026-12-12T16:24:14Z

cd capybara && npm test -- --grep SOA-01
# 6 passing (SOA-01 regression)
```

## Facts (code vs AC)

| Claim | Evidence | Result |
|-------|----------|--------|
| Three-view read + filters | `statementReportService.js` L8–10 views · L12–16 date cols · L49–93 `fetchStatementReport` → `{ movement, debt, advance }` | Pass Soft≠Live |
| Mapping contract `statement.report` | `registerStatementReportMapping` L114+ · `STATEMENT_REPORT_CONTRACT` · compose L71 · test L123–127 | Pass Soft≠Live |
| MCP tool id lock | `toolRegistry.js` L289–304 `statement.report` · `mapArgsToCapybaraEnv` L412–424 | Pass Soft≠Live |
| AC-S02 ≠ `debt.summary` | test L62–69 distinct tools; `statementOp: 'report'` vs debt tools | Pass Soft≠Live |
| AC-S06 EXCLUDED 51/52 | `EXCLUDED_MCP_TOOL_NAMES` L12–20 · test L70–75 | Pass Soft≠Live |
| Thin wire read path | `statementReportInvoke.js` · `actionInvoker` `statement_report` · test `executeFamilyAction` L143–186 | Pass Soft≠Live |
| SOA compose fail-closed | `executeStatementReportTool` L36–49 · test L130–140 `ESOA_COMPOSE_REQUIRED` | Pass Soft≠Live |
| Read-only no confirm_token | `actionInvoker.js` L118 · test L144–146 | Pass Soft≠Live |
| Views in migrations | `supabase/migrations/20261211203000_drop_v_child_ledger_columns.sql` | Pass schema disk · no live read VAL |
| AC-S07 gates in HTTP path | `mcpHttp.js` L202–207 `runGate` before L210 `executeFamilyAction` (all family tools) | Pass by shared path · **F-COV-02** |
| AC-S01 mapping field alignment | `select('*')` only; no assert vs `analysis/statement-views-mapping-2026-12-11.md` | Pass structural Soft · **F-COV-03** |
| AC-S08 ≠ Live / REQ-18 Accept | mocks only · no live PG | Pass documented OOS |
| Pipeline Meta «wire Absent» deepen L18 | vs `statementReportInvoke.js` on disk | **F-DOC-01** Low |
| Backlog SSOT | backlog Todo · AC `[ ]` · §Verified «v_statement_* Absent» L29 | **F-DOC-02** Low |
| Full `npm test` suite | not run VAL P4 | **F-INFO-01** Info |
| SOA-01 regression | 6 grep pass | No regression |

**OPEN invent product code (Crit/High/Med) = 0**

**Verdict: PASS Soft≠Live**

**Product AC/DoD (gate on disk):** **yes** (`2026-12-12T16:22:54Z`) Soft≠Live · **VAL code-backed AC:** **yes** (service + registry + invoke + **7** grep tests).

**REQ-18 Accept / story lifecycle DONE:** **not asserted** (await OP **P5/P8** Soft≠Live).

## Findings counts

Crit **0** · High **0** · Med **0** · Low **5** · Info **1**

### Gaps (product · Med+)

_None._

### Gaps (Low / doc / coverage)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-COV-01 | Low | Нет отдельного soft-теста HTTP/MCP handler (`mcpHttp.js` L200–223); покрытие через `executeFamilyAction` | Добавить soft test через `mcpHttp` tool handler для `statement.report` или OP P5 waive (indirect path) |
| F-COV-02 | Low | AC-S07: нет SOA-02 assert на `runGate` / child role denial для `capabilityId: 'statement.view'` | Soft test gate failure для child-claimed role или OP P5 waive (shared family gate) |
| F-COV-03 | Low | AC-S01 «aligned with mapping»: нет контрактного assert колонок/семантики vs `statement-views-mapping-2026-12-11.md` | Snapshot/contract unit по mapping doc или defer Live verify |
| F-DOC-01 | Low | Pipeline deepen «wire Absent» (L18) при P3 wire Present | SSOT sync pipeline Meta/deepen post-P3 |
| F-DOC-02 | Low | Backlog decision_ref: Todo · unchecked AC · §Verified stale (Absent в `.js`) | backlog/INDEX reconcile с pipeline P3/P4 |

### Regressions / residual

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-INFO-01 | Info | Full-suite не в scope SOA-02 grep · operator residual | CI / full `npm test` · ≠ P4 blocker |

## Task / gate alignment (disk)

| Artifact | P3 | P4 VAL |
|----------|----|--------|
| t01 statement-service-three-views | Done | **confirmed** `statementReportService.js` |
| t02 mapping-store-statement-report | Done | **confirmed** compose + register |
| t03 register-statement-report-tool | Done | **confirmed** registry + env map |
| t04 thin-mcp-wire-read-path | Done | **confirmed** · **F-COV-01** mcpHttp |
| t05 soft-unit-statement-ac-honesty | Done | **confirmed** **7** pass · **F-COV-02/03** |
| t06 story-acceptance-verification | Done PASS | **confirmed** gate aligns VAL |
| Gate | PASS disk | **confirmed** Soft≠Live |

## Bullrun

Обновлено: `capybara/docs/tasks/bullrun-launch-index.md` — шапка SOA-02 · chronology P4 · таблица story/t01–t06.