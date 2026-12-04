# EPIC-SCR-CAPY-MINT — Operator $CAPY mint UI (static HTML + JS)

> **Профиль:** mint · **Префикс story:** `STORY-SCR-CAPY-MINT-01..06`  
> **Gap SSOT:** [gap-capy-mint-frontend-vs-target-2026-10-12.md](../../../analysis/gap-capy-mint-frontend-vs-target-2026-10-12.md)  
> **Validation 01–04:** [VALIDATION-MINT-01-04-2026-10-12.md](VALIDATION-MINT-01-04-2026-10-12.md)  
> **TECH (Matrix terminal):** [TECH-mint-matrix-debug-terminal.md](TECH-mint-matrix-debug-terminal.md)  
> **Roadmap:** [ROADMAP.md](../ROADMAP.md) · Phase F

## Зачем

Локальный операторский инструмент доэммиссии $CAPY на **уже задеплоенном** `CapybaraToken`: фронт остаётся, логика вынесена в отдельный JS, адрес контракта и Polygon RPC (и соседние константы) — в одном удобном SSOT. После MINT-01..04 добавлен контур **наблюдаемости**: Matrix debug terminal + видимый status (MINT-05/06). **Не** путать с Hardhat-деплоем (`deploy.js`) и с созданием FamilyToken (`delpoy-family-token.js`).

## Архитектурный контракт

```
capybara/scripts/capybara-mint-config.js   ← константы (address, RPC, explorer, decimals, ABI)
        │
        ▼
capybara/scripts/capybara-mint.js          ← validate + provider/wallet + Contract.mint
                                           ← (+ MINT-06) appendMintDebug / instrument
        │
        ▼
capybara/scripts/capybara-mint-v2.html     ← разметка + script tags
                                           ← (+ MINT-06) #status visible + #mintDebugTerminal
        │
        ▼
CapybaraToken.mint(to, amount)             ← on-chain доэммиссия (onlyOwner)
```

## Stories

| # | Story | Depends | Notes |
|---|-------|---------|-------|
| 01 | [MINT-01 — mint constants SSOT](STORY-SCR-CAPY-MINT-01-mint-constants-ssot.md) | — | 🟢 Done · G1, G6, T3 |
| 02 | [MINT-02 — extract mint module](STORY-SCR-CAPY-MINT-02-extract-mint-module.md) | MINT-01 | 🟢 Done · G2–G4, T4–T6 |
| 03 | [MINT-03 — wire HTML to module](STORY-SCR-CAPY-MINT-03-wire-html-to-module.md) | MINT-01, MINT-02 | 🟢 Done · T1, T2 |
| 04 | [MINT-04 — operator docs](STORY-SCR-CAPY-MINT-04-operator-docs.md) | MINT-03 | 🟢 Done · G8 |
| 05 | [MINT-05 — Matrix terminal brief](STORY-SCR-CAPY-MINT-05-matrix-terminal-brief.md) | MINT-01..04 | 🔵 Backlog · постановка |
| 06 | [MINT-06 — Matrix terminal impl](STORY-SCR-CAPY-MINT-06-matrix-terminal-impl.md) | MINT-05 + TECH | 🔵 Backlog · реализация |

## Epic Goal

- [x] Одна зона констант: `CAPY_TOKEN_ADDRESS`, `POLYGON_RPC_URL`, explorer, decimals, ABI (+ chainId при необходимости)
- [x] Mint-логика в отдельном `.js`; HTML без inline mint
- [x] Реальный `mint` по адресу задеплоенного контракта; deploy/family-token скрипты не тронуты
- [x] Операторская дока: как открыть UI, где править константы, карта «не путать с deploy»
- [ ] Matrix debug terminal под кнопками + видимый `#status`; полный blockchain/error след (MINT-05/06)

## Порядок

MINT-01 → MINT-02 → MINT-03 → MINT-04 → **VALIDATION** → MINT-05 → **TECH** → MINT-06.

## Зависит от

Задеплоенный `CapybaraToken` на Polygon (адрес в config `0xFF5053F2…EF5a`). Не блокируется ACT / CAPYUI.

## Вне scope эпика

MetaMask / WalletConnect; коммит API-ключей RPC; рефактор `deploy.js` / `delpoy-family-token.js`; FamilyToken / NFT mint; изменение Solidity; CI browser E2E.
