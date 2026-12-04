## Task workspace — `task-scr-capybara-t09-audit-h1-l2-etherscan-v2-client`

- Story: [`../STORY-SCR-CAPY-04-payment-ledger-and-indexer-reconcile.md`](../STORY-SCR-CAPY-04-payment-ledger-and-indexer-reconcile.md)
- Prerequisite: CAPY-04 P3 functional baseline (t01–t08 done, gate PASS)
- Gap: **GAP-CAPY04-H1** (HIGH), **GAP-CAPY04-L2** (LOW)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** scaffold (P5 2026-07-01T20:40:48Z)  
**Wave:** `run_mode=capy04_audit_followup`  
**Skill declared:** javascript-pro  
**Decision Ref:** [`audit-STORY-SCR-CAPY-04-2026-07-01.md`](../../../../../../analysis/audit-STORY-SCR-CAPY-04-2026-07-01.md) H1, L2  
---

## Task: fix — Etherscan V2 API client + block-window pagination

### Цель
Мигрировать `PolygonscanClient` с V1 `https://api.polygonscan.com/api` на **Etherscan V2** (`https://api.etherscan.io/v2/api` + `chainid=137`). Заменить `page++` при `offset=10000` на block-window пагинацию для длинной истории parent→child transfers.

### Почему это важно
Live V1 endpoint отдаёт HTTP 301 → HTML (не JSON); `fetchTransferEvents` ловит ошибку и **молча** уходит в block-scan fallback (~1–2 ч). Ядро ценности story («сверка за секунды») в бою не доставляется при формально зелёном gate.

### Факты из кода
1. V1 base URL: [`PolygonscanClient.js:3`](../../../../../../../lib/capybara/indexer/PolygonscanClient.js#L3) `DEFAULT_BASE_URL = 'https://api.polygonscan.com/api'`.
2. `response.json()` на HTML → throw → fallback: [`reconcileEngine.js:68-99`](../../../../../../../lib/capybara/daily-payments/reconcileEngine.js#L68).
3. Page loop: [`PolygonscanClient.js:69-105`](../../../../../../../lib/capybara/indexer/PolygonscanClient.js#L69) — `page++`, break when `pageResults.length < MAX_OFFSET`; Polygonscan free-tier `page*offset` ~10k limit.
4. Audit live fact: GET `api.polygonscan.com/.../tokentx` → 301 → Etherscan HTML (см. audit §GAP-H1).

### Gap / Проблема
Prod indexer path не верифицирован; V1 depreceated; pagination не масштабируется на длинную историю.

### AC/DoD
- [ ] (P0) `PolygonscanClient` использует Etherscan V2 URL + `chainid=137`; tokentx возвращает валидный JSON (unit-тест с mock `fetchImpl`; operator live smoke с ключом).
- [ ] (P0) Нормализация в формат `aggregateTransfersByDay` без регрессии ([`polygonscan-indexer.test.js`](../../../../../../../tests/unit/capybara/polygonscan-indexer.test.js)).
- [ ] (P1) Block-window pagination (или documented limit + test fixture) вместо naïve `page++` beyond 10k window (L2).
- [ ] (P1) Опц.: `POLYGONSCAN_API_BASE` или аналог в [`build.js`](../../../../../../../lib/capybara/config/build.js) / [`capybara.env.example`](../../../../../../../capybara.env.example) — только если нужен override base URL.
- [ ] (P2) 92+ capybara unit tests PASS без регрессии owed/reconcile.

### Где менять код
- `scripts/lib/capybara/indexer/PolygonscanClient.js`
- опц. `scripts/lib/capybara/config/build.js`, `scripts/capybara.env.example`
- `scripts/tests/unit/capybara/polygonscan-indexer.test.js`

### Out of scope
- Story gate reopen (functional AC met; H1/L2 — prod-path robustness)
- M1 live indicator (t10)
- L1/L3 hygiene (t11)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
npx mocha 'scripts/tests/unit/capybara/polygonscan-indexer.test.js' --config scripts/tests/.mocharc.json
npx mocha 'scripts/tests/unit/capybara/*.test.js' --config scripts/tests/.mocharc.json
```
