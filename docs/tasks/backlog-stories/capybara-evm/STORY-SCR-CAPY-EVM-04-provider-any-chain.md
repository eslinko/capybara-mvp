# STORY-SCR-CAPY-EVM-04 — Provider path for any chainId

## Meta
- **Key:** `STORY-SCR-CAPY-EVM-04-provider-any-chain`
- **Epic:** `EPIC-SCR-CAPY-EVM`
- **Status:** 🟢 Pipeline Done (P3 2026-10-14T13:56:37Z) · pkg-000026 · gate PASS
- **Depends:** —
- **Blocks:** EVM-05 (упоминание в runbook)
- **Interview SSOT:** [INTERVIEW…](INTERVIEW-CAPY-EVM-NETWORK-2026-10-14.md) · **Q7 = A+B+C** (env switch без правки JS; provider уже multi-EVM)
- **Execution skill:** `javascript-pro`

## Interview lock (этот story)

| Q | Решение | Следствие для implement |
|---|---------|-------------------------|
| **Q7 ⊆ A** | Переход сети без правки кода | Non-137 path = supported contract, не «только Polygon» |
| — | (эмпирика DogeOS) | `JsonRpcProvider` + `CAPY_RPC_URL` уже OK; закрепить тестом |

## Зачем простыми словами
На Polygon — менеджер запасных RPC. На DogeOS и любой другой chainId — один URL из `.env`. Это уже так; нужно зафиксировать и покрыть тестом, чтобы не откатили к «только 137».

## Scope
- Comment в `ProviderFactory`: RpcProviderManager только при `chainId === 137`.
- Non-137: `rpcManager === null`; mismatch WARN при расхождении network vs `CAPY_CHAIN_ID` сохранить.
- Unit с mock `getNetwork` / `getBlockNumber` для chainId ≠ 137.
- Review `CapyToken` gate `chainId === 137`: document или минимально обобщить без регрессии Polygon retry.
- Не добавлять public RPC-лист DogeOS в `RpcProviderManager`.

## Acceptance Criteria
- [x] Comment/contract в ProviderFactory
- [x] Test: non-137 → `rpcManager === null`
- [x] Regression: 137 path всё ещё может включать RpcProviderManager
- [x] Нет новых hardcoded DogeOS RPC в RpcProviderManager

## Вне scope
- Multi-RPC fallback матрица для каждой L2
- Смена retry semantics Polygon

## Точки в коде (ожидаемые)
- `packages/core/src/ProviderFactory.js`
- `packages/core/src/lib/infrastructure/RpcProviderManager.js` (read-only unless bug)
- `packages/core/src/CapyToken.js`
- `tests/unit/*provider*` (new or extend)

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Document 137-only manager | Comment в `createCapybaraProvider`: non-137 = JsonRpc only |
| t02 | Unit any-chain path | Mock provider; chainId 31337/6281971 → rpcManager null |
| t03 | Regression Polygon 137 | Сохранить поведение shouldUseFallback / manager construct |
| t04 | Review CapyToken 137 gate | Document retry-only-on-137 или trivial generalize; без silent break |

## Validation Gate
- [x] `cd capybara && npm test`
**Validated:** PASS 2026-10-14T13:56:37Z · npm test 193 passing
