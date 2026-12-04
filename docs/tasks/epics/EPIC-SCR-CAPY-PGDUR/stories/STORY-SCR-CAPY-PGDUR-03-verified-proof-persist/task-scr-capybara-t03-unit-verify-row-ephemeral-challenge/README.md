## Task workspace — `task-scr-capybara-t03-unit-verify-row-ephemeral-challenge`

- Story: [`../STORY-SCR-CAPY-PGDUR-03-verified-proof-persist.md`](../STORY-SCR-CAPY-PGDUR-03-verified-proof-persist.md)
- Prerequisite: soft PGDUR-01 · t01/t02

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Closed:** 2026-11-27T18:33:58Z  
**Wave:** `pkg-000100-20261127-capy-pgdur-03-verified-proof-persist`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog PGDUR-03 · `task-scr-capybara-t03-unit-verify-row-ephemeral-challenge`  
**Scaffolded:** 2026-11-27T18:28:13Z  
---

## Task: implement — Unit verify → row; challenge ephemeral

### Цель
Unit coverage: verify → row Present; challenge consume still ephemeral. Live survival → PGDUR-05.

### Code Facts
- `tests/unit/pgdur03-verified-proof-persist.test.js` Present · 6/6
- ChallengeStore consume ephemeral · Soft≠Live honesty

### AC/DoD
- [x] AC-P03 unit: verify → row Present
- [x] Pending challenges may remain ephemeral (documented; not a defect)
- [x] Unit coverage; live survival → PGDUR-05

### Где менять
- `capybara/tests/unit/`

### Out of scope
- Invent Live Pass · claim REQ-12 Done · durable pending challenges

### Проверка
`npm test` **588** · Soft≠Live · acceptance-verification PASS
