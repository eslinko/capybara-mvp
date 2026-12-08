# Story acceptance gate — STORY-SCR-CAPY-MHARD-02-advance-alias-stub-retire

- **Story:** Advance CatalogAlias + stub retire
- **Package:** `pkg-000119-20261128-capy-mhard-02-advance-alias-stub-retire.yaml`
- **Result:** **PASS **
- **Date:** 2026-11-28T10:35:38Z
- **Skill:** javascript-pro
- **OPEN:** 0 TASKED · Live Pass Absent → MHARD-04
- **Lock:** Soft≠Live · ≠ invent Live Pass / REQ-15 Done / `CAPABILITIES.ADVANCE` alone · Live → MHARD-04
- **npm test:** **678** passing

## AC checklist (verbatim)

| AC | Status | Evidence |
|----|--------|----------|
| AC-H04 in-scope `advance.*` not solely `unmapped_capability` for parent | PASS | seed → `family.journal` · narrow `isAdvanceUnmapped` · mhard02 |
| AC-H05 gate stubs retired/separated from Action callable surface | PASS | empty `PARENT_ONLY_MCP_TOOLS` Soft≠Live |
| Soft unit green; Soft≠Live | PASS | npm **678** Soft≠Live |

## OPEN

gap IDs: none TASKED. residual honesty: Live Pass Absent → MHARD-04.

## Commands

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
cd capybara && npm test
```
