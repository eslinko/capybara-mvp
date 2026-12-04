## Task workspace — `task-scr-capybara-t02-env-example`

- Story: [`../STORY-SCR-CAPY-EDGE-06-npm-start-env-operator-surface.md`](../STORY-SCR-CAPY-EDGE-06-npm-start-env-operator-surface.md)
- Prerequisite: t01 context (arch keyMap names)

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000072-20261122-capy-edge-06-npm-start-env-operator-surface`  
**Skill declared:** code-documenter  
**Decision Ref:** backlog EDGE-06 · `task-scr-capybara-t02-env-example`  
**Scaffolded:** 2026-11-22T13:06:26Z  
**P3 Done:** 2026-11-22T13:09:28Z  
---

## Task: docs — `.env.example` PORT + auth placeholders

### Цель
Extend `.env.example` with `PORT`, `SUPABASE_URL`, `SUPABASE_SECRET_KEY` (optional alias note for `SUPABASE_SERVICE_ROLE_KEY`), `CAPY_BEARER_SECRET` — alongside existing `CAPY_POOL_ADDRESS` / `PARENT_ADDRESS`. Placeholders only — no real secrets.

### Code Facts
- `.env.example` has pool/parent; missing explicit PORT / SUPABASE_* / CAPY_BEARER_SECRET.

### AC/DoD
- [x] `.env.example` documents `PORT` + auth keyMap placeholders (no secrets committed)

### Где менять
- `capybara/.env.example`

### Out of scope
- Commit real secrets · invent new env names beyond arch · loader code.

### Проверка
`rg -n "PORT|SUPABASE_|CAPY_BEARER" capybara/.env.example`
