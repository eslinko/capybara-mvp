## Task workspace — `task-scr-capybara-t01-start-js-header-honesty`

- Story: [`../STORY-SCR-CAPY-EDGE-13-host-ram-store-honesty-cleanup.md`](../STORY-SCR-CAPY-EDGE-13-host-ram-store-honesty-cleanup.md)
- Prerequisite: soft PGDUR-02

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done
**Closed:** 2026-11-27T20:26:10Z  
**Wave:** `pkg-000105-20261127-capy-edge-13-host-ram-store-honesty-cleanup`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EDGE-13 · `task-scr-capybara-t01-start-js-header-honesty`  
**Scaffolded:** 2026-11-27T20:22:39Z  
---

## Task: implement — start.js header honesty

### Цель
Align `host/start.js` header with Soft PGDUR-02 compose (Postgres Soft / FailClosed / Live Residual) — no Membership/Invite in-memory residual as live SoT claim.

### Code Facts
- Header mentions PGDUR-06 `store_kind` Soft≠Live; must explicitly match Postgres Soft / FailClosed / Live Residual compose honesty
- Production compose Postgres|FailClosed Present Soft≠Live

### AC/DoD
- [x] AC-E13-01: `start.js` comment matches compose (Postgres Soft / FailClosed / Live Residual)
- [ ] Soft≠Live · ≠ invent Live Pass

### Где менять
- `capybara/host/start.js` header comments

### Out of scope
- Invent Live Pass · tip flip EDGE-08

### Проверка
Comment matches compose · Soft≠Live · AC-E13-01
