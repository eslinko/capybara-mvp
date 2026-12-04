## Task workspace — `task-scr-capybara-t04-soft-neq-live-gate`

- Story: [`../STORY-SCR-CAPY-PGDUR-05-live-redeploy-journal-honesty.md`](../STORY-SCR-CAPY-PGDUR-05-live-redeploy-journal-honesty.md)
- Prerequisite: soft t01–t03

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Closed:** 2026-11-27T18:51:59Z  
**Wave:** `pkg-000102-20261127-capy-pgdur-05-live-redeploy-journal-honesty`  
**Skill declared:** code-documenter  
**Decision Ref:** backlog PGDUR-05 · `task-scr-capybara-t04-soft-neq-live-gate`  
**Scaffolded:** 2026-11-27T18:48:32Z  
---

## Task: implement — Soft≠Live gate

### Цель
Forbid invent Done from unit alone: `npm test` ≠ REQ-12 / Phase 3 Done; live redeploy + journal primary read required.

### Code Facts
- `docs/manuals/PGDUR-SOFT-NEQ-LIVE.md` Present
- npm test **594** Soft≠Live ≠ invent Live Pass

### AC/DoD
- [x] AC-P08: unit green alone ≠ Done; live redeploy + journal primary read required
- [x] Soft≠Live: no invent Pass

### Где менять
- `capybara/docs/manuals/PGDUR-SOFT-NEQ-LIVE.md`

### Out of scope
- Invent Live Pass · invent REQ-12 Done

### Проверка
Honesty Present · Soft≠Live · acceptance-verification PASS
