## Task workspace — `task-scr-capybara-t01-parent-key-daily-rates-config`

- Story: [`../STORY-SCR-CAPY-02-daily-payments-reconcile.md`](../STORY-SCR-CAPY-02-daily-payments-reconcile.md)
- Prerequisite: STORY-SCR-CAPY-00 done (config loader exists)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** done (P3 2026-07-01T07:27:55Z)  
**Wave:** `pkg-000004-20260701-capy-02-daily`  
**Skill declared:** javascript-pro  
**Decision Ref:** Story «Изменения в CAPY-00»; Story AC #4, #10  
---

## Task: implement — PARENT_PRIVATE_KEY + daily rates config

### Цель
`PARENT_PRIVATE_KEY` в `REQUIRED_KEYS`; `config.parent.privateKey`; `WalletRegistry` parent → `{address, privateKey}`; `CAPY_DAILY_TRISTAN`/`CAPY_DAILY_BASTIAN` parse+validate; документировать в `capybara.env.example`.

### Почему это важно
Action 2 подписывает перевод ключом родителя; дневная ставка — единственный источник ожидаемой суммы. Без parent key и daily rates reconcile невозможен.

### Факты из кода
1. `PARENT_PRIVATE_KEY` не в `REQUIRED_KEYS`: [`scripts/lib/capybara/config/build.js:3-12`](../../../../../../../lib/capybara/config/build.js).
2. `parent: { address }` без privateKey: [`scripts/lib/capybara/config/build.js:88-90`](../../../../../../../lib/capybara/config/build.js).
3. `WalletRegistry` parent — только address: [`scripts/lib/capybara/WalletRegistry.js:29-31`](../../../../../../../lib/capybara/WalletRegistry.js).
4. `CAPY_DAILY_*` отсутствуют (grep verified 2026-07-01).

### Gap / Проблема
Parent не может подписать transfer; нет дневных ставок в config pipeline.

### AC/DoD
- [ ] (P0) `PARENT_PRIVATE_KEY` в `REQUIRED_KEYS`; отсутствие → понятная ошибка при load (Story AC #10).
- [ ] (P0) `config.parent.privateKey` нормализован; `WalletRegistry.get('parent')` → `{address, privateKey}`.
- [ ] (P0) `CAPY_DAILY_TRISTAN` / `CAPY_DAILY_BASTIAN` — parse, validate > 0; отсутствие → ошибка (Story AC #4).
- [ ] (P1) `capybara.env.example` — `PARENT_PRIVATE_KEY`, daily rates с комментариями.
- [ ] (P1) `env-config.test.js` fixture обновлён (breaking: operator must add `PARENT_PRIVATE_KEY`).

### Где менять код
- `scripts/lib/capybara/config/build.js`
- `scripts/lib/capybara/WalletRegistry.js`
- `scripts/capybara.env.example`
- `scripts/tests/unit/capybara/env-config.test.js`

### Out of scope
- Action2 dispatch (t02)
- Reconcile engine (t04)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
grep -n PARENT_PRIVATE_KEY scripts/capybara.env.example
grep -n CAPY_DAILY scripts/capybara.env.example
npm test -- scripts/tests/unit/capybara/env-config.test.js
```
