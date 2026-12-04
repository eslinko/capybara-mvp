## Task workspace — `task-scr-capybara-t04-debt-remainder-projection`

- Story: [`../STORY-SCR-CAPY-DEBT-01-journal-and-projection.md`](../STORY-SCR-CAPY-DEBT-01-journal-and-projection.md)
- Prerequisite: t02

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** ✅ Done  
**Wave:** `pkg-000035-20261026-capy-debt-01-journal-and-projection`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-01 · t04  
**Scaffolded:** 2026-10-26T19:57:41Z  
**Closed:** 2026-10-26T20:08:14Z  
---

## Task: Projection remainder

### Цель
Проекция по §3; bare intent/pending **не** уменьшают остаток.

### Code Facts
- Formula from the story: `исходная + штрафы − погашения − прощения`.
- Arch decision 4: remainder changes on confirmed settle / forgive / fine, not on bare intent.
- Amounts are exact token integers. No float. Stay CommonJS.

### AC/DoD
- [x] Unit: create/fine/forgive events → projected remainder matches REQ §3 / AC-25 foundation
- [x] Bare intent/pending do not reduce the remainder
- [x] Arithmetic does not use float

### Где менять
- `capybara/packages/core/src/debt/**` projection

### Out of scope
- CLI action / env ops; limits file; repay transfer; sanctions flow; USER-MANUAL

### Проверка
Fixture events in t06. Do not skip corrupt lines here; t05 owns that failure.
