## Task workspace — `task-scr-capybara-t01-register-debt-advance-tools`

- Story: [`../STORY-SCR-CAPY-MCP-04-debt-advance-tools-journals.md`](../STORY-SCR-CAPY-MCP-04-debt-advance-tools-journals.md)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000109-20261127-capy-mcp-04-debt-advance-tools-journals`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MCP-04 · `task-scr-capybara-t01-register-debt-advance-tools`  
**Scaffolded:** 2026-11-27T22:02:33Z  
---

## Task: implement — Register debt.* / advance.*

### Цель
Extend `host/mcp/toolRegistry.js` with every REQ §3.3–3.4 `debt.*` / `advance.*` tool_id → action **6** or **7** + capability.

### Code Facts
- MCP-03 `toolRegistry.js` Soft Present (0–4 only) · debt/advance MCP tools **Absent**
- Arch: `02-tools-router-wrap-and-confirm.md`

### AC/DoD
- [x] Soft registry debt/advance Present (AC-M01 rest)
- [x] Soft≠Live · ≠ invent Phase 4 Done

### Где менять
- `capybara/host/mcp/toolRegistry.js` (extend Soft · name≠create until P3)

### Out of scope
- Child repay grants · invent Live Pass · invent REQ-12 Accept

### Проверка
Soft registry · Soft≠Live
