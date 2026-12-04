## Task workspace — `task-scr-capybara-t08-charge-pool-offline-tests`

- Story: [`../STORY-SCR-CAPY-05-charge-child-to-pool-with-split.md`](../STORY-SCR-CAPY-05-charge-child-to-pool-with-split.md)
- Prerequisite: t01–t07 implemented

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** done (P3 2026-07-02T09:39:43Z)  
**Wave:** `pkg-000007-20260702-capy-05-charge`  
**Skill declared:** javascript-pro  
**Decision Ref:** Story AC #11 (consolidated offline suite)  
---

## Task: tests — consolidated charge-pool offline test suite

### Цель
Единый offline suite: single full/partial, `all` equal/percent, preflight block, one-tx-fail continue, mock channel, sweep retrofit, division remainder; без сети и без `capybara.env`.

### Почему это важно
Story AC #11 требует полного offline coverage; gate не полагается на live chain.

### Факты из кода
1. Existing capybara suite: 97+ tests (`scripts/tests/unit/capybara/*.test.js`).
2. No `charge-to-pool.test.js` yet (verified).
3. Sinon stubs pattern: `daily-payments.test.js`, `polygonscan-indexer.test.js`.

### Gap / Проблема
Нет consolidated tests для action 3 + sweep journal retrofit scenarios.

### AC/DoD
- [ ] (P0) Single full + partial shortfall (Story AC #11).
- [ ] (P0) `all` equal + percent split (Story AC #11).
- [ ] (P0) Preflight block when balance insufficient (Story AC #11).
- [ ] (P0) `all` one tx fail → others proceed (Story AC #11).
- [ ] (P0) Mock channel + sweep retrofit row (Story AC #11).
- [ ] (P0) Division remainder precision (Story AC #11).
- [ ] (P0) Zero regressions: full `npx mocha scripts/tests/unit/capybara/*.test.js` green.

### Где менять код
- `scripts/tests/unit/capybara/charge-to-pool.test.js` (new, primary)
- extend `split-allocation.test.js` if split tests split out

### Out of scope
- Live network / `capybara.env` integration
- Story gate file (t09)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
npx mocha 'scripts/tests/unit/capybara/*.test.js' --config scripts/tests/.mocharc.json
```
