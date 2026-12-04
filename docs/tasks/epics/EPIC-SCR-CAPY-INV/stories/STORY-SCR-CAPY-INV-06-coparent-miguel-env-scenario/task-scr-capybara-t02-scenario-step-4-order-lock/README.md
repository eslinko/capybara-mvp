## Task workspace — `task-scr-capybara-t02-scenario-step-4-order-lock`

- Story: [`../STORY-SCR-CAPY-INV-06-coparent-miguel-env-scenario.md`](../STORY-SCR-CAPY-INV-06-coparent-miguel-env-scenario.md)
- Prerequisite: INV-04 · INV-05 · soft children invites Done in scenario order

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Closed:** 2026-11-25T15:39:12Z  
**Wave:** `pkg-000089-20261125-capy-inv-06-coparent-miguel-env-scenario`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog INV-06 · `task-scr-capybara-t02-scenario-step-4-order-lock`  
**Scaffolded:** 2026-11-25T15:35:43Z  
---

## Task: implement — Scenario Step 4 order lock

### Цель
Miguel after Tristan/Bastian; invite `role=parent`. **Consume:** scenario · **AC-M04**.

### Code Facts
- Scenario Step 4 **Present G6** — `docs/manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md`
- Host `POST /auth/invite` accepts `role=parent` (INV-04) · verify accept (INV-05)

### AC/DoD
- [x] AC-G6-01: Operator can invite Miguel as `role=parent` after kids (scenario Step 4)

### Где менять
- `docs/manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md` Step 4
- Consume INV-04/05 path — no fork

### Out of scope
- New invite role · opaque token · reimplement INV-04/05 · invent live MetaMask Pass

### Проверка
Scenario Step 4: Miguel after kids · invite `role=parent` · Present G6 · live Residual honesty.
