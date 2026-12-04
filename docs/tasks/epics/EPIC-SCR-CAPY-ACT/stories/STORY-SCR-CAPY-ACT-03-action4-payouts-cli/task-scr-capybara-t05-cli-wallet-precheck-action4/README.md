## Task workspace — `task-scr-capybara-t05-cli-wallet-precheck-action4`

- Story: [`../STORY-SCR-CAPY-ACT-03-action4-payouts-cli.md`](../STORY-SCR-CAPY-ACT-03-action4-payouts-cli.md)
- Prerequisite: t01

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** done (P3 2026-09-28T14:16:37Z)  
**Wave:** `pkg-000010-20260928-capy-act-03-action4`  
**Skill declared:** javascript-pro  
**Decision Ref:** Scope CLI precheck  
---

## Task: implement — CLI wallet precheck for action 4

### Цель
В `cli/capybara.js` требовать `CAPYBARA_WALLET` для action 4; ограничить `tristan`|`bastian` (как action 2 child gate).

### Факты из кода
1. [`cli/capybara.js`](../../../../../../../cli/capybara.js) — precheck for actions 1–2 only today.
2. Action 3 uses wallet env inside charge path; action 4 story requires explicit CLI wallet precheck.

### AC/DoD
- [x] (P0) Missing wallet for action 4 → clear error, no route.
- [x] (P0) Non-child wallet for action 4 → clear error.
- [x] (P0) Valid child wallet proceeds to router.

### Где менять код
- `capybara/cli/capybara.js`

### Out of scope
- Full action implementation (t01–t04)

### Проверка
```bash
cd capybara && CAPYBARA_ACTION=4 node cli/capybara.js ; echo exit:$?
# expect wallet-required error without CAPYBARA_WALLET
```
