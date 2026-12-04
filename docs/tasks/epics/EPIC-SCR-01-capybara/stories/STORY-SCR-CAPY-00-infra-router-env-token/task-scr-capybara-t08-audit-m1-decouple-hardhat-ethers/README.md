## Task workspace — `task-scr-capybara-t08-audit-m1-decouple-hardhat-ethers`

- Story: [`../STORY-SCR-CAPY-00-infra-router-env-token.md`](../STORY-SCR-CAPY-00-infra-router-env-token.md)
- Prerequisite: CAPY-00 P3 done (t01–t07 closed)
- Gap: **GAP-CAPY00-M1** (audit M1)

---
**Приоритет:** P1  
**Сложность:** M  
**Статус:** done (P6 2026-06-30T20:43:07Z)  
**Wave:** `run_mode=capy00_audit_followup`  
**Skill declared:** javascript-pro  
**Decision Ref:** [`audit-STORY-SCR-CAPY-00-2026-06-30.md`](../../../../../../analysis/audit-STORY-SCR-CAPY-00-2026-06-30.md) M1; pipeline story §«Вне scope» hardhat independence intent  
---

## Task: fix / refactor — decouple Capybara from Hardhat ethers side-effects

### Цель
Capybara CLI loads only `capybara.env`; no HRE / `scripts/.env` side-effect on `node scripts/capybara.js`.

### Почему это важно
`require('hardhat')` в capybara lib path bootstraps Hardhat Runtime Environment и подгружает `scripts/.env`, что нарушает изоляцию capybara env и может мутировать deploy keys при простом require модуля.

### Факты из кода
1. `require('hardhat')` в provider factory: [`scripts/lib/capybara/ProviderFactory.js:3`](../../../../../../../lib/capybara/ProviderFactory.js#L3).
2. `require('hardhat')` в token wrapper: [`scripts/lib/capybara/CapyToken.js:3`](../../../../../../../lib/capybara/CapyToken.js#L3).
3. `hardhat.config.js` dotenv on require: [`hardhat.config.js:5`](../../../../../../../../hardhat.config.js#L5) — side-effect при загрузке HRE.
4. Audit M1: capybara module load must not mutate deploy env keys.

### Gap / Проблема
Capybara lib path тянет Hardhat; при `require` capybara modules deploy `.env` может загрузиться через HRE bootstrap.

### AC/DoD
- [x] (P0) Нет `require('hardhat')` в capybara lib path **или** задокументировано явное решение с обоснованием.
- [x] (P0) Тест доказывает: load capybara module **не** мутирует deploy env keys (snapshot до/после require).
- [x] (P1) `node scripts/capybara.js` (или require entry) не триггерит load `scripts/.env` через hardhat chain.

### Где менять код
- `scripts/lib/capybara/ProviderFactory.js`
- `scripts/lib/capybara/CapyToken.js`
- Evaluate direct `ethers` import path (may touch root `package.json` deps — note only, implement in P6)

### Out of scope
- RpcProviderManager wiring (t09)
- Config/test hygiene (t10)
- CAPY-01/02 product features

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
grep -r "require('hardhat')" scripts/lib/capybara/ || echo "no hardhat require"
npm run test:unit -- --grep 'capybara'
```
