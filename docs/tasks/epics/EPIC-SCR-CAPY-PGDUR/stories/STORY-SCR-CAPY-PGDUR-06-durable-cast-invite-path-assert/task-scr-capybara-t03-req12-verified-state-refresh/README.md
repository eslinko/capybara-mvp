## Task workspace — `task-scr-capybara-t03-req12-verified-state-refresh`

- Story: [`../STORY-SCR-CAPY-PGDUR-06-durable-cast-invite-path-assert.md`](../STORY-SCR-CAPY-PGDUR-06-durable-cast-invite-path-assert.md)

---
**Приоритет:** P1  
**Сложность:** S  
**Статус:** 🟢 Done
**Closed:** 2026-11-27T20:19:13Z  
**Wave:** `pkg-000104-20261127-capy-pgdur-06-durable-cast-invite-path-assert`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog PGDUR-06 · `task-scr-capybara-t03-req12-verified-state-refresh`  
**Scaffolded:** 2026-11-27T20:15:44Z  
---

## Task: implement — REQ-12 §0 Verified state refresh

### Цель
REQ-12 §0 Verified refresh + arch-12 `03-runtime-env-packaging-verify` cast write matrix → Postgres tables. Soft adapters Present; production SoT = Postgres when createClient; Live Residual.

### Code Facts
- REQ-12 / arch-12 Present · honesty refresh only (Nested tech)

### AC/DoD
- [x] AC-P06-05 (docs honesty): Soft≠Live · ≠ invent Pass / REQ-12 Done
- [ ] Nested tech: cast write matrix documented

### Где менять
- `capybara/docs/requirements/12-postgres-family-identity-and-journals.md`
- `capybara/docs/architecture/12-postgres-family-identity-and-journals/03-runtime-env-packaging-verify.md`

### Out of scope
- Invent Live Pass · invent REQ-12 Accepted

### Проверка
Docs honesty Soft≠Live · AC-P06-05
