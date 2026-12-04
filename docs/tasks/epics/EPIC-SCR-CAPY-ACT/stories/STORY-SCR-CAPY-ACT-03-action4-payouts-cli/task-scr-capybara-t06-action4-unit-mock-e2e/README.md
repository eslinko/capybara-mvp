## Task workspace — `task-scr-capybara-t06-action4-unit-mock-e2e`

- Story: [`../STORY-SCR-CAPY-ACT-03-action4-payouts-cli.md`](../STORY-SCR-CAPY-ACT-03-action4-payouts-cli.md)
- Prerequisite: t01–t05

---
**Приоритет:** P0  
**Сложность:** L  
**Статус:** done (P3 2026-09-28T14:16:37Z)  
**Wave:** `pkg-000010-20260928-capy-act-03-action4`  
**Skill declared:** javascript-pro  
**Decision Ref:** Scope tests · AC 1–5  
---

## Task: test — action 4 unit + mock E2E

### Цель
Unit + mock E2E covering Story AC: mock journal pair; CIDEAD `8.5` / `0`; RU error/ok; transfer fail rollback; actions 0–3 baseline still green (`npm test`).

### Факты из кода
1. Mocha: `capybara/tests/unit/**/*.test.js`.
2. Neighbors: `journal-activity.test.js`, `family-catalog.test.js`, `charge-to-pool.test.js`.
3. Temp logDir + sinon for transfer/TTY.

### AC/DoD
- [x] (P0) Mock: `activity_validated` (+ `payout` if amount>0) — green.
- [x] (P0) CIDEAD auto 8.5 + score 0 — green.
- [x] (P0) RU without/with custom — green.
- [x] (P0) Transfer fail rollback — green.
- [x] (P0) Full `npm test` no 0–3 regression.

### Где менять код
- `capybara/tests/unit/` (e.g. `activity-payout-action.test.js`)

### Out of scope
- USER-MANUAL (t07); live chain E2E

### Проверка
```bash
cd capybara && npm test
```
