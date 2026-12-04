# EPIC-SCR-CAPY-EVM — Multi-EVM network portability (scanner + config)

> **Профиль:** evm · **Префикс story:** `STORY-SCR-CAPY-EVM-01..06`  
> **Interview SSOT:** [INTERVIEW-CAPY-EVM-NETWORK-2026-10-14.md](INTERVIEW-CAPY-EVM-NETWORK-2026-10-14.md)  
> **Roadmap:** [ROADMAP.md](../ROADMAP.md) · Phase H  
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

| # | Story | Interview lock | Depends |
|---|-------|----------------|---------|
| 01 | [EVM-01 — network profile SSOT + explorer URL](STORY-SCR-CAPY-EVM-01-network-profile-ssot.md) | Q1=A | — |
| 02 | [EVM-02 — indexer chainId follows CAPY_CHAIN_ID](STORY-SCR-CAPY-EVM-02-indexer-chainid-align.md) | Q2=A, Q3=A | — |
| 03 | [EVM-03 — reconcile source abstraction + neutral WARN](STORY-SCR-CAPY-EVM-03-reconcile-source-abstraction.md) | Q2=A, Q4=A, Q5=A | EVM-02 |
| 04 | [EVM-04 — provider path any chainId](STORY-SCR-CAPY-EVM-04-provider-any-chain.md) | Q7⊆A | — |
| 05 | [EVM-05 — USER-MANUAL + ARCHITECTURE runbook](STORY-SCR-CAPY-EVM-05-docs-switch-runbook.md) | Q1/4/5/6/7 | EVM-01..03 |
| 06 | [EVM-06 — tests + DogeOS smoke checklist](STORY-SCR-CAPY-EVM-06-tests-and-smoke.md) | Q2=A, Q5=A | EVM-02, EVM-03 |

## Epic Goal

- [x] Explorer: `NETWORK_SCANNER` в config (Q1=A); `SCANNER` alias/deprecate
- [x] Indexer chainid всегда = `CAPY_CHAIN_ID` (Q3=A); без независимого default 137
- [x] Q2=A: guaranteed blockscan; Q4=A: `SCANNER_API_*` + aliases; Q5=A: нейтральный WARN
- [x] Non-137 provider path documented + tests (EVM-04)
- [x] Runbook Switch network = Q7 A+B+C; mint HTML out (Q6=A)
- [x] Unit + DogeOS smoke action 2 (blockscan OK без API key)

## Порядок

EVM-04 может идти параллельно с 01.  
Рекомендуемый: Interview answers → EVM-01 → EVM-02 → EVM-03 → (EVM-04 ∥) → EVM-05 → EVM-06.

**Interview locked 2026-10-14** (Q1–Q7 = A / A / A / A / A / A / A+B+C). Код — только по явной команде implement EVM-01..06.

## Вне scope эпика

- Solidity / FamilyToken / factory  
- HTML mint UI (пока Q6 = A / out)  
- Monorepo root Hardhat / `DOGEstonia/contracts` nested repo  
- Секреты в git; коммит `.env`  
- Обязательный fast indexer на каждой сети (если Q2 = только blockscan — это OK)
