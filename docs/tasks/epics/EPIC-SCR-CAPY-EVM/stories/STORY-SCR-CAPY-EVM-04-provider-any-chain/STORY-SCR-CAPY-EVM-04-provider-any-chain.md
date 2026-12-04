# STORY-SCR-CAPY-EVM-04 — Provider path for any chainId

## Meta
- **Key:** `STORY-SCR-CAPY-EVM-04-provider-any-chain`
- **Epic:** `EPIC-SCR-CAPY-EVM`
- **Status:** 🟢 Done (P3 2026-10-14T13:56:37Z)
- **Depends:** —
- **Blocks:** EVM-05 (упоминание в runbook)
- **Interview SSOT:** [INTERVIEW-CAPY-EVM-NETWORK-2026-10-14.md](../../../../backlog-stories/capybara-evm/INTERVIEW-CAPY-EVM-NETWORK-2026-10-14.md) · **Q7 ⊆ A** (locked 2026-10-14)
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-evm/STORY-SCR-CAPY-EVM-04-provider-any-chain.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-evm/STORY-SCR-CAPY-EVM-04-provider-any-chain.md`
- **Package:** `pkg-000026-20261014-capy-evm-04-provider-any-chain`

## Interview lock (этот story)

| Q | Решение | Следствие для implement |
|---|---------|-------------------------|
| **Q7 ⊆ A** | Переход сети без правки кода | Non-137 path = supported contract, не «только Polygon» |

CommonJS. `JsonRpcProvider` + `CAPY_RPC_URL` остаётся путём non-137. Не добавлять public RPC-лист DogeOS. Не менять retry semantics Polygon.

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

## Subtasks

### t01 — Document 137-only manager
- **AC:** Comment в `createCapybaraProvider`: non-137 = JsonRpc only

### t02 — Unit any-chain path
- **AC:** Mock provider; chainId 31337/6281971 → rpcManager null

### t03 — Regression Polygon 137
- **AC:** Сохранить поведение shouldUseFallback / manager construct

### t04 — Review CapyToken 137 gate
- **AC:** Document retry-only-on-137 или trivial generalize; без silent break

## Task queue (pkg-000026)

| # | Task | Status |
|---|------|--------|
| t01 | [task-scr-capybara-t01-document-137-only-manager](task-scr-capybara-t01-document-137-only-manager/README.md) | ✅ Done |
| t02 | [task-scr-capybara-t02-unit-any-chain-path](task-scr-capybara-t02-unit-any-chain-path/README.md) | ✅ Done |
| t03 | [task-scr-capybara-t03-regression-polygon-137](task-scr-capybara-t03-regression-polygon-137/README.md) | ✅ Done |
| t04 | [task-scr-capybara-t04-review-capytoken-137-gate](task-scr-capybara-t04-review-capytoken-137-gate/README.md) | ✅ Done |

## Audit follow-up (not in pkg-000026)

`run_mode=capyevm04_audit_followup`. P6 not started.

| # | Task | Status |
|---|------|--------|
| t05 | [task-scr-capybara-t05-backlog-epic-goal](task-scr-capybara-t05-backlog-epic-goal/README.md) | ✅ Done |

## Validation Gate
- [x] `cd capybara && npm test`
**Validated:** PASS 2026-10-14T13:56:37Z · npm test 193 passing  
**Gate stub:** [story-acceptance-gate-STORY-SCR-CAPY-EVM-04-provider-any-chain.md](story-acceptance-gate-STORY-SCR-CAPY-EVM-04-provider-any-chain.md)
