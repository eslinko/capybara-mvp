## Task workspace — `task-scr-capybara-t11-audit-l1-l3-reconcile-mock-period-hygiene`

- Story: [`../STORY-SCR-CAPY-04-payment-ledger-and-indexer-reconcile.md`](../STORY-SCR-CAPY-04-payment-ledger-and-indexer-reconcile.md)
- Prerequisite: t09–t10 recommended order; CAPY-04 P3 baseline
- Gap: **GAP-CAPY04-L1** (LOW), **GAP-CAPY04-L3** (LOW, document only)

---
**Приоритет:** P1  
**Сложность:** S  
**Статус:** scaffold (P5 2026-07-01T20:40:48Z)  
**Wave:** `run_mode=capy04_audit_followup`  
**Skill declared:** javascript-pro  
**Decision Ref:** [`audit-STORY-SCR-CAPY-04-2026-07-01.md`](../../../../../../analysis/audit-STORY-SCR-CAPY-04-2026-07-01.md) L1, L3  
---

## Task: fix — reconcile client dead-branch + document mock period resolution

### Цель
**L1:** Упростить тернарник выбора `PolygonscanClient` до одной ветки ([`reconcileEngine.js:158-164`](../../../../../../../lib/capybara/daily-payments/reconcileEngine.js#L158)). **L3 (document only):** зафиксировать, что mock-прогон резолвит период из **боевого** журнала — намеренное поведение для dry-run против реальной истории; **не менять логику**.

### Почему это важно
L1 — dead code / читаемость. L3 — неочевидное поведение: mock пишет в `mock/`, но `readLastLogDate` читает prod ([`DailyPaymentsAction.js:148`](../../../../../../../lib/capybara/actions/DailyPaymentsAction.js#L148) → [`ndjsonLogReader.js:50`](../../../../../../../lib/capybara/daily-payments/ndjsonLogReader.js#L50)).

### Факты из кода
1. Идентичные ветки: [`reconcileEngine.js:158-164`](../../../../../../../lib/capybara/daily-payments/reconcileEngine.js#L158) обе → `new PolygonscanClient({ apiKey: polygonscanApiKey, tokenAddress })`.
2. Mock period from prod log: [`readLastLogDate`](../../../../../../../lib/capybara/daily-payments/ndjsonLogReader.js#L50) до выбора mock/prod write path.
3. Existing test partial coverage: [`daily-payments.test.js`](../../../../../../../tests/unit/capybara/daily-payments.test.js) «mock zero-owed does not update prod readLastLogDate».

### Gap / Проблема
Dead branch; mock period semantics undocumented for operators.

### AC/DoD
- [ ] (P1) L1: single branch client construction; no behavior change; unit tests green.
- [ ] (P1) L3: comment in `DailyPaymentsAction` or [`ARCHITECTURE.md`](../../../../../../capybara/ARCHITECTURE.md) §action 2 — mock resolves period from prod journal intentionally.
- [ ] (P1) Test/doc reference: mock run does not advance prod `readLastLogDate` (extend or cite existing test).
- [ ] (P2) 92+ capybara unit tests PASS.

### Где менять код
- `scripts/lib/capybara/daily-payments/reconcileEngine.js` (L1)
- `scripts/lib/capybara/actions/DailyPaymentsAction.js` or `scripts/docs/capybara/ARCHITECTURE.md` (L3 doc)
- `scripts/tests/unit/capybara/daily-payments.test.js` (опц. doc test name)

### Out of scope
- Mock period logic change (read mock journal for period) — **explicitly out** per operator decision
- H1/M1 (t09, t10)
- Story gate reopen

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
npx mocha 'scripts/tests/unit/capybara/daily-payments.test.js' --config scripts/tests/.mocharc.json
npx mocha 'scripts/tests/unit/capybara/*.test.js' --config scripts/tests/.mocharc.json
```
