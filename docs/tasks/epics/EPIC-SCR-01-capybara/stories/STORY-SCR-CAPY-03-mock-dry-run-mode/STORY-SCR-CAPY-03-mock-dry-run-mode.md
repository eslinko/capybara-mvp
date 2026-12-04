# STORY-SCR-CAPY-03 — Mock / dry-run режим (`CAPY_MODE`)

## Meta
- **Key:** `STORY-SCR-CAPY-03-mock-dry-run-mode`
- **Epic:** `EPIC-SCR-01-capybara`
- **Status:** 🟢 Done (P3 2026-07-01, gate PASS)
- **source:** `backlog-stories/capybara/STORY-SCR-CAPY-03-mock-dry-run-mode.md`
- **Источник:** интервью PA 2026-07-01
- **Зависит от:** `STORY-SCR-CAPY-00` (правит `CapyToken` + config), `STORY-SCR-CAPY-01` (гейтит его `transfer`)
- **Execution skill:** `javascript-pro`
- **Decision Ref:** [`backlog-stories/capybara/STORY-SCR-CAPY-03-mock-dry-run-mode.md`](../../../../../backlog-stories/capybara/STORY-SCR-CAPY-03-mock-dry-run-mode.md) · [`backlog-stories/capybara/EPIC-SCR-CAPYBARA.md`](../../../../../backlog-stories/capybara/EPIC-SCR-CAPYBARA.md)

## Зачем простыми словами
Сейчас реальный запуск `node scripts/capybara.js CAPYBARA_ACTION=1` подпишет настоящий `transfer` ключом ребёнка и **реально** уведёт $CAPY с его счёта ([SweepToParentAction.js:98](../../../../../../lib/capybara/actions/SweepToParentAction.js#L98)). Нужен предохранитель: режим, который даёт прогнать **всю логику** (расчёт суммы, баланс до/после, логи, сверка) **без отправки денег**. Включается в `capybara.env`; для боевого запуска родитель меняет значение на `gfl_reality`.

> ⚠️ Это про **runtime CLI**, не про юнит-тесты. Юнит-тесты уже полностью замоканы (sinon, фейковые адреса) и денег не трогают — этот режим нужен, чтобы безопасно гонять **настоящий** скрипт на **настоящем** `capybara.env`.

## Решения интервью (PA 2026-07-01)
- **Переменная:** `CAPY_MODE`, значения **`mock`** (тест) и **`gfl_reality`** (бой).
- **Default (не задан):** **`mock`** — fail-safe. Реальные переводы **только** при явном `CAPY_MODE=gfl_reality`. Забыть флаг ⇒ не отправить деньги.
- **Граница фейка: dry-run.** Чтения ($CAPY `balanceOf`, `decimals`, `symbol`, `Transfer`-события) — **реальные** с цепочки (бесплатно, безопасно, реалистичные данные). Перехватывается **только** запись: `transfer` не подписывается и не шлётся → лог «would transfer X» + синтетический результат.

## Scope
- **Config:** `CAPY_MODE` в [config/build.js](../../../../../../lib/capybara/config/build.js) — **необязательный** ключ (не добавлять в `REQUIRED_KEYS`), default `mock`; валидировать значение ∈ {`mock`, `gfl_reality`}, иначе ошибка валидации (typo вроде `realty` не должен ни молча слать деньги, ни молча мокать).
- **Проброс режима:** `config.mode` → `CapybaraRouter` → `CapyToken` (как сейчас прокинуты `rpcManager`/`chainId`, [CapybaraRouter.js:42](../../../../../../lib/capybara/CapybaraRouter.js#L42)).
- **Гейт записи в `CapyToken.transfer`** ([CapyToken.js:92](../../../../../../lib/capybara/CapyToken.js#L92)): при `mode==='mock'` — **не** создавать подписанный `transfer`; логировать намерение (`[MOCK] would transfer <amount> $CAPY from <wallet> to <to>`, ключ маскируется как сейчас) и вернуть синтетический результат, по форме совместимый с реальным (чтобы вызывающий код не падал).
- **Получатель чека:** [SweepToParentAction.js:98-114](../../../../../../lib/capybara/actions/SweepToParentAction.js#L98) ждёт receipt по txHash через `waitForTransactionReceipt`. В mock такой `getTransactionReceipt(fakeHash)` на реальном провайдере зависнет/таймаутит — поэтому mock-ветка должна **закоротить ожидание чека** (вернуть фейковый receipt) и пометить лог `[MOCK]`. Баланс «после» в mock допустимо считать как «до» (перевод не произошёл) — поведение зафиксировать и покрыть тестом.
- **Видимость режима:** action 0 (health check, [actions/index.js:22](../../../../../../lib/capybara/actions/index.js#L22)) выводит текущий `mode`; при `gfl_reality` — заметный warning-баннер в логах перед write-действиями, чтобы родитель видел, что «предохранитель снят».
- **Документация:** добавить `CAPY_MODE` в [capybara.env.example](../../../../../../capybara.env.example) с комментарием «default mock; gfl_reality = боевой».

## Вне scope
- Действия с токенами кроме $CAPY.
- Фейк чтений / offline-режим без RPC (решено: dry-run с реальными чтениями; полный offline отвергнут).
- Интерактивное подтверждение перед боевым переводом (можно отдельной стори; здесь — только баннер).
- Изменение CAPY-02: оно read-only и денег не шлёт; mode на его логику не влияет (но `mode` логируется).

## Точки в коде (change propagation — все затрагиваемые файлы)
| Файл | Что меняется |
|------|--------------|
| [config/build.js](../../../../../../lib/capybara/config/build.js) | parse+validate `CAPY_MODE`, default `mock`; `config.mode` |
| [CapybaraRouter.js:37-43](../../../../../../lib/capybara/CapybaraRouter.js#L37) | прокинуть `mode` в `CapyToken` (и/или на router для actions) |
| [CapyToken.js:92-107](../../../../../../lib/capybara/CapyToken.js#L92) | гейт `transfer`: mock → лог + синтетический tx, без подписи/отправки |
| [SweepToParentAction.js:98-114](../../../../../../lib/capybara/actions/SweepToParentAction.js#L98) | mock → не ждать реальный receipt; пометки `[MOCK]` |
| [actions/index.js:22-31](../../../../../../lib/capybara/actions/index.js#L22) | health check выводит `mode`; баннер для `gfl_reality` |
| [capybara.env.example](../../../../../../capybara.env.example) | задокументировать `CAPY_MODE` |
| `scripts/tests/unit/capybara/` | новые offline-тесты (см. AC) |

**Текущее состояние:** `grep CAPY_MODE|mock|dry-run scripts/lib/capybara/` → отсутствует (verified 2026-07-01) — чистый новый функционал поверх готовых CAPY-00/01.

## Acceptance Criteria
- [ ] `CAPY_MODE` не задан → режим `mock` (config возвращает `mode: 'mock'`).
- [ ] `CAPY_MODE=mock` → `CapyToken.transfer` **не** вызывает `contractWithSigner.transfer`/`signer` для отправки; пишет `[MOCK] would transfer …` (сумма в $CAPY и raw); возвращает синтетический результат.
- [ ] `CAPY_MODE=mock` + action 1 (sweep) → проходит весь путь (decimals/symbol/баланс до, расчёт суммы, лог, баланс после) **без** реальной транзакции; не зависает на ожидании чека.
- [ ] `CAPY_MODE=gfl_reality` → `transfer` выполняется реально (текущее поведение), в логах — warning-баннер «boевой режим».
- [ ] `CAPY_MODE` с недопустимым значением (напр. `realty`) → ошибка валидации + ненулевой exit (не slать деньги, не молча мокать).
- [ ] Чтения (`balanceOf`/`decimals`/`symbol`/`queryTransfers`) одинаковы в обоих режимах (реальные) — mode их не подменяет.
- [ ] action 0 (health check) показывает текущий `mode`.
- [ ] Offline-тесты (mock provider/token, sinon): (a) default→mock; (b) mock не шлёт transfer; (c) gfl_reality шлёт; (d) невалидный mode → ошибка; (e) action 1 в mock не виснет на receipt. Без реальной сети и без `capybara.env`.

## Парадигма-якорь
[runtime-infrastructure 05](../../../../../runtime-infrastructure/05-config-env-logging.md) — config/env/log; [04](../../../../../runtime-infrastructure/04-resilience-rate-limiting.md) — receipt-wait, который mock закорачивает.
