# STORY-SCR-CAPY-CAT-02 — Deny-always mint/deploy + alias bind order

## Meta
- **Key:** `STORY-SCR-CAPY-CAT-02-deny-always-bind`
- **Epic:** `EPIC-SCR-CAPY-CAT`
- **Status:** 🟢 Done (P3 2026-11-20T14:32:57Z · P8 2026-11-20T14:34:27Z)
- **Parent REQ:** [`../../../../../requirements/06-role-scoped-capability-catalog.md`](../../../../../requirements/06-role-scoped-capability-catalog.md) §2 mint/deploy forbidden · AC-C05 · §3 `token.*`
- **Architecture:** [`../../../../../architecture/06-role-scoped-capability-catalog/02-rolegate-bind-and-forbidden.md`](../../../../../architecture/06-role-scoped-capability-catalog/02-rolegate-bind-and-forbidden.md) · [`00-overview.md`](../../../../../architecture/06-role-scoped-capability-catalog/00-overview.md)
- **Depends:** CAT-01 Done
- **Blocks:** CAT-03
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-capability-catalog/STORY-SCR-CAPY-CAT-02-deny-always-bind.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-capability-catalog/STORY-SCR-CAPY-CAT-02-deny-always-bind.md`
- **Package:** `pkg-000062-20261120-capy-cat-02-deny-always-bind`
- **Scaffolded:** `2026-11-20T14:28:33Z`

CommonJS. Deny-always mint/deploy + CatalogAlias → RoleGate.decide bind order. Do not merge alias into ALLOW_BY_ROLE. UX skip.

## Scope
- Encode `token.mint` / `token.deploy` as **deny-always** (pattern like `membership.change_role`).
- Bind order: CatalogAlias → RoleGate.decide; §3 ids not rejected as unknown before map.
- Keep existing role-mutation deny.
- Thin helper: `runWithCatalogAliasThenRoleGate` (or equiv.).

## Out of scope
- Full parent/child AC-C02…C04 harness (CAT-03)
- MCP · expanding fine debt/payout ids · changing INV/AUTH callers
- Merge alias into `ALLOW_BY_ROLE`

## Verified current state (as-of-scaffold)
- CatalogAlias **Present** (CAT-01): `catalogAlias.js` + `catalogAliasSeed.js`
- `CATALOG_DENY_ALWAYS` Present Set mint/deploy → kind deny-always (wire this story)
- `ROLE_MUTATION_CAPABILITY` Present deny in `decide.js`
- `token.mint`/`token.deploy` as RoleGate decide deny-always rows: **Present** (`deny_always`)
- `runWithCatalogAliasThenRoleGate` / `decideWithCatalogAlias`: **Present**

## Acceptance Criteria
- [x] Unit: parent + child + `token.mint` → deny (AC-C05)
- [x] Unit: parent + child + `token.deploy` → deny (AC-C05)
- [x] Unit: §3 mapped id reaches RoleGate coarse path (not unknown before alias)
- [x] Unit: `membership.change_role` still deny

## Точки в коде
- `packages/core/src/roleGate/capabilities.js`
- `packages/core/src/roleGate/decide.js`
- `packages/core/src/roleGate/runWithRoleGate.js`
- `packages/core/src/roleGate/catalogAlias.js` / `catalogAliasSeed.js`
- `packages/core/src/roleGate/index.js`
- Target: deny-always mint/deploy wire + alias-before-decide helper

## Dependencies
CAT-01 Done (CatalogAlias Present).

## Technical subtasks

| ID | Folder | Кратко |
|----|--------|--------|
| t01 | task-scr-capybara-t01-deny-always-mint-deploy | Deny-always mint/deploy constants |
| t02 | task-scr-capybara-t02-alias-deny-always-kind | Alias deny-always kind |
| t03 | task-scr-capybara-t03-run-with-catalog-alias-helper | Wire helper |
| t04 | task-scr-capybara-t04-pre-map-unknown-guard | §3 pre-map unknown |
| t05 | task-scr-capybara-t05-preserve-mutation-scope | Preserve mutation + scope |
| t06 | task-scr-capybara-t06-barrel-reexport | Barrel re-export |
| t07 | task-scr-capybara-t07-unit-ac-c05 | Unit AC-C05 |

## Validation Gate
- [x] Unit: mint/deploy deny-always + alias-before-decide
- [x] `cd capybara && npm test` → **412 passing**
