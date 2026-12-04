# Story acceptance gate — STORY-SCR-CAPY-03-mock-dry-run-mode

- **Story:** STORY-SCR-CAPY-03 — Mock / dry-run режим (`CAPY_MODE`)
- **Package:** `pkg-000003-20260701-capy-03-mock.yaml`
- **Result:** PASS
- **Date:** 2026-07-01T06:57:09Z

## AC checklist (verbatim from backlog / pipeline story)

| AC | Status | Evidence |
|----|--------|----------|
| `CAPY_MODE` не задан → режим `mock` (config возвращает `mode: 'mock'`) | PASS | `build.js` `resolveCapyMode`; test `defaults config.mode to mock` |
| `CAPY_MODE=mock` → `CapyToken.transfer` **не** вызывает `contractWithSigner.transfer`/`signer` для отправки; пишет `[MOCK] would transfer …` (сумма в $CAPY и raw); возвращает синтетический результат | PASS | `CapyToken.js` mock branch; test `mock mode does not call contract transfer` |
| `CAPY_MODE=mock` + action 1 (sweep) → проходит весь путь (decimals/symbol/баланс до, расчёт суммы, лог, баланс после) **без** реальной транзакции; не зависает на ожидании чека | PASS | `SweepToParentAction.js` mock path; test `mock sweep completes without waitForTransactionReceipt hang` |
| `CAPY_MODE=gfl_reality` → `transfer` выполняется реально (текущее поведение), в логах — warning-баннер «boевой режим» | PASS | `CapyToken.js` gfl branch; `actions/index.js` `GFL_REALITY_BANNER`; test `logs gfl_reality banner before action 1` |
| `CAPY_MODE` с недопустимым значением (напр. `realty`) → ошибка валидации + ненулевой exit (не slать деньги, не молча мокать) | PASS | `validateCapybaraEnv`; tests `rejects invalid CAPY_MODE` |
| Чтения (`balanceOf`/`decimals`/`symbol`/`queryTransfers`) одинаковы в обоих режимах (реальные) — mode их не подменяет | PASS | `CapyToken.js` reads unchanged; test `reads are unchanged in mock mode` |
| action 0 (health check) показывает текущий `mode` | PASS | `actions/index.js` action0; test `health check returns mode` |
| Offline-тесты (mock provider/token, sinon): (a) default→mock; (b) mock не шлёт transfer; (c) gfl_reality шлёт; (d) невалидный mode → ошибка; (e) action 1 в mock не виснет на receipt. Без реальной сети и без `capybara.env` | PASS | `capy-mode.test.js` + `env-config.test.js`; 48 capybara tests PASS |

## Commands (live verification 2026-07-01T06:57:09Z)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project scripts --verify
npx mocha 'scripts/tests/unit/capybara/*.test.js' --config scripts/tests/.mocharc.json
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project scripts --verify --check-dates
```
