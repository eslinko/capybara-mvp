## Task workspace — `task-scr-capybara-t02-harness-invite-child-coparent`

- Story: [`../STORY-SCR-CAPY-INV-07-api-test-family-cast-completion.md`](../STORY-SCR-CAPY-INV-07-api-test-family-cast-completion.md)
- Prerequisite: INV-04 Present · t01 soft

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Closed:** 2026-11-26T10:55:24Z  
**Wave:** `pkg-000094-20261126-capy-inv-07-api-test-family-cast-completion`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog INV-07 · `task-scr-capybara-t02-harness-invite-child-coparent`  
**Scaffolded:** 2026-11-26T10:51:18Z  
---

## Task: implement — Harness invite child/co-parent

### Цель
Host/unit harness: createInvite for child/co-parent with Bearer parent after bootstrap fixture. INV-04 Present · arch-05/01.

### Code Facts
- `POST /auth/invite` Present (INV-04)
- Bootstrap fixture / test doubles for Bearer + `familyId` allowed

### AC/DoD
- [x] AC-P07 (harness creates invites for cast roles)
- [x] Uses Present INV-04 contracts (no parallel invite invent)

### Где менять
- `capybara/tests/unit/*` host harness + bootstrap fixture

### Out of scope
- Parallel invite invent · new product routes · invent live MetaMask Pass

### Проверка
Harness creates invites for child + Miguel (co-parent) roles.

### Evidence
- `tests/unit/inv07-family-cast-completion.test.js` — Tristan+Bastian `child` + Miguel `parent` via Present `/auth/invite`
