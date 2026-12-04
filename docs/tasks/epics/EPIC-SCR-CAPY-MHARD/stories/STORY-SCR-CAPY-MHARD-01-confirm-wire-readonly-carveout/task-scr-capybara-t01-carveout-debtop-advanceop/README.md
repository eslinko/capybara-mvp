## Task workspace — `task-scr-capybara-t01-carveout-debtop-advanceop`

- Story: [`../STORY-SCR-CAPY-MHARD-01-confirm-wire-readonly-carveout.md`](../STORY-SCR-CAPY-MHARD-01-confirm-wire-readonly-carveout.md)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done Soft  
**Closed:** 2026-11-28T10:24:33Z  
**Wave:** `pkg-000118-20261128-capy-mhard-01-confirm-wire-readonly-carveout`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MHARD-01 · `task-scr-capybara-t01-carveout-debtop-advanceop`  
**Scaffolded:** 2026-11-28T10:19:33Z  
---

## Task: implement — Carve-out Soft: narrow `actionNeedsConfirmToken` by `debtOp`/`advanceOp` — `summary`|`show` = no token Soft (Q1 · AC-H03)

### Цель
Carve-out Soft: narrow `actionNeedsConfirmToken` by `debtOp`/`advanceOp` — `summary`|`show` = no token Soft (Q1 · AC-H03)

### Code Facts
- Soft `actionNeedsConfirmToken` blanket Soft Present Soft (`actionInvoker.js`) Soft — all action 6 → true Soft
- Soft debtOp/advanceOp Soft Present Soft on registry Soft Soft≠Live

### AC/DoD
- [x] Soft read-only debt/advance ops without token Soft (AC-H03 Soft)
- [x] Soft≠Live · ≠ invent Live Pass / REQ-15 Done Soft

### Где менять
- `host/mcp/actionInvoker.js` Soft

### Out of scope
- durable store invent Soft · CatalogAlias Soft (MHARD-02) Soft · invent Live Pass Soft

### Проверка
Soft read-only no token Soft≠Live Soft
