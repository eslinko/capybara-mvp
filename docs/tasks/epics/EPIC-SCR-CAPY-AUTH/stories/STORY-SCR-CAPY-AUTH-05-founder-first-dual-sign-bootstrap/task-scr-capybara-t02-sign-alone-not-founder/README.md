## Task workspace — `task-scr-capybara-t02-sign-alone-not-founder`

- Story: [`../STORY-SCR-CAPY-AUTH-05-founder-first-dual-sign-bootstrap.md`](../STORY-SCR-CAPY-AUTH-05-founder-first-dual-sign-bootstrap.md)
- Prerequisite: t01 path Present

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000084-20261125-capy-auth-05-founder-first-dual-sign-bootstrap`  
**Skill declared:** code-documenter  
**Decision Ref:** backlog AUTH-05 · `task-scr-capybara-t02-sign-alone-not-founder`  
**Scaffolded:** 2026-11-25T14:53:20Z  
**Closed:** 2026-11-25T14:56:09Z  
---

## Task: docs — Sign-alone ≠ founder lock

### Цель
Explicit: verify Auth user alone does not create founder membership.

### Code Facts
- Lock Present — `FOUNDER-FIRST-DUAL-SIGN-BOOTSTRAP.md` §3 · scenario Step 1 · IDENTITY §3.2

### AC/DoD
- [x] AC-G2-01: REQ/scenario lock: Sign alone ≠ founder; bootstrap required for founder membership

### Где менять
- `FOUNDER-FIRST-DUAL-SIGN-BOOTSTRAP.md` §3 · scenario Step 1 · IDENTITY

### Out of scope
- Invent founder-only membership API

### Проверка
Explicit Sign/verify ≠ founder Present.
