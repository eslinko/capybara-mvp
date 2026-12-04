## Task workspace — `task-scr-capybara-t02-alias-deny-always-kind`

- Story: [`../STORY-SCR-CAPY-CAT-02-deny-always-bind.md`](../STORY-SCR-CAPY-CAT-02-deny-always-bind.md)
- Prerequisite: CAT-01 CatalogAlias Present

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000062-20261120-capy-cat-02-deny-always-bind`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog CAT-02 · `task-scr-capybara-t02-alias-deny-always-kind`  
**Scaffolded:** 2026-11-20T14:28:33Z  
---

## Task: implement — Alias deny-always kind

### Цель
- Implemented: CAT-02 P3 2026-11-20T14:32:57Z · npm test 412 · deny-always + alias bind

CatalogAlias returns deny-always for mint/deploy **before** coarse `isKnownCapability` (seed Set Present).

Target zone: `packages/core/src/roleGate/`. Tests under `tests/unit/` (name TBD P3).

### Code Facts
- CatalogAlias Present (CAT-01).
- `CATALOG_DENY_ALWAYS` Present seed; RoleGate decide mint/deploy wire Absent as-of scaffold.
- `ROLE_MUTATION_CAPABILITY` Present deny in decide.js.
- `runWithCatalogAliasThenRoleGate`: Absent as-of scaffold.

### AC/DoD
- [x] deny-always kind before known check
- [x] seed CATALOG_DENY_ALWAYS remains SSOT for ids

### Где менять
- `packages/core/src/roleGate/` (capabilities / decide / catalogAlias* / runWithRoleGate / new helper / index)
- `tests/unit/` (AC-C05 coverage)

### Out of scope
- CAT-03 matrix harness; MCP; ALLOW_BY_ROLE merge; INV/AUTH caller rewrites; Railway.

### Проверка
`cd capybara && npm test`
