## Task workspace — `task-scr-capybara-t01-durability-requirement`

- Story: [`../STORY-SCR-CAPY-EDGE-08-membership-invite-survive-redeploy.md`](../STORY-SCR-CAPY-EDGE-08-membership-invite-survive-redeploy.md)
- Prerequisite: INV-04/05 soft · EDGE identity runtime Present

---
**Приоритет:** P0  
**Сложность:** L  
**Статус:** 🟢 Done  
**Closed:** 2026-11-25T15:45:13Z  
**Wave:** `pkg-000090-20261125-capy-edge-08-membership-invite-survive-redeploy`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EDGE-08 · `task-scr-capybara-t01-durability-requirement`  
**Scaffolded:** 2026-11-25T15:42:26Z  
---

## Task: implement — Durability requirement

### Цель
Membership + invite used by host survive redeploy. **Arch:** `03-env-verify-coexistence-residual.md`.

### Code Facts
- MembershipStore + InviteStore = in-memory — durability **Absent** this wave
- Requirement documented · Residual continued · no invent DDL

### AC/DoD
- [x] AC-G8-01/02 documented as **Residual (Absent)** — Present durability not invented
- Requirement + residual path: `MEMBERSHIP-INVITE-REDEPLOY-RESIDUAL.md`

### Где менять
- Manuals / arch residual honesty (store choice OOS)

### Out of scope
- Full journals DDL · invent schema · invent durable store Done

### Проверка
As-is in-memory claimed; durability Present Absent labeled Residual.
