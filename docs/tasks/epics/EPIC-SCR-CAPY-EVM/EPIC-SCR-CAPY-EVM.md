# EPIC-SCR-CAPY-EVM — Multi-EVM network portability (scanner + config)

> **Профиль:** evm · **Префикс story:** `STORY-SCR-CAPY-EVM-01..06`  
> **Interview SSOT:** [INTERVIEW-CAPY-EVM-NETWORK-2026-10-14.md](../../backlog-stories/capybara-evm/INTERVIEW-CAPY-EVM-NETWORK-2026-10-14.md)  
> **Backlog source:** [EPIC-SCR-CAPY-EVM.md](../../backlog-stories/capybara-evm/EPIC-SCR-CAPY-EVM.md)  
> **Roadmap:** [ROADMAP.md](../../backlog-stories/ROADMAP.md) · Phase H  
> **Active pkg (wave EVM-06 Done):** `pkg-000028-20261014-capy-evm-06-tests-and-smoke` (EVM-05 stays Done on pkg-000027)  
> **Не путать** с CAPY-04 (Polygonscan-era, closed) и с HTML mint (Phase F) — пока Interview Q6 = out.

## Зачем

Оператор уже переключает сеть сменой `CAPY_RPC_URL` + `CAPY_CHAIN_ID` (DogeOS testnet работает на RPC). Узкое место — **сканер/indexer и Polygon-имена**: action 2 без ключа уходит в медленный block-scan с WARN про `POLYGONSCAN_API_KEY`; `NETWORK_SCANNER` / `SCANNER` в `.env` код не читает; indexer chainid по умолчанию **137**, не `CAPY_CHAIN_ID`.

Цель: **лёгкий переход на любую EVM** без правки JS — только env (+ compile для 51/52 при необходимости), честные сообщения, предсказуемый fallback.

## Архитектурный контракт (целевой, после interview + implement)

```
CAPY_RPC_URL + CAPY_CHAIN_ID     → provider (any EVM)
NETWORK_SCANNER (имя — Q1)       → human explorer base (logs / links)
SCANNER_API_* / POLYGONSCAN_*    → optional fast indexer (Q2/Q4)
        │
        ▼
Action 2 reconcile
  ├── indexer driver (если настроен и совместим)
  └── else blockscan via RPC (гарантированный путь)
```

## Stories

| # | Story | Depends | Pipeline | Status |
|---|-------|---------|----------|--------|
| 01 | [EVM-01 — network profile SSOT + explorer URL](stories/STORY-SCR-CAPY-EVM-01-network-profile-ssot/STORY-SCR-CAPY-EVM-01-network-profile-ssot.md) | — | pipeline | 🟢 Done (pkg-000023, 2026-10-14T12:12:25Z) |
| 02 | [EVM-02 — indexer chainId](stories/STORY-SCR-CAPY-EVM-02-indexer-chainid-align/STORY-SCR-CAPY-EVM-02-indexer-chainid-align.md) | — | pipeline | 🟢 Done (pkg-000024, 2026-10-14T12:44:29Z) |
| 03 | [EVM-03 — reconcile source](stories/STORY-SCR-CAPY-EVM-03-reconcile-source-abstraction/STORY-SCR-CAPY-EVM-03-reconcile-source-abstraction.md) | EVM-02 | pipeline | 🟢 Done (pkg-000025, 2026-10-14T13:25:36Z) |
| 04 | [EVM-04 — provider any chain](stories/STORY-SCR-CAPY-EVM-04-provider-any-chain/STORY-SCR-CAPY-EVM-04-provider-any-chain.md) | — | pipeline | 🟢 Done (pkg-000026, 2026-10-14T13:56:37Z) |
| 05 | [EVM-05 — docs runbook](stories/STORY-SCR-CAPY-EVM-05-docs-switch-runbook/STORY-SCR-CAPY-EVM-05-docs-switch-runbook.md) | EVM-01..03 | pipeline | 🟢 Done (pkg-000027, 2026-10-14T14:20:07Z) |
| 06 | [EVM-06 — tests + smoke](stories/STORY-SCR-CAPY-EVM-06-tests-and-smoke/STORY-SCR-CAPY-EVM-06-tests-and-smoke.md) | EVM-02, EVM-03 | pipeline | 🟢 Done (pkg-000028, 2026-10-14T14:47:37Z) |

## Epic Goal

- [x] Explorer: `NETWORK_SCANNER` в config (Q1=A); `SCANNER` alias/deprecate
- [x] Indexer chainid всегда = `CAPY_CHAIN_ID` (Q3=A); без независимого default 137
- [x] Q2=A: guaranteed blockscan; Q4=A: `SCANNER_API_*` + aliases; Q5=A: нейтральный WARN
- [x] Non-137 provider path documented + tests (EVM-04)
- [x] Runbook Switch network = Q7 A+B+C; mint HTML out (Q6=A)
- [x] Unit + DogeOS smoke action 2 (blockscan OK без API key)

## Порядок

Interview answers → EVM-01 → EVM-02 → EVM-03 → (EVM-04 ∥) → EVM-05 → EVM-06.

**Interview locked 2026-10-14** (Q1–Q7 = A / A / A / A / A / A / A+B+C). EVM-01 Q1=A: `NETWORK_SCANNER` = human explorer base; API не в этом поле.

## Вне scope эпика

- Solidity / FamilyToken / factory
- HTML mint UI (пока Q6 = A / out)
- Monorepo root Hardhat / `DOGEstonia/contracts` nested repo
- Секреты в git; коммит `.env`
- Обязательный fast indexer на каждой сети
