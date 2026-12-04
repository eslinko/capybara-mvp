## Task workspace — `task-scr-capybara-t05-error-map-401-403-503`

- Story: [`../STORY-SCR-CAPY-MCP-02-dualauth-rolegate-parent-tools.md`](../STORY-SCR-CAPY-MCP-02-dualauth-rolegate-parent-tools.md)

---
**Приоритет:** P1  
**Сложность:** S  
**Статус:** 🟢 Done
**Closed:** 2026-11-27T21:53:33Z  
**Wave:** `pkg-000107-20261127-capy-mcp-02-dualauth-rolegate-parent-tools`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MCP-02 · `task-scr-capybara-t05-error-map-401-403-503`  
**Scaffolded:** 2026-11-27T21:49:19Z  
---

## Task: implement — Error map 401/403/503

### Цель
Align Soft error map with probe `mapProbeError`: `EAUTH_ENV_MISSING`→503 · `EAUTH_DUAL_DENY`→401 · `EROLEGATE_*`→403.

### Code Facts
- `capabilityProbe.mapProbeError` Present

### AC/DoD
- [ ] Soft status map 401/403/503
- [ ] Soft≠Live · ≠ invent Live Pass

### Где менять
- MCP error map Soft (name≠create until P3)

### Out of scope
- invent Live Pass

### Проверка
Soft status map · Soft≠Live
