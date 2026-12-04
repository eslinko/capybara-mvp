# Interview SSOT — CAPY actions 51/52 (contract deploy + mint)

- **Дата:** 2026-10-12  
- **Тип:** product + tech interview decisions (не execute)  
- **Epic:** [EPIC-SCR-CAPY-TKN.md](EPIC-SCR-CAPY-TKN.md)

## Решения оператора

| # | Тема | Решение |
|---|------|---------|
| — | Семья | `5*` = contract scope (reuse в коде); **51** deploy; **52** additional mint |
| — | Deployer | `DEPLOYER_ADDRESS`, `DEPLOYER_PRIVATE_KEY` в `capybara/.env` |
| — | После 51 | удобный лог адреса + явная инструкция скопировать в `CAPY_TOKEN_ADDRESS` |
| — | 52 inputs | `CAPYBARA_AMOUNT` (human $CAPY, 8 decimals); `CAPYBARA_TO` optional → default `DEPLOYER_ADDRESS` |
| 1 | Token @ 51 | `CAPY_TOKEN_ADDRESS` **не** required для action 51 |
| 2 | CAPY_MODE | **mock** = только симуляция (no on-chain); on-chain только **`gfl_reality`** |
| 3 | Env names | как выше (подтверждено) |
| 4 | Bytecode | **A** Hardhat artifact `artifacts/contracts/CapybaraToken.sol/CapybaraToken.json` |
| 5 | Голый `5` | **A** ошибка: укажи 51 или 52 |
| 6 | Journal | **A** NDJSON `token_deployed` / `token_minted` в mock и reality |
| 7 | Token @ 52 | **A** `CAPY_TOKEN_ADDRESS` **required** |
| 8 | HTML mint | **A** parallel; этот пакет HTML не трогает |

## Дефолты интервьюера (не оспорены)

- TTY confirm перед real deploy/mint в `gfl_reality` (как actions 2/3/4).
- Normalize private key: с `0x` и без (как `normalizePrivateKey` в `packages/core/src/config/build.js`).
- Amount format: human units → `parseUnits(..., 8)` как остальные CAPY actions.
- Entry: `node capybara/cli/capybara.js` + `CAPYBARA_ACTION=51|52`.
