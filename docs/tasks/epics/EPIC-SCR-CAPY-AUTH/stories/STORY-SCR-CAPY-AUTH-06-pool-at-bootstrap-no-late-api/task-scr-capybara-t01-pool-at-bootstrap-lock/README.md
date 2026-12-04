## Task workspace — `task-scr-capybara-t01-pool-at-bootstrap-lock`

- Story: [`../STORY-SCR-CAPY-AUTH-06-pool-at-bootstrap-no-late-api.md`](../STORY-SCR-CAPY-AUTH-06-pool-at-bootstrap-no-late-api.md)
- Prerequisite: AUTH-05 Done · AUTH-04 Done

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000085-20261125-capy-auth-06-pool-at-bootstrap-no-late-api`  
**Skill declared:** code-documenter  
**Decision Ref:** backlog AUTH-06 · `task-scr-capybara-t01-pool-at-bootstrap-lock`  
**Scaffolded:** 2026-11-25T14:59:49Z  
**Closed:** 2026-11-25T15:01:37Z  
---

## Task: docs — Pool-at-bootstrap lock

### Цель
Product lock: pool identity only via bootstrap proof. **B1**.

### Code Facts
- `setPoolIdentity` Present — `packages/core/src/auth/bootstrapPoolAndFounder.js`
- Operator surface Present — `docs/manuals/POOL-AT-BOOTSTRAP-NO-LATE-API.md` §1

### AC/DoD
- [x] AC-G7-01: Locked: pool identity at bootstrap only (B1); no late pool founder API requirement

### Где менять
- `POOL-AT-BOOTSTRAP-NO-LATE-API.md` · IDENTITY B1 pointer

### Out of scope
- Invent late-pool API (**rejected B2**)

### Проверка
B1 lock Present; rejected B2 stated.
