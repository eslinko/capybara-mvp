# Story acceptance gate — STORY-SCR-CAPY-00-infra-router-env-token

- **Story:** STORY-SCR-CAPY-00 — Инфраструктура Capybara: router, `capybara.env`, $CAPY ERC20-loader
- **Package:** `pkg-000001-20260630-capy-00-infra.yaml`
- **Result:** PASS
- **Date:** 2026-06-30T20:05:10Z

## AC checklist (verbatim from backlog / pipeline story)

| AC | Status | Evidence |
|----|--------|----------|
| `scripts/capybara.env` загружается через Capybara env-loader; отсутствие required-ключа → понятная ошибка и ненулевой exit | PASS | `scripts/lib/capybara/env-path.js`, `scripts/lib/capybara/config/build.js` validateEnv + exit; test `env-config.test.js` |
| Provider строится из `CAPY_RPC_URL`; при расхождении `chainId` с `CAPY_CHAIN_ID` — warning в лог, не падение | PASS | `scripts/lib/capybara/ProviderFactory.js`; test `provider.test.js` chainId mismatch warn |
| ERC20-обёртка читает `balanceOf`/`decimals`/`symbol` $CAPY по `CAPY_TOKEN_ADDRESS` | PASS | `scripts/lib/capybara/CapyToken.js`; test `capy-token.test.js` |
| Реестр кошельков резолвит `tristan`/`bastian` в `{address, privateKey}` и `parent` в `{address}`; неизвестное имя → ошибка | PASS | `scripts/lib/capybara/WalletRegistry.js`; test `wallet-registry.test.js` |
| Приватные ключи **не** логируются (маскирование как в EthersUtils.getSigner) | PASS | `ProviderFactory.maskPrivateKey`, `WalletRegistry` debug logs; tests `provider.test.js`, `wallet-registry.test.js` |
| `CAPYBARA_ACTION=<n>` роутит в action-handler; неизвестный action → ошибка со списком доступных | PASS | `scripts/capybara.js`, `CapybaraRouter`, `CapybaraActionsManager`; test `router.test.js` |
| Покрыто offline-тестами (mock provider + mock token); без реальной сети | PASS | `scripts/tests/unit/capybara/*.test.js` — 19 passing |

## Commands (live verification 2026-06-30T20:05:10Z)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project scripts --verify
npx mocha 'scripts/tests/unit/capybara/*.test.js' --config scripts/tests/.mocharc.json
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project scripts --verify --check-dates
```
