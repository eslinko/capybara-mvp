# Story acceptance gate — STORY-SCR-CAPY-EVM-04-provider-any-chain

- **Story:** Provider path for any chainId
- **Package:** `pkg-000026-20261014-capy-evm-04-provider-any-chain.yaml`
- **Result:** PASS
- **Date:** 2026-10-14T13:56:37Z

## AC checklist (verbatim)

| AC | Status | Evidence |
|----|--------|----------|
| Comment/contract в ProviderFactory | PASS | `ProviderFactory.js`: RpcProviderManager only when chainId is 137; other chains stay on one JsonRpcProvider |
| Test: non-137 → `rpcManager === null` | PASS | `provider.test.js` chainId 31337 and 6281971 |
| Regression: 137 path всё ещё может включать RpcProviderManager | PASS | chainId 137 constructs `RpcProviderManager` and `shouldUseFallback()` is true |
| Нет новых hardcoded DogeOS RPC в RpcProviderManager | PASS | manager endpoints do not match `dogeos` or `6281971`; file not given new hosts |
| `cd capybara && npm test` | PASS | 193 passing |

`CapyToken._usesRpcRetry` stays `rpcManager && chainId === 137`. Polygon retry semantics unchanged.

## Commands (live verification 2026-10-14T13:56:37Z)

```bash
cd capybara && npm test
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
