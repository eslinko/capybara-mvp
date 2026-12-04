# Story acceptance gate — STORY-SCR-CAPY-MHARD-01-confirm-wire-readonly-carveout

- **Story:** Confirm Phase A/B wire + read-only carve-out
- **Package:** `pkg-000118-20261128-capy-mhard-01-confirm-wire-readonly-carveout.yaml`
- **Result:** **PASS Soft**
- **Date:** 2026-11-28T10:24:33Z
- **Skill:** javascript-pro
- **OPEN:** 0 TASKED Soft · Live Pass Absent Soft → MHARD-04 Soft
- **Lock:** Soft≠Live · ≠ invent Live Pass / REQ-15 Done / Phase 4 Done Soft alone · Live → MHARD-04 Soft
- **npm test:** **674** passing Soft

## AC checklist (verbatim)

| AC | Status | Evidence |
|----|--------|----------|
| AC-H01 Phase A JSON exposes `needs_confirm` + `confirm_token` + preview (U2 shape) Soft | PASS Soft | mcpHttp Phase A top-level Soft · preview U2 Soft · mhard01 Soft |
| AC-H02 Mutating schemas declare token; Phase B consume end-to-end Soft | PASS Soft | toolRegistry CONFIRM_TOKEN_ARGS Soft · Phase B Soft mhard01 Soft |
| AC-H03 `debt.summary`/`show` (+ advance read twins) without token → `result` Present Soft | PASS Soft | actionNeedsConfirmToken carve-out Soft · mhard01 Soft |
| Soft unit green; Soft≠Live ≠ invent REQ-15 Done Soft | PASS Soft | npm 674 Soft · Soft≠Live Soft |

## OPEN

gap IDs: none TASKED Soft. Soft residual honesty: Live Pass Absent Soft → MHARD-04 Soft.

## Commands

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
cd capybara && npm test
```
