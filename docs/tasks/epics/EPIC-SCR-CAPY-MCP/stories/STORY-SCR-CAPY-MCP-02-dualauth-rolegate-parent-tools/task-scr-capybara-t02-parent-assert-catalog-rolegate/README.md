## Task workspace — `task-scr-capybara-t02-parent-assert-catalog-rolegate`

- Story: [`../STORY-SCR-CAPY-MCP-02-dualauth-rolegate-parent-tools.md`](../STORY-SCR-CAPY-MCP-02-dualauth-rolegate-parent-tools.md)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done
**Closed:** 2026-11-27T21:53:33Z  
**Wave:** `pkg-000107-20261127-capy-mcp-02-dualauth-rolegate-parent-tools`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MCP-02 · `task-scr-capybara-t02-parent-assert-catalog-rolegate`  
**Scaffolded:** 2026-11-27T21:49:19Z  
---

## Task: implement — Parent assert + CatalogAlias→RoleGate

### Цель
`allowed.membership.role === 'parent'`; map tool_id→capability; then `runWithCatalogAliasThenRoleGate` (AC-M03).

### Code Facts
- Probe etalon Present · catalogAliasSeed Soft Present (`debt.*`/`advance.*`)
- Arch: `01-components-mcp-transport-and-trust.md`

### AC/DoD
- [ ] Gate order DualAuth → CatalogAlias → RoleGate; parent required Soft
- [ ] Soft≠Live · ≠ invent Live Pass / REQ-08 Accept

### Где менять
- `capybara/host/mcp/` + capability map Soft (name≠create until P3)

### Out of scope
- Fine AC-C02 child matrix Done · tool body MCP-03/04

### Проверка
Soft parent path · Soft≠Live
