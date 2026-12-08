# P4 Audit — STORY-SCR-CAPY-MCP-10 (Intermediary debt + advance compose)

- **Тип:** hard audit Soft≠Live · analysis.mdc claims-from-disk only · **docs-first**
- **Дата:** 2026-12-08
- **UTC run:** 2026-12-08T17:22:20Z
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · no invent AC)
- **Story:** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-MCP/stories/STORY-SCR-CAPY-MCP-10-intermediary-debt-advance-compose/STORY-SCR-CAPY-MCP-10-intermediary-debt-advance-compose.md`
- **AC:** AC-M10-01 … AC-M10-05 Soft≠Live · gap **G-LEDGER-01**
- **Pkg tip:** `pkg-000138-20261208-capy-mcp-10-intermediary-debt-advance-compose`
- **Gate:** `…/story-acceptance-gate-STORY-SCR-CAPY-MCP-10-intermediary-debt-advance-compose.md` — PASS Soft≠Live · `2026-12-08T17:21:27Z`
- **Run-summary:** `capybara/docs/tasks/run-reports/run-summary-20261208-1721-capy-mcp-10-intermediary-debt-advance-compose.md`
- Soft≠Live: compose docs ≠ invent `ledger.combined` / Live journal Pass

## Scope

Docs-first Soft≠Live: two-call compose runbook · OP debit/credit semantics · arch-13/02 extend · G-LEDGER-01 Close · bootstrap §D · Soft≠Live residual. OOS Soft≠Live: invent `ledger.combined` · host toolRegistry change · Live journal Pass as single MCP tool · REQ-13 Phase 4 Done.

## Facts

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-M10-01 compose procedure | `docs/manuals/MCP-DEBT-ADVANCE-COMPOSE-OPERATOR-SSOT.md` · two calls · `outstanding_human` | Pass Soft≠Live |
| AC-M10-02 tool ids + semantics | runbook table · `toolRegistry.js` L149 `debt.summary` · L246 `advance.summary` · wallet in inputSchema | Pass Soft≠Live |
| AC-M10-03 no `ledger.combined` | `FAMILY_MCP_TOOLS` — name absent (unit + rg repo) | Pass Soft≠Live |
| Read-only summary ops | `actionInvoker.js` L94–95 `READ_ONLY_*` · L121–124 `actionNeedsConfirmToken` | Pass Soft≠Live |
| AC-M10-04 Bearer MCP-08 | runbook Prerequisites · `INSTRUCTIONS.md` § MCP-10 · bootstrap attach | Pass Soft≠Live |
| AC-M10-05 money path honesty | runbook § Money path · story code facts · `DebtLedgerAction.js` / `AdvanceLedgerAction.js` `outstanding_human` | Pass Soft≠Live |
| t03 arch-13/02 | `architecture/13-mcp-family-tools-and-skill/02-tools-router-wrap-and-confirm.md` L26 MCP-10 footnote | Pass Soft≠Live |
| G-LEDGER-01 Close | `gaps-mcp-operator-family-report-2026-12-04.md` § G-LEDGER-01 Close row → runbook + bootstrap §D | Pass Soft≠Live |
| AC-M10-04 residual | `evidence/mcp10-ledger-compose-soft-ne-live-residual.md` | Pass Soft≠Live |
| Soft unit VAL re-run | `tests/unit/mcp10-intermediary-debt-advance-compose-soft.test.js` · `npm test -- --grep MCP-10` → **4 passing** (VAL `2026-12-08T17:22:20Z`) | Pass Soft≠Live |
| Run-summary counts | run-summary-1721 · npm **759** / MCP-10 **4** (grep re-run; full 759 not re-run) | Pass Soft≠Live (partial) |
| Live journal Pass | gate OPEN residual · evidence | Residual OK · ≠ invent |
| ≠ invent REQ-13 Done | gate · evidence | Pass Soft≠Live |

**OPEN invent product code (Crit/High/Med) = 0**

**Verdict: PASS Soft≠Live**

**Product AC/DoD (gate): yes** Soft≠Live · **Story lifecycle DONE after P8:** OP only Soft≠Live (VAL does not mark).

## Findings counts

Crit **0** · High **0** · Med **0** · Low **3** · Info **2**

### Gaps (≠ invent Live journal Pass Soft≠Live)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-DOC-01 | Low | Backlog **source** `STORY-SCR-CAPY-MCP-10-….md` still **Todo · AC unchecked** vs pipeline **Done** `2026-12-08T17:21:27Z` · top-level `backlog-stories/INDEX.md` L401 already Done | TASKED backlog source sync **or** WAIVE `backlog snapshot` |
| F-DOC-02 | Low | `$bullrun` epic row L105 **MCP-01…09 Done · MCP-10 P1.3** stale vs P3 Done + gate PASS | TASKED bullrun epic summary sync **or** WAIVE working-doc |
| F-DOC-03 | Low | Backlog `capybara-mcp-family-tools-and-skill/EPIC-SCR-CAPY-MCP.md` L32 **MCP-10 Todo** vs pipeline/epic Done | TASKED backlog epic sync **or** WAIVE |

### Residual Soft≠Live (OOS · not OPEN invent product Med+)

- Live journal reconciliation via single MCP tool **Absent** by design · operator two-call compose + intermediary merge at claim time
- G-LEDGER-01 **documentation close** — not missing host `ledger.combined` implementation

| ID | Sev | Finding | Note |
|----|-----|---------|------|
| F-INFO-01 | Info | Full `npm test` 759 not re-run in VAL (MCP-10 grep only) | Non-blocking |
| F-INFO-02 | Info | `MCP-TOOLS-REFERENCE.md` linked from gap report §6 · **Absent** under `docs/manuals/` (pre-existing; compose SSOT via dedicated runbook + INSTRUCTIONS) | Cross-story debt · out-of-DoD |

## Regressions

- **None observed** vs MCP-04 catalog baseline: `debt.summary` / `advance.summary` Present · no `ledger.combined` added · docs-first wave did not require host edits for AC.

## Bullrun touchpoints (P4 · `$bullrun`)

| Key | Pre-audit bullrun | VAL audit status |
|-----|-------------------|------------------|
| STORY-SCR-CAPY-MCP-10 | Done P3 · await P4 | **Confirmed** Done Soft≠Live `2026-12-08T17:21:27Z` · **P4 this file** · await **OP P5** |
| GATE | PASS | **Confirmed** PASS · MCP-10 **4** (VAL grep) |
| t01 debt-advance-compose-procedure | Done | **Confirmed** · `MCP-DEBT-ADVANCE-COMPOSE-OPERATOR-SSOT.md` |
| t02 tool-ids-op-semantics-readonly | Done | **Confirmed** · catalog + READ_ONLY unit |
| t03 arch-13-02-ledger-compose-extend | Done | **Confirmed** · arch L26 |
| t04 g-ledger-01-non-goal-soft-ne-live | Done | **Confirmed** · evidence + gap Close |
| Актуальная точка header | await P4 MCP-10 | **Updated** post-audit · next **P5** |

## Disposition readiness

- OPEN invent product Med+ = **0** → Soft story gate **PASS** holds Soft≠Live
- Low OPEN for OP **P5:** F-DOC-01 · F-DOC-02 · F-DOC-03
- Live journal residual **Outside** Soft≠Live
- **Ready for OP P5:** **yes** Soft≠Live

**Next (VAL does not advance phase):** OP P5 disposition Soft≠Live · tip **pkg-000138** immutable Soft≠Live