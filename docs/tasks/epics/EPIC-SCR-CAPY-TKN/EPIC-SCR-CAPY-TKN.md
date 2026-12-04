# EPIC-SCR-CAPY-TKN — Contract ops: deploy (51) + additional mint (52)

> **Профиль:** tkn · **Префикс story:** `STORY-SCR-CAPY-TKN-01..05`  
> **CLI:** `CAPYBARA_ACTION=51` (deploy), `CAPYBARA_ACTION=52` (mint); голый `5` → ошибка  
> **Interview SSOT:** [INTERVIEW-CAPY-TKN-51-52-2026-10-12.md](../../backlog-stories/capybara-tkn/INTERVIEW-CAPY-TKN-51-52-2026-10-12.md)  
> **Backlog source:** [EPIC-SCR-CAPY-TKN.md](../../backlog-stories/capybara-tkn/EPIC-SCR-CAPY-TKN.md)  
> **Active pkg (wave TKN-05 Done):** `pkg-000022-20261013-capy-tkn-05-journal-manual-tests` (TKN-04 stays Done on pkg-000021)  
> **Не путать** с браузерным mint UI (Phase F / `scripts/capybara-mint*`) — parallel, out of this epic.

## Зачем

Операторский CLI для жизненного цикла контракта $CAPY: **задеплоить** `CapybaraToken` и **доэмитить** токены, в той же системе actions 0–4 (router, `CAPY_MODE`, journal), а не через отдельный HTML/костыльный RPC.

## Архитектурный контракт

```
CAPYBARA_ACTION=51|52
        │
        ▼
CapybaraActionsManager
  ├── shared ContractOps (5* reuse): artifact, deployer wallet, mock gate, TTY
  ├── 51 DeployCapybaraToken → on-chain deploy (gfl_reality) / simulate (mock)
  └── 52 MintCapybaraToken  → Contract(CAPY_TOKEN_ADDRESS).mint(to, amount)
        │
        ▼
journal NDJSON: token_deployed | token_minted
```

## Stories

| # | Story | Depends | Pipeline | Status |
|---|-------|---------|----------|--------|
| 01 | [TKN-01 — config + registry 5x](stories/STORY-SCR-CAPY-TKN-01-config-registry-5x/STORY-SCR-CAPY-TKN-01-config-registry-5x.md) | — | pipeline | 🟢 Done (pkg-000018, 2026-10-13T11:13:26Z) |
| 02 | [TKN-02 — shared ContractOps](stories/STORY-SCR-CAPY-TKN-02-contract-ops-shared/STORY-SCR-CAPY-TKN-02-contract-ops-shared.md) | TKN-01 | pipeline | 🟢 Done (pkg-000019, 2026-10-13T12:19:50Z) |
| 03 | [TKN-03 — action 51 deploy](stories/STORY-SCR-CAPY-TKN-03-action51-deploy/STORY-SCR-CAPY-TKN-03-action51-deploy.md) | TKN-02 | pipeline | 🟢 Done (pkg-000020, 2026-10-13T12:41:41Z) |
| 04 | [TKN-04 — action 52 mint](stories/STORY-SCR-CAPY-TKN-04-action52-mint/STORY-SCR-CAPY-TKN-04-action52-mint.md) | TKN-02 | pipeline | 🟢 Done (pkg-000021, 2026-10-13T13:02:53Z) |
| 05 | [TKN-05 — journal + manual](stories/STORY-SCR-CAPY-TKN-05-journal-manual-tests/STORY-SCR-CAPY-TKN-05-journal-manual-tests.md) | TKN-03, TKN-04 | pipeline | 🟢 Done (pkg-000022, 2026-10-13T13:20:53Z) |

## Epic Goal

- [x] `51` / `52` в action map; `5` → понятная ошибка
- [x] `DEPLOYER_ADDRESS` / `DEPLOYER_PRIVATE_KEY`; для 51 `CAPY_TOKEN_ADDRESS` не required; для 52 — required
- [x] mock = simulate only; on-chain только `gfl_reality` + TTY confirm
- [x] 51: deploy из Hardhat artifact; лог адреса + инструкция → `CAPY_TOKEN_ADDRESS`
- [x] 52: `CAPYBARA_AMOUNT` + опц. `CAPYBARA_TO` (default deployer)
- [x] Journal `token_deployed` / `token_minted`; USER-MANUAL § 51/52; unit tests green

## Порядок

TKN-01 → TKN-02 → (TKN-03 ∥ TKN-04) → TKN-05.

## Вне scope эпика

HTML mint UI (остаётся parallel); MetaMask; рефактор `scripts/deploy.js` beyond reuse of artifact path; FamilyToken / factory; изменение Solidity.
