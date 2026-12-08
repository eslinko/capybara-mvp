## Task workspace — `task-scr-capybara-t04-preview-u2-trim`

- Story: [`../STORY-SCR-CAPY-MHARD-01-confirm-wire-readonly-carveout.md`](../STORY-SCR-CAPY-MHARD-01-confirm-wire-readonly-carveout.md)

---
**Приоритет:** P0
**Сложность:** M
**Статус:** 🟢 Done
**Closed:** 2026-11-28T10:24:33Z
**Wave:** `pkg-000118-20261128-capy-mhard-01-confirm-wire-readonly-carveout`
**Skill declared:** javascript-pro
**Decision Ref:** backlog MHARD-01 · `task-scr-capybara-t04-preview-u2-trim`
**Scaffolded:** 2026-11-28T10:19:33Z
---

## Task: implement — Preview U2 trim: `{ toolId, action, previewHash, argsLite }` — no full `isolatedEnv` (U2 · AC-H01)

### Цель
Preview U2 trim: `{ toolId, action, previewHash, argsLite }` — no full `isolatedEnv` (U2 · AC-H01)

### Code Facts
- preview includes `isolatedEnv` Present (`actionInvoker.js`) Soft≠Live

### AC/DoD
- [x] preview U2 shape (AC-H01)
- [x] Soft≠Live · ≠ invent Live Pass / REQ-15 Done

### Где менять
- `host/mcp/actionInvoker.js`

### Out of scope
- full secret dump · invent Live Pass

### Проверка
preview lite Soft≠Live
