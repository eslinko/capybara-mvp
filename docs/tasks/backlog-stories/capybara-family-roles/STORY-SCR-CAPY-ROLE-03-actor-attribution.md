# STORY-SCR-CAPY-ROLE-03 — Actor attribution (ActivityPayout representative)

## Meta
- **Key:** `STORY-SCR-CAPY-ROLE-03-actor-attribution`
- **Epic:** `EPIC-SCR-CAPY-ROLE`
- **Status:** 🟢 Done (P3 2026-11-19T22:06:25Z · tip pkg-000052 · gate PASS · npm test 333 · source retained)
- **Parent REQ:** [`../../requirements/03-family-roles-and-capability-matrix.md`](../../requirements/03-family-roles-and-capability-matrix.md) §2 attribution; AC-R05
- **Architecture:** [`../../architecture/03-family-roles-and-capability-matrix/00-overview.md`](../../architecture/03-family-roles-and-capability-matrix/00-overview.md) · [`01-domain-model-and-actor-context.md`](../../architecture/03-family-roles-and-capability-matrix/01-domain-model-and-actor-context.md)
- **Depends:** ROLE-01, ROLE-02
- **Blocks:** —
- **Execution skill:** `javascript-pro`

## Scope
- Parent mutations on the **representative** writer `ActivityPayoutAction` must carry concrete actor (membership id + role + address), not literal generic `'parent'`.
- Broader “all journal writers” — follow-up / later story (list Unknown without implement-time Grep).

## Out of scope
- Rewriting all historical NDJSON; dual-auth user ids beyond ActorContext; child-only paths; full writer sweep.

## Verified current state
- Attribution **Present** on gated path (`options.actor` → `validatedBy` object). Legacy without actor still `'parent'`.
- Former weak path: [`ActivityPayoutAction.js`](../../../../packages/core/src/actions/ActivityPayoutAction.js) literal `'parent'` when actor absent.

## Acceptance Criteria
- [x] Unit/integration: ActivityPayout parent mutation record includes distinct actor membership id (AC-R05)
- [x] Two different parent memberships produce different actor ids on otherwise equal ops (AC-R05)
- [x] No new role-escalation path

## Точки в коде
- Known: `packages/core/src/actions/ActivityPayoutAction.js:370`
- Other writers: deferred (not this story)

## Dependencies
ROLE-01, ROLE-02.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Attribution payload shape | membershipId + role + address (minimal PII). **Arch:** [`01-domain-model-and-actor-context.md`](../../../architecture/03-family-roles-and-capability-matrix/01-domain-model-and-actor-context.md) Attribution DP7 |
| t02 | Thread ActorContext into ActivityPayout | Gated path only after RoleGate allow. **Arch:** [`00-overview.md`](../../../architecture/03-family-roles-and-capability-matrix/00-overview.md) Actions after gate |
| t03 | Replace literal validatedBy parent | New writes: actor fields instead of `'parent'` at [`ActivityPayoutAction.js:370`](../../../../packages/core/src/actions/ActivityPayoutAction.js). **Arch:** [`03-cli-coexistence-wallet-adapter.md`](../../../architecture/03-family-roles-and-capability-matrix/03-cli-coexistence-wallet-adapter.md) Attribution migration |
| t04 | Unit two parents → distinct actor ids | Equal op, different membershipId (AC-R05). **Arch:** overview Attribution contract |
| t05 | Guard no role-escalation | Изменения attribution не открывают смену role. **Arch:** AC-R08 / Role mutation |

## Validation Gate
- [x] `cd capybara && npm test` (attribution unit/harness for ActivityPayout) — 333 passing (2026-11-19T22:06:25Z)
