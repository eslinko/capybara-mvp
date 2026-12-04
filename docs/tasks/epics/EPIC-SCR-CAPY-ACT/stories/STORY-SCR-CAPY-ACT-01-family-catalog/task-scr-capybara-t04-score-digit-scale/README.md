## Task workspace — `task-scr-capybara-t04-score-digit-scale`

- Story: [`../STORY-SCR-CAPY-ACT-01-family-catalog.md`](../STORY-SCR-CAPY-ACT-01-family-catalog.md)
- Prerequisite: t02–t03 (catalog + resolve)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** done (P3 2026-09-28T13:44:06Z)  
**Wave:** `pkg-000008-20260928-capy-act-01-family-catalog`  
**Skill declared:** javascript-pro  
**Decision Ref:** Scope CIDEAD/RU; AC digit-scale + ru custom_only · concept §5  
---

## Task: implement — `score_digit_scale` + RU `custom_only` contract

### Цель
Реализовать payout algorithm `score_digit_scale` (concept §5) и контракт RU `custom_only` (auto throws / returns null по контракту loader).

### Почему это важно
Закрывает два Story AC без CLI action 4; суммы должны совпадать с интервью-примерами.

### Факты из кода
1. Concept §5: `10`→1000, `7.22`→722, `7.2226`→72226; score `0` → no payout amount — [`concept-activity-payouts-family-catalog-2026-09-28.md`](../../../../../../../analysis/concept-activity-payouts-family-catalog-2026-09-28.md).
2. Algorithm module отсутствует в `packages/core/src/` (verified APPLY).
3. Backlog: RU payout `custom_only` — auto не считает amount.

### Gap / Проблема
Нет digit-scale и явного custom_only поведения для `ru`.

### AC/DoD
- [x] (P0) `score_digit_scale`: `10`→1000, `7.22`→722, `7.2226`→72226; `0` → no payout amount.
- [x] (P0) `ru` payout mode `custom_only`: auto throws / returns null per loader contract.
- [x] (P1) Pure function(s) testable without CLI.

### Где менять код
- `capybara/packages/core/src/family-catalog/` (algorithm + custom_only gate)

### Out of scope
- Transfer / journal / action 4; mocha file ownership (t05)

### Проверка
```bash
cd capybara && npm test -- --grep 'score_digit_scale|custom_only'
```
