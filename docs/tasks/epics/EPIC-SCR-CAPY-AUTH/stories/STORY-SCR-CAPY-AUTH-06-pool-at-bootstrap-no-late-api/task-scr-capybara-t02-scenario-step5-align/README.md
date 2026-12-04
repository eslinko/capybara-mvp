## Task workspace — `task-scr-capybara-t02-scenario-step5-align`

- Story: [`../STORY-SCR-CAPY-AUTH-06-pool-at-bootstrap-no-late-api.md`](../STORY-SCR-CAPY-AUTH-06-pool-at-bootstrap-no-late-api.md)
- Prerequisite: t01

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000085-20261125-capy-auth-06-pool-at-bootstrap-no-late-api`  
**Skill declared:** code-documenter  
**Decision Ref:** backlog AUTH-06 · `task-scr-capybara-t02-scenario-step5-align`  
**Scaffolded:** 2026-11-25T14:59:49Z  
**Closed:** 2026-11-25T15:01:37Z  
---

## Task: docs — Scenario Step 5 align

### Цель
Reframe Step 5: confirm/Sign same `CAPY_POOL_ADDRESS` as needed — not `role=pool`.

### Code Facts
- Scenario Step 5 Status = Contract Present (AUTH-06 / B1)
- POOL-AT-BOOTSTRAP §2 Present

### AC/DoD
- [x] AC-G7-02: Scenario Step 5 text aligned to B1

### Где менять
- `FAMILY-ONBOARDING-OPERATOR-SCENARIO.md` Step 5

### Out of scope
- Invent late-pool API · invent role=pool

### Проверка
Step 5 = confirm/optional Sign; no role=pool.
