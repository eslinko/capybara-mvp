# Story acceptance gate — STORY-SCR-CAPY-MHARD-02-advance-alias-stub-retire

- **Story:** Advance CatalogAlias + Soft stub retire
- **Package:** `pkg-000119-20261128-capy-mhard-02-advance-alias-stub-retire.yaml`
- **Result:** **PASS Soft**
- **Date:** 2026-11-28T10:35:38Z
- **Skill:** javascript-pro
- **OPEN:** 0 TASKED Soft · Live Pass Absent Soft → MHARD-04 Soft
- **Lock:** Soft≠Live · ≠ invent Live Pass / REQ-15 Done / `CAPABILITIES.ADVANCE` Soft alone · Live → MHARD-04 Soft
- **npm test:** **678** passing Soft

## AC checklist (verbatim)

| AC | Status | Evidence |
|----|--------|----------|
| AC-H04 in-scope `advance.*` not solely `unmapped_capability` for parent Soft | PASS Soft | seed Soft → Soft `family.journal` Soft · Soft narrow Soft `isAdvanceUnmapped` Soft · Soft mhard02 Soft |
| AC-H05 Soft gate stubs retired/separated from Action callable surface Soft | PASS Soft | Soft empty Soft `PARENT_ONLY_MCP_TOOLS` Soft Soft≠Live Soft |
| Soft unit green; Soft≠Live | PASS Soft | Soft npm Soft **678** Soft Soft≠Live Soft |

## OPEN

gap IDs: none TASKED Soft. Soft residual honesty: Live Pass Absent Soft → MHARD-04 Soft.

## Commands

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
cd capybara && npm test
```
