## Task workspace — `task-scr-capybara-t01-polygonscan-config`

- Story: [`../STORY-SCR-CAPY-04-payment-ledger-and-indexer-reconcile.md`](../STORY-SCR-CAPY-04-payment-ledger-and-indexer-reconcile.md)
- Prerequisite: CAPY-02/03 Done (config loader exists)

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** done (P3 2026-07-01T20:04:01Z)  
**Wave:** `pkg-000006-20260701-capy-04-ledger`  
**Skill declared:** javascript-pro  
**Decision Ref:** [`STORY-SCR-CAPY-04-payment-ledger-and-indexer-reconcile.md`](../STORY-SCR-CAPY-04-payment-ledger-and-indexer-reconcile.md) Scope §Config; Story AC #6  
---

## Task: implement — POLYGONSCAN_API_KEY config (optional)

### Цель
`POLYGONSCAN_API_KEY` читается из env, **не** в `REQUIRED_KEYS`; валидация формы ключа; документировать в `capybara.env.example`. Отсутствие ключа — не ошибка (downstream fallback).

### Почему это важно
Indexer path требует API key, но action 2 не должен падать без него — оператор может работать на block-scan fallback.

### Факты из кода
1. `REQUIRED_KEYS` без optional keys: [`scripts/lib/capybara/config/build.js:3-12`](../../../../../../../lib/capybara/config/build.js).
2. `buildConfigFromEnv` не возвращает polygonscan key (grep verified 2026-07-01).
3. `POLYGONSCAN_API_KEY` в `capybara.env.example` отсутствует.

### Gap / Проблема
Нет `POLYGONSCAN_API_KEY` в config pipeline; нет валидации формы; нет документации в example env.

### AC/DoD
- [ ] (P0) `POLYGONSCAN_API_KEY` не в `REQUIRED_KEYS`; не задан → config принимает без ошибки (Story AC #6).
- [ ] (P0) Задан валидный ключ → доступен как `config.polygonscanApiKey` (или эквивалент).
- [ ] (P0) Некорректная форма (пустая строка с пробелами / явно invalid pattern) → понятная ошибка или warning при validate (Story AC #6).
- [ ] (P1) `capybara.env.example` — `POLYGONSCAN_API_KEY=` + комментарий «опционально; без ключа — block-scan fallback».

### Где менять код
- `scripts/lib/capybara/config/build.js`
- `scripts/capybara.env.example`

### Out of scope
- PolygonscanClient (t02)
- Reconcile wire (t03)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
grep -n POLYGONSCAN scripts/capybara.env.example
npm test -- scripts/tests/unit/capybara/env-config.test.js
```
