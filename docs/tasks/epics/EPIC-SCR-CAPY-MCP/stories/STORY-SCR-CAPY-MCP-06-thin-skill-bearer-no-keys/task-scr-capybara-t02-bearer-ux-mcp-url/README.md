## Task workspace — `task-scr-capybara-t02-bearer-ux-mcp-url`

- Story: [`../STORY-SCR-CAPY-MCP-06-thin-skill-bearer-no-keys.md`](../STORY-SCR-CAPY-MCP-06-thin-skill-bearer-no-keys.md)

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done Soft  
**Wave:** `pkg-000111-20261127-capy-mcp-06-thin-skill-bearer-no-keys`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MCP-06 · `task-scr-capybara-t02-bearer-ux-mcp-url`  
**Scaffolded:** 2026-11-27T22:20:51Z  
---

## Task: implement — Bearer UX + `/mcp` URL

### Цель
Document Soft operator flow: out-of-band `/auth` (challenge|verify) → Bearer → Skill secret / MCP `Authorization: Bearer` · MCP URL path `/mcp` (MCP-01 lock).

### Code Facts
- Auth Bearer Soft Present `host/authHttp.js` · DualAuth Soft Present (MCP-02)
- Soft≠Live · privilege none in Skill (AC-M08)

### AC/DoD
- [x] Soft Bearer UX + `/mcp` URL documented in pack
- [x] Soft≠Live · ≠ invent long-lived OAuth beyond Bearer

### Где менять
- `capybara/docs/manuals/mcp-thin-skill/` (name≠create until P3)

### Out of scope
- Invent OAuth · custody of keys in ChatGPT · Phase 4 Done invent

### Проверка
Soft pack review Soft · Soft≠Live
