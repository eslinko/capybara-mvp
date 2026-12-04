# STORY-SCR-CAPY-ROLE-02 — Shared RoleGate + resource scope

## Meta
- **Key:** `STORY-SCR-CAPY-ROLE-02-rolegate-enforcement`
- **Epic:** `EPIC-SCR-CAPY-ROLE`
- **Status:** 🟢 Done (P3 2026-11-19T22:01:01Z)
- **Parent REQ:** [`../../../../../requirements/03-family-roles-and-capability-matrix.md`](../../../../../requirements/03-family-roles-and-capability-matrix.md) §2 enforcement, §3 matrix; AC-R03/R04/R09
- **Architecture:** [`../../../../../architecture/03-family-roles-and-capability-matrix/02-rolegate-and-enforcement.md`](../../../../../architecture/03-family-roles-and-capability-matrix/02-rolegate-and-enforcement.md)
- **Depends:** ROLE-01 Done
- **Blocks:** ROLE-03, ROLE-04
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-family-roles/STORY-SCR-CAPY-ROLE-02-rolegate-enforcement.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-family-roles/STORY-SCR-CAPY-ROLE-02-rolegate-enforcement.md`
- **Package:** `pkg-000051-20261119-capy-role-02-rolegate-enforcement`

CommonJS. Fail-closed RoleGate. REQ-03 §3 rows SSOT for capability ids — full REQ-06 OOS. No invent Supabase.

## Scope
- Shared RoleGate before Action: `(actor, capabilityId, resourceScope) → allow|deny` fail-closed (DP1-B).
- Allow table = REQ-03 §3 matrix (product rows); equal parents (AC-R03).
- Child resource scope: self only; parent — family members (AC-R04) via ROLE-01 `allowedResourceSet`.
- UI skin не повышает права (нет bypass без gate).
- Thin harness: Action path only after allow — wire `runWithRoleGate` + one call-site candidate in `packages/core/src/actions/index.js` (no full CLI rewrite).

## Out of scope
- Full REQ-06 catalog; MCP edge-only gate; dual-auth; wallet adapter seed (ROLE-04); ROLE-03 attribution; invent Supabase.

## Verified current state (as-of-Done)
- RoleGate: **Present** — `packages/core/src/roleGate/`.
- Membership / ActorContext / `allowedResourceSet`: **Present** — `packages/core/src/membership/`.
- Actions use `CAPYBARA_WALLET` without membership gate (`packages/core/src/actions/index.js`).

## Acceptance Criteria
- [x] Unit: parent vs child allow/deny for representative §3 rows (AC-R03/R09)
- [x] Unit: child + foreign resource id → deny (AC-R04)
- [x] Unit: missing ActorContext → deny
- [x] At least one action path invoked only after allow (thin harness)

## Точки в коде
- Known: `packages/core/src/actions/index.js`, `packages/core/src/CapybaraRouter.js`
- Implemented: `packages/core/src/roleGate/` · tests `tests/unit/role-gate-enforcement.test.js` · thin wire `action6DebtLedgerGated`
- Depends on: `packages/core/src/membership/` (ROLE-01)

## Dependencies
ROLE-01 Done.

## Task queue (pkg-000051-20261119-capy-role-02-rolegate-enforcement)

| # | Task | Status |
|---|------|--------|
| t01 | [task-scr-capybara-t01-capability-allow-table-req03](task-scr-capybara-t01-capability-allow-table-req03/README.md) | 🟢 Done |
| t02 | [task-scr-capybara-t02-rolegate-allow-deny](task-scr-capybara-t02-rolegate-allow-deny/README.md) | 🟢 Done |
| t03 | [task-scr-capybara-t03-missing-actor-deny](task-scr-capybara-t03-missing-actor-deny/README.md) | 🟢 Done |
| t04 | [task-scr-capybara-t04-scope-check-allowed-resources](task-scr-capybara-t04-scope-check-allowed-resources/README.md) | 🟢 Done |
| t05 | [task-scr-capybara-t05-deny-role-mutation-capability](task-scr-capybara-t05-deny-role-mutation-capability/README.md) | 🟢 Done |
| t06 | [task-scr-capybara-t06-equal-parent-matrix](task-scr-capybara-t06-equal-parent-matrix/README.md) | 🟢 Done |
| t07 | [task-scr-capybara-t07-thin-harness-one-action](task-scr-capybara-t07-thin-harness-one-action/README.md) | 🟢 Done |
| t08 | [task-scr-capybara-t08-unit-matrix-scope-denial](task-scr-capybara-t08-unit-matrix-scope-denial/README.md) | 🟢 Done |

## Validation Gate
- [x] `cd capybara && npm test` (RoleGate unit + scope denial) — 328 passing (2026-11-19T22:01:01Z)

**Gate:** [story-acceptance-gate-STORY-SCR-CAPY-ROLE-02-rolegate-enforcement.md](story-acceptance-gate-STORY-SCR-CAPY-ROLE-02-rolegate-enforcement.md) PASS
