# STORY-SCR-CAPY-MINT-02 — Extract mint module (логика вне HTML)

## Meta
- **Key:** `STORY-SCR-CAPY-MINT-02-extract-mint-module`
- **Epic:** `EPIC-SCR-CAPY-MINT`
- **Status:** 🟢 Done (P3 2026-10-12T10:18:04Z)
- **Depends:** MINT-01
- **Blocks:** MINT-03
- **Gap:** [gap-capy-mint-frontend-vs-target-2026-10-12.md](../../../../../analysis/gap-capy-mint-frontend-vs-target-2026-10-12.md) · G2, G3, G4, T4–T6
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-mint/STORY-SCR-CAPY-MINT-02-extract-mint-module.md`
- **Package:** `pkg-000013-20261012-capy-mint-02-extract`

## Зачем простыми словами
Вся mint-логика сейчас в inline `<script>` HTML. Нужен отдельный структурированный JS: валидация → provider/wallet → `Contract(адрес из config).mint` → статус/ошибки. Без смешивания с Hardhat-деплоем.

## Scope
- Создать `capybara/scripts/capybara-mint.js`.
- Читать константы из `capybara-mint-config.js` (MINT-01), **не** дублировать адрес/RPC.
- Перенести поведение из текущего HTML (сохранить семантику):
  - валидация PK (`0x…`), `to` (42 chars), amount > 0
  - `JsonRpcProvider(POLYGON_RPC_URL)` + `Wallet(privateKey, provider)`
  - `Contract(CAPY_TOKEN_ADDRESS, MINT_ABI, wallet)`
  - `parseUnits(amount, TOKEN_DECIMALS)` → `mint(to, amountWei, { gasPrice })`
  - `tx.wait()`; ссылка explorer; mapping типичных ошибок (invalid key / insufficient funds / revert / invalid address)
- UI-hooks: функции, которые HTML сможет вызвать (напр. `runMint({…})`, `showStatus` callback или DOM ids как сейчас) — без обязательного framework.
- **Запрещено:** `require("hardhat")`, чтение artifacts, импорт/правка `deploy.js`, `delpoy-family-token.js`, `deploy-factory.js`.
- HTML wire (удаление inline) — **MINT-03**; в этой story модуль должен быть готов к подключению.

## Acceptance Criteria
- [x] `capybara/scripts/capybara-mint.js` существует и использует config-константы (адрес/RPC не захардкожены повторно в mint.js)
- [x] Путь вызова: `ethers.Contract(CAPY_TOKEN_ADDRESS, …).mint(…)` — без `contract.deploy`
- [x] Нет зависимостей на Hardhat / deploy-скрипты
- [x] Валидация + error mapping эквивалентны текущему HTML (или явно улучшены с комментарием)
- [x] Модуль экспортирует точку входа для form submit (имя зафиксировать в коде + одном комментарии)

## Вне scope
- Удаление inline из HTML (MINT-03)
- Смена auth на MetaMask (G7)
- Unit-тесты в mocha для браузерного файла (ручной smoke — gate MINT-03)
- Solidity / FamilyToken

## Точки в коде (ожидаемые)
- `capybara/scripts/capybara-mint.js` — **создать**
- `capybara/scripts/capybara-mint-config.js` — consume (MINT-01)
- Источник поведения: `capybara/scripts/capybara-mint-v2.html` L403–499
- **Не трогать:** `capybara/scripts/deploy.js`, `delpoy-family-token.js`

## Task queue (pkg-000013)

| # | Task | Status |
|---|------|--------|
| t01 | [task-scr-capybara-t01-scaffold-mint-js-config](task-scr-capybara-t01-scaffold-mint-js-config/README.md) | ✅ Done |
| t02 | [task-scr-capybara-t02-mint-validation-helpers](task-scr-capybara-t02-mint-validation-helpers/README.md) | ✅ Done |
| t03 | [task-scr-capybara-t03-provider-wallet-contract-mint](task-scr-capybara-t03-provider-wallet-contract-mint/README.md) | ✅ Done |
| t04 | [task-scr-capybara-t04-status-error-entry](task-scr-capybara-t04-status-error-entry/README.md) | ✅ Done |
| t05 | [task-scr-capybara-t05-boundary-vs-deploy-scripts](task-scr-capybara-t05-boundary-vs-deploy-scripts/README.md) | ✅ Done |
| t06 | [task-scr-capybara-t06-audit-backlog-subtask-checkboxes](task-scr-capybara-t06-audit-backlog-subtask-checkboxes/README.md) | ✅ Done (`capymint02_audit_followup`) |

## Validation Gate
- [x] `test -f capybara/scripts/capybara-mint.js`
- [x] Review: Contract(address from config).mint; no hardhat; deploy scripts untouched
**Validated:** PASS 2026-10-12T10:18:04Z · npm test 147 passing  
**Gate stub:** [story-acceptance-gate-STORY-SCR-CAPY-MINT-02-extract-mint-module.md](story-acceptance-gate-STORY-SCR-CAPY-MINT-02-extract-mint-module.md)
