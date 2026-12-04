# Story acceptance gate — STORY-SCR-CAPY-MCP-07-live-tool-pass-honesty

- **Story:** Live tool Pass honesty Soft≠Live
- **Package:** `pkg-000112-20261127-capy-mcp-07-live-tool-pass-honesty.yaml`
- **Result:** **PASS** (Soft≠Live · Residual evidence Present · ≠ invent Live Pass / Phase 4 Done / REQ Accept)
- **Date:** 2026-11-28T07:25:03Z
- **Skill:** javascript-pro
- **OPEN:** 0 TASKED
- **npm test:** **644** passing · Soft≠Live · ≠ Phase 4 Done (AC-M09)
- **Disposition:** Soft checklist Present · Live MCP tool Pass **Absent** → **Residual**
- **Lock:** Soft≠Live · AC-M09 · Residual OK · ≠ invent Live Pass / REQ-08/12/13 Accept · ≠ invent Phase 4 Done

Soft Present: `docs/manuals/MCP-LIVE-TOOL-PASS-OPERATOR-CHECKLIST.md` · Residual: `docs/manuals/evidence/mcp-live-tool-pass-residual.md`.

## AC checklist (verbatim)

| AC | Status | Evidence |
|----|--------|----------|
| Operator manual / evidence checklist Present Soft describing Live gate | **PASS** | Soft checklist Present |
| Soft unit green alone does not mark Phase 4 Done (AC-M09) | **PASS** | Soft≠Live locks in checklist · Soft residual |
| Live Pass recorded only with real evidence; else Residual honesty | **PASS** | Residual dated Present Soft · Live Pass Absent |
| Dependency on REQ-08 ACL residual called out until cleared | **PASS** | Soft checklist §REQ-08 · links deferred ACL manual |

## OPEN

0 TASKED · Soft≠Live residual (Live Pass invent forbidden · REQ-08 ACL may Residual Soft).

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
cd capybara && npm test
```
