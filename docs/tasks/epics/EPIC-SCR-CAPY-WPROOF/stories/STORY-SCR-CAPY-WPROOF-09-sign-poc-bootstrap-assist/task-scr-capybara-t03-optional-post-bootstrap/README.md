## Task workspace — `task-scr-capybara-t03-optional-post-bootstrap`

- Story: [`../STORY-SCR-CAPY-WPROOF-09-sign-poc-bootstrap-assist.md`](../STORY-SCR-CAPY-WPROOF-09-sign-poc-bootstrap-assist.md)
- Prerequisite: soft t01 body · AUTH-04 `POST /auth/bootstrap` Present

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Closed:** 2026-11-26T10:47:41Z  
**Wave:** `pkg-000093-20261126-capy-wproof-09-sign-poc-bootstrap-assist`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog WPROOF-09 · `task-scr-capybara-t03-optional-post-bootstrap`  
**Scaffolded:** 2026-11-26T10:44:52Z  
---

## Task: implement — Optional POST bootstrap

### Цель
Optional POST `/auth/bootstrap` from Sign page · show `familyId` / `bootstrapped` / error. **AC-P06**.

### Code Facts
- `POST /auth/bootstrap` Present (`host/authHttp.js` · AUTH-04)
- Sign page bootstrap assist **Absent**

### AC/DoD
- [x] AC-P06: Optional POST bootstrap from page → `familyId` / error on screen

### Где менять
- `fetch` from Sign page · render result panel in `host/signHttp.js`

### Out of scope
- Invent second bootstrap path · change bootstrap body contract invent · INV-07

### Проверка
Screen shows `familyId`/`bootstrapped` or error.
