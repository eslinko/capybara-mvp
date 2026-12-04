## Task workspace — `task-scr-capybara-t03-capy-token-transfer-mock-gate`

- Story: [`../STORY-SCR-CAPY-03-mock-dry-run-mode.md`](../STORY-SCR-CAPY-03-mock-dry-run-mode.md)
- Prerequisite: t02 (`CapyToken.mode` wired)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** done (P3 2026-07-01T06:57:09Z)  
**Wave:** `pkg-000003-20260701-capy-03-mock`  
**Skill declared:** javascript-pro  
**Decision Ref:** [`STORY-SCR-CAPY-03-mock-dry-run-mode.md`](../STORY-SCR-CAPY-03-mock-dry-run-mode.md) Scope §Гейт записи; Story AC #2, #4, #6  
---

## Task: implement — CapyToken.transfer mock gate and synthetic tx

### Цель
При `mode==='mock'`: не создавать signer/contract transfer; лог `[MOCK] would transfer …`; вернуть синтетический tx-объект. При `gfl_reality` — текущее поведение. Чтения не трогать.

### Почему это важно
Единственная точка записи $CAPY; без гейта любой sweep шлёт реальные деньги.

### Факты из кода
1. `transfer` always signs and sends: [`scripts/lib/capybara/CapyToken.js:92-107`](../../../../../../../lib/capybara/CapyToken.js).
2. Reads (`getBalance`, `getDecimals`, `getSymbol`, `queryTransfers`) — отдельные методы, не через transfer gate.
3. Key masking exists via `maskPrivateKey` in debug log path.

### Gap / Проблема
Нет ветки mock; `contractWithSigner.transfer` всегда вызывается.

### Решение (P1 decomposition)
Синтетический tx для mock:
- `hash`: детерминированный fake (напр. `0xmock` + padded hex from wallet+amount)
- `wait()`: resolves synthetic receipt `{ status: 1, transactionHash: hash }`
- Совместим с downstream `tx.hash` и optional `waitForTransactionReceipt` shortcut in t04

### AC/DoD
- [ ] (P0) `mode==='mock'` → **не** вызывает `ethers.Wallet` / `contractWithSigner.transfer` (Story AC #2).
- [ ] (P0) Mock log: `[MOCK] would transfer …` с human + raw amount, masked key.
- [ ] (P0) `mode==='gfl_reality'` → реальный transfer (Story AC #4 partial).
- [ ] (P0) `balanceOf`/`decimals`/`symbol`/`queryTransfers` без изменений по mode (Story AC #6).

### Где менять код
- `scripts/lib/capybara/CapyToken.js` — метод `transfer` only

### Out of scope
- Sweep receipt shortcut (t04)
- Unit tests (t06)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
grep -n '\[MOCK\]' scripts/lib/capybara/CapyToken.js
npx mocha 'scripts/tests/unit/capybara/*mode*.test.js' --config scripts/tests/.mocharc.json 2>/dev/null || true
```
