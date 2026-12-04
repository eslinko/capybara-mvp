# STORY-SCR-CAPY-02 — Action 2: дневные выплаты — расчёт, сверка, подтверждение и перевод

## Meta
- **Key:** `STORY-SCR-CAPY-02-daily-payments-reconcile`
- **Epic:** `EPIC-SCR-01-capybara`
- **Status:** 🟢 Done (P3 2026-07-01T07:27:55Z, gate PASS)
- **source:** `backlog-stories/capybara/STORY-SCR-CAPY-02-daily-payments-reconcile.md`
- **Источник:** интервью PA 2026-06-30 + **доработка 2026-07-01** (read-only → confirmed payment)
- **Зависит от:** `STORY-SCR-CAPY-00` (ERC20-обёртка `queryTransfers`/`transfer`, реестр кошельков, config — **+ parent private key, см. ниже**); `STORY-SCR-CAPY-03` (mock-режим гейтит реальную отправку)
- **Execution skill:** `javascript-pro`
- **Decision Ref:** [`backlog-stories/capybara/STORY-SCR-CAPY-02-daily-payments-reconcile.md`](../../../../../backlog-stories/capybara/STORY-SCR-CAPY-02-daily-payments-reconcile.md) · [`backlog-stories/capybara/EPIC-SCR-CAPYBARA.md`](../../../../../backlog-stories/capybara/EPIC-SCR-CAPYBARA.md)

## ⚠️ Изменение scope (2026-07-01)
Изначально (PA 2026-06-30) CAPY-02 был **read-only** сверкой. Оператор уточнил: нужно не только сверять, но и **посчитать сумму к доплате → спросить подтверждение с точной суммой → отправить родителю ключом родителя**. Это **отменяет** прежнее «никаких транзакций / исполнение отвергнуто». Теперь CAPY-02 — действие с записью (parent → child), защищённое подтверждением.

## Зачем простыми словами
Родитель платит детям фиксированную дневную сумму $CAPY. Действие за период считает, **сколько должно было быть выплачено**, смотрит **что реально пришло** on-chain, вычисляет **недоплату** (долг), показывает разбивку и **точную сумму**, спрашивает у родителя подтверждение, и при «да» — **переводит долг родитель → ребёнок**. Всё с приятной русской подачей и эмодзи в логах.

## Решения интервью (PA 2026-06-30 + 2026-07-01)
- **Сумма к переводу = недоплата (reconcile-aware):** `owed = Σ по дням периода max(0, expected_day − actual_day)`. Уже оплаченные дни не оплачиваются повторно.
- **Дневная ставка:** фиксирована per-child в `capybara.env` (`CAPY_DAILY_TRISTAN`, `CAPY_DAILY_BASTIAN`).
- **Период:** `to ?? сегодня`; `from ?? день после последней даты в per-wallet логе`.
- **Ключ родителя:** **`PARENT_PRIVATE_KEY` обязателен всегда** (добавляется в CAPY-00 `REQUIRED_KEYS`); перевод подписывает **родитель**.
- **Подтверждение:** **только TTY** — интерактивный вопрос «да/нет» с точной суммой; без TTY → **ошибка** (никогда не платить без живого подтверждения).
- **Охват:** один ребёнок за запуск (имя кошелька параметром), **один общий перевод** на сумму долга (разбивка по дням — только в логе/вопросе).
- **Mock:** реальная отправка подчиняется `CAPY_MODE` (CAPY-03): в `mock` — расчёт и вопрос показываются, перевод фейковый.

## Scope
- Action-handler `action2`: вход — имя кошелька (`tristan`/`bastian`), опц. `from`, опц. `to`.
- **Период:** `to ?? сегодня`; `from ?? (день после последней даты в `scripts/logs/capybara/<wallet>.ndjson`)`; лог пуст и `from` не задан → детерминированное поведение (см. AC).
- **Ожидание:** дневная ставка ребёнка из config; `expected_day = ставка`.
- **Факт on-chain:** `Transfer(parent → child)` за период через `queryTransfers` (CAPY-00); агрегировать по дню (timestamp блока).
- **Сверка + долг:** по дню `expected/actual/match/owed_day=max(0,expected−actual)`; `owed_total = Σ owed_day`.
- **Презентация:** показать период, построчную разбивку (день: ожидалось/выплачено/долг) и **итоговую точную сумму** `owed_total` — приятно, по-русски, с эмодзи.
- **Подтверждение (TTY-only):** `readline` вопрос «Подтвердите перевод `owed_total` $CAPY на `<wallet>` (да/нет)» (образец [deploy_full.js:51-62](../../../../../../deploy_full.js#L51)); без TTY (`!process.stdin.isTTY`) → ошибка и выход (как [deploy_full.js:366](../../../../../../deploy_full.js#L366)).
- **Перевод (при «да» и `owed_total>0`):** `capyToken.transfer('parent', childAddress, owedRaw)` — подпись **родителя** (требует parent privateKey); дождаться receipt с retry ([waitForTransactionReceipt](../../../../../../lib/utils/RateLimitHelpers.js#L470), как в [SweepToParentAction.js:102](../../../../../../lib/capybara/actions/SweepToParentAction.js#L102)).
- **Лог per wallet (NDJSON, append):** строки по дням (`date,expected,actual,match,owed,tx`) + итоговая запись о выплате (`paid_total,txHash,confirmed`). Папка `scripts/logs/capybara/` создаётся при отсутствии.
- `owed_total === 0` → ничего не спрашивать и не слать; сообщить «всё выплачено».

## Изменения в CAPY-00 (change propagation — затрагивает Done-стори)
| Файл | Что меняется |
|------|--------------|
| [config/build.js:3-12](../../../../../../lib/capybara/config/build.js#L3) | `PARENT_PRIVATE_KEY` в `REQUIRED_KEYS` |
| [config/build.js:65-67](../../../../../../lib/capybara/config/build.js#L65) | `config.parent.privateKey = normalizePrivateKey(env.PARENT_PRIVATE_KEY)` |
| [WalletRegistry.js:29-31](../../../../../../lib/capybara/WalletRegistry.js#L29) | ветка `parent` возвращает `{address, privateKey}` (сейчас только `address`) |
| [capybara.env.example](../../../../../../capybara.env.example) | добавить `PARENT_PRIVATE_KEY`, `CAPY_DAILY_TRISTAN`, `CAPY_DAILY_BASTIAN` |

> 🔑 **Операционная заметка для оператора:** после внедрения в **твой** `scripts/capybara.env` нужно добавить строку `PARENT_PRIVATE_KEY=…` — иначе валидация конфига упадёт (ключ стал required). Я файл не открываю.

## Коммуникация и логи (русский + эмодзи)
Подача — дружелюбная, по-русски, с эмодзи; точные строки — на усмотрение реализации, ориентир:
- Заголовок: `🦫 Capybara · Дневные выплаты` (через `logger.section`).
- Период: `📅 Период: 2026-06-24 → 2026-07-01 (8 дн.)`.
- Разбивка по дню: `· 30.06: ожидалось 5 · выплачено 5 ✅` / `· 29.06: ожидалось 5 · выплачено 0 ❗ долг 5`.
- Итог: `🧮 К доплате: 15 CAPY · 🏦 Родитель → 👛 Tristan (0x33…)`.
- Вопрос: `❓ Подтвердить перевод 15 CAPY на Tristan? (да/нет)`.
- «да»: `📤 Отправляю 15 CAPY…` → `✅ Выплачено 15 CAPY · tx 0xabc… · 📝 записано в лог`.
- «нет»: `🛑 Отменено — ничего не отправлено`.
- Нет долга: `🎉 Всё выплачено за период — доплачивать нечего`.

## Вне scope
- Перевод за **каждый день** отдельно — отвергнуто (один общий перевод на долг).
- Сумма = «полное ожидаемое» без учёта факта — отвергнуто (берём недоплату).
- Авто-оплата без TTY-подтверждения — отвергнуто.
- Несколько детей за один запуск (только один кошелёк-параметр).
- Action 1 (sweep) — отдельно.
- Дневная ставка из on-chain/аргумента — отвергнуто (источник = `capybara.env`).

## Точки в коде (текущее состояние)
- Действие `action2` не существует; `actions/index.js` сейчас содержит только action0/action1 (verified 2026-07-01).
- **Parent — address-only:** [config/build.js:88-90](../../../../../../lib/capybara/config/build.js#L88) (`parent: { address }`, без ключа), [WalletRegistry.js:29-31](../../../../../../lib/capybara/WalletRegistry.js#L29) (ветка parent отдаёт только address). → расширяется (см. change propagation).
- **`queryTransfers`/`transfer`** уже есть в [CapyToken.js](../../../../../../lib/capybara/CapyToken.js) (CAPY-00); fail-safe gate: real send only `gfl_reality` (CAPY-03).
- **Подтверждение:** образец `readline` + `isTTY` — [deploy_full.js:51-62](../../../../../../deploy_full.js#L51), [deploy_full.js:365-371](../../../../../../deploy_full.js#L365).
- **Receipt с retry:** образец — [SweepToParentAction.js:156-168](../../../../../../lib/capybara/actions/SweepToParentAction.js#L156).
- **Папка логов:** `scripts/logs/` есть; `scripts/logs/capybara/` — новая.
- **`CAPY_MODE`** реализован (CAPY-03 done) — отправка CAPY-02 должна его уважать.

## Acceptance Criteria
- [ ] `CAPYBARA_ACTION=2` + `wallet` (+ опц. `from`/`to`) → расчёт ожидаемого, сверка с on-chain, вычисление `owed_total`.
- [ ] `to` не задан → период до **сегодня** включительно; `from` не задан и лог не пуст → день после последней даты лога.
- [ ] `from` не задан и лог пуст → детерминированное поведение (зафиксировать + тест).
- [ ] Ставка из `capybara.env` (`CAPY_DAILY_<CHILD>`); отсутствие → понятная ошибка.
- [ ] `owed_total = Σ max(0, expected_day − actual_day)`; уже оплаченные дни не доплачиваются.
- [ ] Перед переводом — построчная разбивка и **точная сумма** в логах (русский + эмодзи).
- [ ] Подтверждение **только TTY**: вопрос «да/нет» с точной суммой; «нет» → ничего не отправляется; без TTY → ошибка + ненулевой exit.
- [ ] При «да» и `owed_total>0` → **один** `transfer('parent', childAddress, owedRaw)`, подпись **родителя**; txHash в логе; receipt дождан с retry.
- [ ] `owed_total === 0` → без вопроса и без транзакции; сообщение «всё выплачено».
- [ ] `PARENT_PRIVATE_KEY` отсутствует → понятная ошибка (ключ required).
- [ ] Отправка уважает `CAPY_MODE` (CAPY-03): в `mock` перевод не уходит, лог помечен `[MOCK]`.
- [ ] NDJSON per wallet: строки по дням (`date,expected,actual,match,owed`) + запись о выплате (`paid_total,txHash`); append, без перезаписи; папка создаётся.
- [ ] Покрыто offline-тестами (mock `queryTransfers`/`transfer`, mock дат/блоков, mock TTY-подтверждения «да» и «нет», mock-режим): без реальной сети и без `capybara.env`.

## Парадигма-якорь
[runtime-infrastructure 02](../../../../../runtime-infrastructure/02-web3-connection.md) — чтение цепочки; [03-04](../../../../../runtime-infrastructure/03-contract-management.md) — write/receipt; [05](../../../../../runtime-infrastructure/05-config-env-logging.md) — config/Logger.
