## Task workspace — `task-scr-capybara-t02-optional-family-id`

- Story: [`../STORY-SCR-CAPY-PGDUR-03-verified-proof-persist.md`](../STORY-SCR-CAPY-PGDUR-03-verified-proof-persist.md)
- Prerequisite: soft PGDUR-01 · t01 writer seam

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Closed:** 2026-11-27T18:33:58Z  
**Wave:** `pkg-000100-20261127-capy-pgdur-03-verified-proof-persist`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog PGDUR-03 · `task-scr-capybara-t02-optional-family-id`  
**Scaffolded:** 2026-11-27T18:28:13Z  
---

## Task: implement — Optional familyId

### Цель
`familyId` optional / null allowed when membership unknown (pre-membership verify).

### Code Facts
- Writer accepts `familyId` null/omit · string when Present
- Host passes `familyId` from body or null

### AC/DoD
- [x] `familyId` optional when membership unknown (story AC)

### Где менять
- Same writer seam as t01

### Out of scope
- Invent required familyId · invent membership bind · durable ChallengeStore

### Проверка
null/omit accepted · Soft≠Live · acceptance-verification PASS
