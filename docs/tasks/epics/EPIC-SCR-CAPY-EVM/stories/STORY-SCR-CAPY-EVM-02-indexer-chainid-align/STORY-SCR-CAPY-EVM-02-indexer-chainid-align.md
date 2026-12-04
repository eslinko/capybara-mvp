# STORY-SCR-CAPY-EVM-02 — Indexer chainId aligns with CAPY_CHAIN_ID

## Meta
- **Key:** `STORY-SCR-CAPY-EVM-02-indexer-chainid-align`
- **Epic:** `EPIC-SCR-CAPY-EVM`
- **Status:** 🟢 Done (P3 2026-10-14T12:44:29Z)
- **Depends:** — (story Meta). EVM-01 Done on disk (gate PASS 2026-10-14T12:12:25Z, pkg-000023).
- **Blocks:** EVM-03, EVM-06
- **Interview SSOT:** [INTERVIEW-CAPY-EVM-NETWORK-2026-10-14.md](../../../../backlog-stories/capybara-evm/INTERVIEW-CAPY-EVM-NETWORK-2026-10-14.md) · **Q2 = A, Q3 = A** (locked 2026-10-14)
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-evm/STORY-SCR-CAPY-EVM-02-indexer-chainid-align.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-evm/STORY-SCR-CAPY-EVM-02-indexer-chainid-align.md`
- **Package:** `pkg-000024-20261014-capy-evm-02-indexer-chainid-align`

## Interview lock (этот story)

| Q | Решение | Следствие для implement |
|---|---------|-------------------------|
| **Q3 = A** | Indexer `chainid` **всегда** = `CAPY_CHAIN_ID` | Убрать независимый default 137; **без** override-ключа |
| **Q2 = A** | Guaranteed path на non-Etherscan = blockscan | Alignment нужен для Polygon/возврата; на DogeOS fast Etherscan не обязателен |

CommonJS. Не переименовывать env (EVM-03). Не добавлять Blockscout driver. Fallback blockscan не строить здесь.

## Зачем простыми словами
Сейчас при `CAPY_CHAIN_ID=6281971` indexer по умолчанию всё равно может слать `chainid=137`. Одна сеть в RPC и в API-запросе.

## Scope
- `resolveIndexerChainId` / бывший `resolvePolygonscanChainId`: результат = `config.chainId` из `CAPY_CHAIN_ID` (Q3=A). Не читать отдельный `POLYGONSCAN_CHAIN_ID` как независимый source (ключ можно игнорировать или deprecate в EVM-03 вместе с rename).
- `PolygonscanClient`: constructor `chainId` из config; не подставлять `DEFAULT_CHAIN_ID=137`, если передан config.
- `reconcileEngine`: передавать тот же chainId.
- Unit: fixture chainId `31337` или `6281971` → query URL содержит тот же `chainid` (когда API key mock-present).

## Acceptance Criteria
- [x] Interview Q2=A, Q3=A зафиксированы
- [x] Indexer chainId === `CAPY_CHAIN_ID` без отдельного override
- [x] Hardcoded 137 не побеждает при multi-EVM `.env`
- [x] Unit tests non-137
- [x] На неподдерживаемом Etherscan chain → ошибка indexer → fallback blockscan (поведение EVM-03), не silent wrong-network data

## Вне scope
- Blockscout/L2Scan driver (Q2 ≠ C)
- Rename env keys (EVM-03 / Q4=A)
- Neutral WARN тексты (EVM-03 / Q5=A)

## Точки в коде (ожидаемые)
- `packages/core/src/config/build.js`
- `packages/core/src/indexer/PolygonscanClient.js`
- `packages/core/src/daily-payments/reconcileEngine.js`
- `tests/unit/polygonscan-indexer.test.js`, `env-config.test.js`

## Subtasks

### t01 — Indexer chainId = CAPY
- **AC:** `resolve*` возвращает `Number(CAPY_CHAIN_ID)`; убрать fallback 137 при живом CAPY

### t02 — Deprecate independent POLYGONSCAN_CHAIN_ID
- **AC:** Не использовать как SSOT (Q3=A); comment/deprecate → полное имя в EVM-03

### t03 — Wire client + reconcile
- **AC:** Передать `chainId` из config в `PolygonscanClient` / `fetchTransferEvents`

### t04 — Drop silent DEFAULT 137
- **AC:** В клиенте default только если опция явно не передана в unit-изоляции; production path всегда передаёт CAPY

### t05 — Unit non-137 URL
- **AC:** Mock fetch: `chainid=` equals fixture CAPY_CHAIN_ID

## Task queue (pkg-000024)

| # | Task | Status |
|---|------|--------|
| t01 | [task-scr-capybara-t01-indexer-chainid-capy](task-scr-capybara-t01-indexer-chainid-capy/README.md) | ✅ Done |
| t02 | [task-scr-capybara-t02-deprecate-polygonscan-chain-id](task-scr-capybara-t02-deprecate-polygonscan-chain-id/README.md) | ✅ Done |
| t03 | [task-scr-capybara-t03-wire-client-reconcile](task-scr-capybara-t03-wire-client-reconcile/README.md) | ✅ Done |
| t04 | [task-scr-capybara-t04-drop-silent-default-137](task-scr-capybara-t04-drop-silent-default-137/README.md) | ✅ Done |
| t05 | [task-scr-capybara-t05-unit-non-137-url](task-scr-capybara-t05-unit-non-137-url/README.md) | ✅ Done |

## Validation Gate
- [x] `cd capybara && npm test`
**Validated:** PASS 2026-10-14T12:44:29Z · npm test 187 passing  
**Gate stub:** [story-acceptance-gate-STORY-SCR-CAPY-EVM-02-indexer-chainid-align.md](story-acceptance-gate-STORY-SCR-CAPY-EVM-02-indexer-chainid-align.md)
