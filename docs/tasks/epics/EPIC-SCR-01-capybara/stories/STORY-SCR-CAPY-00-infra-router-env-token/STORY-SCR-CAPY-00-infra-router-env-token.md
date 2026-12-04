# STORY-SCR-CAPY-00 — Инфраструктура Capybara: router, `capybara.env`, $CAPY ERC20-loader

## Meta
- **Key:** `STORY-SCR-CAPY-00-infra-router-env-token`
- **Epic:** `EPIC-SCR-01-capybara`
- **Status:** 🟢 Done (P3 2026-06-30, gate PASS)
- **source:** `backlog-stories/capybara/STORY-SCR-CAPY-00-infra-router-env-token.md`
- **Источник:** интервью PA 2026-06-30; shaping из [runtime-infrastructure](../../../../../runtime-infrastructure/README.md)
- **Зависит от:** — (фундамент; от него зависят CAPY-01, CAPY-02)
- **Execution skill:** `javascript-pro`
- **Decision Ref:** [`backlog-stories/capybara/STORY-SCR-CAPY-00-infra-router-env-token.md`](../../../../../backlog-stories/capybara/STORY-SCR-CAPY-00-infra-router-env-token.md) · [runtime-infrastructure/README.md](../../../../../runtime-infrastructure/README.md)

## Зачем простыми словами
Прежде чем делать действия с $CAPY, нужен общий фундамент: отдельный конфиг `scripts/capybara.env`, подключение к сети, обёртка над токеном $CAPY (узнать баланс, перевести, прочитать события) и реестр кошельков (Tristan, Bastian, parent). Всё это переиспользует готовые кубики из `deploy_full`, но живёт в своём пространстве Capybara и не трогает деплойный `scripts/.env`.

## Решения интервью (PA 2026-06-30)
- **$CAPY = стандартный ERC20** → минимальный ABI в коде, без artifact-файла.
- **Сеть configurable через `capybara.env`** → `CAPY_RPC_URL` + `CAPY_CHAIN_ID`, provider строится напрямую `new ethers.JsonRpcProvider(...)` (не зависит от `hardhat --network`).
- **Dispatch как `deploy_full`** → `CAPYBARA_ACTION=<n>` + `CapybaraRouter` + `ActionsManager`-аналог.

## Scope
- **Env-loader Capybara:** модуль-аналог [`lib/env-path.js`](../../../../../../lib/env-path.js) для `scripts/capybara.env` (свой канонический путь); загрузка через `dotenv`.
- **Config-объект Capybara:** валидируемая обёртка над `capybara.env` (по образцу [`lib/config/index.js`](../../../../../../lib/config/index.js)) с ключами: приватные ключи и адреса `TRISTAN`/`BASTIAN`, адрес токена `CAPY_TOKEN_ADDRESS`, `PARENT_ADDRESS`, `CAPY_RPC_URL`, `CAPY_CHAIN_ID`. Required-проверка с понятной ошибкой.
- **Provider-init из env:** построить `ethers.JsonRpcProvider(CAPY_RPC_URL)`, проверить связь (`getNetwork`/`getBlockNumber`), сверить `chainId` с `CAPY_CHAIN_ID` (warn при расхождении). По образцу fallback-ветки [`deploy_full.js` initializeProvider](../../../../../../deploy_full.js#L166).
- **Реестр кошельков:** резолв «имя кошелька → {address, privateKey}» для `tristan`/`bastian` + `parent` (только address). Имя кошелька — входной параметр действий.
- **$CAPY ERC20-обёртка** (новый модуль, напр. `lib/capybara/CapyToken.js`): минимальный ABI (`balanceOf`, `transfer`, `decimals`, `symbol`, событие `Transfer`); методы `getBalance(addr)`, `transfer(fromWallet, toAddr, amount)`, `queryTransfers(filter, fromBlock, toBlock)`. Signer создаётся **новым** `Wallet` на каждый вызов (правило nonce — [EthersUtils.getSigner](../../../../../../lib/utils/EthersUtils.js#L35)).
- **CapybaraRouter + dispatch:** класс по образцу [`DeployRouter`](../../../../../../deploy_full.js#L70): `initialize()` (provider → config → token → wallets), `route(action)`; CLI-вход `CAPYBARA_ACTION` (как [deploy_full CLI](../../../../../../deploy_full.js#L344)).
- **Logger:** переиспользовать singleton [`lib/utils/Logger.js`](../../../../../../lib/utils/Logger.js) (не дублировать).

## Вне scope
- Сами действия 1/2 — отдельные story (CAPY-01, CAPY-02).
- RPC fallback `RpcProviderManager` — он включается только на Polygon mainnet (chainId 137, [RpcProviderManager.shouldUseFallback](../../../../../../lib/utils/RpcProviderManager.js#L121)); подключать только если `CAPY_CHAIN_ID=137`, иначе не требуется.
- Деплой/верификация $CAPY.

## Точки в коде (текущее состояние)
- **Нет** Capybara-кода: `find scripts -iname "*capybara*"` → пусто (verified 2026-06-30).
- **Нет ERC20-слоя:** [`EthersUtils.getBalance`](../../../../../../lib/utils/EthersUtils.js#L176) возвращает только **нативный** баланс; [`ContractManager`](../../../../../../lib/services/ContractManager.js#L37) грузит контракты из `artifacts/contracts/<Name>.sol/<Name>.json` — для произвольного ERC20 нужен новый minimal-ABI путь.
- **Env SSOT сейчас** — [`lib/env-path.js`](../../../../../../lib/env-path.js#L6) жёстко указывает `scripts/.env`; `capybara.env` ещё не существует.
- **Образец router/DI** — [`deploy_full.js` DeployRouter.initialize](../../../../../../deploy_full.js#L88).
- **ethers v6** доступен как `require('hardhat').ethers` (через `@nomicfoundation/hardhat-toolbox` в [package.json](../../../../../../../package.json)); прямого `ethers` в deps нет.

## Acceptance Criteria
- [ ] `scripts/capybara.env` загружается через Capybara env-loader; отсутствие required-ключа → понятная ошибка и ненулевой exit (по образцу [config validateEnv](../../../../../../lib/config/index.js#L26)).
- [ ] Provider строится из `CAPY_RPC_URL`; при расхождении `chainId` с `CAPY_CHAIN_ID` — warning в лог, не падение.
- [ ] ERC20-обёртка читает `balanceOf`/`decimals`/`symbol` $CAPY по `CAPY_TOKEN_ADDRESS`.
- [ ] Реестр кошельков резолвит `tristan`/`bastian` в `{address, privateKey}` и `parent` в `{address}`; неизвестное имя → ошибка.
- [ ] Приватные ключи **не** логируются (маскирование как в [EthersUtils.getSigner](../../../../../../lib/utils/EthersUtils.js#L46)).
- [ ] `CAPYBARA_ACTION=<n>` роутит в action-handler; неизвестный action → ошибка со списком доступных.
- [ ] Покрыто offline-тестами (mock provider + mock token, по образцу [tests/helpers/MockWeb3](../../../../../../tests/helpers/MockWeb3.js), [MockContractManager](../../../../../../tests/helpers/MockContractManager.js)); без реальной сети.

## Парадигма-якорь
[runtime-infrastructure 01–02 + 05](../../../../../runtime-infrastructure/01-architecture-overview.md) — router/DI, provider/signer/nonce, config/env/log.
