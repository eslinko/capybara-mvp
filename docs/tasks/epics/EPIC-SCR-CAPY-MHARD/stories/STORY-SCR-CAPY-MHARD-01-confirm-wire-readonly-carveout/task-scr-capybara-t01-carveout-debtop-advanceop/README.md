## Task workspace — `task-scr-capybara-t01-carveout-debtop-advanceop`

- Story: [`../STORY-SCR-CAPY-MHARD-01-confirm-wire-readonly-carveout.md`](../STORY-SCR-CAPY-MHARD-01-confirm-wire-readonly-carveout.md)

---
**Приоритет:** P0
**Сложность:** M
**Статус:** 🟢 Done
**Closed:** 2026-11-28T10:24:33Z
**Wave:** `pkg-000118-20261128-capy-mhard-01-confirm-wire-readonly-carveout`
**Skill declared:** javascript-pro
**Decision Ref:** backlog MHARD-01 · `task-scr-capybara-t01-carveout-debtop-advanceop`
**Scaffolded:** 2026-11-28T10:19:33Z
---

## Task: implement — Carve-out: narrow `actionNeedsConfirmToken` by `debtOp`/`advanceOp` — `summary`|`show` = no token (Q1 · AC-H03)

### Цель
Carve-out: narrow `actionNeedsConfirmToken` by `debtOp`/`advanceOp` — `summary`|`show` = no token (Q1 · AC-H03)

### Code Facts
- `actionNeedsConfirmToken` blanket Present (`actionInvoker.js`) — all action 6 → true
- debtOp/advanceOp Present on registry Soft≠Live

### AC/DoD
- [x] read-only debt/advance ops without token (AC-H03)
- [x] Soft≠Live · ≠ invent Live Pass / REQ-15 Done

### Где менять
- `host/mcp/actionInvoker.js`

### Out of scope
- durable store invent · CatalogAlias (MHARD-02) · invent Live Pass

### Проверка
read-only no token Soft≠Live
