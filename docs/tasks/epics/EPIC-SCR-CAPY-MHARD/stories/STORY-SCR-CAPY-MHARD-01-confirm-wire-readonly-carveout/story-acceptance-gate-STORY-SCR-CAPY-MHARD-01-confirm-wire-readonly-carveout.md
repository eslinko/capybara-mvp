# Story acceptance gate — STORY-SCR-CAPY-MHARD-01-confirm-wire-readonly-carveout

- **Story:** Confirm Phase A/B wire + read-only carve-out
- **Package:** `pkg-000118-20261128-capy-mhard-01-confirm-wire-readonly-carveout.yaml`
- **Result:** **PASS **
- **Date:** 2026-11-28T10:24:33Z
- **Skill:** javascript-pro
- **OPEN:** 0 TASKED · Live Pass Absent → MHARD-04
- **Lock:** Soft≠Live · ≠ invent Live Pass / REQ-15 Done / Phase 4 Done alone · Live → MHARD-04
- **npm test:** **674** passing

## AC checklist (verbatim)

| AC | Status | Evidence |
|----|--------|----------|
| AC-H01 Phase A JSON exposes `needs_confirm` + `confirm_token` + preview (U2 shape) | PASS | mcpHttp Phase A top-level · preview U2 · mhard01 |
| AC-H02 Mutating schemas declare token; Phase B consume end-to-end | PASS | toolRegistry CONFIRM_TOKEN_ARGS · Phase B mhard01 |
| AC-H03 `debt.summary`/`show` (+ advance read twins) without token → `result` Present | PASS | actionNeedsConfirmToken carve-out · mhard01 |
| Soft unit green; Soft≠Live ≠ invent REQ-15 Done | PASS | npm 674 · Soft≠Live |

## OPEN

gap IDs: none TASKED. residual honesty: Live Pass Absent → MHARD-04.

## Commands

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
cd capybara && npm test
```
