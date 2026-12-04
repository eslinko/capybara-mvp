## Task workspace — `task-scr-capybara-t01-activity-payout-event-schemas`

- Story: [`../STORY-SCR-CAPY-ACT-02-journal-activity-events.md`](../STORY-SCR-CAPY-ACT-02-journal-activity-events.md)
- Prerequisite: ACT-01 Done

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** done (P3 2026-09-28T14:00:07Z)  
**Wave:** `pkg-000009-20260928-capy-act-02-journal`  
**Skill declared:** javascript-pro  
**Decision Ref:** Scope 1–3 · backlog ACT-02  
---

## Task: implement — activity_validated + payout event schemas

### Цель
Расширить typed NDJSON writer (helpers на `appendTypedLedgerEntry` или наследник) для типов `activity_validated` и `payout` с минимальными полями из Scope.

### Факты из кода
1. `appendTypedLedgerEntry` exists: [`ndjsonLogWriter.js`](../../../../../../../packages/core/src/daily-payments/ndjsonLogWriter.js) (~L122).
2. Charge uses `type: 'charge'` via same append path: `ChargeToPoolAction.js`.
3. Concept §6 field lists: [`concept-activity-payouts-family-catalog-2026-09-28.md`](../../../../../../../docs/analysis/concept-activity-payouts-family-catalog-2026-09-28.md).

### AC/DoD
- [x] (P0) Can build `activity_validated` entry with Scope minimum fields.
- [x] (P0) Can build `payout` entry with Scope minimum fields.
- [x] (P0) Entries serialize via typed writer without breaking existing types.

### Где менять код
- `capybara/packages/core/src/daily-payments/ndjsonLogWriter.js` (and/or sibling module)

### Out of scope
- Staging/commit/rollback (t02–t03); CLI action 4

### Проверка
```bash
cd capybara && node -e "require('./packages/core/src/daily-payments/ndjsonLogWriter')"
```
