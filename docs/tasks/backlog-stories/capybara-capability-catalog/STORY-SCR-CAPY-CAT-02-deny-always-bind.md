# STORY-SCR-CAPY-CAT-02 — Deny-always mint/deploy + alias bind order

## Meta
- **Key:** `STORY-SCR-CAPY-CAT-02-deny-always-bind`
- **Epic:** `EPIC-SCR-CAPY-CAT`
- **Status:** 🟢 Done (P3 2026-11-20T14:32:57Z · P8 2026-11-20T14:34:27Z)
- **Parent REQ:** [`../../requirements/06-role-scoped-capability-catalog.md`](../../requirements/06-role-scoped-capability-catalog.md) §2 mint/deploy forbidden · AC-C05 · §3 `token.*`
- **Architecture:** [`../../architecture/06-role-scoped-capability-catalog/02-rolegate-bind-and-forbidden.md`](../../architecture/06-role-scoped-capability-catalog/02-rolegate-bind-and-forbidden.md)
- **Depends:** CAT-01
- **Blocks:** CAT-03
- **Execution skill:** `javascript-pro`
- **Materialized:** `2026-11-20T13:19:08Z`
- **Pipeline tip:** [`../../epics/EPIC-SCR-CAPY-CAT/stories/STORY-SCR-CAPY-CAT-02-deny-always-bind/`](../../epics/EPIC-SCR-CAPY-CAT/stories/STORY-SCR-CAPY-CAT-02-deny-always-bind/) · APPLY `2026-11-20T14:28:33Z`

## Scope
- Encode `token.mint` / `token.deploy` as **deny-always** (pattern like `membership.change_role` in [`capabilities.js:23-24`](../../../../packages/core/src/roleGate/capabilities.js)).
- Bind order: CatalogAlias → RoleGate.decide (arch-02); §3 ids not rejected as unknown before map.
- Keep existing role-mutation deny.
- Thin helper optional: `runWithCatalogAliasThenRoleGate` (or equiv.) — do not merge alias into `ALLOW_BY_ROLE` table.

## Out of scope
- Full parent/child AC-C02…C04 harness (CAT-03)
- MCP · expanding fine debt/payout ids · changing INV/AUTH callers

## Verified current state
- `ROLE_MUTATION_CAPABILITY` Present deny-always ([`capabilities.js:23-24`](../../../../packages/core/src/roleGate/capabilities.js), [`decide.js:38-40`](../../../../packages/core/src/roleGate/decide.js))
- `token.mint` / `token.deploy` Absent as deny rows (REQ §0)
- CatalogAlias: **Present** (CAT-01) · mint/deploy RoleGate decide + alias bind **Present** (CAT-02 P3)

## Acceptance Criteria
- [x] Unit: parent + child + `token.mint` → deny (AC-C05)
- [x] Unit: parent + child + `token.deploy` → deny (AC-C05)
- [x] Unit: §3 mapped id reaches RoleGate coarse path (not unknown before alias)
- [x] Unit: `membership.change_role` still deny

## Точки в коде
- [`packages/core/src/roleGate/capabilities.js`](../../../../packages/core/src/roleGate/capabilities.js) (`ROLE_MUTATION_CAPABILITY` `:23-24`)
- [`packages/core/src/roleGate/decide.js`](../../../../packages/core/src/roleGate/decide.js) (role_mutation `:38-40`; unknown `:42-44`)
- [`packages/core/src/roleGate/runWithRoleGate.js`](../../../../packages/core/src/roleGate/runWithRoleGate.js)
- [`packages/core/src/roleGate/index.js`](../../../../packages/core/src/roleGate/index.js)
- Target: deny-always mint/deploy + alias-before-decide helper (filenames TBD P1.3; name ≠ create)

## Dependencies
CAT-01.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Deny-always mint/deploy constants | `token.mint` / `token.deploy` mirror `ROLE_MUTATION_CAPABILITY` pattern. **As-is pattern:** [`capabilities.js:23-24`](../../../../packages/core/src/roleGate/capabilities.js). **Arch:** [`02-rolegate-bind-and-forbidden.md`](../../../architecture/06-role-scoped-capability-catalog/02-rolegate-bind-and-forbidden.md) Deny-always AC-C05 |
| t02 | Alias deny-always kind | CatalogAlias returns deny-always for mint/deploy **before** coarse `isKnownCapability` check. **Arch:** Bind order + Deny-always |
| t03 | Wire helper | Thin `runWithCatalogAliasThenRoleGate` (or equiv.): ActorContext → CatalogAlias → `decide` / `runWithRoleGate`; do **not** merge alias into `ALLOW_BY_ROLE`. **Arch:** Bind order. **As-is:** [`runWithRoleGate.js`](../../../../packages/core/src/roleGate/runWithRoleGate.js) · [`decide.js`](../../../../packages/core/src/roleGate/decide.js) |
| t04 | §3 pre-map unknown | Mapped §3 id must not hit `unknown_capability` before alias; coarse unknown semantics stay [`decide.js:42-44`](../../../../packages/core/src/roleGate/decide.js). **Arch:** «CatalogAlias runs before isKnownCapability» |
| t05 | Preserve mutation + scope | `membership.change_role` still deny ([`decide.js:38-40`](../../../../packages/core/src/roleGate/decide.js)); resourceScope check after alias unchanged. **Arch:** After alias semantics |
| t06 | Barrel re-export | Export alias helper / deny-always from [`roleGate/index.js`](../../../../packages/core/src/roleGate/index.js) when Present |
| t07 | Unit AC-C05 | Parent+child + mint/deploy → deny; one mapped §3 id reaches coarse allow/deny path |

## Validation Gate
- [x] Unit: mint/deploy deny-always + alias-before-decide
- [x] `cd capybara && npm test` → **412 passing**
