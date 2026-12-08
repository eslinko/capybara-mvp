## Task workspace — `task-scr-capybara-t03-preserve-code-through-mcphttp-catch`

- Story: [`../STORY-SCR-CAPY-MHARD-03-money-config-emcp-config-money.md`](../STORY-SCR-CAPY-MHARD-03-money-config-emcp-config-money.md)

---
**Приоритет:** P0
**Сложность:** S
**Статус:** 🟢 Done
**Closed:** 2026-11-29T10:22:38Z
**Wave:** `pkg-000120-20261128-capy-mhard-03-money-config-emcp-config-money`
**Skill declared:** javascript-pro
**Decision Ref:** backlog MHARD-03 · `task-scr-capybara-t03-preserve-code-through-mcphttp-catch`
**Scaffolded:** 2026-11-28T10:40:29Z
---

## Task: implement — Preserve code through mcpHttp catch Soft≠Live (Q6 · AC-H06)

### Цель
mcpHttp catch prefers `err.code` Soft≠Live — money miss ≠ sole opaque `EMCP_INVOKE` (Q6 · AC-H06)

### Code Facts
- catch `err.code` \|\| `EMCP_INVOKE` Present (`mcpHttp.js`) Soft≠Live
- typed money throw → surfaces `EMCP_CONFIG_MONEY` Soft≠Live

### AC/DoD
- [x] money miss surfaces `EMCP_CONFIG_MONEY` (AC-H06)
- [x] Soft≠Live · ≠ invent Live Pass

### Где менять
- `host/mcp/mcpHttp.js`

### Out of scope
- invent Live Pass · invent DualAuth

### Проверка
money miss ≠ sole `EMCP_INVOKE` Soft≠Live · npm **683**
