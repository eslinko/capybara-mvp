# EPIC-SCR-CAPY-CAT — Role-scoped capability catalog (alias bind)

> **Parent REQ:** [`../../requirements/06-role-scoped-capability-catalog.md`](../../requirements/06-role-scoped-capability-catalog.md)  
> **Architecture:** [`../../architecture/06-role-scoped-capability-catalog/00-overview.md`](../../architecture/06-role-scoped-capability-catalog/00-overview.md)  
> **Package INDEX:** [INDEX.md](INDEX.md)  
> **Roadmap:** [ROADMAP.md](../ROADMAP.md) · Target Phase 0  
> **Materialized:** `2026-11-20T13:19:08Z`

## Goal

Bind REQ-06 §3 capability ids to runtime RoleGate via **CatalogAlias** (coarse ROLE-02 set stays SSOT for allow table). Deny-always `token.mint` / `token.deploy`. Modules + unit tests first. No full §3 expand into `ALLOW_BY_ROLE` in this epic.

## Stories

CAT-01 → CAT-02 → CAT-03 — see package INDEX.

**Technical subtasks:** Present on each STORY (`t01…` tables) — arch-06 bound (alias / deny-always / coexistence); logical target `packages/core/src/roleGate/` (name ≠ create until P1.3/implement).

## Operator decisions (locked)

| Topic | Decision |
|-------|----------|
| Strategy | Alias layer (arch DP1-B) — not full catalog expand |
| Seed map | REQ §0 divergence + arch-01 (unmapped = deny) |
| Forbidden | `token.mint` / `token.deploy` deny-always (AC-C05) |
| AC-C02 residual | Honesty: coarse `debt` / payout child-true → fine child-deny incomplete under alias alone |
| Delivery | Modules + tests first |

## Out of epic

MCP/Skill implement · Railway · rewrite REQ §3 to code ids · subject Debt/Advance rules (REQ-01/02) · invent `family.invite_member` RoleGate id · mandatory rename of INV/AUTH coarse callers.
