## Task workspace — `task-scr-capybara-t02-typed-emcp-config-money-throw`

- Story: [`../STORY-SCR-CAPY-MHARD-03-money-config-emcp-config-money.md`](../STORY-SCR-CAPY-MHARD-03-money-config-emcp-config-money.md)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done Soft  
**Closed:** 2026-11-29T10:22:38Z  
**Wave:** `pkg-000120-20261128-capy-mhard-03-money-config-emcp-config-money`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MHARD-03 · `task-scr-capybara-t02-typed-emcp-config-money-throw`  
**Scaffolded:** 2026-11-28T10:40:29Z  
---

## Task: implement — Typed Soft `EMCP_CONFIG_MONEY` Soft throw Soft Soft≠Live Soft (U1 · AC-H06)

### Цель
Typed Soft `EMCP_CONFIG_MONEY` Soft before Soft side Soft effects Soft Soft≠Live Soft (U1 · AC-H06)

### Code Facts
- Soft `loadAndValidateConfig` Soft throws Soft `code: EMCP_CONFIG_MONEY` Soft Soft on Soft money Soft miss Soft Soft≠Live Soft
- Soft hint Soft = Soft missing Soft **class** Soft Soft Soft≠Live Soft

### AC/DoD
- [x] Soft money Soft miss Soft → Soft `code: 'EMCP_CONFIG_MONEY'` Soft Soft (AC-H06 Soft)
- [x] Soft hint Soft var Soft **class** Soft Soft · Soft not Soft secrets Soft Soft≠Live Soft
- [x] Soft≠Live · ≠ invent Soft DualAuth Soft Soft · ≠ invent Live Pass Soft

### Где менять
- `packages/core/src/config/build.js` Soft Soft · Soft `host/mcp/actionInvoker.js` Soft Soft

### Out of scope
- invent Soft DualAuth Soft Soft · invent Soft durable Soft Bearer Soft Soft · invent Live Pass Soft

### Проверка
Soft `EMCP_CONFIG_MONEY` Soft Soft≠Live Soft · npm Soft **683** Soft
