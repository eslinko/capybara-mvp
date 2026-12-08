# STORY-SCR-CAPY-MCP-07 — Live tool Pass honesty Soft≠Live

## Meta
- **Key:** `STORY-SCR-CAPY-MCP-07-live-tool-pass-honesty`
- **Epic:** `EPIC-SCR-CAPY-MCP`
- **Status:** 🟢 Done Soft≠Live · 🟡 Residual Soft≠Live · process-ready Soft≠Live · await OP Live Pass Soft≠Live · current MCP Live residual owner → MHARD-04 Soft≠Live
- **Parent REQ:** [`../../requirements/13-mcp-family-tools-and-skill.md`](../../requirements/13-mcp-family-tools-and-skill.md) AC-M09 · §10 evidence
- **Architecture:** [`../../architecture/13-mcp-family-tools-and-skill/03-skill-bearer-packaging-verify-residual.md`](../../architecture/13-mcp-family-tools-and-skill/03-skill-bearer-packaging-verify-residual.md)
- **Proposal:** [`../../analysis/proposal-mcp-stories-2026-11-27.md`](../../analysis/proposal-mcp-stories-2026-11-27.md) C15
- **Depends:** MCP-01…06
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

1. checklist doc (operator): steps = enable MCP · obtain Bearer · call representative tools on **production** host URL `/mcp` · record Pass/Residual.
2. Evidence file(s) under `capybara/docs/manuals/evidence/` — Residual honesty when Live Absent (this wave).
3. Explicit dependency: REQ-08 Live ACL residual ([`ROLES-ACL-AND-CATALOG-DEFERRED.md`](../../manuals/ROLES-ACL-AND-CATALOG-DEFERRED.md)) may block founder Pass — Residual honesty OK.
4. Soft unit green from MCP-01…06 **never** flips Phase 4 Done alone (AC-M09).
5. Recording rule: Pass only with dated evidence path; else Residual + reason (ACL / enable / redeploy / etc.).

## Verified current state Soft≠Live
- checklist Present Soft≠Live: [`../../manuals/MCP-LIVE-TOOL-PASS-OPERATOR-CHECKLIST.md`](../../manuals/MCP-LIVE-TOOL-PASS-OPERATOR-CHECKLIST.md) Soft≠Live
- Residual historical Soft≠Live: [`../../manuals/evidence/mcp-live-tool-pass-residual.md`](../../manuals/evidence/mcp-live-tool-pass-residual.md) Soft≠Live (superseded as current Soft≠Live by MHARD-04 Soft≠Live)
- MCP Live Pass: **Absent Soft≠Live**
- REQ-08 Live ACL: Residual Soft≠Live
- MCP code Present Soft≠Live (MCP-01…06 Soft≠Live) · [`../../../../host/start.js`](../../../../host/start.js) Soft≠Live

## Process readiness Soft≠Live
- Residual Present Soft≠Live · Pass Absent Soft≠Live
- SSOT queue: [`../../residual-live-pass-queue.md`](../../residual-live-pass-queue.md) #6 Soft≠Live → current owner **MHARD-04 Soft≠Live** (#7 Soft≠Live)
- Next OP Soft≠Live: soft JCUT-05 Soft≠Live · soft EDGE-09 Soft≠Live · then MCP checklist Soft≠Live / MHARD-04 Soft≠Live · ≠ invent Pass Soft≠Live

## Acceptance Criteria
- [x] Operator manual / evidence checklist Present describing Live gate
- [x] Soft unit green alone does not mark Phase 4 Done (AC-M09)
- [x] Live Pass recorded only with real evidence; else Residual honesty
- [x] Dependency on REQ-08 ACL residual called out until cleared

## Точки в коде
- checklist: [`../../manuals/MCP-LIVE-TOOL-PASS-OPERATOR-CHECKLIST.md`](../../manuals/MCP-LIVE-TOOL-PASS-OPERATOR-CHECKLIST.md)
- Residual: [`../../manuals/evidence/mcp-live-tool-pass-residual.md`](../../manuals/evidence/mcp-live-tool-pass-residual.md)
- Deferred ACL: [`../../manuals/ROLES-ACL-AND-CATALOG-DEFERRED.md`](../../manuals/ROLES-ACL-AND-CATALOG-DEFERRED.md)

## Dependencies
MCP-01…06 Present

## Technical subtasks

| ID | Название | Кратко | Status |
|----|----------|--------|--------|
| t01 | Live evidence checklist | Operator steps for `/mcp` + DualAuth tool Pass | 🟢 Done |
| t02 | AC-M09 honesty | Document unit≠Done in checklist + this story | 🟢 Done |
| t03 | REQ-08 residual note | Link deferred ACL; Live may Residual | 🟢 Done |
| t04 | Pass vs Residual rule | Pass only with dated evidence path; else Residual | 🟢 Done |

## Validation Gate
- Docs honesty · Residual Present — no invent Live Pass · Soft≠Live
