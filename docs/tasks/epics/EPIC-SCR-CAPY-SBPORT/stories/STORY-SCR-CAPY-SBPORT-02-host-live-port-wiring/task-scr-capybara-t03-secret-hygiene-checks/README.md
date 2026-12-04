## Task workspace — `task-scr-capybara-t03-secret-hygiene-checks`

- Story: [`../STORY-SCR-CAPY-SBPORT-02-host-live-port-wiring.md`](../STORY-SCR-CAPY-SBPORT-02-host-live-port-wiring.md)
- Prerequisite: t01–t02

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000080-20261124-capy-sbport-02-host-live-port-wiring`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog SBPORT-02 · `task-scr-capybara-t03-secret-hygiene-checks`  
**Scaffolded:** 2026-11-24T14:29:45Z  
---

## Task: test — Secret hygiene checks

### Цель
`/health` and auth error bodies never echo `SUPABASE_*` / bearer secrets (AC-S04). Unit coverage. Do not invent AC.

### Code Facts
- Residual-safe auth_env logs Present (prior fix); confirm health/auth responses stay clean after wiring change.

### AC/DoD
- [x] Secrets not leaked via health/auth responses (AC-S04)

### Где менять
- Tests under `capybara/tests/` · soft assert in host paths if needed

### Out of scope
- Change `/health` contract beyond secret hygiene · invent new routes.

### Проверка
Unit: health/auth bodies do not contain secret values when config Present.
