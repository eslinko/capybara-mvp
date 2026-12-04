## Task workspace — `task-scr-capybara-t02-op-params-env-map`

- Story: [`../STORY-SCR-CAPY-MCP-04-debt-advance-tools-journals.md`](../STORY-SCR-CAPY-MCP-04-debt-advance-tools-journals.md)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000109-20261127-capy-mcp-04-debt-advance-tools-journals`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MCP-04 · `task-scr-capybara-t02-op-params-env-map`  
**Scaffolded:** 2026-11-27T22:02:33Z  
---

## Task: implement — Op + params env map

### Цель
Map tool args → isolated env: `CAPYBARA_DEBT_OP` / `CAPYBARA_ADVANCE_OP` + `CAPYBARA_DEBT_*` / `CAPYBARA_ADVANCE_*` / `CAPYBARA_WALLET`; invoke via MCP-03 `actionInvoker` (`DebtLedgerAction` / `AdvanceLedgerAction` + confirm hooks). **No** bare `router.route` · **no** process.env mutate.

### Code Facts
- DebtLedgerAction / AdvanceLedgerAction read `options.env` Soft Present · MCP-03 `actionInvoker` Soft Present

### AC/DoD
- [x] Soft op+params isolated env map Present
- [x] Soft≠Live · ≠ invent fields beyond manual/REQ

### Где менять
- `toolRegistry` map + `actionInvoker` cases 6/7 Soft (name≠create until P3)

### Out of scope
- Confirm body MCP-05 · invent money fields · invent Live Pass

### Проверка
Soft env map · Soft≠Live
