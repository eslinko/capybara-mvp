## Task workspace — `task-scr-capybara-t02-typed-emcp-config-money-throw`

- Story: [`../STORY-SCR-CAPY-MHARD-03-money-config-emcp-config-money.md`](../STORY-SCR-CAPY-MHARD-03-money-config-emcp-config-money.md)

---
**Приоритет:** P0
**Сложность:** M
**Статус:** 🟢 Done
**Closed:** 2026-11-29T10:22:38Z
**Wave:** `pkg-000120-20261128-capy-mhard-03-money-config-emcp-config-money`
**Skill declared:** javascript-pro
**Decision Ref:** backlog MHARD-03 · `task-scr-capybara-t02-typed-emcp-config-money-throw`
**Scaffolded:** 2026-11-28T10:40:29Z
---

## Task: implement — Typed `EMCP_CONFIG_MONEY` throw Soft≠Live (U1 · AC-H06)

### Цель
Typed `EMCP_CONFIG_MONEY` before side effects Soft≠Live (U1 · AC-H06)

### Code Facts
- `loadAndValidateConfig` throws `code: EMCP_CONFIG_MONEY` on money miss Soft≠Live
- hint = missing **class** Soft≠Live

### AC/DoD
- [x] money miss → `code: 'EMCP_CONFIG_MONEY'` (AC-H06)
- [x] hint var **class** · not secrets Soft≠Live
- [x] Soft≠Live · ≠ invent DualAuth · ≠ invent Live Pass

### Где менять
- `packages/core/src/config/build.js` · `host/mcp/actionInvoker.js`

### Out of scope
- invent DualAuth · invent durable Bearer · invent Live Pass

### Проверка
`EMCP_CONFIG_MONEY` Soft≠Live · npm **683**
