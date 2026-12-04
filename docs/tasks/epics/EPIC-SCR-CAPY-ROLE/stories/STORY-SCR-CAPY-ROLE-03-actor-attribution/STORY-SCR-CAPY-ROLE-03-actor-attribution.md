# STORY-SCR-CAPY-ROLE-03 — Actor attribution (ActivityPayout representative)

## Meta
- **Key:** `STORY-SCR-CAPY-ROLE-03-actor-attribution`
- **Epic:** `EPIC-SCR-CAPY-ROLE`
- **Status:** 🟢 Done (P3 2026-11-19T22:06:25Z)
- **Parent REQ:** [`../../../../../requirements/03-family-roles-and-capability-matrix.md`](../../../../../requirements/03-family-roles-and-capability-matrix.md) §2 attribution; AC-R05
- **Architecture:** [`../../../../../architecture/03-family-roles-and-capability-matrix/00-overview.md`](../../../../../architecture/03-family-roles-and-capability-matrix/00-overview.md) · [`01-domain-model-and-actor-context.md`](../../../../../architecture/03-family-roles-and-capability-matrix/01-domain-model-and-actor-context.md)
- **Depends:** ROLE-01 Done · ROLE-02 Done
- **Blocks:** —
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-family-roles/STORY-SCR-CAPY-ROLE-03-actor-attribution.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-family-roles/STORY-SCR-CAPY-ROLE-03-actor-attribution.md`
- **Package:** `pkg-000052-20261119-capy-role-03-actor-attribution`

CommonJS. Representative writer only (`ActivityPayoutAction`). Gated path after RoleGate allow. No invent Supabase. No historical NDJSON rewrite.

## Scope
- Parent mutations on **representative** `ActivityPayoutAction` must carry concrete actor (`membershipId` + `role` + `address`), not literal generic `'parent'`.
- Thread ActorContext only on gated path (ROLE-02 `runWithRoleGate` / allow).
- Broader journal-writer sweep — OOS.

## Out of scope
- Full journal-writer sweep; historical NDJSON rewrite; dual-auth user ids beyond ActorContext; child-only paths; ROLE-04 wallet adapter; invent Supabase.

## Verified current state (as-of-Done)
- Attribution: **Present** (gated path). Legacy without actor still `validatedBy: 'parent'`.
- Former weak path: `packages/core/src/actions/ActivityPayoutAction.js:370` `validatedBy: 'parent'`.
- Membership / ActorContext: **Present** — `packages/core/src/membership/`.
- RoleGate: **Present** — `packages/core/src/roleGate/`.

## Acceptance Criteria
- [x] Unit/integration: ActivityPayout parent mutation record includes distinct actor membership id (AC-R05)
- [x] Two different parent memberships produce different actor ids on otherwise equal ops (AC-R05)
- [x] No new role-escalation path

## Точки в коде
- Known: `packages/core/src/actions/ActivityPayoutAction.js:370`
- Depends: `packages/core/src/membership/` · `packages/core/src/roleGate/`
- Tests (APPLY lock): `tests/unit/activity-payout-actor-attribution.test.js`

## Dependencies
ROLE-01 Done · ROLE-02 Done.

## Task queue (pkg-000052-20261119-capy-role-03-actor-attribution)

| # | Task | Status |
|---|------|--------|
| t01 | [task-scr-capybara-t01-attribution-payload-shape](task-scr-capybara-t01-attribution-payload-shape/README.md) | 🟢 Done |
| t02 | [task-scr-capybara-t02-thread-actor-into-activity-payout](task-scr-capybara-t02-thread-actor-into-activity-payout/README.md) | 🟢 Done |
| t03 | [task-scr-capybara-t03-replace-literal-validatedby-parent](task-scr-capybara-t03-replace-literal-validatedby-parent/README.md) | 🟢 Done |
| t04 | [task-scr-capybara-t04-unit-two-parents-distinct-actors](task-scr-capybara-t04-unit-two-parents-distinct-actors/README.md) | 🟢 Done |
| t05 | [task-scr-capybara-t05-guard-no-role-escalation](task-scr-capybara-t05-guard-no-role-escalation/README.md) | 🟢 Done |

## Validation Gate
- [x] `cd capybara && npm test` (attribution unit/harness for ActivityPayout) — 333 passing (2026-11-19T22:06:25Z)

**Gate:** [story-acceptance-gate-STORY-SCR-CAPY-ROLE-03-actor-attribution.md](story-acceptance-gate-STORY-SCR-CAPY-ROLE-03-actor-attribution.md) PASS
