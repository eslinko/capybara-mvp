## Task workspace — `task-scr-capybara-t03-split-allocation-engine`

- Story: [`../STORY-SCR-CAPY-05-charge-child-to-pool-with-split.md`](../STORY-SCR-CAPY-05-charge-child-to-pool-with-split.md)
- Prerequisite: t01 (`listChildren` for child order)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** done (P3 2026-07-02T09:39:43Z)  
**Wave:** `pkg-000007-20260702-capy-05-charge`  
**Skill declared:** javascript-pro  
**Decision Ref:** Story Scope §Расчёт долей; Story AC #2, #3, #10  
---

## Task: implement — split allocation engine (equal / percent / remainder)

### Цель
Парсинг `CAPYBARA_SPLIT`; equal default; деление total raw на доли; остаток base-units → первому ребёнку; sum shares === total.

### Почему это важно
`all` режим требует точного деления общей суммы; кривой SPLIT должен давать понятную ошибку.

### Факты из кода
1. Нет split-модуля (grep verified 2026-07-02).
2. Decimals — runtime `capyToken.getDecimals()` (не хардкод; тесты CAPY-02 используют 18).
3. Child order: `listChildren()` → tristan, bastian (t01).

### Gap / Проблема
Нет парсера `CAPYBARA_SPLIT=tristan:60,bastian:40`; нет raw allocation с remainder.

### AC/DoD
- [ ] (P0) Equal split: N children → поровну на raw units (Story AC #2).
- [ ] (P0) Percent split: sum pct = 100, known names only (Story AC #2, #10).
- [ ] (P0) Sum of shares === total amount; remainder to first child (Story AC #3).
- [ ] (P0) Invalid SPLIT / unknown name → throw friendly error (Story AC #10).
- [ ] (P1) Unit tests: 50/50, 60/40, remainder, invalid sum.

### Где менять код
- `scripts/lib/capybara/charge-pool/splitAllocation.js` (new)
- `scripts/tests/unit/capybara/split-allocation.test.js` (new)

### Out of scope
- Transfers / TTY (t05/t06)
- `batch_id` (open question P2)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
npx mocha 'scripts/tests/unit/capybara/split-allocation.test.js' --config scripts/tests/.mocharc.json
```
