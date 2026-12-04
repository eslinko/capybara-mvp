## Task workspace — `task-scr-capybara-t08-tests-and-story-gate`

- Story: [`../STORY-SCR-CAPY-DEBT-07-human-decimal-amounts.md`](../STORY-SCR-CAPY-DEBT-07-human-decimal-amounts.md)
- Prerequisite: t01 through t07

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000041-20261028-capy-debt-07-human-decimal-amounts`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-07 · t08  
**Scaffolded:** 2026-10-28T11:09:37Z
**Closed:** 2026-10-28T11:19:34Z  
---

## Task: Unit matrix and story gate

### Цель
Закрыть матрицу сумм и story gate. Нового критерия приёмки нет.

### Code Facts
- The story gate file is `story-acceptance-gate-STORY-SCR-CAPY-DEBT-07-human-decimal-amounts.md` in the story folder.
- Do not put a second gate file inside this task folder.
- The suite stays mocha and CommonJS. No live transfer.

### AC/DoD
- [x] Matrix covers `5.555`, `0.00000001`, too many decimals, and an amount over the remainder
- [x] Mock repay asserts the raw transfer amount
- [x] Migrate is idempotent
- [x] Gate Date is printed with `--print-utc-now` after the work

### Где менять
- `capybara/tests/unit/**`
- Story gate only

### Out of scope
- A ninth task. Payment NDJSON.

### Проверка
`cd capybara && npm test` exits 0, then `--verify --check-dates` passes before the story is marked Done.
