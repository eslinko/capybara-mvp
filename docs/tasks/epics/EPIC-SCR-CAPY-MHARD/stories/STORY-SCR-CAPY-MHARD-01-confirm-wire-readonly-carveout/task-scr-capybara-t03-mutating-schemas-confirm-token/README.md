## Task workspace — `task-scr-capybara-t03-mutating-schemas-confirm-token`

- Story: [`../STORY-SCR-CAPY-MHARD-01-confirm-wire-readonly-carveout.md`](../STORY-SCR-CAPY-MHARD-01-confirm-wire-readonly-carveout.md)

---
**Приоритет:** P0
**Сложность:** M
**Статус:** 🟢 Done
**Closed:** 2026-11-28T10:24:33Z
**Wave:** `pkg-000118-20261128-capy-mhard-01-confirm-wire-readonly-carveout`
**Skill declared:** javascript-pro
**Decision Ref:** backlog MHARD-01 · `task-scr-capybara-t03-mutating-schemas-confirm-token`
**Scaffolded:** 2026-11-28T10:19:33Z
---

## Task: implement — Mutating schemas: optional `confirm_token`/`confirmToken`; read-only omit (Q3 · AC-H02)

### Цель
Mutating schemas: optional `confirm_token`/`confirmToken`; read-only omit (Q3 · AC-H02)

### Code Facts
- debt.summary/show schemas Present · confirm_token field Absent Soft≠Live

### AC/DoD
- [x] mutating schemas declare token; Phase B consume (AC-H02)
- [x] Soft≠Live · ≠ invent Live Pass / REQ-15 Done

### Где менять
- `host/mcp/toolRegistry.js`

### Out of scope
- invent durable mint · MHARD-02/03

### Проверка
schemas Soft≠Live
