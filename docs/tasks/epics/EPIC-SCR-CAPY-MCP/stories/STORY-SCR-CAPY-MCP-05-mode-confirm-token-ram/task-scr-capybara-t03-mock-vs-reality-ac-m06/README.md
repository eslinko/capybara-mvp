## Task workspace — `task-scr-capybara-t03-mock-vs-reality-ac-m06`

- Story: [`../STORY-SCR-CAPY-MCP-05-mode-confirm-token-ram.md`](../STORY-SCR-CAPY-MCP-05-mode-confirm-token-ram.md)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done Soft  
**Wave:** `pkg-000110-20261127-capy-mcp-05-mode-confirm-token-ram`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MCP-05 · `task-scr-capybara-t03-mock-vs-reality-ac-m06`  
**Scaffolded:** 2026-11-27T22:12:40Z  
---

## Task: implement — Mock vs reality AC-M06

### Цель
`CAPY_MODE=mock`: no live funds Soft (AC-M06). `gfl_reality`: two-phase mandatory for money/settle/forgive/repay-class Soft. Action 4/7 mock skips may remain token-skip Soft when CLI already skips.

### Code Facts
- `CAPY_MODE` Soft Present · `CapyToken.transfer` mock Soft Present · AC-M06 Soft harness Absent for MCP confirm

### AC/DoD
- [x] Soft mock no live funds (AC-M06)
- [x] Soft reality money-class requires confirm_token
- [x] Soft≠Live · ≠ invent Live Pass / Phase 4 Done

### Где менять
- Soft unit + invoker mode branch Soft (name≠create until P3)

### Out of scope
- invent Live Pass · invent Phase 4 Done

### Проверка
AC-M06 Soft · Soft≠Live
