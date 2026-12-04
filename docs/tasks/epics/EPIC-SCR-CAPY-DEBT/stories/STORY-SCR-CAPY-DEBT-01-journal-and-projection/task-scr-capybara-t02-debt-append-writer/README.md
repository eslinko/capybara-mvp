## Task workspace — `task-scr-capybara-t02-debt-append-writer`

- Story: [`../STORY-SCR-CAPY-DEBT-01-journal-and-projection.md`](../STORY-SCR-CAPY-DEBT-01-journal-and-projection.md)
- Prerequisite: t01

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000035-20261026-capy-debt-01-journal-and-projection`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-01 · t02  
**Scaffolded:** 2026-10-26T19:57:41Z  
**Closed:** 2026-10-26T20:08:14Z  
---

## Task: Append-only writer

### Цель
Запись событий с schema version, event_id и metadata (§10.4 / logical kinds).

### Code Facts
- Payment writer is `packages/core/src/daily-payments/ndjsonLogWriter.js`. Do not edit it.
- Logical kinds are names in `docs/architecture/01-child-debt-accounting/01-journal-and-projection.md`, not a frozen JSON Schema.
- Stay CommonJS.

### AC/DoD
- [x] Separate append-only Debt NDJSON, not payment `logs/capybara/{wallet}.ndjson`
- [x] Event fields: schema version, event_id, debt_id, child, scope, timestamps, type, amounts, remainder before/after
- [x] Payment journal files unchanged by Debt writer

### Где менять
- `capybara/packages/core/src/debt/**` writer

### Out of scope
- CLI action / env ops; limits file; repay transfer; sanctions flow; USER-MANUAL

### Проверка
Append one event in a temp dir. Confirm the payment journal path is untouched.
