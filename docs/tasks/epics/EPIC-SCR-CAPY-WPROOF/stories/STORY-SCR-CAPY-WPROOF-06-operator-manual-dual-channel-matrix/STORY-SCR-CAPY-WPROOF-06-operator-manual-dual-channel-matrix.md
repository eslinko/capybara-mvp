# STORY-SCR-CAPY-WPROOF-06 — Operator manual + dual-channel test matrix

## Meta
- **Key:** `STORY-SCR-CAPY-WPROOF-06-operator-manual-dual-channel-matrix`
- **Epic:** `EPIC-SCR-CAPY-WPROOF`
- **Status:** 🟢 Done (pkg-000078-20261124-capy-wproof-06-operator-manual-dual-channel-matrix · P3 2026-11-24T08:47:38Z)
- **Parent REQ:** [`../../../../../requirements/10-wallet-address-proof-client.md`](../../../../../requirements/10-wallet-address-proof-client.md) §2 Operator manual · Test matrix · AC-W07 · AC-W08 · AC-W05
- **Architecture:** [`../../../../../architecture/10-wallet-address-proof-client/03-story-coverage-gate.md`](../../../../../architecture/10-wallet-address-proof-client/03-story-coverage-gate.md)
- **Depends:** WPROOF-03, WPROOF-04 (soft WPROOF-05 POC)
- **Blocks:** —
- **Execution skill:** `code-documenter`
- **source:** `backlog-stories/capybara-wallet-address-proof/STORY-SCR-CAPY-WPROOF-06-operator-manual-dual-channel-matrix.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-wallet-address-proof/STORY-SCR-CAPY-WPROOF-06-operator-manual-dual-channel-matrix.md`
- **Package:** `pkg-000078-20261124-capy-wproof-06-operator-manual-dual-channel-matrix`
- **Scaffolded:** `2026-11-24T08:43:45Z`
- **P1.3 picks:** `WALLET-ADDRESS-PROOF-OPERATOR.md` · `WALLET-ADDRESS-PROOF-DUAL-CHANNEL-MATRIX.md` · AC-W05 honesty

## Scope
- Operator manual section: commands + MetaMask steps for **both** channels; fail paths (reject/cancel/bad sig/expired token).
- Dual-channel test matrix (desktop extension + mobile MetaMask-browser).
- Contribute pointer to REQ-08 AC-I07; Phase 2 Done does **not** require full SPA or MCP (AC-W05 honesty).
- Login ≠ money note.

## Out of scope
- Implementing MCP/Skill chrome · inventing new auth routes · ADMIN/mockups

## Verified current state (post-P3)
- `docs/manuals/WALLET-ADDRESS-PROOF-OPERATOR.md` **Present**
- `docs/manuals/WALLET-ADDRESS-PROOF-DUAL-CHANNEL-MATRIX.md` **Present**
- Live Channel A/B **Residual**

## Acceptance Criteria
- [x] Operator manual section Present after stories (AC-W07)
- [x] Test matrix covers both channels (AC-W08)
- [x] Explicit minimal-client / Phase 4 MCP residual (AC-W05)

## Точки в коде
- `docs/manuals/WALLET-ADDRESS-PROOF-OPERATOR.md`
- `docs/manuals/WALLET-ADDRESS-PROOF-DUAL-CHANNEL-MATRIX.md`
- Soft: Channel A/B · POC · IDENTITY EDGE manual

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-manual-both-channels | 🟢 Done |
| t02 | task-scr-capybara-t02-test-matrix-table | 🟢 Done |
| t03 | task-scr-capybara-t03-honesty-oos | 🟢 Done |

## Validation Gate
- [x] AC-W07/W08 docs Present; AC-W05 honesty explicit
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-WPROOF-06-operator-manual-dual-channel-matrix.md`](./story-acceptance-gate-STORY-SCR-CAPY-WPROOF-06-operator-manual-dual-channel-matrix.md) **PASS** · Date 2026-11-24T08:47:38Z
