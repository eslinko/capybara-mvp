## Task workspace — `task-scr-capybara-t01-amount-codec`

- Story: [`../STORY-SCR-CAPY-DEBT-07-human-decimal-amounts.md`](../STORY-SCR-CAPY-DEBT-07-human-decimal-amounts.md)
- Prerequisite: DEBT-01…06 Done

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000041-20261028-capy-debt-07-human-decimal-amounts`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog DEBT-07 · t01  
**Scaffolded:** 2026-10-28T11:09:37Z
**Closed:** 2026-10-28T11:19:34Z  
---

## Task: Human amount codec

### Цель
Преобразовать человеческую строку суммы в raw bigint и обратно для предпросмотра. Лишние знаки после запятой отклоняются.

### Code Facts
- `parseAmountHuman` in `splitAllocation.js` already calls `ethers.parseUnits`.
- It uses `Number()` only to reject a non-positive amount and says `CAPYBARA_AMOUNT`.
- Wrap it for debt. Do not change the charge path.
- Preview uses existing `formatAmountHuman` in `SweepToParentAction.js`.
- Stay CommonJS. Do not use `Number` for money math.

### AC/DoD
- [x] `CAPYBARA_DEBT_AMOUNT=5.555` valid when decimals≥3; round-trip without float drift
- [x] Too many fractional digits (e.g. 9 places at decimals=8) → clear validation error

### Где менять
- `capybara/packages/core/src/debt/**`
- `capybara/tests/unit/**`

### Out of scope
- Payment NDJSON. On-chain decimals.

### Проверка
Unit cases for `5.555`, `0.00000001`, and 9 fractional digits at decimals 8.
