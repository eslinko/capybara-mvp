## Task workspace — `task-scr-capybara-t07-non-aliased-unmapped`

- Story: [`../STORY-SCR-CAPY-CAT-01-catalog-alias.md`](../STORY-SCR-CAPY-CAT-01-catalog-alias.md)
- Prerequisite: soft ROLE-02 Done · CatalogAlias Absent

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000061-20261120-capy-cat-01-catalog-alias`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog CAT-01 · `task-scr-capybara-t07-non-aliased-unmapped`  
**Scaffolded:** 2026-11-20T14:16:56Z  
---

## Task: implement — Non-aliased + unmapped

### Цель
- Implemented: CAT-01 P3 2026-11-20T14:20:09Z · npm test 405 · catalogAlias + seed

bootstrap.pool_and_founder not aliased; family.overview / advance.* unmapped deny.

Target zone: `packages/core/src/roleGate/` CatalogAlias + seed map. Tests under `tests/unit/` (name TBD P3).

### Code Facts
- CatalogAlias: **Absent** as-of scaffold.
- Present: `capabilities.js` (12 coarse ids), `decide.js` unknown→deny.

### AC/DoD
- [x] bootstrap.pool_and_founder not mapped into RoleGate
- [x] family.overview and advance.* → unmapped

### Где менять
- `packages/core/src/roleGate/` (new CatalogAlias / seed map modules)
- export via `roleGate/index.js` as needed

### Out of scope
- Deny-always mint/deploy (CAT-02); parent/child matrix (CAT-03); full §3 ALLOW_BY_ROLE expand; invent family.invite_member RoleGate id; MCP/Skill; Railway.

### Проверка
`cd capybara && npm test`
