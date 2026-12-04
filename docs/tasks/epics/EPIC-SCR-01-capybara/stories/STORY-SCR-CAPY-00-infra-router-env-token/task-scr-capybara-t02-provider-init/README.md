## Task workspace — `task-scr-capybara-t02-provider-init`

- Story: [`../STORY-SCR-CAPY-00-infra-router-env-token.md`](../STORY-SCR-CAPY-00-infra-router-env-token.md)
- Prerequisite: t01 env-loader-config

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** done  
**Wave:** `pkg-000001-20260630-capy-00-infra`  
**Skill declared:** javascript-pro  
**Decision Ref:** [`STORY-SCR-CAPY-00-infra-router-env-token.md`](../STORY-SCR-CAPY-00-infra-router-env-token.md) Scope §«Provider-init из env»; Story AC #2  
---

## Task: implement — Capybara provider from CAPY_RPC_URL

### Цель
Построить `ethers.JsonRpcProvider(CAPY_RPC_URL)` из capybara config, проверить связь (`getNetwork`/`getBlockNumber`), сверить `chainId` с `CAPY_CHAIN_ID` (warn при расхождении, не throw).

### Почему это важно
Capybara работает вне `hardhat --network`; provider — первый runtime-зависимый компонент router DI chain.

### Факты из кода
1. Fallback JsonRpcProvider pattern: [`scripts/deploy_full.js:166-176`](../../../../../../../deploy_full.js#L166) — env RPC URL branch.
2. Connection test: [`scripts/deploy_full.js:181-182`](../../../../../../../deploy_full.js#L181) — `getNetwork()` + `getBlockNumber()`.
3. RpcProviderManager only for chainId 137: [`scripts/lib/utils/RpcProviderManager.js:121-122`](../../../../../../../lib/utils/RpcProviderManager.js#L121) — `shouldUseFallback()`.
4. Story «Вне scope»: RpcProviderManager — **только** если `CAPY_CHAIN_ID=137`; иначе plain JsonRpcProvider.

### Gap / Проблема
Нет модуля инициализации provider для capybara env; deploy_full завязан на Hardhat provider first.

### AC/DoD
- [ ] (P0) `ProviderFactory` (или эквивалент) создаёт provider из `config.rpc.url` (`CAPY_RPC_URL`).
- [ ] (P0) Вызывает `getNetwork()` и `getBlockNumber()` для проверки связи.
- [ ] (P0) При `Number(network.chainId) !== Number(config.chainId)` — **warning** через [`Logger`](../../../../../../../lib/utils/Logger.js), без throw (Story AC #2).
- [ ] (P1) Если `CAPY_CHAIN_ID === 137` — опционально wire `RpcProviderManager` per story «Вне scope» note; иначе skip.
- [ ] (P1) Story AC #2 полностью.

### Где менять код
- `scripts/lib/capybara/ProviderFactory.js` (new)
- Depends on: `scripts/lib/capybara/config/index.js` (t01)

### Out of scope
- Wallet registry (t03)
- CapyToken (t04)
- Hardhat network table changes

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
test -f scripts/lib/capybara/ProviderFactory.js
npm run test:unit -- --grep 'capybara.*provider'
```
