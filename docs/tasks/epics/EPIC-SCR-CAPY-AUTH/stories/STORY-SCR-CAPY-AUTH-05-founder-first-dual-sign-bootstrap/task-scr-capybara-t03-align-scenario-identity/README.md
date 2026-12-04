## Task workspace — `task-scr-capybara-t03-align-scenario-identity`

- Story: [`../STORY-SCR-CAPY-AUTH-05-founder-first-dual-sign-bootstrap.md`](../STORY-SCR-CAPY-AUTH-05-founder-first-dual-sign-bootstrap.md)
- Prerequisite: t01–t02

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000084-20261125-capy-auth-05-founder-first-dual-sign-bootstrap`  
**Skill declared:** code-documenter  
**Decision Ref:** backlog AUTH-05 · `task-scr-capybara-t03-align-scenario-identity`  
**Scaffolded:** 2026-11-25T14:53:20Z  
**Closed:** 2026-11-25T14:56:09Z  
---

## Task: docs — Align scenario + IDENTITY

### Цель
Scenario Step 1 + IDENTITY pointer match A1 (no silent Sign=founder).

### Code Facts
- Scenario Step 1 Status = Contract Present (AUTH-05 / A1)
- IDENTITY §3.2 links FOUNDER-FIRST · A1 lock

### AC/DoD
- [x] AC-G2-01 / AC-G2-02 surfaces aligned on scenario Step 1 + IDENTITY

### Где менять
- `FAMILY-ONBOARDING-OPERATOR-SCENARIO.md` Step 1 · `IDENTITY-HTTP-EDGE-MANUAL.md` §3.2

### Out of scope
- Invent split-bootstrap · invite HTTP

### Проверка
Scenario + IDENTITY state dual proofs → one bootstrap; no silent Sign=founder.
