# Run summary — STORY-SCR-CAPY-MHARD-01 Done Soft≠Live

- **Date:** 2026-11-28T10:24:33Z
- **Package:** pkg-000118-20261128-capy-mhard-01-confirm-wire-readonly-carveout
- **Result:** Done · gate PASS · npm **674** Soft≠Live
- **Lock:** Soft≠Live · ≠ invent Live Pass / REQ-15 Done alone · Live → MHARD-04

## Tasks
| ID | Result |
|----|--------|
| t01 carve-out | PASS |
| t02 mcpHttp Phase A | PASS |
| t03 mutating schemas | PASS |
| t04 preview U2 | PASS |
| t05 Soft units | PASS |

## Evidence (code)
- `host/mcp/actionInvoker.js` — carve-out · `buildPhaseAPreview`
- `host/mcp/mcpHttp.js` — Phase A top-level
- `host/mcp/toolRegistry.js` — CONFIRM_TOKEN_ARGS
- `tests/unit/mhard01-confirm-wire-readonly-carveout.test.js`

## Soft≠Live
Soft unit ≠ invent REQ-15 Done / Live Pass alone.
