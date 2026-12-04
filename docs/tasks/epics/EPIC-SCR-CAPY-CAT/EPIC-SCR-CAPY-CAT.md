# EPIC-SCR-CAPY-CAT — Role-scoped capability catalog (alias bind)

> **Профиль:** capability-catalog · **Префикс story:** `STORY-SCR-CAPY-CAT-01..03`  
> **Backlog source:** [EPIC-SCR-CAPY-CAT.md](../../backlog-stories/capybara-capability-catalog/EPIC-SCR-CAPY-CAT.md)  
> **Parent REQ:** [`../../../requirements/06-role-scoped-capability-catalog.md`](../../../requirements/06-role-scoped-capability-catalog.md)  
> **Architecture:** [`../../../architecture/06-role-scoped-capability-catalog/00-overview.md`](../../../architecture/06-role-scoped-capability-catalog/00-overview.md)  
> **Active pkg (CAT wave Done P8 2026-11-20T14:50:06Z · queue exhausted):** `pkg-000063-20261120-capy-cat-03-alias-role-cases`

## Зачем

Bind REQ-06 §3 capability ids to runtime RoleGate via **CatalogAlias** (coarse ROLE-02 set stays SSOT). Deny-always mint/deploy in CAT-02. Modules + unit tests first.

## Stories

| # | Story | Depends | Pipeline | Status |
|---|-------|---------|----------|--------|
| 01 | [CAT-01 — CatalogAlias + seed map](stories/STORY-SCR-CAPY-CAT-01-catalog-alias/STORY-SCR-CAPY-CAT-01-catalog-alias.md) | soft ROLE-02 | pipeline | 🟢 Done (pkg-000061 · P3 2026-11-20T14:20:09Z · P8 2026-11-20T14:22:48Z) |
| 02 | [CAT-02 — Deny-always mint/deploy + alias bind order](stories/STORY-SCR-CAPY-CAT-02-deny-always-bind/STORY-SCR-CAPY-CAT-02-deny-always-bind.md) | CAT-01 | pipeline | 🟢 Done (pkg-000062 · P3 2026-11-20T14:32:57Z · P8 2026-11-20T14:34:27Z) |
| 03 | [CAT-03 — Alias role cases + coexistence](stories/STORY-SCR-CAPY-CAT-03-alias-role-cases/STORY-SCR-CAPY-CAT-03-alias-role-cases.md) | CAT-02 | pipeline | 🟢 Done (pkg-000063 · P3 2026-11-20T14:48:07Z · P8 2026-11-20T14:50:06Z) |

## Epic Goal

- [x] CatalogAlias + seed map (modules + tests)
- [x] Deny-always mint/deploy + bind order
- [x] Alias role cases + coexistence

## Operator locks

Alias layer (not full §3 expand) · seed = REQ §0 + arch-01 · deny-always token.mint/deploy · AC-C02 residual honesty · modules+tests first.

## Out of epic

MCP/Skill · Railway · rewrite REQ §3 · invent family.invite_member RoleGate id · subject Debt/Advance rules.

## Порядок

01 → 02 → 03.
