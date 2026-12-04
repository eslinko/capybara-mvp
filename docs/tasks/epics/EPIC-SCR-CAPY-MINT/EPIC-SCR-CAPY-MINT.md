# EPIC-SCR-CAPY-MINT — Operator $CAPY mint UI (static HTML + JS)

> **Профиль:** mint · **Префикс story:** `STORY-SCR-CAPY-MINT-01..04`  
> **Gap SSOT:** [gap-capy-mint-frontend-vs-target-2026-10-12.md](../../../analysis/gap-capy-mint-frontend-vs-target-2026-10-12.md)  
> **Backlog source:** [backlog-stories/capybara-mint/EPIC-SCR-CAPY-MINT.md](../../backlog-stories/capybara-mint/EPIC-SCR-CAPY-MINT.md)  
> **Active pkg (wave MINT-06):** `pkg-000017-20261012-capy-mint-06-impl`  
> **Operator doc:** [README-mint.md](../../../../scripts/README-mint.md)

## Зачем

Локальный операторский инструмент доэммиссии $CAPY на **уже задеплоенном** `CapybaraToken`: фронт остаётся, логика вынесена в отдельный JS, адрес контракта и Polygon RPC (и соседние константы) — в одном удобном SSOT. **Не** путать с Hardhat-деплоем (`deploy.js`) и с созданием FamilyToken (`delpoy-family-token.js`).

## Архитектурный контракт

```
capybara/scripts/capybara-mint-config.js   ← константы (address, RPC, explorer, decimals, ABI)
        │
        ▼
capybara/scripts/capybara-mint.js          ← validate + provider/wallet + Contract.mint
        │
        ▼
capybara/scripts/capybara-mint-v2.html     ← разметка + script tags (без inline mint-логики)
        │
        ▼
CapybaraToken.mint(to, amount)             ← on-chain доэммиссия (onlyOwner)
```

## Stories

| # | Story | Depends | Pipeline | Status |
|---|-------|---------|----------|--------|
| 01 | [MINT-01 — mint constants SSOT](stories/STORY-SCR-CAPY-MINT-01-mint-constants-ssot/STORY-SCR-CAPY-MINT-01-mint-constants-ssot.md) | — | pipeline | 🟢 Done (pkg-000012, 2026-10-12T10:10:31Z) |
| 02 | [MINT-02 — extract mint module](stories/STORY-SCR-CAPY-MINT-02-extract-mint-module/STORY-SCR-CAPY-MINT-02-extract-mint-module.md) | MINT-01 | pipeline | 🟢 Done (pkg-000013, 2026-10-12T10:18:04Z) |
| 03 | [MINT-03 — wire HTML to module](stories/STORY-SCR-CAPY-MINT-03-wire-html-to-module/STORY-SCR-CAPY-MINT-03-wire-html-to-module.md) | MINT-01, MINT-02 | pipeline | 🟢 Done (pkg-000014, 2026-10-12T10:28:20Z) |
| 04 | [MINT-04 — operator docs](stories/STORY-SCR-CAPY-MINT-04-operator-docs/STORY-SCR-CAPY-MINT-04-operator-docs.md) | MINT-03 | pipeline | 🟢 Done (pkg-000015, 2026-10-12T10:34:28Z) |
| 05 | [MINT-05 — Matrix terminal brief](stories/STORY-SCR-CAPY-MINT-05-matrix-terminal-brief/STORY-SCR-CAPY-MINT-05-matrix-terminal-brief.md) | MINT-01..04 | pipeline | 🟢 Done (pkg-000016, 2026-10-12T11:04:32Z) |
| 06 | [MINT-06 — Matrix terminal impl](stories/STORY-SCR-CAPY-MINT-06-matrix-terminal-impl/STORY-SCR-CAPY-MINT-06-matrix-terminal-impl.md) | MINT-05 + TECH | pipeline | 🟢 Done (pkg-000017, 2026-10-12T11:16:13Z) |

Backlog stubs: [capybara-mint/](../../backlog-stories/capybara-mint/).

## Epic Goal

- [x] Одна зона констант: `CAPY_TOKEN_ADDRESS`, `POLYGON_RPC_URL`, explorer, decimals, ABI (+ chainId при необходимости)
- [x] Mint-логика в отдельном `.js`; HTML без inline mint
- [ ] Реальный `mint` по адресу задеплоенного контракта; deploy/family-token скрипты не тронуты
- [x] Операторская дока: как открыть UI, где править константы, карта «не путать с deploy»

## Порядок

MINT-01 → MINT-02 → MINT-03 → MINT-04.

## Зависит от

Задеплоенный `CapybaraToken` на Polygon (адрес известен; сейчас в HTML `0xFF5053F2…EF5a`). Не блокируется ACT / CAPYUI.

## Вне scope эпика

MetaMask / WalletConnect; коммит API-ключей RPC; рефактор `deploy.js` / `delpoy-family-token.js`; FamilyToken / NFT mint; изменение Solidity; CI browser E2E.
