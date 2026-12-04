# P4 Audit — STORY-SCR-CAPY-MCP-07 (Live tool Pass honesty Soft≠Live)

- **Тип:** hard audit docs/code vs AC · Soft≠Live · **Правила:** `@.cursor/rules/analysis.mdc`
- **Дата аудита:** 2026-11-28
- **builder_project:** `capybara` · Prefer `capybara/docs/analysis/` (fence)
- **AC source:** pipeline [`STORY-SCR-CAPY-MCP-07-….md`](../tasks/epics/EPIC-SCR-CAPY-MCP/stories/STORY-SCR-CAPY-MCP-07-live-tool-pass-honesty/STORY-SCR-CAPY-MCP-07-live-tool-pass-honesty.md) · backlog twin Present
- **Pkg tip:** `pkg-000112-20261127-capy-mcp-07-live-tool-pass-honesty`
- **Bullrun ($bullrun):** [`run-summary-20261128-0725-….md`](../tasks/run-reports/run-summary-20261128-0725-STORY-SCR-CAPY-MCP-07-live-tool-pass-honesty.md) — actualized this P4
- **Gate:** [`story-acceptance-gate-….md`](../tasks/epics/EPIC-SCR-CAPY-MCP/stories/STORY-SCR-CAPY-MCP-07-live-tool-pass-honesty/story-acceptance-gate-STORY-SCR-CAPY-MCP-07-live-tool-pass-honesty.md) → P3 **PASS** `2026-11-28T07:25:03Z` · OPEN=0 · npm **644** (artifact claim)
- **Deliverables:** `docs/manuals/MCP-LIVE-TOOL-PASS-OPERATOR-CHECKLIST.md` · `docs/manuals/evidence/mcp-live-tool-pass-residual.md`
- **Метод:** Read/Glob only · Soft≠Live · no invent Live Pass / Phase 4 Done / REQ Accept
- **Правило:** findings only; no implementation; no P5/P8.

---

## Scope

| Item | Anchor |
|------|--------|
| Soft Live gate checklist · AC-M09 Soft≠Live · Residual honesty · REQ-08 residual note · Pass-vs-Residual rule · t01–t04 | story §Acceptance Criteria |
| OOS | Invent Live Pass · invent Phase 4 Done · invent REQ-08/12/13 Accept · empty Pass stubs · child tools Live |

---

## 0. Facts table (AC)

| Claim | Evidence path | Result |
|-------|---------------|--------|
| Operator manual / evidence checklist Present Soft describing Live gate | `docs/manuals/MCP-LIVE-TOOL-PASS-OPERATOR-CHECKLIST.md` · purpose + checklist steps · t01 acceptance PASS | **Pass** |
| Soft unit green alone does not mark Phase 4 Done (AC-M09) | checklist §Honesty locks · REQ-13 AC-M09 (`docs/requirements/13-mcp-family-tools-and-skill.md`) · Residual §Honesty · t02 acceptance PASS | **Pass** |
| Live Pass recorded only with real evidence; else Residual honesty | Residual dated `2026-11-28T07:25:03Z` · Label **Residual** · Live Pass **Absent** · no `*-pass*` invent file under `docs/manuals/evidence/` for MCP live · t04 acceptance PASS | **Pass** |
| Dependency on REQ-08 ACL residual called out until cleared | checklist §REQ-08 · Residual ACL link · `docs/manuals/ROLES-ACL-AND-CATALOG-DEFERRED.md` Block A Residual · t03 acceptance PASS | **Pass** |
| Soft production entry / MCP mount claims match code | `package.json` `"start": "node host/start.js"` · `host/start.js` · `host/server.js` mounts MCP · `host/mcp/mcpHttp.js` `CAPY_MCP_ENABLED=== '1'` · tools `family.check` / `debt.*` / `advance.*` in `host/mcp/toolRegistry.js` | **Pass** |
| Soft thin Skill Present Soft≠Live | `docs/manuals/mcp-thin-skill/` (README + config) · Residual cross-link | **Pass** |
| Suite / npm | Gate + MCP-06 audit claim **644** · this P4 Read/Glob only → **no shell re-run** | **Confirm (artifact)** Soft≠Live |

**AC verdict: Pass Soft≠Live. OPEN = 0.**

**Verdict: PASS**

**Residual / Pass disposition:** Live MCP tool Pass = **Absent** → labeled **Residual** (`mcp-live-tool-pass-residual.md`). Soft gate **PASS**. ≠ invent Live Pass / Phase 4 Done / REQ Accept.

---

## 1. Story / tasks actualization (auditor)

| Key | P3 claim | Auditor |
|-----|----------|---------|
| STORY-SCR-CAPY-MCP-07 | 🟢 Done Soft · gate PASS · Residual · Soft≠Live | **Confirm Done Soft** · Residual disposition OK |
| t01 live-evidence-checklist-soft | 🟢 Done Pass | **Confirm Done** Soft checklist Present |
| t02 ac-m09-honesty | 🟢 Done Pass | **Confirm Done** AC-M09 locks Present |
| t03 req08-residual-note | 🟢 Done Pass | **Confirm Done** REQ-08 residual linked Soft |
| t04 pass-vs-residual-rule | 🟢 Done Pass | **Confirm Done** Pass-only-with-dated-evidence Soft |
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
| F-RES-01 | Live Railway `/mcp` + DualAuth tool Pass **Absent** this wave — honest Residual | Operator runs checklist on live host → dated Pass evidence path; do not invent |
| F-RES-02 | REQ-08 Live ACL founder/child still Residual (`ROLES-ACL-AND-CATALOG-DEFERRED.md`) | Clear Live ACL evidence before founder MCP Pass claim |
| F-INFO-01 | Soft≠Live: Soft MCP-01…07 / unit green ≠ invent Phase 4 Done / REQ-13 Accept | OP Accept only with Live evidence + process gate |
| F-INFO-02 | `bullrun-launch-index.md` epic table tip still `pkg-000111` / «MCP-01…06» while MCP-07/pkg-000112 closed Soft | OP index sync (VAL does not edit index this fence) |
| F-INFO-03 | npm **644** not re-executed this P4 (Read/Glob fence) | Confirm via gate + prior MCP-06 audit artifact; OP may re-run `cd capybara && npm test` if needed |

### Gap IDs (OPEN TASKED): **none**

### **OPEN = 0** · Incomplete TASKED = **0**

---

## 3. Regressions

| Check | Result |
|-------|--------|
| Invent Live Pass / empty Pass stub under `docs/manuals/evidence/` for MCP live | **None** (only `mcp-live-tool-pass-residual.md`) |
| Soft checklist claims Phase 4 Done / REQ Accept | **None** |
| Soft host MCP enable fail-open (≠ `CAPY_MCP_ENABLED=1`) | **None** (`mcpHttp.js` / `server.js` fail-closed Soft) |
| Soft tool names cited in checklist Absent in registry | **None** (`family.check`, `debt.summary`, `advance.summary` Present Soft) |

---

## 4. Next label only

- OP: P4 **PASS** · OPEN=0 · Residual disposition (Live Pass Absent) · Soft≠Live · may P7 skip / Done Soft≠Live / P8 per OP (VAL does not advance).
- No invent Live Pass / Phase 4 Done / REQ-08/12/13 Accept.
