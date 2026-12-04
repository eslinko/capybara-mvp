## Task workspace — `task-scr-capybara-t03-env-field-separation-honesty`

- Story: [`../STORY-SCR-CAPY-AUTH-06-pool-at-bootstrap-no-late-api.md`](../STORY-SCR-CAPY-AUTH-06-pool-at-bootstrap-no-late-api.md)
- Prerequisite: t01–t02

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000085-20261125-capy-auth-06-pool-at-bootstrap-no-late-api`  
**Skill declared:** code-documenter  
**Decision Ref:** backlog AUTH-06 · `task-scr-capybara-t03-env-field-separation-honesty`  
**Scaffolded:** 2026-11-25T14:59:49Z  
**Closed:** 2026-11-25T15:01:37Z  
---

## Task: docs — Env field separation honesty

### Цель
Keep distinct `CAPY_POOL_ADDRESS` / `PARENT_ADDRESS`; values may equal (AC-A06).

### Code Facts
- IDENTITY §2 distinct fields Present · B1 pointer added
- POOL-AT-BOOTSTRAP §3 Present

### AC/DoD
- [x] AC-G7-03: Distinct env fields remain (values may equal)

### Где менять
- IDENTITY §2 · POOL-AT-BOOTSTRAP §3 · scenario Lock

### Out of scope
- Merge env fields · invent late-pool API

### Проверка
Distinct fields documented; equal-values honesty Present.
