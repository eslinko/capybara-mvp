# Catalog SSOT and alias map

**Package:** [`00-overview.md`](./00-overview.md)  
**REQ:** [`../../requirements/06-role-scoped-capability-catalog.md`](../../requirements/06-role-scoped-capability-catalog.md) §0, §3, AC-C06  
**Interview:** DP1-B, DP3-B, DP5

## Three layers (do not collapse)

| Layer | Artifact | Owns |
|-------|----------|------|
| Product | REQ-06 §3 | Capability ids + parent/child/forbidden intent |
| Tech bind | This arch — CatalogAlias | §3 → coarse \| deny-always \| unmapped |
| Runtime | [`capabilities.js`](../../../packages/core/src/roleGate/capabilities.js) | Coarse known set + `ALLOW_BY_ROLE` |

RoleGate does **not** duplicate the full §3 P/C table (aligns arch-03: catalog bind, not matrix copy).

## CatalogAlias (logical)

**Input:** capability id string (prefer REQ-06 §3; coarse still accepted if already known).  
**Output:**

| Result | Next step |
|--------|-----------|
| mapped coarse id | `RoleGate.decide(actor, coarseId, resourceScope)` |
| deny-always | deny immediately (AC-C05 / role mutation) |
| unmapped | deny (`unknown_capability` / equivalent) — fail-closed |

No silent “closest guess” outside the seed table below.

## Seed alias map (from REQ §0 + §2; honesty only)

| REQ-06 §3 / policy | Alias / rule |
|--------------------|--------------|
| `profile.self` | → `profile.self` |
| `family.invite_member` | → `family.members_settings` |
| `family.settings` | → `family.members_settings` |
| `family.overview` | unmapped (deny until decided) |
| `pool.view` | → `pool.balance` |
| `pool.payout_out` (any pool→child) | → closest Present: `payout.fixed_edu_daily` (coarse; subject rules elsewhere) |
| `charge.single` / `charge.group` | → closest: `multi_child.debit` / related coarse — **treat as coarse bridge**; refine Unknown if product splits |
| `transfer.child_to_pool` | → closest: `capy.return_to_parent` |
| `academic.record` | → `education.records` |
| `debt.create` / `debt.forgive` / `debt.fine` / `debt.limits` / `debt.repay` / `debt.view` | → `debt` |
| `debt.sanction` | → `sanctions` (and/or `debt` — keep both coarse Present) |
| `advance.*` | unmapped (Absent in RoleGate table per REQ §0) |
| `cashout.create` / `cashout.fulfill` / `cashout.view_*` | → `cashout.request` (coarse) |
| `history.family` / `history.self` | → `family.journal` |
| `bootstrap.pool_and_founder` | **not aliased into RoleGate** — AUTH bootstrap flow (REQ §0) |
| `token.mint` / `token.deploy` | deny-always (see sibling `02`) |

AC-C06: future MCP ACL references §3 ids (or documented successors); alias is the documented successor path into coarse runtime — not chat text.

## Not in this doc

Implementing alias module code · inventing fine RoleGate rows · rewriting REQ §3.
