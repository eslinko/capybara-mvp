## Task workspace — `task-scr-capybara-t03-keys-never-checklist`

- Story: [`../STORY-SCR-CAPY-MCP-06-thin-skill-bearer-no-keys.md`](../STORY-SCR-CAPY-MCP-06-thin-skill-bearer-no-keys.md)

---
**Приоритет:** P0
**Сложность:** S
**Статус:** 🟢 Done
**Wave:** `pkg-000111-20261127-capy-mcp-06-thin-skill-bearer-no-keys`
**Skill declared:** javascript-pro
**Decision Ref:** backlog MCP-06 · `task-scr-capybara-t03-keys-never-checklist`
**Scaffolded:** 2026-11-27T22:20:51Z
---

## Task: implement — Keys-never checklist (AC-M07)

### Цель
Pack/review assert: pack text contains **no** `PARENT_PRIVATE_KEY` / child keys / deployer keys; chat cannot grant role (AC-M08 stated).

### Code Facts
- Money keys server `.env` only (REQ-07) Present
- Soft≠Live · AC-M07 / AC-M08

### AC/DoD
- [x] keys-never checklist / review assert Present
- [x] Soft≠Live · ≠ invent keys in client payloads

### Где менять
- `capybara/docs/manuals/mcp-thin-skill/` (+ review assert) (name≠create until P3)

### Out of scope
- Embedding keys · invent Live Pass · Phase 4 Done invent

### Проверка
pack content review · Soft≠Live
