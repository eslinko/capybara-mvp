# STORY-SCR-CAPY-MCP-07 — Live tool Pass honesty Soft≠Live

## Meta
- **Key:** `STORY-SCR-CAPY-MCP-07-live-tool-pass-honesty`
- **Epic:** `EPIC-SCR-CAPY-MCP`
- **Status:** 🟢 Done Soft≠Live · 🟡 Residual Soft≠Live · process-ready Soft≠Live · await OP Live Pass Soft≠Live · P3 `2026-11-28T07:25:03Z` Soft≠Live · queue [`../../../../residual-live-pass-queue.md`](../../../../residual-live-pass-queue.md) #6 Soft≠Live · owner → MHARD-04 Soft≠Live
- **Parent REQ:** [`../../../../../requirements/13-mcp-family-tools-and-skill.md`](../../../../../requirements/13-mcp-family-tools-and-skill.md) AC-M09 · §10 evidence
- **Architecture:** [`../../../../../architecture/13-mcp-family-tools-and-skill/03-skill-bearer-packaging-verify-residual.md`](../../../../../architecture/13-mcp-family-tools-and-skill/03-skill-bearer-packaging-verify-residual.md)
- **Proposal:** [`../../../../../analysis/proposal-mcp-stories-2026-11-27.md`](../../../../../analysis/proposal-mcp-stories-2026-11-27.md) C15
- **Depends:** MCP-01…06 Present
- **Blocks:** —
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-mcp-family-tools-and-skill/STORY-SCR-CAPY-MCP-07-live-tool-pass-honesty.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-mcp-family-tools-and-skill/STORY-SCR-CAPY-MCP-07-live-tool-pass-honesty.md`
- **Package:** `pkg-000112-20261127-capy-mcp-07-live-tool-pass-honesty`
- **Scaffolded:** `2026-11-27T22:26:30Z`
- **Closed (P3):** `2026-11-28T07:25:03Z`
- **Lock:** Soft≠Live · AC-M09 Soft unit ≠ Phase 4 Done · Live Pass only with dated evidence · Residual OK · ≠ invent Live Pass / REQ-08/12 Accept

## Scope
- Gate: unit / `npm test` / REQ text alone **≠** Phase 4 Done (AC-M09).
- Live tool Pass requires production host entry (`npm start` / Railway) with MCP enabled + DualAuth — evidence under `docs/manuals/evidence/`.
- Honest Residual if Live blocked (including REQ-08 ACL residual) — do not invent Pass or invent REQ-08/12 Accept.

## Out of scope
- Invent Live Pass · invent REQ Accept · child tools Live · invent Phase 4 Done
- Empty Pass stubs

## Verified current state (Code Facts)
- checklist Present: `docs/manuals/MCP-LIVE-TOOL-PASS-OPERATOR-CHECKLIST.md`
- Residual evidence Present: `docs/manuals/evidence/mcp-live-tool-pass-residual.md` · Live Pass **Absent**
- REQ-08 Live ACL: Residual Present (`docs/manuals/ROLES-ACL-AND-CATALOG-DEFERRED.md`)
- MCP-01…06 Present
- Production entry Present: `host/start.js`

## Acceptance Criteria
- [x] Operator manual / evidence checklist Present describing Live gate
- [x] Soft unit green alone does not mark Phase 4 Done (AC-M09)
- [x] Live Pass recorded only with real evidence; else Residual honesty
- [x] Dependency on REQ-08 ACL residual called out until cleared

## Точки в коде
- Production entry: `capybara/host/start.js`
- checklist: `capybara/docs/manuals/MCP-LIVE-TOOL-PASS-OPERATOR-CHECKLIST.md`
- Residual evidence: `capybara/docs/manuals/evidence/mcp-live-tool-pass-residual.md`
- Deferred ACL: `capybara/docs/manuals/ROLES-ACL-AND-CATALOG-DEFERRED.md`

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-live-evidence-checklist-soft | 🟢 Done |
| t02 | task-scr-capybara-t02-ac-m09-honesty | 🟢 Done |
| t03 | task-scr-capybara-t03-req08-residual-note | 🟢 Done |
| t04 | task-scr-capybara-t04-pass-vs-residual-rule | 🟢 Done |

## Validation Gate
- [x] t01–t04 Done · AC PASS (honesty · Residual — no invent Live Pass)
- Soft≠Live · ≠ invent Live Pass / Phase 4 Done
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-MCP-07-live-tool-pass-honesty.md`](./story-acceptance-gate-STORY-SCR-CAPY-MCP-07-live-tool-pass-honesty.md) **PASS**

## Handoff
P3 Execute Done `2026-11-28T07:25:03Z` · tip pkg-000112 · gate PASS · Soft≠Live · Residual · await OP P4. No invent Live Pass this fence.
