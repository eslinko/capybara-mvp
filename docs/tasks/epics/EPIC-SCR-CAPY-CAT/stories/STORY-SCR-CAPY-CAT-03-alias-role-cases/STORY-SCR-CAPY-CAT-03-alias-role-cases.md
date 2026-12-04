# STORY-SCR-CAPY-CAT-03 — Alias role cases + coexistence

## Meta
- **Key:** `STORY-SCR-CAPY-CAT-03-alias-role-cases`
- **Epic:** `EPIC-SCR-CAPY-CAT`
- **Status:** 🟢 Done (P3 2026-11-20T14:48:07Z · P8 2026-11-20T14:50:06Z)
- **Parent REQ:** [`../../../../../requirements/06-role-scoped-capability-catalog.md`](../../../../../requirements/06-role-scoped-capability-catalog.md) §2 locks · AC-C02 · AC-C03 · AC-C04 (role control only)
- **Architecture:** [`../../../../../architecture/06-role-scoped-capability-catalog/03-coexistence-and-verify.md`](../../../../../architecture/06-role-scoped-capability-catalog/03-coexistence-and-verify.md) · [`02-rolegate-bind-and-forbidden.md`](../../../../../architecture/06-role-scoped-capability-catalog/02-rolegate-bind-and-forbidden.md)
- **Depends:** CAT-01 Done · CAT-02 Done
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-capability-catalog/STORY-SCR-CAPY-CAT-03-alias-role-cases.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-capability-catalog/STORY-SCR-CAPY-CAT-03-alias-role-cases.md`
- **Package:** `pkg-000063-20261120-capy-cat-03-alias-role-cases`
- **Scaffolded:** `2026-11-20T14:39:10Z`

CommonJS. Unit harness: §3 ids through CatalogAlias → RoleGate. Honesty residual AC-C02 locked. UX skip. Last story of CAT wave.

## Scope
- Unit harness representative alias→RoleGate cases (invite deny, advance unmapped, debt.repay/history.self child allow role-only, parent pool.payout_out).
- Coexistence: createInvite stays on `family.members_settings`; no mandatory coarse rename.
- Document residual: fine child-deny incomplete under coarse `debt` / payout — **no** full AC-C02 Done claim; no selective expand.

## Out of scope
- MCP/Skill · Railway · REQ-01 repay balance · journal projection content · catalog expand / selective fine ids · UI

## Verified current state (as-of-scaffold)
- CatalogAlias + `decideWithCatalogAlias` **Present** (CAT-01/02)
- `ALLOW_BY_ROLE` child false: pool.balance, multi_child.debit, family.members_settings
- Child true includes debt, payout.fixed_edu_daily, family.journal (residual honesty)
- createInvite uses coarse FAMILY_MEMBERS_SETTINGS (Present)

## Acceptance Criteria
- [x] Unit: child + `family.invite_member` → deny (via alias → members_settings)
- [x] Unit: child + `advance.create` (or any `advance.*`) → deny (unmapped)
- [x] Unit: child + `debt.repay` → RoleGate allow on coarse `debt` (AC-C03 role surface)
- [x] Unit: child + `history.self` → allow on `family.journal` (AC-C04 role surface)
- [x] Unit: parent + `pool.payout_out` → maps to coarse payout path allow for parent
- [x] Document residual: child deny for `debt.create` / pool-out **incomplete** under coarse-only (no false Done on full AC-C02)
- [x] No mandatory rewrite of INV/AUTH coarse call sites

## Точки в коде
- `packages/core/src/roleGate/` (capabilities, decide, catalogAlias*, decideWithCatalogAlias)
- `packages/core/src/invite/createInvite.js` (FAMILY_MEMBERS_SETTINGS)
- `packages/core/src/actions/index.js` (coarse runWithRoleGate)
- Target: unit harness + residual note (filenames TBD P3; name ≠ create)

## Dependencies
CAT-01 Done · CAT-02 Done.

## Technical subtasks

| ID | Folder | Кратко |
|----|--------|--------|
| t01 | task-scr-capybara-t01-harness-invite-member-child-deny | Harness invite_member child deny |
| t02 | task-scr-capybara-t02-harness-advance-unmapped-deny | Harness advance.* unmapped deny |
| t03 | task-scr-capybara-t03-harness-debt-repay-child-allow | Harness debt.repay child allow |
| t04 | task-scr-capybara-t04-harness-history-self-child-allow | Harness history.self child allow |
| t05 | task-scr-capybara-t05-harness-parent-pool-payout-out | Harness parent pool.payout_out |
| t06 | task-scr-capybara-t06-honesty-residual-ac-c02 | Honesty residual AC-C02 |
| t07 | task-scr-capybara-t07-coexistence-callers | Coexistence callers |
| t08 | task-scr-capybara-t08-verify-surfaces-note | Verify surfaces note |

## Validation Gate
- [x] Unit: representative alias role cases + residual documented
- [x] `cd capybara && npm test` → **422 passing**
