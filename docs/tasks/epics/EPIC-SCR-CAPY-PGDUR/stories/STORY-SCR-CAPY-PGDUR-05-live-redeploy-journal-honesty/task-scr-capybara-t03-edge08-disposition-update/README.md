## Task workspace — `task-scr-capybara-t03-edge08-disposition-update`

- Story: [`../STORY-SCR-CAPY-PGDUR-05-live-redeploy-journal-honesty.md`](../STORY-SCR-CAPY-PGDUR-05-live-redeploy-journal-honesty.md)
- Prerequisite: soft t02 · PGDUR-02…04

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Closed:** 2026-11-27T18:51:59Z  
**Wave:** `pkg-000102-20261127-capy-pgdur-05-live-redeploy-journal-honesty`  
**Skill declared:** code-documenter  
**Decision Ref:** backlog PGDUR-05 · `task-scr-capybara-t03-edge08-disposition-update`  
**Scaffolded:** 2026-11-27T18:48:32Z  
---

## Task: implement — EDGE-08 disposition update

### Цель
Update EDGE-08 residual disposition when live Pass Present; else keep Residual. Soft≠Live: no invent Pass.

### Code Facts
- `docs/manuals/MEMBERSHIP-INVITE-REDEPLOY-RESIDUAL.md` — Disposition **Residual continued** (live Pass Absent)
- Soft product note: PGDUR-02…04 Present Soft≠Live ≠ invent Live Pass

### AC/DoD
- [x] AC-P05: closes EDGE-08 AC-G8-01 class **when Pass** (else Residual stays) — Residual this wave
- [x] Soft≠Live: no invent Pass

### Где менять
- `capybara/docs/manuals/MEMBERSHIP-INVITE-REDEPLOY-RESIDUAL.md`

### Out of scope
- Invent Pass · invent Phase 3 / REQ-12 Done

### Проверка
Disposition honest Residual · Soft≠Live · acceptance-verification PASS
