# STORY-SCR-CAPY-ROLE-02 — Shared RoleGate + resource scope

## Meta
- **Key:** `STORY-SCR-CAPY-ROLE-02-rolegate-enforcement`
- **Epic:** `EPIC-SCR-CAPY-ROLE`
- **Status:** 🟢 Done (P3 2026-11-19T22:01:01Z · tip pkg-000051 · gate PASS · npm test 328 · source retained)
- **Parent REQ:** [`../../requirements/03-family-roles-and-capability-matrix.md`](../../requirements/03-family-roles-and-capability-matrix.md) §2 enforcement, §3 matrix; AC-R03/R04/R09
- **Architecture:** [`../../architecture/03-family-roles-and-capability-matrix/02-rolegate-and-enforcement.md`](../../architecture/03-family-roles-and-capability-matrix/02-rolegate-and-enforcement.md)
- **Depends:** ROLE-01
- **Blocks:** ROLE-03, ROLE-04
- **Execution skill:** `javascript-pro`

## Scope
- Shared RoleGate before Action: `(actor, capabilityId, resourceScope) → allow|deny` fail-closed.
- Allow table = REQ-03 §3 matrix (product rows); equal parents (AC-R03).
- Child resource scope: только self; parent — members of family (AC-R04).
- UI skin не повышает права (нет bypass без gate).
- Full REQ-06 id catalog expansion — out of scope (later); §3 rows are SSOT for this story.

## Out of scope
- Full REQ-06 catalog; MCP edge-only gate; dual-auth; wallet adapter seed (ROLE-04).

## Verified current state
- RoleGate: **Present** — `packages/core/src/roleGate/`.
- Thin harness: `action6DebtLedgerGated` (existing action6 path unchanged).
- Actions still use `CAPYBARA_WALLET` for ungated paths (`packages/core/src/actions/index.js`).

## Acceptance Criteria
- [x] Unit: parent vs child allow/deny for representative §3 rows (AC-R03/R09)
- [x] Unit: child + foreign resource id → deny (AC-R04)
- [x] Unit: missing ActorContext → deny
- [x] At least one action path invoked only after allow (thin harness) — `action6DebtLedgerGated`

## Точки в коде
- Known: `packages/core/src/actions/index.js`, `packages/core/src/CapybaraRouter.js`
- Target: RoleGate module + call site before selected actions (names TBD P1.3)

## Dependencies
ROLE-01.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Capability allow table from REQ-03 §3 | Stable capabilityId strings **только** для строк матрицы §3 (полный REQ-06 catalog = OOS). **Arch:** [`02-rolegate-and-enforcement.md`](../../../architecture/03-family-roles-and-capability-matrix/02-rolegate-and-enforcement.md); story SSOT = REQ §3 |
| t02 | RoleGate allow\|deny | `(actor, capabilityId, resourceScope) → allow\|deny` fail-closed before Action. **Arch:** Placement DP1-B |
| t03 | Missing ActorContext → deny | Нет side effects. **Arch:** Verify surfaces |
| t04 | Scope check after role×capability | AC-R04 via ROLE-01 allowed-resource helper. **Arch:** Scope check |
| t05 | Deny role-mutation capability id | Synthetic/mutation id → deny (AC-R08). **Arch:** Role mutation |
| t06 | Equal-parent matrix | Два parent memberships — одинаковые allow на §3 rows (AC-R03). **Arch:** Ownership equal parents |
| t07 | Thin harness one action path | Вызов Action только после allow; wire point TBD; без полного CLI rewrite. **Arch:** Placement flow |
| t08 | Unit matrix + scope denial | Parent vs child representative §3 rows + foreign child id deny (AC-R09 foundation). **Arch:** Verify surfaces |

## Validation Gate
- [x] `cd capybara && npm test` (RoleGate unit + scope denial) — 328 passing (2026-11-19T22:01:01Z)
