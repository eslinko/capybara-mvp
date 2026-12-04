## Task workspace — `task-scr-capybara-t01-wallet-registry-list-children`

- Story: [`../STORY-SCR-CAPY-05-charge-child-to-pool-with-split.md`](../STORY-SCR-CAPY-05-charge-child-to-pool-with-split.md)
- Prerequisite: CAPY-00 Done (`WalletRegistry` exists)

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** done (P3 2026-07-02T09:39:43Z)  
**Wave:** `pkg-000007-20260702-capy-05-charge`  
**Skill declared:** javascript-pro  
**Decision Ref:** Story Scope §Список детей; Story AC #2 (implicit `all` child list)  
---

## Task: implement — `WalletRegistry.listChildren()`

### Цель
Добавить `listChildren()` → `['tristan','bastian']` без `parent` для резолва `CAPYBARA_WALLET=all`.

### Почему это важно
`listKnownWallets()` включает `parent`; action 3 `all` должен итерировать только детей.

### Факты из кода
1. `KNOWN_WALLETS = ['tristan','bastian','parent']`: [`WalletRegistry.js:5`](../../../../../../../lib/capybara/WalletRegistry.js#L5).
2. `listKnownWallets()` возвращает все три: [`WalletRegistry.js:65-67`](../../../../../../../lib/capybara/WalletRegistry.js#L65).
3. `listChildren()` **отсутствует** (verified backlog §Точки в коде).

### Gap / Проблема
Нет API для списка детей без parent; `all`-режим action 3 не может резолвить участников.

### AC/DoD
- [ ] (P0) `listChildren()` возвращает `['tristan','bastian']` в фиксированном порядке (Story Scope).
- [ ] (P0) `listKnownWallets()` и `resolve()` без регрессии.
- [ ] (P1) Unit test: `listChildren()` excludes `parent`.

### Где менять код
- `scripts/lib/capybara/WalletRegistry.js`
- `scripts/tests/unit/capybara/` (wallet registry tests)

### Out of scope
- Config-driven child list (Story Вне scope)
- ChargeToPoolAction (t05/t06)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
npx mocha 'scripts/tests/unit/capybara/*.test.js' --config scripts/tests/.mocharc.json --grep 'WalletRegistry'
```
