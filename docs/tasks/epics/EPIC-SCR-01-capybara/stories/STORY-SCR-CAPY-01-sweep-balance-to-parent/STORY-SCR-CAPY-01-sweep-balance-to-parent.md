# STORY-SCR-CAPY-01 — Action 1: вывод $CAPY с кошелька ребёнка родителю

## Meta
- **Key:** `STORY-SCR-CAPY-01-sweep-balance-to-parent`
- **Epic:** `EPIC-SCR-01-capybara`
- **Status:** 🟢 Done (P3 2026-06-30, gate PASS)
- **source:** `backlog-stories/capybara/STORY-SCR-CAPY-01-sweep-balance-to-parent.md`
- **Источник:** интервью PA 2026-06-30
- **Зависит от:** `STORY-SCR-CAPY-00` (ERC20-обёртка, реестр кошельков, router)
- **Execution skill:** `javascript-pro`
- **Decision Ref:** [`backlog-stories/capybara/STORY-SCR-CAPY-01-sweep-balance-to-parent.md`](../../../../../backlog-stories/capybara/STORY-SCR-CAPY-01-sweep-balance-to-parent.md) · [`backlog-stories/capybara/EPIC-SCR-CAPYBARA.md`](../../../../../backlog-stories/capybara/EPIC-SCR-CAPYBARA.md)

## Зачем простыми словами
Родитель выкупает $CAPY у ребёнка за фиат. Действие списывает $CAPY с кошелька заданного ребёнка (Tristan/Bastian) и переводит на адрес родителя. Если сумма не указана — переводится **весь** баланс (кошелёк обнуляется). В логах обязательно видно, **сколько** было переведено.

## Решения интервью (PA 2026-06-30)
- **Подпись:** транзакцию подписывает **сам ребёнок** — `capy.connect(childWallet).transfer(PARENT_ADDRESS, amount)`. Родитель — только адрес-получатель, не подписант. Приватный ключ ребёнка берётся из `capybara.env` (CAPY-00).
- **Сумма по умолчанию:** не указана → полный `balanceOf(child)` (обнуление).

## Scope
- Action-handler (напр. `action1` в Capybara `ActionsManager`-аналоге): вход — имя кошелька (`tristan`/`bastian`) и опциональная сумма.
- Резолв кошелька через реестр CAPY-00 → `{address, privateKey}`.
- Прочитать `balanceOf(child)` через ERC20-обёртку.
- Определить сумму перевода: указанная (в человеческих единицах токена, парсинг по `decimals()`) **или** полный баланс.
- Выполнить `transfer(PARENT_ADDRESS, amount)` подписью ребёнка; дождаться receipt с retry (переиспользовать [`executeWithRateLimitRetry` / `waitForTransactionReceipt`](../../../../../../lib/utils/RateLimitHelpers.js#L328)).
- Залогировать: имя кошелька, адрес ребёнка, адрес родителя, **сумма перевода** (в $CAPY и в raw), txHash, баланс до/после.

## Вне scope
- Дневные выплаты и сверка — CAPY-02.
- Фиат-перевод родителя ребёнку (вне блокчейна).
- Частичные стратегии (проценты, лимиты) — только «сумма или весь баланс».
- `transferFrom`/allowance — отвергнуто в интервью (ребёнок подписывает сам).

## Точки в коде (текущее состояние)
- Действие не существует (Capybara-кода нет, verified 2026-06-30).
- Образец write-операции с подписью и ожиданием receipt — [`CoreLogic.executeContractWrite`](../../../../../../lib/core/CoreLogic.js#L26) (connect signer → метод → `tx.wait()`); для устойчивости — [`waitForTransactionReceipt`](../../../../../../lib/utils/RateLimitHelpers.js#L470).
- Создание signer на каждый вызов (nonce) — [`EthersUtils.getSigner`](../../../../../../lib/utils/EthersUtils.js#L35).
- Парсинг сумм — `ethers.parseUnits/formatUnits` (ethers v6), аналог [`EthersUtils.weiToETH`](../../../../../../lib/utils/EthersUtils.js#L319) но по `decimals()` токена, не 18 хардкодом.

## Acceptance Criteria
- [ ] `CAPYBARA_ACTION=1` с именем кошелька и суммой → перевод ровно этой суммы (в единицах $CAPY) родителю; txHash в логе.
- [ ] `CAPYBARA_ACTION=1` без суммы → переводится **полный** `balanceOf(child)`; после успеха баланс ребёнка = 0.
- [ ] В логе явно выведено **сколько** переведено: в $CAPY (по `decimals`) и в raw, плюс баланс до/после.
- [ ] Перевод подписан ключом **ребёнка**; получатель = `PARENT_ADDRESS` из `capybara.env`.
- [ ] Баланс = 0 → действие не шлёт пустую транзакцию, а сообщает «нечего переводить» (без падения).
- [ ] Неизвестное имя кошелька / отсутствующий ключ → понятная ошибка, ненулевой exit.
- [ ] Сумма больше баланса → ошибка до отправки (а не revert на цепочке).
- [ ] Покрыто offline-тестом (mock token: balanceOf/transfer; проверка аргументов transfer и логируемой суммы).

## Парадигма-якорь
[runtime-infrastructure 03–04](../../../../../runtime-infrastructure/03-contract-management.md) — write-операции, retry/receipt; [02](../../../../../runtime-infrastructure/02-web3-connection.md) — signer/nonce.
