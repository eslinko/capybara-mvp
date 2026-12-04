# Story acceptance gate — STORY-SCR-CAPY-01-sweep-balance-to-parent

- **Story:** STORY-SCR-CAPY-01 — Action 1: вывод $CAPY с кошелька ребёнка родителю
- **Package:** `pkg-000002-20260630-capy-01-sweep.yaml`
- **Result:** PASS
- **Date:** 2026-06-30T21:02:35Z

## AC checklist (verbatim from backlog / pipeline story)

| AC | Status | Evidence |
|----|--------|----------|
| `CAPYBARA_ACTION=1` с именем кошелька и суммой → перевод ровно этой суммы (в единицах $CAPY) родителю; txHash в логе | PASS | `SweepToParentAction.js`; test `transfers specified human amount` |
| `CAPYBARA_ACTION=1` без суммы → переводится **полный** `balanceOf(child)`; после успеха баланс ребёнка = 0 | PASS | `_resolveAmountRaw` default full balance; test `sweeps full balance` |
| В логе явно выведено **сколько** переведено: в $CAPY (по `decimals`) и в raw, плюс баланс до/после | PASS | structured log in `SweepToParentAction.js`; test asserts log fields |
| Перевод подписан ключом **ребёнка**; получатель = `PARENT_ADDRESS` из `capybara.env` | PASS | `CapyToken.transfer` child Wallet; transfer to `config.parent.address` |
| Баланс = 0 → действие не шлёт пустую транзакцию, а сообщает «нечего переводить» (без падения) | PASS | `ZERO_BALANCE_MESSAGE`; test `returns skipped result when balance is zero` |
| Неизвестное имя кошелька / отсутствующий ключ → понятная ошибка, ненулевой exit | PASS | `capybara.js` CAPYBARA_WALLET check; `WalletRegistry`; tests |
| Сумма больше баланса → ошибка до отправки (а не revert на цепочке) | PASS | pre-send validation in `SweepToParentAction.js`; test `exceeds balance` |
| Покрыто offline-тестом (mock token: balanceOf/transfer; проверка аргументов transfer и логируемой суммы) | PASS | `sweep-to-parent.test.js` — 6 tests; 34 total capybara tests |

## Commands (live verification 2026-06-30T21:02:35Z)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project scripts --verify
npx mocha 'scripts/tests/unit/capybara/*.test.js' --config scripts/tests/.mocharc.json
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project scripts --verify --check-dates
```
