## Task workspace — `task-scr-capybara-t05-smoke-zero-matic`

- Story: [`../STORY-SCR-CAPY-MINT-06-matrix-terminal-impl.md`](../STORY-SCR-CAPY-MINT-06-matrix-terminal-impl.md)
- Prerequisite: t01–t04

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000017-20261012-capy-mint-06-impl`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MINT-06 · t05 · TECH §6 · MINT-05 brief AC  
**Scaffolded:** 2026-10-12T11:08:40Z  
**Closed:** 2026-10-12T11:16:13Z  
---

## Task: Smoke AC — zero MATIC / RPC fail ≠ пустота

### Цель
Operator scenario из brief.

### Code Facts
- TECH §6 rows: no MATIC / insufficient funds; bad RPC; bad PK; execution reverted; success.
- MINT-05 brief AC: zero MATIC or RPC fail → operator sees the reason in the terminal and a short status.
- Mint UI is not in the mocha suite (`cd capybara && npm test` is the regression check at the story gate).

### AC/DoD
- [x] Checklist: terminal has err; status visible; button re-enabled after finally
- [x] Note в gate / acceptance: дата smoke

### Где менять
- manual

### Out of scope
- автотесты браузера

### Проверка
Screenshot optional.
