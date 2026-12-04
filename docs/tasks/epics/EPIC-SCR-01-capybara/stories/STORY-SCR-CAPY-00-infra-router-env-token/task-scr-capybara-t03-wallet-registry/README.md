## Task workspace — `task-scr-capybara-t03-wallet-registry`

- Story: [`../STORY-SCR-CAPY-00-infra-router-env-token.md`](../STORY-SCR-CAPY-00-infra-router-env-token.md)
- Prerequisite: t01 env-loader-config

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** done  
**Wave:** `pkg-000001-20260630-capy-00-infra`  
**Skill declared:** javascript-pro  
**Decision Ref:** [`STORY-SCR-CAPY-00-infra-router-env-token.md`](../STORY-SCR-CAPY-00-infra-router-env-token.md) Scope §«Реестр кошельков»; Story AC #4, #5  
---

## Task: implement — Capybara wallet registry (tristan/bastian/parent)

### Цель
Резолвить имя кошелька → `{address, privateKey}` для `tristan`/`bastian` и `{address}` для `parent`; неизвестное имя → ошибка; private keys не логируются.

### Почему это важно
Action stories CAPY-01/02 принимают имя кошелька как параметр; registry — единая точка резолва без дублирования env keys.

### Факты из кода
1. Key masking при signer creation: [`scripts/lib/utils/EthersUtils.js:46-47`](../../../../../../../lib/utils/EthersUtils.js#L46) — `key.substring(0, 10)...`.
2. Config keys defined in story Scope: `TRISTAN_*`, `BASTIAN_*`, `PARENT_ADDRESS` (t01 config).
3. `grep WalletRegistry scripts/` → **отсутствует** (2026-06-30).

### Gap / Проблема
Нет реестра кошельков; EthersUtils знает только deployer/seller из deploy config.

### AC/DoD
- [ ] (P0) `WalletRegistry.resolve(name)` → `{ address, privateKey }` для `tristan`, `bastian` (case-insensitive).
- [ ] (P0) `WalletRegistry.resolve('parent')` → `{ address }` без privateKey.
- [ ] (P0) Неизвестное имя → throw с понятным сообщением (Story AC #4).
- [ ] (P0) Логи/debug **не** содержат полный private key — mask как EthersUtils L47 (Story AC #5).
- [ ] (P1) Story AC #4, #5.

### Где менять код
- `scripts/lib/capybara/WalletRegistry.js` (new)
- Uses: `scripts/lib/capybara/config/index.js`, [`scripts/lib/utils/Logger.js`](../../../../../../../lib/utils/Logger.js)

### Out of scope
- ERC20 transfer (t04)
- Router dispatch (t05)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
test -f scripts/lib/capybara/WalletRegistry.js
npm run test:unit -- --grep 'capybara.*wallet'
```
