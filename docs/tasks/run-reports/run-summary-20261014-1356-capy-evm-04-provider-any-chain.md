# Run summary — CAPY-EVM-04 provider any chain

- **Date:** 2026-10-14T13:56:37Z
- **Package:** pkg-000026-20261014-capy-evm-04-provider-any-chain
- **Gate:** PASS
- **npm test:** 193 passing
- **Closed tasks:** 4 (t01–t04)

Non-137 chain ids leave `rpcManager` null and use one JsonRpcProvider. Chain 137 still constructs `RpcProviderManager`. `CapyToken` retry stays Polygon-only. No DogeOS host was added. P4 not started.
