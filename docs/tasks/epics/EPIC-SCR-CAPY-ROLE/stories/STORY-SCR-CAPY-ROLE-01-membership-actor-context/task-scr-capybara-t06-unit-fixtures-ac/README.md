## Task workspace — `task-scr-capybara-t06-unit-fixtures-ac`

- Story: [`../STORY-SCR-CAPY-ROLE-01-membership-actor-context.md`](../STORY-SCR-CAPY-ROLE-01-membership-actor-context.md)
- Prerequisite: t01–t05

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000050-20261119-capy-role-01-membership-actor-context`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog ROLE-01 · t06  
**Scaffolded:** 2026-11-19T21:44:36Z  
**Closed:** 2026-11-19T21:50:19Z  
---

## Task: Unit fixtures AC-R01/R02/R06/R07/R08

### Цель
≥2 parents/children without hardcoded names as sole identity. Cover story AC. Gate file lives in story folder.

### Code Facts
- Suite: `tests/unit/membership-actor-context.test.js` (8 cases).
- Live: `cd capybara && npm test` → **316 passing** (2026-11-19T21:50:13Z).
- Gate: `story-acceptance-gate-STORY-SCR-CAPY-ROLE-01-membership-actor-context.md`.

### AC/DoD
- [x] Unit: только роли parent|child (AC-R01)
- [x] Unit: ≥2 parent + ≥2 child без hardcoded display names in model (AC-R02)
- [x] Unit: один user — несколько Memberships (AC-R06)
- [x] Unit: один address не может получить разные roles (AC-R07)
- [x] Unit: нет API/capability смены role (AC-R08)

### Где менять
- `capybara/tests/unit/membership-actor-context.test.js`

### Out of scope
- Новые AC. RoleGate. Epic goals. USER-MANUAL.

### Проверка
`cd capybara && npm test` exit 0 · 316 passing.
