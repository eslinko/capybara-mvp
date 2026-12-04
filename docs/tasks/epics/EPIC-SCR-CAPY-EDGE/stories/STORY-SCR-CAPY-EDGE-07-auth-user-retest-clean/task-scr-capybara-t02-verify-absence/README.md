## Task workspace — `task-scr-capybara-t02-verify-absence`

- Story: [`../STORY-SCR-CAPY-EDGE-07-auth-user-retest-clean.md`](../STORY-SCR-CAPY-EDGE-07-auth-user-retest-clean.md)
- Prerequisite: t01 checklist Present · soft REQ-09 live Auth project Present

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000083-20261125-capy-edge-07-auth-user-retest-clean`  
**Skill declared:** code-documenter  
**Decision Ref:** backlog EDGE-07 · `task-scr-capybara-t02-verify-absence`  
**Scaffolded:** 2026-11-25T14:22:33Z  
**Closed:** 2026-11-25T14:25:24Z  
---

## Task: verify — Verify absence

### Цель
After delete: Auth list shows no row for target synthetic `@capybara.local` / address metadata. Do not invent live Auth PASS from docs alone.

### Code Facts
- Verify-absence procedure Present — `AUTH-USER-RETEST-CLEAN.md` §4
- Live Admin delete/absence this P3 session: **Residual** — `docs/manuals/evidence/auth-user-retest-clean-residual.md`
- Synthetic email pattern: `{normalizeAddress}@capybara.local` (REQ-09 / SBPORT)

### AC/DoD
- [x] AC-G1-02 surface: verify-absence steps + residual evidence Present (live Pass **not** invented — OPEN residual)

### Где менять
- `capybara/docs/manuals/AUTH-USER-RETEST-CLEAN.md` §4 · `capybara/docs/manuals/evidence/auth-user-retest-clean-residual.md`

### Out of scope
- Host invite/Sign UI · bootstrap contract · membership DDL · invent product API

### Проверка
Documented verify-absence steps; residual labeled; no invent live Auth absence Pass.
