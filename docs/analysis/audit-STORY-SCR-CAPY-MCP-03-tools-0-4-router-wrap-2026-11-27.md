# P4 Audit — STORY-SCR-CAPY-MCP-03 (Tools 0–4 router wrap; 51/52 non-tools)

- **Тип:** hard audit code vs AC · Soft≠Live · **Правила:** `@.cursor/rules/analysis.mdc`
- **Дата аудита:** 2026-11-27
- **builder_project:** `capybara` · Prefer `capybara/docs/analysis/` (fence)
- **AC source:** pipeline [`STORY-SCR-CAPY-MCP-03-….md`](../tasks/epics/EPIC-SCR-CAPY-MCP/stories/STORY-SCR-CAPY-MCP-03-tools-0-4-router-wrap/STORY-SCR-CAPY-MCP-03-tools-0-4-router-wrap.md)
- **Pkg tip:** `pkg-000108-20261127-capy-mcp-03-tools-0-4-router-wrap`
- **Bullrun ($bullrun):** [`run-summary-20261127-2200-….md`](../tasks/run-reports/run-summary-20261127-2200-STORY-SCR-CAPY-MCP-03-tools-0-4-router-wrap.md) — actualized this P4
- **Gate:** [`story-acceptance-gate-….md`](../tasks/epics/EPIC-SCR-CAPY-MCP/stories/STORY-SCR-CAPY-MCP-03-tools-0-4-router-wrap/story-acceptance-gate-STORY-SCR-CAPY-MCP-03-tools-0-4-router-wrap.md) → P3 **PASS** `2026-11-27T22:00:13Z` · OPEN=0 · npm 631
- **Deliverables:** `host/mcp/toolRegistry.js` · `actionInvoker.js` · wire in `mcpHttp.js`
- **Метод:** Read/Grep + mocha MCP-03 + `npm test` · Soft≠Live · no invent Live Pass / Phase 4 Done
- **Правило:** findings only; no implementation; no P5/P8.

---

## Scope

| Item | Anchor |
|------|--------|
| Tools 0–4 · isolated env Action ctor · exclude 51/52 · no Express money CRUD · t01–t05 | story §Acceptance Criteria |
| OOS | Debt/advance (MCP-04) · Confirm store (MCP-05) · invent Phase 4 Done |

---

## 0. Facts table (AC)

| Claim | Evidence path | Result |
|-------|---------------|--------|
| Tools 0–4 registered Soft | `toolRegistry.js` `FAMILY_MCP_TOOLS` · names `family.check`…`activity.validate_payout` · actions 0–4 | **Pass** |
| Callable Soft with MCP-02 parent gate (AC-M01 partial) | `mcpHttp.js` gate → `executeFamilyAction` · harness parent + family.check Soft | **Pass** |
| Invoker isolated env + Action ctor · not process.env mutate | `actionInvoker.js` `mapArgsToCapybaraEnv` · `createFamilyActionInstance` · mutate guard · parallel Soft harness | **Pass** |
| No bare `router.route` | `actionInvoker.js` — no `router.route` call · Action ctor / health helper only | **Pass** |
| Lazy config Soft | `bootstrapCapybaraRouter` / `loadAndValidateConfigLazy` · `CAPYBARA_LAZY_CONFIG=1` · `exitOnError:false` | **Pass** |
| Arg → CAPYBARA_* USER-MANUAL map Soft | `mapArgsToCapybaraEnv` · harness t04 Soft | **Pass** |
| Registry excludes 51/52 / browser mint (AC-M04) | `EXCLUDED_MCP_TOOL_NAMES` · `assertNoExcludedToolsRegistered` · mcpHttp boot assert | **Pass** |
| No Express family CRUD invent | host MCP Action wrap only Soft | **Pass** |
| Suite | MCP-03 harness **7/7** · `npm test` **631** | **Pass** |

**AC verdict: Pass Soft≠Live. OPEN = 0.**

**Verdict: PASS**

---

## 1. Story / tasks actualization (auditor)

| Key | P3 claim | Auditor |
|-----|----------|---------|
| STORY-SCR-CAPY-MCP-03 | 🟢 Done · OPEN=0 · npm 631 | **Confirm Done** Soft≠Live |
| t01 tool-registry-0-4 | 🟢 Done | **Confirm Done** |
| t02 action-invoker-isolated-env | 🟢 Done | **Confirm Done** |
| t03 lazy-config-bootstrap | 🟢 Done | **Confirm Done** |
| t04 arg-capybara-env-map | 🟢 Done | **Confirm Done** |
| t05 soft-units-0-4-exclude-51-52 | 🟢 Done | **Confirm Done** |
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
| F-INFO-01 | Soft≠Live: Soft unit ≠ invent Live Pass / Phase 4 Done | MCP-07 evidence-gated — do not invent |
| F-INFO-02 | Confirm two-phase / confirmFn wire OOS | MCP-05 |
| F-INFO-03 | Debt/advance tools OOS | MCP-04 |
| F-INFO-04 | Soft actions 1–4: ctor + isolated env Soft verified; live chain execute Soft residual (harness stub router / hook) | Soft≠Live honesty · not invent Live Pass |

### **OPEN = 0** · Incomplete TASKED = **0**

---

## 3. Regressions

| Check | Result |
|-------|--------|
| 51/52 / browser mint registered as family tools | **None** |
| process.env CAPYBARA_* cross-talk parallel Soft | **None** |
| Full `npm test` green (631) | **Confirm** Soft≠Live |

---

## 4. Next label only

- OP: P4 **PASS** · OPEN=0 · may P7 skip / Done Soft≠Live / P8 per OP (VAL does not advance).
- No invent Live Pass / Phase 4 Done.
