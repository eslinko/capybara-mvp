# Coexistence and verify

**Package:** [`00-overview.md`](./00-overview.md)  
**REQ:** [`../../requirements/06-role-scoped-capability-catalog.md`](../../requirements/06-role-scoped-capability-catalog.md) §0, §4  
**Interview:** DP6, DP7

## As-is callers (do not invent rewrite)

| Surface | Gate id today | Notes |
|---------|---------------|-------|
| RoleGate catalog | 12 coarse ids | [`capabilities.js:8-21`](../../../packages/core/src/roleGate/capabilities.js) |
| `decide` | fail-closed unknown | [`decide.js:42-44`](../../../packages/core/src/roleGate/decide.js) |
| `createInvite` | `family.members_settings` | INV; §3 `family.invite_member` Absent as RoleGate id |
| Actions (payout/debt/…) | coarse via `runWithRoleGate` | May keep coarse; alias optional when caller already coarse |
| Bootstrap | not a capability id | AUTH `bootstrapPoolAndFounder` flow |

**Migration posture:** existing coarse callers need **no** mandatory rename. New external surfaces (future MCP) speak §3 → CatalogAlias. Optional later selective expand of fine ids = separate operator decision (U1/U3).

## Verify surfaces (target)

| Surface | What |
|---------|------|
| Unit — alias | §0 seed rows map correctly; unmapped deny; mint/deploy deny-always |
| Unit — RoleGate | parent/child on coarse after alias; scope denial unchanged |
| Production entry | Same in-process path as actions/CLI (or future host from arch-04) — not “alias unit tests only” |

Do **not** claim CatalogAlias implemented until a later implement wave.

## Packaging / deploy residual

- Packaging: **N/A** (in-process modules).  
- MCP / Skill: OOS REQ §4 — arch only prepares id contract (AC-C06).  
- Railway / live host: not invented here.

## Conscious OOS

MCP tools · ChatGPT Skill · on-chain custody · subject Debt/Advance rule changes · NEW STORY/pkg · full catalog expand to §3 ids in `ALLOW_BY_ROLE`.

## Not in this doc

Test file scaffolds · CI invent · Railway YAML.
