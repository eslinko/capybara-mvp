## Task workspace — `task-scr-capybara-t03-ignore-client-claimed-role`

- Story: [`../STORY-SCR-CAPY-MCP-02-dualauth-rolegate-parent-tools.md`](../STORY-SCR-CAPY-MCP-02-dualauth-rolegate-parent-tools.md)

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done
**Closed:** 2026-11-27T21:53:33Z  
**Wave:** `pkg-000107-20261127-capy-mcp-02-dualauth-rolegate-parent-tools`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MCP-02 · `task-scr-capybara-t03-ignore-client-claimed-role`  
**Scaffolded:** 2026-11-27T21:49:19Z  
---

## Task: implement — Ignore clientClaimedRole

### Цель
`void` any `clientClaimedRole` / body.role — never trust Skill/chat text (AC-M08).

### Code Facts
- Probe voids clientClaimedRole Soft Present

### AC/DoD
- [ ] Negative: client/chat privilege claim does not grant Soft
- [ ] Soft≠Live · ≠ invent REQ-08 Accept

### Где менять
- MCP tool entry Soft (name≠create until P3)

### Out of scope
- invent REQ-08 Accept · invent Live Pass

### Проверка
Soft AC-M08 · Soft≠Live
