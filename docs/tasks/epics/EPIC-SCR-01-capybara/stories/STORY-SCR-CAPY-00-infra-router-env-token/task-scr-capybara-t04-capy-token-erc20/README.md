## Task workspace — `task-scr-capybara-t04-capy-token-erc20`

- Story: [`../STORY-SCR-CAPY-00-infra-router-env-token.md`](../STORY-SCR-CAPY-00-infra-router-env-token.md)
- Prerequisite: t02 provider-init, t03 wallet-registry

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** done  
**Wave:** `pkg-000001-20260630-capy-00-infra`  
**Skill declared:** javascript-pro  
**Decision Ref:** [`STORY-SCR-CAPY-00-infra-router-env-token.md`](../STORY-SCR-CAPY-00-infra-router-env-token.md) Scope §«$CAPY ERC20-обёртка»; Story AC #3, #5  
---

## Task: implement — CapyToken minimal ERC20 wrapper

### Цель
Обёртка над $CAPY по `CAPY_TOKEN_ADDRESS` с minimal ABI in-code (без artifact): `getBalance`, `transfer`, `queryTransfers`; новый `Wallet` signer на каждый transfer.

### Почему это важно
[`ContractManager`](../../../../../../../lib/services/ContractManager.js#L37) грузит только Hardhat artifacts; произвольный ERC20 требует отдельного minimal-ABI пути (story §«Точки в коде»).

### Факты из кода
1. Artifacts-only contract load: [`scripts/lib/services/ContractManager.js:37+`](../../../../../../../lib/services/ContractManager.js#L37).
2. Native balance only: [`scripts/lib/utils/EthersUtils.js:176+`](../../../../../../../lib/utils/EthersUtils.js#L176) — `getBalance()` ETH/MATIC, не ERC20.
3. New Wallet per call (nonce rule): [`scripts/lib/utils/EthersUtils.js:35-52`](../../../../../../../lib/utils/EthersUtils.js#L35) — `getSigner()`.
4. ethers v6 via hardhat: [`scripts/deploy_full.js:27`](../../../../../../../deploy_full.js#L27) — `require('hardhat').ethers`.

### Gap / Проблема
Нет ERC20-слоя для $CAPY; нет `CapyToken.js`.

### AC/DoD
- [ ] (P0) Minimal ABI: `balanceOf`, `transfer`, `decimals`, `symbol`, event `Transfer` — in-code, no artifact file.
- [ ] (P0) `getBalance(addr)` → token balance via `balanceOf`.
- [ ] (P0) `getDecimals()` / `getSymbol()` read from contract (Story AC #3).
- [ ] (P0) `transfer(fromWallet, toAddr, amount)` — **new** `ethers.Wallet(privateKey, provider)` per call (Scope nonce rule).
- [ ] (P0) `queryTransfers(filter, fromBlock, toBlock)` — `contract.queryFilter('Transfer', ...)`.
- [ ] (P0) Private keys не логируются при transfer setup (Story AC #5).
- [ ] (P1) Story AC #3.

### Где менять код
- `scripts/lib/capybara/CapyToken.js` (new)
- Optional: `scripts/lib/capybara/erc20-minimal-abi.js` (new)

### Out of scope
- Token deploy/verify (story «Вне scope»)
- CAPY-01 sweep action (future story)
- ContractManager artifact path changes

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
test -f scripts/lib/capybara/CapyToken.js
npm run test:unit -- --grep 'capybara.*token|CapyToken'
```
