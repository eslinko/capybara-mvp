# P4 Audit — STORY-SCR-CAPY-MCP-02 (DualAuth → RoleGate; parent-only tools)

- **Тип:** hard audit code vs AC · Soft≠Live · **Правила:** `@.cursor/rules/analysis.mdc`
- **Дата аудита:** 2026-11-27
- **builder_project:** `capybara` · Prefer `capybara/docs/analysis/` (fence)
- **AC source:** pipeline [`STORY-SCR-CAPY-MCP-02-….md`](../tasks/epics/EPIC-SCR-CAPY-MCP/stories/STORY-SCR-CAPY-MCP-02-dualauth-rolegate-parent-tools/STORY-SCR-CAPY-MCP-02-dualauth-rolegate-parent-tools.md)
- **Pkg tip:** `pkg-000107-20261127-capy-mcp-02-dualauth-rolegate-parent-tools`
- **Bullrun ($bullrun):** [`run-summary-20261127-2153-….md`](../tasks/run-reports/run-summary-20261127-2153-STORY-SCR-CAPY-MCP-02-dualauth-rolegate-parent-tools.md) — actualized this P4
- **Gate:** [`story-acceptance-gate-….md`](../tasks/epics/EPIC-SCR-CAPY-MCP/stories/STORY-SCR-CAPY-MCP-02-dualauth-rolegate-parent-tools/story-acceptance-gate-STORY-SCR-CAPY-MCP-02-dualauth-rolegate-parent-tools.md) → P3 **PASS** `2026-11-27T21:53:33Z` · OPEN=0 · npm 624
- **Deliverables:** `host/mcp/mcpToolGate.js` · `mcpToolRegistry.js` · wire in `mcpHttp.js` · DualAuth→parent→RoleGate Soft
- **Метод:** Read/Grep + mocha MCP-02 + `npm test` · Soft≠Live · no invent Live Pass / Phase 4 Done
- **Правило:** findings only; no implementation; no P5/P8.

---

## Scope

| Item | Anchor |
|------|--------|
| AC-M02 unauth deny · AC-M03 parent DualAuth→CatalogAlias→RoleGate · AC-M05 no child tools · AC-M08 void clientClaimedRole · Soft≠Live residual | story §Acceptance Criteria |
| OOS | Action invoke (MCP-03/04) · child MCP later · invent REQ-08 / Live Pass (MCP-07) |

---

## 0. Facts table (AC)

| Claim | Evidence path | Result |
|-------|---------------|--------|
| Unauth tool invocation denied (AC-M02) | `mcpToolGate.js` `authorizeMcpToolCall` → `dualAuthGate` · harness unauth → `EAUTH_DUAL_DENY` / 401 | **Pass** |
| Gate order DualAuth → parent assert → CatalogAlias→RoleGate (AC-M03) | `mcpToolGate.js` L93–133 · parent membership SoT · `runWithCatalogAliasThenRoleGate` · harness parent allow Soft | **Pass** |
| Child Bearer cannot run parent tools | harness child → `EROLEGATE_DENY` / 403 Soft | **Pass** |
| No child tool grants registered (AC-M05) | `mcpToolRegistry.js` `PARENT_ONLY_MCP_TOOLS` · `assertNoChildToolsRegistered` · `mcpHttp.js` boot assert | **Pass** |
| clientClaimedRole does not grant (AC-M08) | `mcpToolGate.js` void + `dualAuthGate.js` `void input?.clientClaimedRole` · harness claim child still parent | **Pass** |
| Soft stubs wired into MCP server | `mcpHttp.js` `registerTool` → `authorizeMcpToolCall` · `server.js` `tryHandleMcpRequest(req, res, runtime)` | **Pass** |
| Error map 401/403/503 Soft | `mapMcpToolGateError` · harness | **Pass** |
| Live Pass not invented | Soft≠Live lock · Action invoke `false` Soft stubs · residual → MCP-07 | **Pass** |
| Suite | MCP-02 harness **7/7** · `npm test` **624** | **Pass** |

**AC verdict: Pass Soft≠Live. OPEN = 0.**

**Verdict: PASS**

---

## 1. Story / tasks actualization (auditor)

| Key | P3 claim | Auditor |
|-----|----------|---------|
| STORY-SCR-CAPY-MCP-02 | 🟢 Done · OPEN=0 · npm 624 | **Confirm Done** Soft≠Live |
| t01 bearer-dualauth-tool-entry | 🟢 Done | **Confirm Done** |
| t02 parent-assert-catalog-rolegate | 🟢 Done | **Confirm Done** |
| t03 ignore-client-claimed-role | 🟢 Done | **Confirm Done** |
| t04 child-empty-deny-units | 🟢 Done | **Confirm Done** |
| t05 error-map-401-403-503 | 🟢 Done | **Confirm Done** |
| Incomplete TASKED | — | **0** |

---

## 2. Findings by severity

| Severity | OPEN | CLOSED |
|----------|------|--------|
| Critical | 0 | 0 |
| High | 0 | 0 |
| Medium | 0 | 0 |
| Low | 0 | 0 |
| Info | 0 | 0 |

### Residual (not OPEN TASKED)

| ID | Note | How close (disposition only) |
|----|------|------------------------------|
| F-INFO-01 | Soft≠Live: Soft unit ≠ invent Live Pass / REQ-08 Accept / Phase 4 Done | MCP-07 evidence-gated — do not invent |
| F-INFO-02 | Action invoke / tool bodies OOS | MCP-03/04 |
| F-INFO-03 | Child MCP grants Absent this REQ (AC-M05 intentional) | later child MCP wave |

### **OPEN = 0** · Incomplete TASKED = **0**

---

## 3. Regressions

| Check | Result |
|-------|--------|
| Child Bearer elevated via clientClaimedRole | **None** (deny Soft) |
| Child tools registered in PARENT_ONLY registry | **None** |
| Full `npm test` green (624) | **Confirm** Soft≠Live |

---

## 4. Next label only

- OP: P4 **PASS** · OPEN=0 · may P7 skip / Done Soft≠Live / P8 per OP (VAL does not advance).
- No invent Live Pass / REQ-08 Accept / Phase 4 Done.
