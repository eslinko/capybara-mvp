## Task workspace — `task-scr-capybara-t01-capy-mode-config-validation`

- Story: [`../STORY-SCR-CAPY-03-mock-dry-run-mode.md`](../STORY-SCR-CAPY-03-mock-dry-run-mode.md)
- Prerequisite: STORY-SCR-CAPY-00 done (config loader exists)

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** done (P3 2026-07-01T06:57:09Z)  
**Wave:** `pkg-000003-20260701-capy-03-mock`  
**Skill declared:** javascript-pro  
**Decision Ref:** [`STORY-SCR-CAPY-03-mock-dry-run-mode.md`](../STORY-SCR-CAPY-03-mock-dry-run-mode.md) Scope §Config; Story AC #1, #5  
---

## Task: implement — CAPY_MODE config parse, validate, default mock

### Цель
`CAPY_MODE` читается из env, default `mock`, валидируется ∈ `{mock, gfl_reality}`; `config.mode` доступен downstream. Документировать в `capybara.env.example`.

### Почему это важно
Fail-safe default: без явного `gfl_reality` скрипт не должен слать реальные переводы. Typo в значении не должен молча мокать или слать деньги.

### Факты из кода
1. `REQUIRED_KEYS` без optional keys: [`scripts/lib/capybara/config/build.js:3-12`](../../../../../../../lib/capybara/config/build.js).
2. `buildConfigFromEnv` не возвращает `mode`: [`scripts/lib/capybara/config/build.js:56-76`](../../../../../../../lib/capybara/config/build.js).
3. `validateCapybaraEnv` — только required + chainId: [`scripts/lib/capybara/config/build.js:18-40`](../../../../../../../lib/capybara/config/build.js).
4. `CAPY_MODE` в `capybara.env.example` отсутствует (grep verified 2026-07-01).

### Gap / Проблема
Нет `CAPY_MODE` в config pipeline; нет валидации режима; нет документации в example env.

### AC/DoD
- [ ] (P0) `CAPY_MODE` не в `REQUIRED_KEYS`; не задан → `config.mode === 'mock'` (Story AC #1).
- [ ] (P0) `CAPY_MODE=mock` и `CAPY_MODE=gfl_reality` → config принимает без ошибки.
- [ ] (P0) Недопустимое значение (напр. `realty`) → `validateCapybaraEnv` error + nonzero exit при load (Story AC #5).
- [ ] (P1) `capybara.env.example` — комментарий «default mock; gfl_reality = боевой».

### Где менять код
- `scripts/lib/capybara/config/build.js`
- `scripts/capybara.env.example`

### Out of scope
- Router wire (t02)
- Transfer gate (t03)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
grep -n CAPY_MODE scripts/capybara.env.example
node -e "
const { validateCapybaraEnv, buildConfigFromEnv } = require('./scripts/lib/capybara/config/build');
const base = { TRISTAN_PRIVATE_KEY:'0x1', TRISTAN_ADDRESS:'0xa', BASTIAN_PRIVATE_KEY:'0x2', BASTIAN_ADDRESS:'0xb', CAPY_TOKEN_ADDRESS:'0xt', PARENT_ADDRESS:'0xp', CAPY_RPC_URL:'http://x', CAPY_CHAIN_ID:'137' };
console.log(buildConfigFromEnv(base).mode);
console.log(validateCapybaraEnv({ ...base, CAPY_MODE:'realty' }));
"
```
