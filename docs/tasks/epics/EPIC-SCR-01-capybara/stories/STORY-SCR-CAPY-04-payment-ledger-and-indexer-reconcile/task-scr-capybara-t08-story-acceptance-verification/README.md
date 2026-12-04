## Task workspace — `task-scr-capybara-t08-story-acceptance-verification`

- Story: [`../STORY-SCR-CAPY-04-payment-ledger-and-indexer-reconcile.md`](../STORY-SCR-CAPY-04-payment-ledger-and-indexer-reconcile.md)
- Prerequisite: t01–t07 (all implementation + unit tests)

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** done (P3 2026-07-01T20:04:01Z)  
**Wave:** `pkg-000006-20260701-capy-04-ledger`  
**Skill declared:** javascript-pro  
**Decision Ref:** [`STORY-SCR-CAPY-04-payment-ledger-and-indexer-reconcile.md`](../STORY-SCR-CAPY-04-payment-ledger-and-indexer-reconcile.md) — all Acceptance Criteria  
**Template:** [`story-acceptance-gate-template.md`](../../../../../../docs/methodology/Zeya888-builder-queue/templates/story-acceptance-gate-template.md)  
---

## Task: verify — story acceptance gate STORY-SCR-CAPY-04

### Цель
Live verification всех 8 AC story; заполнить story acceptance gate artifact; подтвердить offline test suite green.

### Почему это важно
Story gate — обязательный финальный task в pkg; закрывает волну CAPY-04.

### Факты из кода
- Gate scaffold: [`../story-acceptance-gate-STORY-SCR-CAPY-04-payment-ledger-and-indexer-reconcile.md`](../story-acceptance-gate-STORY-SCR-CAPY-04-payment-ledger-and-indexer-reconcile.md)
- Verify CLI: `python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project scripts --verify`
- Tests: `npx mocha 'scripts/tests/unit/capybara/*.test.js' --config scripts/tests/.mocharc.json`

### Gap / Проблема
Gate file exists as scaffold (P1); AC rows PENDING until P3 live verify.

### AC/DoD
- [ ] (P0) Live run: capybara unit tests PASS (includes indexer/ledger tests).
- [ ] (P0) Live run: `builder_resolve_queue.py --project scripts --verify` — ok paths.
- [ ] (P0) Gate file AC checklist **verbatim** from pipeline story (8 items).
- [ ] (P0) Gate `Date:` from `--print-utc-now` **after** live verify (not at scaffold).
- [ ] (P0) Each AC row: PASS + evidence (file path or test name).
- [ ] (P1) `--verify --check-dates` before marking story Done.

### Где менять код
- Output: [`../story-acceptance-gate-STORY-SCR-CAPY-04-payment-ledger-and-indexer-reconcile.md`](../story-acceptance-gate-STORY-SCR-CAPY-04-payment-ledger-and-indexer-reconcile.md) (fill at P3)
- Output: [`acceptance-verification-task-scr-capybara-t08-story-acceptance-verification.md`](acceptance-verification-task-scr-capybara-t08-story-acceptance-verification.md) (fill at P3)

### Out of scope
- New feature code (only verification artifacts)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --print-utc-now
npx mocha 'scripts/tests/unit/capybara/*.test.js' --config scripts/tests/.mocharc.json
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project scripts --verify
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project scripts --verify --check-dates
test -f capybara/docs/tasks/epics/EPIC-SCR-01-capybara/stories/STORY-SCR-CAPY-04-payment-ledger-and-indexer-reconcile/story-acceptance-gate-STORY-SCR-CAPY-04-payment-ledger-and-indexer-reconcile.md
```

### Story AC checklist (verbatim — fill at gate)

| AC | Status | Evidence |
|----|--------|----------|
| Сверка `actual_by_day` читается через Polygonscan indexer одним запросом на пару (токен, адрес ребёнка); результат совпадает с block-scan на том же периоде (тест на фикстуре). | | |
| Индексатор недоступен / нет `POLYGONSCAN_API_KEY` → **fallback** на `queryTransfers` (block-scan) с явным предупреждением в логе; результат корректен. | | |
| `actual` включает переводы parent→child, сделанные **мимо скрипта** (проверяется на реальном/фикстурном ручном переводе). | | |
| Боевой журнал `payment` содержит: `paid_total, date, txHash, period{from,to}, days[], from, to, block, timestamp, launched_by, mode`. | | |
| Mock-прогон **не пишет** в боевой `logs/capybara/<wallet>.ndjson`; `readLastLogDate` не учитывает mock-записи. | | |
| `POLYGONSCAN_API_KEY` опционален: отсутствие не роняет action 2 (переход на fallback), некорректная форма → понятная ошибка/предупреждение. | | |
| Бизнес-логика без регрессий: `owed = Σ max(0, expected_day − actual_day)`, один перевод на `owed`, mock уважается (CAPY-02/03 AC зелёные). | | |
| Покрыто offline-тестами: mock indexer-клиента (успех + ошибка→fallback), расширенная схема журнала, разделение mock/бой; без реальной сети и без `capybara.env`. | | |
