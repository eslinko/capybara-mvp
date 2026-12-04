# STORY-SCR-CAPY-MINT-01 — Mint constants SSOT (address + Polygon RPC + peers)

## Meta
- **Key:** `STORY-SCR-CAPY-MINT-01-mint-constants-ssot`
- **Epic:** `EPIC-SCR-CAPY-MINT`
- **Status:** 🟢 Done (P3 2026-10-12T10:10:31Z)
- **Depends:** —
- **Blocks:** MINT-02, MINT-03
- **Gap:** [gap-capy-mint-frontend-vs-target-2026-10-12.md](../../../../../analysis/gap-capy-mint-frontend-vs-target-2026-10-12.md) · G1, G6, T3
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-mint/STORY-SCR-CAPY-MINT-01-mint-constants-ssot.md`
- **decision_ref:**
  - `capybara/docs/tasks/backlog-stories/capybara-mint/STORY-SCR-CAPY-MINT-01-mint-constants-ssot.md`
  - `capybara/docs/tasks/backlog-stories/capybara-mint/EPIC-SCR-CAPY-MINT.md`
- **Package:** `pkg-000012-20261012-capy-mint-01-constants`

## Зачем простыми словами
Сейчас адрес контракта и RPC захардкожены дважды внутри HTML (info-box + `const`). Нужна **одна** удобная зона констант: адрес $CAPY, Polygon RPC рядом с ним, explorer, decimals, ABI — чтобы менять в одном месте и не дублировать.

## Scope
- Создать `capybara/scripts/capybara-mint-config.js` (имя зафиксировано здесь) с экспортом констант для браузера (UMD/global или plain `const` + script order — выбрать паттерн, совместимый с CDN ethers без bundler).
- Обязательные константы в **одном** файле рядом:
  - `CAPY_TOKEN_ADDRESS` — задеплоенный токен; default = текущий из HTML `0xFF5053F2bE129c7A1BbcA839a93ebB027e80eF5a`
  - `POLYGON_RPC_URL` — строка RPC (не `https://polygon-rpc.com/` как единственный боевой без оговорки; комментарий как в `.env.example`: Ankr/Alchemy; **не** коммитить API-ключ)
  - `POLYGON_TX_EXPLORER_BASE` — base URL tx links (`https://polygonscan.com/tx/`)
  - `TOKEN_DECIMALS` — `8` (как `CapybaraToken.decimals`)
  - `MINT_ABI` — минимум `mint(address,uint256)`; допускается расширение view (`decimals`/`symbol`/`owner`) для диагностики
  - опционально `POLYGON_CHAIN_ID` = `137`
- Файл **не** импортирует Hardhat / artifacts / `deploy.js`.
- HTML в этой story **можно** ещё не переключать на config (переключение — MINT-03); config должен быть загружаем отдельно и содержать полный SSOT.

## Acceptance Criteria
- [x] Файл `capybara/scripts/capybara-mint-config.js` существует
- [x] Все обязательные константы объявлены в одном модуле/зоне (адрес + RPC + explorer + decimals + ABI)
- [x] Нет секретов API-ключа в закоммиченном значении RPC (placeholder или публичный endpoint + комментарий «подставь ключ локально»)
- [x] Default `CAPY_TOKEN_ADDRESS` совпадает с текущим адресом в `capybara-mint-v2.html` (на момент старта story)
- [x] Нет `require("hardhat")` / чтения `artifacts/` в config-файле

## Вне scope
- Extract mint-логики (MINT-02)
- Правка HTML wire (MINT-03)
- MetaMask; изменение Solidity; правка `deploy.js` / `delpoy-family-token.js`
- Синхронизация с `CAPY_TOKEN_ADDRESS` в `capybara/.env` через runtime (браузер не читает `.env`)

## Точки в коде (ожидаемые)
- `capybara/scripts/capybara-mint-config.js` — **создать**
- Сверка: `capybara/scripts/capybara-mint-v2.html` L404–410 (текущие inline константы)
- Контракт: `capybara/contracts/CapybaraToken.sol` (`decimals` = 8, `mint`)

## Task queue (pkg-000012)

| # | Task | Status |
|---|------|--------|
| t01 | [task-scr-capybara-t01-scaffold-mint-config-export](task-scr-capybara-t01-scaffold-mint-config-export/README.md) | ✅ Done |
| t02 | [task-scr-capybara-t02-mint-constants-scalars](task-scr-capybara-t02-mint-constants-scalars/README.md) | ✅ Done |
| t03 | [task-scr-capybara-t03-mint-abi-fragment](task-scr-capybara-t03-mint-abi-fragment/README.md) | ✅ Done |
| t04 | [task-scr-capybara-t04-story-acceptance-verification](task-scr-capybara-t04-story-acceptance-verification/README.md) | ✅ Done |

## Validation Gate
- [x] `test -f capybara/scripts/capybara-mint-config.js`
- [x] Review: адрес + RPC + explorer + decimals + ABI в одном файле; нет hardhat; нет API-ключа в git
**Validated:** PASS 2026-10-12T10:10:31Z · npm test 147 passing  
**Gate stub:** [story-acceptance-gate-STORY-SCR-CAPY-MINT-01-mint-constants-ssot.md](story-acceptance-gate-STORY-SCR-CAPY-MINT-01-mint-constants-ssot.md)
