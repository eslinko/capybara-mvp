# RoleGate and enforcement

**Package:** [`00-overview.md`](./00-overview.md)  
**REQ:** [`../../requirements/03-family-roles-and-capability-matrix.md`](../../requirements/03-family-roles-and-capability-matrix.md) §2 enforcement, AC-R04/R05/R08  
**Catalog SSOT:** [`../../requirements/06-role-scoped-capability-catalog.md`](../../requirements/06-role-scoped-capability-catalog.md)  
**Interview:** DP1, DP4, DP5 accepted (auto UX/arch)

## Placement

**Shared RoleGate before Action** (DP1-B): no action money/domain mutation or sensitive read without prior allow.

```text
resolve ActorContext → RoleGate(actor, capabilityId, resourceScope) → allow|deny
  allow → Action.execute(...)
  deny  → fail-closed error (no side effects)
```

Do **not** rely on UI/Skill mode alone (REQ §2 UI skin ≠ privilege). Do **not** put the only gate at a future MCP edge while leaving CLI ungated (would break REQ §1 one-contract goal).

## Logical gate API (not implemented code)

| Input | Meaning |
|-------|---------|
| `actor` | ActorContext |
| `capabilityId` | id from REQ-06 catalog (e.g. `debt.create`, `pool.payout_out`) |
| `resourceScope` | optional child/membership/resource ids being touched |

| Output | Meaning |
|--------|---------|
| allow | proceed; Action must still apply subject-domain rules (REQ-01/02) |
| deny | no Action side effects |

Capability matrix rows are **not** copied into this arch package (DP4-B). RoleGate reads/binds REQ-06 as SSOT.

## Scope check (AC-R04)

After role×capability allow, enforce resource ∈ allowed set derived from ActorContext (sibling `01-domain-model…`). Child cannot pass another child’s id.

## Role mutation

No `capabilityId` for changing membership role (AC-R08). Gate must deny any such id if introduced by mistake.

## Verify surfaces (target)

- Unit: matrix cases parent vs child for representative REQ-06 ids; scope denial; missing actor → deny.  
- Integration with CLI entry: Unknown until implement wave; production entry = same process path as actions, not “gate-only unit tests”.

## Not in this doc

MCP tool wiring · Express middleware · invented HTTP routes.
