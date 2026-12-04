## Task workspace — `task-scr-capybara-t01-env-loader-config`

- Story: [`../STORY-SCR-CAPY-00-infra-router-env-token.md`](../STORY-SCR-CAPY-00-infra-router-env-token.md)
- Prerequisite: — (first task in story)

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** done  
**Wave:** `pkg-000001-20260630-capy-00-infra`  
**Skill declared:** javascript-pro  
**Decision Ref:** [`STORY-SCR-CAPY-00-infra-router-env-token.md`](../STORY-SCR-CAPY-00-infra-router-env-token.md) Scope §«Env-loader Capybara», §«Config-объект Capybara»; Story AC #1  
---

## Task: implement — Capybara env-loader and validated config

### Цель
Добавить отдельный SSOT для `scripts/capybara.env`: канонический путь + загрузка через `dotenv` и валидируемый config-объект с required-проверкой ключей Tristan/Bastian/parent/token/RPC.

### Почему это важно
Capybara не должен читать деплойный `scripts/.env`; без отдельного loader/config невозможны provider, wallets и token wrapper в следующих тасках.

### Факты из кода
1. Deploy env SSOT: [`scripts/lib/env-path.js:6`](../../../../../../../lib/env-path.js) — `SCRIPTS_DOTENV_PATH` → `scripts/.env`.
2. Required validation + `process.exit(1)`: [`scripts/lib/config/index.js:26-38`](../../../../../../../lib/config/index.js) — `validateEnv()`.
3. `grep -r capybara scripts/lib` → **нет** модулей Capybara (verified 2026-06-30, story §«Точки в коде»).
4. Root [`package.json`](../../../../../../../../package.json) — `dotenv` доступен через hardhat-toolbox chain (deploy_full уже использует dotenv).

### Gap / Проблема
`capybara.env` и `lib/capybara/` **отсутствуют**; единственный env-path указывает на `scripts/.env`.

### AC/DoD
- [ ] (P0) `scripts/lib/capybara/env-path.js` экспортирует канонический путь к `scripts/capybara.env`.
- [ ] (P0) `scripts/lib/capybara/config/index.js` загружает dotenv с этого пути при require.
- [ ] (P0) Required keys: `TRISTAN_PRIVATE_KEY`, `TRISTAN_ADDRESS`, `BASTIAN_PRIVATE_KEY`, `BASTIAN_ADDRESS`, `CAPY_TOKEN_ADDRESS`, `PARENT_ADDRESS`, `CAPY_RPC_URL`, `CAPY_CHAIN_ID` — отсутствие любого → понятная ошибка + `process.exit(1)` (Story AC #1).
- [ ] (P0) `scripts/capybara.env.example` документирует все ключи без секретов.
- [ ] (P1) Story AC #1 — loader + validate pattern как [`validateEnv`](../../../../../../../lib/config/index.js#L26).

### Где менять код
- `scripts/lib/capybara/env-path.js` (new)
- `scripts/lib/capybara/config/index.js` (new)
- `scripts/capybara.env.example` (new)

### Out of scope
- Provider init (t02)
- Wallet registry (t03)
- Изменение `scripts/lib/env-path.js` / deploy `.env` flow

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
test -f scripts/lib/capybara/env-path.js
test -f scripts/lib/capybara/config/index.js
node -e "process.env.CAPY_RPC_URL=''; try { require('./scripts/lib/capybara/config'); } catch(e) { process.exit(e.code||1); }" ; echo exit=$?
npm run test:unit -- --grep 'capybara.*config'  # after t06
```
