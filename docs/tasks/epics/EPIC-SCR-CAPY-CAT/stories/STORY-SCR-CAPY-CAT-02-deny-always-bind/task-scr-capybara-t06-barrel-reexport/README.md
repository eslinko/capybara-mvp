## Task workspace — `task-scr-capybara-t06-barrel-reexport`

- Story: [`../STORY-SCR-CAPY-CAT-02-deny-always-bind.md`](../STORY-SCR-CAPY-CAT-02-deny-always-bind.md)
- Prerequisite: CAT-01 CatalogAlias Present

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000062-20261120-capy-cat-02-deny-always-bind`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog CAT-02 · `task-scr-capybara-t06-barrel-reexport`  
**Scaffolded:** 2026-11-20T14:28:33Z  
---

## Task: implement — Barrel re-export

### Цель
- Implemented: CAT-02 P3 2026-11-20T14:32:57Z · npm test 412 · deny-always + alias bind

Export alias helper / deny-always from roleGate/index.js when Present.

Target zone: `packages/core/src/roleGate/`. Tests under `tests/unit/` (name TBD P3).

### Code Facts
- CatalogAlias Present (CAT-01).
- `CATALOG_DENY_ALWAYS` Present seed; RoleGate decide mint/deploy wire Absent as-of scaffold.
- `ROLE_MUTATION_CAPABILITY` Present deny in decide.js.
- `runWithCatalogAliasThenRoleGate`: Absent as-of scaffold.

### AC/DoD
- [x] index.js exports helper / deny-always

### Где менять
- `packages/core/src/roleGate/` (capabilities / decide / catalogAlias* / runWithRoleGate / new helper / index)
- `tests/unit/` (AC-C05 coverage)

### Out of scope
- CAT-03 matrix harness; MCP; ALLOW_BY_ROLE merge; INV/AUTH caller rewrites; Railway.

### Проверка
`cd capybara && npm test`
