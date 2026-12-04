# P4 Audit — STORY-SCR-CAPY-MCP-01 (Host MCP compose `/mcp` + enable + packaging)

- **Тип:** hard audit code vs AC · Soft≠Live · **Правила:** `@.cursor/rules/analysis.mdc`
- **Дата аудита:** 2026-11-27
- **builder_project:** `capybara` · Prefer `capybara/docs/analysis/` (fence)
- **AC source:** pipeline [`STORY-SCR-CAPY-MCP-01-….md`](../tasks/epics/EPIC-SCR-CAPY-MCP/stories/STORY-SCR-CAPY-MCP-01-host-mcp-compose-enable-packaging/STORY-SCR-CAPY-MCP-01-host-mcp-compose-enable-packaging.md)
- **Pkg tip:** `pkg-000106-20261127-capy-mcp-01-host-mcp-compose-enable-packaging`
- **Bullrun ($bullrun):** [`run-summary-20261127-2145-….md`](../tasks/run-reports/run-summary-20261127-2145-STORY-SCR-CAPY-MCP-01-host-mcp-compose-enable-packaging.md) — actualized this P4
- **Gate:** [`story-acceptance-gate-….md`](../tasks/epics/EPIC-SCR-CAPY-MCP/stories/STORY-SCR-CAPY-MCP-01-host-mcp-compose-enable-packaging/story-acceptance-gate-STORY-SCR-CAPY-MCP-01-host-mcp-compose-enable-packaging.md) → P3 **PASS** `2026-11-27T21:45:34Z` · OPEN=0 · npm 617
- **Deliverables:** `host/mcp/mcpHttp.js` · `CAPY_MCP_ENABLED` · `server.js` wire · `@modelcontextprotocol/sdk` · Dockerfile Soft
- **Метод:** Read/Grep + mocha MCP-01 + `npm test` · Soft≠Live · no invent Live Pass / Phase 4 Done
- **Правило:** findings only; no implementation; no P5/P8.

---

## Scope

| Item | Anchor |
|------|--------|
| AC enable `/mcp` · fail-closed · health · packaging Soft · t01–t06 | story §Acceptance Criteria |
| OOS | Tool catalog DualAuth (MCP-02+) · Confirm · Skill · invent Live Pass (MCP-07) |

---

## 0. Facts table (AC)

| Claim | Evidence path | Result |
|-------|---------------|--------|
| `CAPY_MCP_ENABLED=1` → serve MCP at `/mcp` in-process | `mcpHttp.js` StreamableHTTPServerTransport · `server.js` `mcpEnabled` gate · harness initialize Soft | **Pass** |
| Without enable: surface not mounted | `isMcpEnabled` exact `'1'` · chain skips MCP · harness `/mcp` → 404 | **Pass** |
| `GET /health` open without DualAuth | harness on/off · falls to `handleHostRequest` | **Pass** |
| Soft packaging SDK in image path | `packages/core/package.json` `@modelcontextprotocol/sdk` ^1.32.2 · Dockerfile workspace install Soft | **Pass** |
| Path `/mcp` only · foreign false | `isMcpPath` · harness | **Pass** |
| No parallel money HTTP CRUD invent | no Express money CRUD · host thin compose only | **Pass** |
| Suite | MCP-01 harness **6/6** · `npm test` **617** | **Pass** |

**AC verdict: Pass Soft≠Live. OPEN = 0.**

**Verdict: PASS**

---

## 1. Story / tasks actualization (auditor)

| Key | P3 claim | Auditor |
|-----|----------|---------|
| STORY-SCR-CAPY-MCP-01 | 🟢 Done · OPEN=0 · npm 617 | **Confirm Done** Soft≠Live |
| t01 mcp-http-surface | 🟢 Done | **Confirm Done** |
| t02 enable-gate | 🟢 Done | **Confirm Done** |
| t03 wire-server-mcp-step | 🟢 Done | **Confirm Done** |
| t04 mcp-sdk-streamable-adapter | 🟢 Done | **Confirm Done** |
| t05 packaging-image-deps | 🟢 Done | **Confirm Done** |
| t06 unit-enable-on-off-health | 🟢 Done | **Confirm Done** |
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
| F-INFO-01 | Soft≠Live: Soft unit ≠ invent Live Pass / Live Deploy Done / Phase 4 Done | MCP-07 evidence-gated — do not invent |
| F-INFO-02 | Tools / DualAuth / RoleGate OOS this story | MCP-02+ |
| F-INFO-03 | `.env.example` has no `CAPY_MCP_ENABLED` name line | Docs residual Soft · not AC fail this wave |

### **OPEN = 0** · Incomplete TASKED = **0**

---

## 3. Regressions

| Check | Result |
|-------|--------|
| MCP mounted when enable absent | **None** |
| Health broken by MCP mount | **None** |
| Full `npm test` green (617) | **Confirm** Soft≠Live |

---

## 4. Next label only

- OP: P4 **PASS** · OPEN=0 · may P7 skip / Done Soft≠Live / P8 per OP (VAL does not advance).
- No invent Live Pass / Phase 4 Done.
