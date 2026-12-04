## Task workspace — `task-scr-capybara-t05-no-durable-invent`

- Story: [`../STORY-SCR-CAPY-MCP-05-mode-confirm-token-ram.md`](../STORY-SCR-CAPY-MCP-05-mode-confirm-token-ram.md)

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done Soft  
**Wave:** `pkg-000110-20261127-capy-mcp-05-mode-confirm-token-ram`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MCP-05 · `task-scr-capybara-t05-no-durable-invent`  
**Scaffolded:** 2026-11-27T22:12:40Z  
---

## Task: implement — No durable invent

### Цель
Explicit Soft lock: RAM-only token store · **no** Redis/DB invent · wipe-on-redeploy OK Soft≠Live.

### Code Facts
- OP lock RAM TTL 300s · invent-risk C12 · durable store Absent (must stay Absent)

### AC/DoD
- [x] Soft assert RAM-only / no durable invent Present
- [x] Soft≠Live · ≠ invent Phase 4 Done / Redis/DB

### Где менять
- Soft unit / comment lock Soft (name≠create until P3)

### Out of scope
- invent Redis/DB · invent durable confirm schema

### Проверка
Soft no-durable assert Soft · Soft≠Live
