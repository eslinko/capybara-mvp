## Task workspace — `task-scr-capybara-t04-arg-capybara-env-map`

- Story: [`../STORY-SCR-CAPY-MCP-03-tools-0-4-router-wrap.md`](../STORY-SCR-CAPY-MCP-03-tools-0-4-router-wrap.md)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done
**Closed:** 2026-11-27T22:00:13Z  
**Wave:** `pkg-000108-20261127-capy-mcp-03-tools-0-4-router-wrap`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MCP-03 · `task-scr-capybara-t04-arg-capybara-env-map`  
**Scaffolded:** 2026-11-27T21:56:23Z  
---

## Task: implement — Arg→CAPYBARA_* map

### Цель
Minimal JSON Schema / arg map from USER-MANUAL for actions 0–4 → `CAPYBARA_*` names; do not invent alternate money fields beyond manual/REQ.

### Code Facts
- USER-MANUAL Present · map: `family.check`→0 · `capy.sweep`→1 · `payout.daily`→2 · `pool.charge`→3 · `activity.validate_payout`→4

### AC/DoD
- [x] Soft arg→env map Present (AC-M01 partial)
- [x] Soft≠Live · ≠ invent fields beyond manual/REQ

### Где менять
- toolRegistry schemas Soft (name≠create until P3)

### Out of scope
- invent money fields · debt/advance MCP-04

### Проверка
Soft schema Soft≠Live
