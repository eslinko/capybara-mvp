# P4 Audit — STORY-SCR-CAPY-SOA-03 (`cli-mcp-shared-facades`)

- **Тип:** hard audit Soft≠Live · analysis.mdc claims-from-disk only · **code-first**
- **Дата:** 2026-12-12
- **UTC run:** 2026-12-12T16:38:36Z (P4 VAL local)
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · no invent AC · **≠ mark story lifecycle DONE**)
- **Story (pipeline):** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-SOA/stories/STORY-SCR-CAPY-SOA-03-cli-mcp-shared-facades/STORY-SCR-CAPY-SOA-03-cli-mcp-shared-facades.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-parent-soa-statement-wave/STORY-SCR-CAPY-SOA-03-cli-mcp-shared-facades.md`
- **AC:** REQ-18 AC-S03 · AC-S04 · AC-S08 · arch DP4/DP7/DP8 · U2 thin CLI
- **Pkg tip:** `pkg-000160-20261212-capy-soa-03-cli-mcp-shared-facades` (`capybara/docs/tasks/capybara-active-package.current.yaml` **active**)
- **Gate (disk):** `…/story-acceptance-gate-STORY-SCR-CAPY-SOA-03-cli-mcp-shared-facades.md` — PASS Soft≠Live · `2026-12-12T16:37:48Z`
- **Run-summary:** `capybara/docs/tasks/run-reports/run-summary-20261212-1637-capy-soa-03-cli-mcp-shared-facades.md`
- Soft≠Live: Live Pass / REQ-18 Accept / story lifecycle DONE ≠ invent

## Scope

Shared statement path: `packages/core/src/soa/executeStatementReportFromEnv.js` · MCP `host/mcp/statementReportInvoke.js` (delegate) · `host/mcp/actionInvoker.js` `statement_report` L504–512 · CLI `cli/statementReportCli.js` · `cli/capybara.js` action **53** L38–54. OOS: big-bang Action delete · SOA-04 tail · Live Pass · REQ-18 Accept.

## Commands (VAL)

```bash
cd capybara && npm test -- --grep SOA-03
# 6 passing @ 2026-12-12T16:38:36Z

cd capybara && npm test -- --grep SOA-02
# 10 passing (SOA-02 regression)
```

## Facts (code vs AC)

| Claim | Evidence | Result |
|-------|----------|--------|
| Single shared execution core | `executeStatementReportFromEnv.js` L24–56 · exported `packages/core/src/soa/index.js` | Pass Soft≠Live |
| MCP delegates (no duplicate query) | `statementReportInvoke.js` L19–20 → `executeStatementReportFromEnv` | Pass Soft≠Live |
| actionInvoker thin statement branch | `actionInvoker.js` L504–512 same module | Pass Soft≠Live |
| CLI thin facade same service | `statementReportCli.js` L32–37 · test L95–109 parity | Pass Soft≠Live |
| CLI action **53** wired | `capybara.js` L42–54 · `STATEMENT_REPORT_CLI_ACTION` = 53 · test L57–58 | Pass Soft≠Live |
| AC-S04 compose + SUPABASE | `composeSharedSoaServicesFromEnv` in core · test L134–144 `ESOA_COMPOSE_REQUIRED` | Pass Soft≠Live · no live PG |
| CLI ≠ REST-to-host (statement op) | `statementReportCli.js` — **0** `fetch`/`mcp`/`http` | Pass structural Soft≠Live |
| Parity MCP wrapper ≡ core | test L74–92 `executeStatementReportTool` deep.equal core | Pass Soft≠Live |
| Strangler beyond statement | other `actionInvoker` branches still `built.instance.execute()` Action ctors | Pass statement slice · **F-COV-01** |
| AC-S08 ≠ Live / REQ-18 Accept | mocks only | Pass documented OOS |
| Backlog SSOT | backlog Todo · AC `[ ]` · §Verified «Statement MCP: Absent» L28 | **F-DOC-01** Low |
| `capybara.js` action 53 dispatch | tested via `runStatementReportCli` only; no main-entry assert | **F-COV-02** Low |
| Full `npm test` suite | not run VAL P4 | **F-INFO-01** Info |
| SOA-02 regression | 10 grep pass | No regression |

**OPEN invent product code (Crit/High/Med) = 0**

**Verdict: PASS Soft≠Live**

**Product AC/DoD (gate on disk):** **yes** (`2026-12-12T16:37:48Z`) Soft≠Live · **VAL code-backed AC:** **yes** (shared core + CLI/MCP facades + **6** grep tests).

**REQ-18 Accept / story lifecycle DONE:** **not asserted** (await OP **P5/P8** Soft≠Live).

## Findings counts

Crit **0** · High **0** · Med **0** · Low **3** · Info **1**

### Gaps (product · Med+)

_None._

### Gaps (Low / doc / coverage)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-COV-01 | Low | AC-S03 scope text «journal / in-scope money» strangler: на диске shared path только `statement.report`; остальные ops — Action ctors | Документировать statement-slice в SSOT или последующие strangler-стори (SOA-04+); OP P5 waive как ожидаемый incremental strangler |
| F-COV-02 | Low | Нет soft-теста ветки `cli/capybara.js` action **53** (только `runStatementReportCli`) | Тонкий test require `capybara.js` dispatch или OP P5 waive (facade unit covers core) |
| F-DOC-01 | Low | Backlog decision_ref: Todo · unchecked AC · §Verified stale (Absent SOA-02 wire) | backlog/INDEX reconcile с pipeline P3/P4 |

### Regressions / residual

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-INFO-01 | Info | Full-suite не в scope SOA-03 grep · operator residual | CI / full `npm test` · ≠ P4 blocker |

## Task / gate alignment (disk)

| Artifact | P3 | P4 VAL |
|----------|----|--------|
| t01 action-invoker-shared-services-adapter | Done | **confirmed** `executeStatementReportFromEnv` |
| t02 cli-shared-di-compose | Done | **confirmed** compose path · action 53 |
| t03 thin-cli-statement-facade | Done | **confirmed** `statementReportCli.js` |
| t04 soft-unit-facade-parity-cli-mcp | Done | **confirmed** **6** pass · **F-COV-01/02** |
| t05 story-acceptance-verification | Done PASS | **confirmed** gate aligns VAL |
| Gate | PASS disk | **confirmed** Soft≠Live |

## Bullrun

Обновлено: `capybara/docs/tasks/bullrun-launch-index.md` — шапка SOA-03 · chronology P4 · таблица story/t01–t05.