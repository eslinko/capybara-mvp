## Task workspace — `task-scr-capybara-t01-confirm-token-store-ram-ttl`

- Story: [`../STORY-SCR-CAPY-MCP-05-mode-confirm-token-ram.md`](../STORY-SCR-CAPY-MCP-05-mode-confirm-token-ram.md)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done Soft  
**Wave:** `pkg-000110-20261127-capy-mcp-05-mode-confirm-token-ram`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MCP-05 · `task-scr-capybara-t01-confirm-token-store-ram-ttl`  
**Scaffolded:** 2026-11-27T22:12:40Z  
---

## Task: implement — ConfirmTokenStore RAM TTL 300s

### Цель
`host/mcp/confirmTokenStore.js` — in-memory Map `token → { toolId, previewHash, actorMembershipId, expiresAtMs }` · default TTL **300_000 ms** · consume-on-success (one-shot).

### Code Facts
- Soft Present `host/mcp/confirmTokenStore.js` · Arch `02-tools-router-wrap-and-confirm.md` · invent-risk C12
- Soft≠Live · ≠ invent Redis/DB

### AC/DoD
- [x] Soft ConfirmTokenStore RAM TTL 300s Present
- [x] Soft≠Live · ≠ invent Phase 4 Done / durable store

### Где менять
- `capybara/host/mcp/confirmTokenStore.js` (name≠create until P3)

### Out of scope
- Durable Redis/DB invent · product Live Pass · Phase 4 Done invent

### Проверка
Soft unit expire + one-shot Soft · Soft≠Live
