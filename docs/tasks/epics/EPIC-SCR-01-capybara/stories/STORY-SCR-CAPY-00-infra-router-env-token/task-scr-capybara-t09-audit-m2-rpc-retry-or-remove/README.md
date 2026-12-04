## Task workspace — `task-scr-capybara-t09-audit-m2-rpc-retry-or-remove`

- Story: [`../STORY-SCR-CAPY-00-infra-router-env-token.md`](../STORY-SCR-CAPY-00-infra-router-env-token.md)
- Prerequisite: t08 (recommended) or parallel if no hardhat coupling
- Gap: **GAP-CAPY00-M2** (audit M2)

---
**Приоритет:** P1  
**Сложность:** M  
**Статус:** done (P6 2026-06-30T20:43:07Z)  
**Wave:** `run_mode=capy00_audit_followup`  
**Skill declared:** javascript-pro  
**Decision Ref:** [`audit-STORY-SCR-CAPY-00-2026-06-30.md`](../../../../../../analysis/audit-STORY-SCR-CAPY-00-2026-06-30.md) M2  
---

## Task: fix / refactor — wire RpcProviderManager retry or remove dead manager

### Цель
Either wire `RpcProviderManager` + [`RateLimitHelpers`](../../../../../../../lib/utils/RateLimitHelpers.js) into token/provider calls for chainId 137, **or** remove inert manager and document no RPC fallback.

### Почему это важно
`RpcProviderManager` создаётся в `ProviderFactory`, но retry/switch не подключены — ложное ощущение resilience при rate-limit на Polygon (137).

### Факты из кода
1. Manager instantiated but unused path: [`scripts/lib/capybara/ProviderFactory.js:30-37`](../../../../../../../lib/capybara/ProviderFactory.js#L30).
2. Router holds factory reference: [`scripts/lib/capybara/CapybaraRouter.js:34`](../../../../../../../lib/capybara/CapybaraRouter.js#L34).
3. Fallback gate: [`scripts/lib/utils/RpcProviderManager.js:121`](../../../../../../../lib/utils/RpcProviderManager.js#L121) — `shouldUseFallback()`.
4. `grep RateLimitHelpers scripts/lib/capybara` → **0** matches (audit 2026-06-30).

### Gap / Проблема
Dead `this.rpcManager` field without usage path; story «Вне scope» note promises optional wire for chainId 137 but implementation is inert.

### Operator decision point (before P6)
**Wire vs remove** — default recommendation: wire minimal retry on `CapyToken` read calls if `chainId=137`, else remove to avoid false resilience.

### AC/DoD
- [x] (P0) Нет мёртвого `this.rpcManager` без usage path.
- [x] (P0) **If wired:** unit test with stub rate-limit proves retry/fallback path on chainId 137.
- [x] (P0) **If removed:** `ProviderFactory` simplified + comment in pipeline story «Вне scope» updated.
- [x] (P1) Token/provider read calls use consistent RPC error handling.

### Где менять код
- `scripts/lib/capybara/ProviderFactory.js`
- `scripts/lib/capybara/CapybaraRouter.js`
- `scripts/lib/capybara/CapyToken.js` (if wire path)
- Optional: `scripts/lib/utils/RateLimitHelpers.js` integration

### Out of scope
- Hardhat decouple (t08)
- Config/test hygiene (t10)
- Live mainnet RPC in CI

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
grep -n rpcManager scripts/lib/capybara/
grep RateLimitHelpers scripts/lib/capybara/ || echo "no RateLimitHelpers in capybara yet"
npm run test:unit -- --grep 'capybara.*provider|capybara.*rpc'
```
