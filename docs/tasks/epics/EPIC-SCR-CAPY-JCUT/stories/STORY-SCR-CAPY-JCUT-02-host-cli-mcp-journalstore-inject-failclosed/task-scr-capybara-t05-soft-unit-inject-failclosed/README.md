## Task workspace — `task-scr-capybara-t05-soft-unit-inject-failclosed`

- Story: [`../STORY-SCR-CAPY-JCUT-02-host-cli-mcp-journalstore-inject-failclosed.md`](../STORY-SCR-CAPY-JCUT-02-host-cli-mcp-journalstore-inject-failclosed.md)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done Soft
**Closed:** 2026-11-28T09:52:46Z  
**Wave:** `pkg-000114-20261128-capy-jcut-02-host-cli-mcp-journalstore-inject-failclosed`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog JCUT-02 · `task-scr-capybara-t05-soft-unit-inject-failclosed`  
**Scaffolded:** 2026-11-28T09:46:38Z  
---

## Task: implement — Soft unit inject + FailClosed Soft≠Live

### Цель
Soft unit compose/inject + FailClosed Soft≠Live ≠ invent Live Pass / REQ-14 Done Soft.

### Code Facts
- Soft unit harness for JCUT-02 inject/FailClosed **Absent** until P3 Soft
- Soft≠Live · ≠ invent Live Pass / REQ-14 Done

### AC/DoD
- [x] Soft unit compose/inject Soft
- [x] Soft≠Live ≠ invent Live Pass / REQ-14 Done

### Где менять
- `capybara/tests/unit/` Soft

### Out of scope
- Live Pass → JCUT-05
- invent REQ-14 Done

### Проверка
`cd capybara && npm test` green Soft · Soft≠Live
