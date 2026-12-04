## Task workspace — `task-scr-capybara-t01-action1-cli-wallet-args`

- Story: [`../STORY-SCR-CAPY-01-sweep-balance-to-parent.md`](../STORY-SCR-CAPY-01-sweep-balance-to-parent.md)
- Prerequisite: STORY-SCR-CAPY-00 done (router, wallet registry, CapyToken)

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** done  
**Wave:** `pkg-000002-20260630-capy-01-sweep`  
**Skill declared:** javascript-pro  
**Decision Ref:** [`STORY-SCR-CAPY-01-sweep-balance-to-parent.md`](../STORY-SCR-CAPY-01-sweep-balance-to-parent.md) Scope §action-handler; Story AC #6  
---

## Task: implement — action1 CLI wallet args and dispatch registration

### Цель
`CAPYBARA_ACTION=1` dispatchable; CLI reads wallet name (`CAPYBARA_WALLET`) and optional amount env (`CAPYBARA_AMOUNT`, wired in t02).

### Почему это важно
Без входных параметров action 1 не может резолвить child wallet; router сейчас знает только action 0.

### Факты из кода
1. Action registry stub: [`scripts/lib/capybara/actions/index.js:4,13-15`](../../../../../../../lib/capybara/actions/index.js) — only action 0.
2. CLI reads only action: [`scripts/capybara.js:15-29`](../../../../../../../capybara.js).
3. Deploy env pattern: [`scripts/deploy_full.js:354-357`](../../../../../../../deploy_full.js) — `DEPLOY_ACTION` + optional `DEPLOY_CONTRACT`.
4. Wallet resolve ready: [`scripts/lib/capybara/WalletRegistry.js:21-27`](../../../../../../../lib/capybara/WalletRegistry.js) — unknown name throws.

### Gap / Проблема
Action 1 not registered; no `CAPYBARA_WALLET` / `CAPYBARA_AMOUNT` env parsing in CLI.

### AC/DoD
- [ ] (P0) Action 1 registered in `actionMap` ([`actions/index.js`](../../../../../../../lib/capybara/actions/index.js)).
- [ ] (P0) `CAPYBARA_WALLET` required for action 1; missing → clear error + exit(1) (Story AC #6 partial).
- [ ] (P0) Unknown wallet name propagates `WalletRegistry` error → nonzero exit (Story AC #6).
- [ ] (P1) `scripts/capybara.env.example` documents `CAPYBARA_WALLET` / `CAPYBARA_AMOUNT` (CLI env, not dotenv keys).

### Где менять код
- `scripts/capybara.js`
- `scripts/lib/capybara/actions/index.js`
- `scripts/capybara.env.example` (comment block for CLI env vars)

### Out of scope
- Amount resolution logic (t02)
- Transfer execution (t03)
- Unit tests (t05)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
CAPYBARA_ACTION=1 node scripts/capybara.js 2>&1; echo exit=$?
grep -n "actionMap" scripts/lib/capybara/actions/index.js
```
