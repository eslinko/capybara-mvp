## Task workspace — `task-scr-capybara-t08-unit-ac-c01-ac-c06`

- Story: [`../STORY-SCR-CAPY-CAT-01-catalog-alias.md`](../STORY-SCR-CAPY-CAT-01-catalog-alias.md)
- Prerequisite: soft ROLE-02 Done · CatalogAlias Absent

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000061-20261120-capy-cat-01-catalog-alias`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog CAT-01 · `task-scr-capybara-t08-unit-ac-c01-ac-c06`  
**Scaffolded:** 2026-11-20T14:16:56Z  
---

## Task: tests — Unit AC-C01 / AC-C06

### Цель
- Implemented: CAT-01 P3 2026-11-20T14:20:09Z · npm test 405 · catalogAlias + seed

Representative map assertions; export/document seed as AC-C06 successor path.

Target zone: `packages/core/src/roleGate/` CatalogAlias + seed map. Tests under `tests/unit/` (name TBD P3).

### Code Facts
- CatalogAlias: **Absent** as-of scaffold.
- Present: `capabilities.js` (12 coarse ids), `decide.js` unknown→deny.

### AC/DoD
- [x] unit covers seed map + unmapped + passthrough
- [x] seed exported/documented as AC-C06 successor

### Где менять
- `packages/core/src/roleGate/` (new CatalogAlias / seed map modules)
- export via `roleGate/index.js` as needed

### Out of scope
- Deny-always mint/deploy (CAT-02); parent/child matrix (CAT-03); full §3 ALLOW_BY_ROLE expand; invent family.invite_member RoleGate id; MCP/Skill; Railway.

### Проверка
`cd capybara && npm test`
