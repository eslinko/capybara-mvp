## Task workspace — `task-scr-capybara-t02-env-catalog-amount-resolve`

- Story: [`../STORY-SCR-CAPY-ACT-03-action4-payouts-cli.md`](../STORY-SCR-CAPY-ACT-03-action4-payouts-cli.md)
- Prerequisite: t01

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** done (P3 2026-09-28T14:16:37Z)  
**Wave:** `pkg-000010-20260928-capy-act-03-action4`  
**Skill declared:** javascript-pro  
**Decision Ref:** Scope env + amount · AC CIDEAD/RU · I2 score-string handoff  
---

## Task: implement — env contract + catalog resolve + amount

### Цель
Env-контракт (wallet, system, level, period?, subject, activityType, subtype?, templateId, metric value, amount mode). Resolve catalog cascade; CIDEAD auto via `score_digit_scale` (score as **string**; pad ≥2 frac digits only if frac **absent**); RU `custom_only` — error without custom when payout requested; amount=0/skip → metrics only.

### Факты из кода
1. Family catalog loader/resolve/scoreDigitScale: `packages/core/src/family-catalog/`.
2. Concept §5 + ACT-01 I2 handoff on backlog Meta.
3. Env names to lock in README/USER-MANUAL (t07).

### AC/DoD
- [x] (P0) CIDEAD score `8.5` → amount per `score_digit_scale` (ready for AC).
- [x] (P0) score `0` → no payout amount / skip payout.
- [x] (P0) RU without custom when payout requested → clear error; with custom → ok path.

### Где менять код
- `ActivityPayoutAction.js` (+ helpers under `packages/core/src/` if needed)

### Out of scope
- Journal write / transfer (t03); TTY (t04)

### Проверка
```bash
cd capybara && npm test -- --grep 'score_digit_scale|ActivityPayout|action.?4'
```
