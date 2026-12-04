## Task workspace — `task-scr-capybara-t06-offline-unit-tests`

- Story: [`../STORY-SCR-CAPY-00-infra-router-env-token.md`](../STORY-SCR-CAPY-00-infra-router-env-token.md)
- Prerequisite: t01–t05

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** done  
**Wave:** `pkg-000001-20260630-capy-00-infra`  
**Skill declared:** javascript-pro  
**Decision Ref:** [`STORY-SCR-CAPY-00-infra-router-env-token.md`](../STORY-SCR-CAPY-00-infra-router-env-token.md) Story AC #7  
---

## Task: tests — offline unit tests for Capybara infra (mock provider + token)

### Цель
Покрыть config, provider, wallet registry, CapyToken и router offline-тестами с mock provider/token — без реальной сети.

### Почему это важно
Story AC #7 требует mock-based verification; infra story не должна зависеть от live RPC или mainnet token.

### Факты из кода
1. Mock harness: [`scripts/tests/helpers/MockWeb3.js`](../../../../../../../tests/helpers/MockWeb3.js).
2. Mock services: [`scripts/tests/helpers/MockContractManager.js`](../../../../../../../tests/helpers/MockContractManager.js).
3. Unit test runner: root [`package.json:12`](../../../../../../../../package.json) — `npm run test:unit`.
4. Existing unit layout: [`scripts/tests/unit/`](../../../../../../../tests/unit/) — mocha + chai.

### Gap / Проблема
`scripts/tests/unit/capybara/` **отсутствует**; capybara modules untested.

### AC/DoD
- [ ] (P0) Tests for config validation (missing required key → error/exit path testable via thrown or stub).
- [ ] (P0) Tests for provider init with mock provider (chainId mismatch → warn, no throw).
- [ ] (P0) Tests for wallet registry resolve + unknown name error.
- [ ] (P0) Tests for CapyToken getBalance/decimals/symbol with mock contract.
- [ ] (P0) Tests for router route known/unknown action.
- [ ] (P0) **No live network** — all mocks/stubs (Story AC #7).
- [ ] (P1) Optional `scripts/tests/helpers/MockCapyToken.js` if reduces duplication.

### Где менять код
- `scripts/tests/unit/capybara/env-config.test.js` (new)
- `scripts/tests/unit/capybara/provider.test.js` (new)
- `scripts/tests/unit/capybara/wallet-registry.test.js` (new)
- `scripts/tests/unit/capybara/capy-token.test.js` (new)
- `scripts/tests/unit/capybara/router.test.js` (new)
- Optional: `scripts/tests/helpers/MockCapyToken.js` (new)

### Out of scope
- Integration/e2e with live RPC
- CAPY-01/02 action tests (future stories)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
npm run test:unit -- --grep capybara
npm run test:unit
```
