## Task workspace — `task-scr-capybara-t05-capybara-router-cli`

- Story: [`../STORY-SCR-CAPY-00-infra-router-env-token.md`](../STORY-SCR-CAPY-00-infra-router-env-token.md)
- Prerequisite: t01–t04

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** done  
**Wave:** `pkg-000001-20260630-capy-00-infra`  
**Skill declared:** javascript-pro  
**Decision Ref:** [`STORY-SCR-CAPY-00-infra-router-env-token.md`](../STORY-SCR-CAPY-00-infra-router-env-token.md) Scope §«CapybaraRouter + dispatch», §«Logger»; Story AC #6  
---

## Task: implement — CapybaraRouter, actions registry, CLI entry

### Цель
`CapybaraRouter.initialize()` (provider → config → token → wallets), `route(action)`; CLI через `CAPYBARA_ACTION=<n>`; переиспользовать singleton Logger; stub action registry (actions 1/2 — out of scope).

### Почему это важно
Epic Goal требует `scripts/capybara.js` + `CAPYBARA_ACTION` dispatch по образцу DeployRouter; без router нет точки входа для CAPY-01/02.

### Факты из кода
1. DeployRouter DI: [`scripts/deploy_full.js:70-120`](../../../../../../../deploy_full.js#L70) — `initialize()` chain.
2. CLI action env: [`scripts/deploy_full.js:344-354`](../../../../../../../deploy_full.js#L344) — `DEPLOY_ACTION`.
3. Logger singleton: [`scripts/lib/utils/Logger.js`](../../../../../../../lib/utils/Logger.js) — reuse, не дублировать.
4. ActionsManager pattern: [`scripts/lib/actions/index.js`](../../../../../../../lib/actions/index.js) — registry of numbered handlers.

### Gap / Проблема
Нет `CapybaraRouter`, `scripts/capybara.js`, capybara actions index.

### AC/DoD
- [ ] (P0) `CapybaraRouter.initialize()` порядок: provider → config → CapyToken → WalletRegistry (Scope DI order).
- [ ] (P0) `route(actionNumber)` делегирует в зарегистрированный handler.
- [ ] (P0) `scripts/capybara.js` CLI: читает `CAPYBARA_ACTION`, вызывает router (Story AC #6).
- [ ] (P0) Неизвестный action → error + список доступных номеров (Story AC #6).
- [ ] (P0) Logger — import [`lib/utils/Logger.js`](../../../../../../../lib/utils/Logger.js), не новый logger module.
- [ ] (P1) Stub handlers OK for actions 1/2 (story «Вне scope» — реальные actions в CAPY-01/02).
- [ ] (P1) Story AC #6.

### Где менять код
- `scripts/lib/capybara/CapybaraRouter.js` (new)
- `scripts/lib/capybara/actions/index.js` (new — stub registry)
- `scripts/capybara.js` (new — CLI entry)

### Out of scope
- CAPY-01 sweep implementation
- CAPY-02 reconcile implementation
- Changes to `deploy_full.js`

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
test -f scripts/capybara.js
test -f scripts/lib/capybara/CapybaraRouter.js
CAPYBARA_ACTION=999 node scripts/capybara.js 2>&1 | grep -i 'available\|unknown'
npm run test:unit -- --grep 'capybara.*router'
```
