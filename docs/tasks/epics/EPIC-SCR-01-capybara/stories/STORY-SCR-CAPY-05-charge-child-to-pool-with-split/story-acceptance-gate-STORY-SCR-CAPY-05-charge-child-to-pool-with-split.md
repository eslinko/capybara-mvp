# Story acceptance gate — STORY-SCR-CAPY-05-charge-child-to-pool-with-split

- **Story:** STORY-SCR-CAPY-05 — Action 3: списание с ребёнка в пул (родитель) + сплит по «all» + единый журнал
- **Package:** `pkg-000007-20260702-capy-05-charge.yaml`
- **Result:** PASS
- **Date:** 2026-07-02T09:39:43Z

## AC checklist (verbatim from backlog / pipeline story)

| AC | Status | Evidence |
|----|--------|----------|
| `CAPYBARA_ACTION=3` + `CAPYBARA_WALLET=tristan\|bastian` + `CAPYBARA_AMOUNT` → перевод child→parent на сумму; если `balance < amount` — списать доступное (частично) и записать `shortfall`. | PASS | `ChargeToPoolAction.js` `_executeSingle`; `charge-to-pool.test.js` single full + partial |
| `CAPYBARA_WALLET=all` → общая `CAPYBARA_AMOUNT` делится между детьми поровну; с `CAPYBARA_SPLIT=tristan:60,bastian:40` — по процентам (валидация суммы=100 и имён). | PASS | `_executeAll` + `splitAllocation.js`; tests `all` equal + percent |
| Деление точное: сумма всех долей = `amount` (остаток base-units первому ребёнку); учитывать `decimals`. | PASS | `allocateShares` remainder→first; test `allocates equal shares with remainder` |
| `all` предпроверка: если любая доля > баланса ребёнка → **не начинать**, показать кто короткий, транзакций нет. | PASS | `_executeAll` preflight throw; test `blocks all mode when preflight` |
| `all` при сбое одной tx в процессе → продолжить остальных, итоговый отчёт кто прошёл/нет; успешные записаны в журнал. | PASS | `_executeAll` try/catch loop; test `continues other children` |
| Подтверждение **TTY** с показом сумм (по каждому при `all`); «нет» → ничего не отправлено; без TTY в бою → ошибка + ненулевой exit. | PASS | `confirmPayment.js`; tests cancel + `TTY_REQUIRED` |
| Уважает `CAPY_MODE`: в `mock` реальные переводы не уходят, записи журнала помечены mock и идут в mock-канал. | PASS | `_transferChildToParent` mock path; journal `mock:true` in mock subdir |
| **Единый журнал:** action 3 пишет `type:'charge'` (amount, from, to, txHash, block, timestamp, launched_by, mode; для `all` — split + отчёт); формат совместим с CAPY-04 rich schema. | PASS | `appendTypedLedgerEntry`; `_writeChargeJournal` with `batch_id`/`split` |
| **Ретрофит action 1:** sweep пишет `type:'sweep'` в тот же журнал; `readLastLogDate` (CAPY-02) не ломается новыми типами. | PASS | `SweepToParentAction._writeSweepJournal`; test `readLastLogDate still reads day rows` |
| Неизвестный `CAPYBARA_WALLET` (не ребёнок и не `all`) / кривой `CAPYBARA_SPLIT` → понятная ошибка. | PASS | `execute()` wallet guard; `parseSplitSpec` validation tests |
| Offline-тесты: одиночный полный/частичный, `all` поровну и по процентам, предпроверка-блок, сбой одной tx в `all`, mock-канал, ретрофит sweep-записи, точность деления/остатка; без реальной сети и без `capybara.env`. | PASS | `charge-to-pool.test.js` (15 tests); **113** capybara unit tests PASS |

## Commands (live verification — post P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project scripts --verify
npx mocha 'scripts/tests/unit/capybara/*.test.js' --config scripts/tests/.mocharc.json
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project scripts --verify --check-dates
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
