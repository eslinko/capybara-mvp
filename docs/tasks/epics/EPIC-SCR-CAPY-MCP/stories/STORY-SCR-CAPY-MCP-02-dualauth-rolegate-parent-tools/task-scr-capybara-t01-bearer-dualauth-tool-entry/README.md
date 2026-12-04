## Task workspace — `task-scr-capybara-t01-bearer-dualauth-tool-entry`

- Story: [`../STORY-SCR-CAPY-MCP-02-dualauth-rolegate-parent-tools.md`](../STORY-SCR-CAPY-MCP-02-dualauth-rolegate-parent-tools.md)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done
**Closed:** 2026-11-27T21:53:33Z  
**Wave:** `pkg-000107-20261127-capy-mcp-02-dualauth-rolegate-parent-tools`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MCP-02 · `task-scr-capybara-t01-bearer-dualauth-tool-entry`  
**Scaffolded:** 2026-11-27T21:49:19Z  
---

## Task: implement — Bearer + DualAuth on tool entry

### Цель
`extractBearerToken` → `dualAuthGate` on each privileged MCP tool entry; unauth → deny (AC-M02).

### Code Facts
- DualAuth Soft Present · MCP gated tools **Absent** · MCP-01 Soft Present (`host/mcp/`)

### AC/DoD
- [ ] Unauth tool invocation denied (AC-M02) Soft
- [ ] Soft≠Live · ≠ invent Live Pass

### Где менять
- `capybara/host/mcp/` Soft gate helper (name≠create until P3)

### Out of scope
- Action invoke (MCP-03/04) · invent Live Pass

### Проверка
Soft unauth deny · Soft≠Live
