# Story acceptance gate — STORY-SCR-CAPY-02-daily-payments-reconcile

- **Story:** STORY-SCR-CAPY-02 — Action 2: дневные выплаты
- **Package:** `pkg-000004-20260701-capy-02-daily.yaml`
- **Result:** PASS
- **Date:** 2026-07-01T07:27:55Z

## AC checklist (verbatim from pipeline story)

| AC | Status | Evidence |
|----|--------|----------|
| `CAPYBARA_ACTION=2` + `wallet` (+ опц. `from`/`to`) → расчёт, сверка, `owed_total` | PASS | `capybara.js` action 2 validation; `DailyPaymentsAction.js`; `reconcileEngine.js`; `daily-payments.test.js` |
| `to` не задан → сегодня; `from` не задан и лог не пуст → день после последней даты | PASS | `periodResolver.js`; tests `uses day after last log date` |
| `from` не задан и лог пуст → детерминированное поведение + тест | PASS | `from = to` single-day; test `uses single-day window` |
| Ставка из `capybara.env` (`CAPY_DAILY_<CHILD>`); отсутствие → ошибка | PASS | `build.js` REQUIRED_KEYS + validation; `env-config.test.js` |
| `owed_total = Σ max(0, expected − actual)`; переплата не доплачивается | PASS | `reconcileEngine.js`; test `computes owed_total` |
| Построчная разбивка и точная сумма RU+emoji | PASS | `DailyPaymentsAction.js` presentation logs |
| TTY-only confirm; «нет» → no transfer; без TTY → error | PASS | `confirmPayment.js`; tests TTY / «нет» / cancelled |
| «да» + `owed_total>0` → один transfer parent signs; receipt retry | PASS | `DailyPaymentsAction.js`; test `gfl_reality waits for receipt` |
| `owed_total === 0` → без вопроса/tx; «всё выплачено» | PASS | test `zero owed exits` |
| `PARENT_PRIVATE_KEY` отсутствует → ошибка | PASS | `REQUIRED_KEYS`; `config-exit.test.js` |
| `CAPY_MODE` mock → no real transfer, log `[MOCK]` | PASS | `CapyToken` mock gate + `DailyPaymentsAction` mock path |
| NDJSON append per wallet; mkdir; no overwrite | PASS | `ndjsonLogWriter.js`; tests NDJSON + `readLastLogDate` |
| Offline tests mock queryTransfers/transfer/TTY/dates | PASS | `daily-payments.test.js`; **63** capybara unit tests PASS |

## Commands (live verification 2026-07-01T07:27:55Z)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project scripts --verify
npx mocha 'scripts/tests/unit/capybara/*.test.js' --config scripts/tests/.mocharc.json
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project scripts --verify --check-dates
```
