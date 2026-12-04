## Task workspace — `task-scr-capybara-t10-audit-config-and-test-hygiene`

- Story: [`../STORY-SCR-CAPY-00-infra-router-env-token.md`](../STORY-SCR-CAPY-00-infra-router-env-token.md)
- Prerequisite: t01 config baseline (can run after t08/t09 or in parallel)
- Gap: **GAP-CAPY00-L** (audit L1–L4 bundle)

---
**Приоритет:** P2  
**Сложность:** M  
**Статус:** done (P6 2026-06-30T20:43:07Z)
**Wave:** `run_mode=capy00_audit_followup`  
**Skill declared:** javascript-pro  
**Decision Ref:** [`audit-STORY-SCR-CAPY-00-2026-06-30.md`](../../../../../../analysis/audit-STORY-SCR-CAPY-00-2026-06-30.md) L1, L2, L3, L4  
---

## Task: fix + tests — config validation and test hygiene

### Цель
Numeric `CAPY_CHAIN_ID` validation; config export via getter; env snapshot/restore in tests; child-process test for missing-key exit(1).

### Почему это важно
Invalid chainId silently becomes NaN; stale config export hides reload; tests leak env between cases; no subprocess proof of fail-fast on missing required keys.

### Факты из кода
1. ChainId parse without numeric guard: [`scripts/lib/capybara/config/build.js:18,47`](../../../../../../../lib/capybara/config/build.js).
2. Stale config export: [`scripts/lib/capybara/config/index.js:42`](../../../../../../../lib/capybara/config/index.js#L42).
3. Env test without restore: [`scripts/tests/unit/capybara/env-config.test.js:55`](../../../../../../../tests/unit/capybara/env-config.test.js#L55).
4. TestHarness snapshot pattern: [`scripts/tests/unit/capybara/TestHarness.js:37`](../../../../../../../tests/unit/capybara/TestHarness.js#L37) (if exists) or equivalent in router tests.

### Gap / Проблема
- **L1:** `CAPY_CHAIN_ID` non-numeric → NaN chainId in config.
- **L2:** `module.exports = config` snapshot; `reloadConfig` not visible via getter.
- **L3:** unit tests mutate `process.env` without restore.
- **L4:** no subprocess test asserting nonzero exit when `capybara.env` missing required key.

### AC/DoD
- [x] (P0) Invalid `CAPY_CHAIN_ID` fails validate with clear error + exit(1).
- [x] (P0) `reloadConfig` visible via getter (no stale frozen export).
- [x] (P0) Capybara unit tests restore env after mutation (snapshot/restore pattern).
- [x] (P0) New subprocess test (`config-exit.test.js` or equivalent) asserts nonzero exit when required key missing in `capybara.env`.
- [x] (P1) All existing capybara unit tests still pass.

### Где менять код
- `scripts/lib/capybara/config/build.js`
- `scripts/lib/capybara/config/index.js`
- `scripts/tests/unit/capybara/env-config.test.js`
- `scripts/tests/unit/capybara/config-exit.test.js` (new — subprocess)

### Out of scope
- Hardhat decouple (t08)
- Rpc retry (t09)
- Product CAPY-01 sweep logic

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
npm run test:unit -- --grep 'capybara'
node -e "process.env.CAPY_CHAIN_ID='not-a-number'; delete require.cache[require.resolve('./scripts/lib/capybara/config')]; try { require('./scripts/lib/capybara/config'); process.exit(0); } catch { process.exit(1); }" ; echo expect-nonzero
test -f scripts/tests/unit/capybara/config-exit.test.js || echo "create in P6"
```
