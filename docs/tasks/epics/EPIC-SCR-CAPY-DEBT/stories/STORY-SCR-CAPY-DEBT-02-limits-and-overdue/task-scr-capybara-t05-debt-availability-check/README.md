## Task workspace — `task-scr-capybara-t05-debt-availability-check`

- Story: [`../STORY-SCR-CAPY-DEBT-02-limits-and-overdue.md`](../STORY-SCR-CAPY-DEBT-02-limits-and-overdue.md)
- Prerequisite: t01, t03, t04

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** ✅ Done  
**Wave:** `pkg-000036-20261026-capy-debt-02-limits-and-overdue`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-02 · t05  
**Scaffolded:** 2026-10-26T20:22:45Z  
**Closed:** 2026-10-26T20:32:25Z  
---

## Task: Availability check

### Цель
Все причины отказа и запас. Override с причиной пишет событие в Debt journal, когда helper вызывают. CLI create остаётся DEBT-03.

### Code Facts
- `debtProjection.js` rebuilds remainder. `debtWriter.js` `appendDebtEvent` appends one line.
- Do not edit `ndjsonLogWriter.js`.
- Stay CommonJS.

### AC/DoD
- [x] AC-10…14: outstanding, open-count, overdue, manual block, one-shot override, per-child isolation
- [x] All refusal reasons are returned together
- [x] Headroom is not permission while a block applies
- [x] One-shot override with a reason writes a Debt journal event when the helper is called

### Где менять
- `capybara/packages/core/src/debt/**` availability helper

### Out of scope
- Полный CLI create UX (DEBT-03); repay; sanctions assign UI; USER-MANUAL

### Проверка
Fixture journal. Override does not change the limits file and does not apply to the next call.
