# STORY-SCR-CAPY-WPROOF-06 — Operator manual + dual-channel test matrix

## Meta
- **Key:** `STORY-SCR-CAPY-WPROOF-06-operator-manual-dual-channel-matrix`
- **Epic:** `EPIC-SCR-CAPY-WPROOF`
- **Status:** 🟢 Done (pkg-000078 · evidence A/B live PASS filled 2026-11-24 · REQ-10 Accepted)
- **Parent REQ:** [`../../requirements/10-wallet-address-proof-client.md`](../../requirements/10-wallet-address-proof-client.md) §2 Operator manual · Test matrix · AC-W07 · AC-W08 · AC-W05
- **Architecture:** [`../../architecture/10-wallet-address-proof-client/03-story-coverage-gate.md`](../../architecture/10-wallet-address-proof-client/03-story-coverage-gate.md)
- **Depends:** WPROOF-03, WPROOF-04
- **Blocks:** —
- **Execution skill:** `code-documenter`
- **Materialized:** `2026-11-24T07:51:39Z`

## Scope
- Operator manual section: commands + MetaMask steps for **both** channels; fail paths (reject/cancel/bad sig/expired token).
- Dual-channel test matrix (desktop extension + mobile MetaMask-browser).
- Contribute pointer to REQ-08 AC-I07; Phase 2 Done does **not** require full SPA or MCP (AC-W05 honesty).
- Login ≠ money note.

## Out of scope
- Implementing MCP/Skill chrome · inventing new auth routes · ADMIN/mockups

## Verified current state
- Dual-channel wallet manual / matrix — **Present** · live A/B **PASS** recorded `2026-11-24`

## Acceptance Criteria
- [x] Operator manual section Present after stories (AC-W07)
- [x] Test matrix covers both channels (AC-W08)
- [x] Explicit minimal-client / Phase 4 MCP residual (AC-W05)

## Точки в коде
- Docs target TBD (shared with EDGE manual or sibling — pick P1.3; name ≠ create until implement)
- Soft link EDGE-04 manual

## Dependencies
WPROOF-03, WPROOF-04 (evidence inputs). Soft: WPROOF-05 commands.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Manual both channels | Commands + MetaMask steps |
| t02 | Test matrix table | Incl. reject+retry, parallel tabs |
| t03 | Honesty / OOS | AC-W05 · Phase 4 MCP pointer · login≠money |

## Validation Gate
- [x] AC-W07/W08 docs Present + live evidence; AC-W05 honesty explicit · parent REQ-10 Accepted
