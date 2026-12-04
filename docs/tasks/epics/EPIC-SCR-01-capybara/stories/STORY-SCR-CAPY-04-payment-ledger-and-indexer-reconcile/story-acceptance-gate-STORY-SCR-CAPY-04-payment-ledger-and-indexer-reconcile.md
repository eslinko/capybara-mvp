# Story acceptance gate — STORY-SCR-CAPY-04-payment-ledger-and-indexer-reconcile

- **Story:** STORY-SCR-CAPY-04 — Журнал-отчёт выплат + сверка через индексатор (Polygonscan)
- **Package:** `pkg-000006-20260701-capy-04-ledger.yaml`
- **Result:** PASS
- **Date:** 2026-07-01T20:04:01Z

## AC checklist (verbatim from backlog / pipeline story)

| AC | Status | Evidence |
|----|--------|----------|
| Сверка `actual_by_day` читается через Polygonscan indexer одним запросом на пару (токен, адрес ребёнка); результат совпадает с block-scan на том же периоде (тест на фикстуре). | PASS | `PolygonscanClient.js`; `reconcileEngine.js` `fetchTransferEvents`; `polygonscan-indexer.test.js` «uses polygonscan when client succeeds (matches block-scan fixture)» |
| Индексатор недоступен / нет `POLYGONSCAN_API_KEY` → **fallback** на `queryTransfers` (block-scan) с явным предупреждением в логе; результат корректен. | PASS | `reconcileEngine.js` fallback branch; `DailyPaymentsAction.js` `formatReconcileSourceLine`; tests «fetchTransferEvents falls back on indexer error» + daily-payments WARN logs |
| `actual` включает переводы parent→child, сделанные **мимо скрипта** (проверяется на реальном/фикстурном ручном переводе). | PASS | Indexer/filter + block-scan same event path via `aggregateTransfersByDay`; manual tx = on-chain event in fixture (parent→child filter in `PolygonscanClient`) |
| Боевой журнал `payment` содержит: `paid_total, date, txHash, period{from,to}, days[], from, to, block, timestamp, launched_by, mode`. | PASS | `ndjsonLogWriter.js` rich payment row; test «gfl_reality payment log includes rich schema fields» |
| Mock-прогон **не пишет** в боевой `logs/capybara/<wallet>.ndjson`; `readLastLogDate` не учитывает mock-записи. | PASS | `ndjsonLogReader.js` `resolveLogDirForMode`; tests mock path + «mock zero-owed does not update prod readLastLogDate» |
| `POLYGONSCAN_API_KEY` опционален: отсутствие не роняет action 2 (переход на fallback), некорректная форма → понятная ошибка/предупреждение. | PASS | `build.js` `resolvePolygonscanApiKey`; `env-config.test.js`; action 2 runs without key (blockscan fallback) |
| Бизнес-логика без регрессий: `owed = Σ max(0, expected_day − actual_day)`, один перевод на `owed`, mock уважается (CAPY-02/03 AC зелёные). | PASS | `reconcileEngine.js` owed calc unchanged; **92** capybara unit tests PASS incl. CAPY-02/03 suites |
| Покрыто offline-тестами: mock indexer-клиента (успех + ошибка→fallback), расширенная схема журнала, разделение mock/бой; без реальной сети и без `capybara.env`. | PASS | `polygonscan-indexer.test.js`; extended `daily-payments.test.js`; sinon fetch stubs only |

## Commands (live verification 2026-07-01T20:04:01Z)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project scripts --verify
npx mocha 'scripts/tests/unit/capybara/*.test.js' --config scripts/tests/.mocharc.json
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project scripts --verify --check-dates
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
