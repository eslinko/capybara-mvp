## Task workspace — `task-scr-capybara-t01-operator-checklist-redeploy`

- Story: [`../STORY-SCR-CAPY-PGDUR-05-live-redeploy-journal-honesty.md`](../STORY-SCR-CAPY-PGDUR-05-live-redeploy-journal-honesty.md)
- Prerequisite: PGDUR-02 · PGDUR-03 · PGDUR-04

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Closed:** 2026-11-27T18:51:59Z  
**Wave:** `pkg-000102-20261127-capy-pgdur-05-live-redeploy-journal-honesty`  
**Skill declared:** code-documenter  
**Decision Ref:** backlog PGDUR-05 · `task-scr-capybara-t01-operator-checklist-redeploy`  
**Scaffolded:** 2026-11-27T18:48:32Z  
---

## Task: implement — Operator checklist (redeploy)

### Цель
Operator checklist: bootstrap → invite (+ optional accept) → sample journal write → Railway redeploy → membership/invite/verified proofs/journals still resolvable from Postgres.

### Code Facts
- Checklist Present: `docs/manuals/PGDUR-LIVE-REDEPLOY-OPERATOR-CHECKLIST.md`
- Soft adapters Present Soft≠Live · live Pass evidence **Absent** this wave

### AC/DoD
- [x] AC-P05 (checklist path): after redeploy, prior memberships resolvable
- [x] AC-P07 spot-check: health/auth errors still non-leaking in live checklist
- [x] AC-P08: live redeploy + journal primary read required (checklist)

### Где менять
- `capybara/docs/manuals/PGDUR-LIVE-REDEPLOY-OPERATOR-CHECKLIST.md`

### Out of scope
- Invent Pass · NEW API · challenge/Bearer durability

### Проверка
Checklist Present · Soft≠Live · acceptance-verification PASS
