# STORY-SCR-CAPY-MCP-07 — Live tool Pass honesty Soft≠Live

## Meta
- **Key:** `STORY-SCR-CAPY-MCP-07-live-tool-pass-honesty`
- **Epic:** `EPIC-SCR-CAPY-MCP`
- **Status:** 🟢 Done Soft (P3 `2026-11-28T07:25:03Z`) · Residual · Soft≠Live · await OP P4
- **Parent REQ:** [`../../requirements/13-mcp-family-tools-and-skill.md`](../../requirements/13-mcp-family-tools-and-skill.md) AC-M09 · §10 evidence
- **Architecture:** [`../../architecture/13-mcp-family-tools-and-skill/03-skill-bearer-packaging-verify-residual.md`](../../architecture/13-mcp-family-tools-and-skill/03-skill-bearer-packaging-verify-residual.md)
- **Proposal:** [`../../analysis/proposal-mcp-stories-2026-11-27.md`](../../analysis/proposal-mcp-stories-2026-11-27.md) C15
- **Depends:** MCP-01…06 Soft
- **Blocks:** —
- **Execution skill:** `javascript-pro`
- **Materialized:** `2026-11-27T21:27:20Z`
- **Deepened:** `2026-11-27` (tech solution + subtasks)
- **Pipeline:** [`../../epics/EPIC-SCR-CAPY-MCP/stories/STORY-SCR-CAPY-MCP-07-live-tool-pass-honesty/`](../../epics/EPIC-SCR-CAPY-MCP/stories/STORY-SCR-CAPY-MCP-07-live-tool-pass-honesty/) · pkg-000112
- **P1.3 picks:** evidence checklist under `docs/manuals/evidence/` · Live = production `npm start` + `CAPY_MCP_ENABLED=1` + DualAuth tool Pass

## Scope
- Gate: unit / `npm test` / REQ text alone **≠** Phase 4 Done (AC-M09).
- Live tool Pass requires production host entry (`npm start` / Railway) with MCP enabled + DualAuth — evidence under `docs/manuals/evidence/`.
- Honest Residual if Live blocked (including REQ-08 ACL residual) — do not invent Pass or invent REQ-08/12 Accept.

## Out of scope
- Invent Live Pass · invent REQ Accept · child tools Live · invent Phase 4 Done

## Technical solution

1. Soft checklist doc (operator): steps = enable MCP · obtain Bearer · call representative tools on **production** host URL `/mcp` · record Pass/Residual.
2. Evidence file(s) under `capybara/docs/manuals/evidence/` — Residual honesty when Live Absent (this wave).
3. Explicit dependency: REQ-08 Live ACL residual ([`ROLES-ACL-AND-CATALOG-DEFERRED.md`](../../manuals/ROLES-ACL-AND-CATALOG-DEFERRED.md)) may block founder Pass — Residual honesty OK.
4. Soft unit green from MCP-01…06 **never** flips Phase 4 Done alone (AC-M09).
5. Recording rule: Pass only with dated evidence path; else Residual + reason (ACL / enable / redeploy / etc.).

## Verified current state
- Soft checklist Present: [`../../manuals/MCP-LIVE-TOOL-PASS-OPERATOR-CHECKLIST.md`](../../manuals/MCP-LIVE-TOOL-PASS-OPERATOR-CHECKLIST.md)
- Soft Residual: [`../../manuals/evidence/mcp-live-tool-pass-residual.md`](../../manuals/evidence/mcp-live-tool-pass-residual.md)
- MCP Live Pass: **Absent** (Residual labeled)
- REQ-08 Live ACL: Residual (deferred manual)
- Soft MCP code: Present Soft (MCP-01…06)
- Production entry Present: [`../../../../host/start.js`](../../../../host/start.js)

## Acceptance Criteria
- [x] Operator manual / evidence checklist Present Soft describing Live gate
- [x] Soft unit green alone does not mark Phase 4 Done (AC-M09)
- [x] Live Pass recorded only with real evidence; else Residual honesty
- [x] Dependency on REQ-08 ACL residual called out until cleared

## Точки в коде
- Soft checklist: [`../../manuals/MCP-LIVE-TOOL-PASS-OPERATOR-CHECKLIST.md`](../../manuals/MCP-LIVE-TOOL-PASS-OPERATOR-CHECKLIST.md)
- Residual: [`../../manuals/evidence/mcp-live-tool-pass-residual.md`](../../manuals/evidence/mcp-live-tool-pass-residual.md)
- Deferred ACL: [`../../manuals/ROLES-ACL-AND-CATALOG-DEFERRED.md`](../../manuals/ROLES-ACL-AND-CATALOG-DEFERRED.md)

## Dependencies
MCP-01…06 Soft Present

## Technical subtasks

| ID | Название | Кратко | Status |
|----|----------|--------|--------|
| t01 | Live evidence checklist Soft | Operator steps for `/mcp` + DualAuth tool Pass | 🟢 Done |
| t02 | AC-M09 honesty | Document unit≠Done in checklist + this story | 🟢 Done |
| t03 | REQ-08 residual note | Link deferred ACL; Live may Residual | 🟢 Done |
| t04 | Pass vs Residual rule | Pass only with dated evidence path; else Residual | 🟢 Done |

## Validation Gate
- Docs honesty Soft · Residual Present Soft — no invent Live Pass · Soft≠Live
