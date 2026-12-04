# 02 — Activity payout advance (Capybara CLI)

Дата: 2026-11-10  
Источник: продуктовое интервью (чат оператора, 2026-11-09…11-10)  
Status: Draft — ready for tech planning  
Profile: `capybara` · focus `capybara/`  
Related: [`01-child-debt-accounting.md`](01-child-debt-accounting.md); USER-MANUAL.md § действие 4 (CIDEAD/RU payout); CLI `node capybara/cli/capybara.js`; режимы `mock` / `gfl_reality`  
Architecture: [`../architecture/02-activity-payout-advance/00-overview.md`](../architecture/02-activity-payout-advance/00-overview.md) · interview [`../analysis/zeya888.target-tech-arch-interview-02-activity-payout-advance-2026-11-10.md`](../analysis/zeya888.target-tech-arch-interview-02-activity-payout-advance-2026-11-10.md)

Пометка: имена действий и env ниже — **логический контракт**. Кандидат номера CLI: **action 7** (в реестре уже есть 0–4, 6 Debt, 51–52; 5 — tip к 51/52). Финальный номер и ключи env — после сверки `actions/index.js` / мануала.

Версия: 1.0 · 10.11.2026 · продуктовое интервью завершено; готово для tech-arch / backlog stories.

---

## 1. Назначение и источники

Когда внешняя система (типично **CIDEAD**) задерживает фиксацию оценок/сдач, оператор всё же может оценить ожидаемую выплату (на практике — по средним прошлых оценок) и **почти без риска** перевести CAPY ребёнку заранее, зафиксировав сумму как **аванс** (аналог зарплатного аванса: работа сдана/ожидается, полной валидации ещё нет).

Источники: решения продуктового интервью (приоритет); USER-MANUAL (action 4 payout, кошельки, mock/gfl_reality); REQ-01 (паттерны журнала, confirm, лимиты — **не** смешивать журналы).

Целевая поверхность v1 — существующий CLI. Сохраняются mock/gfl_reality, токен/сеть/пул, кошельки детей. Автоматический расчёт «средней оценки → сумма» в v1 **не** входит: сумму аванса задаёт оператор вручную; автоматизация — отдельный последующий REQ/story.

## 2. Подтверждённые решения

| Область | Требование |
|---|---|
| Смысл аванса | Обязательство «родитель/пул дали вперёд»; при финальной выплате за активность аванс **зачитывается** |
| Сумма v1 | Только вручную (оператор считает среднее сам) |
| Финальная выплата (action 4) | On-chain всегда **полная** финальная сумма pool→child (как сейчас без аванса) |
| Гашение аванса (деньги) | Отдельный перевод **child→pool** на сумму **открытого** аванса (clawback), не «урезание» payout action 4 |
| Журнал активностей | Пишет полную финальную сумму payout; гашение аванса — **отдельные** события в журнале авансов |
| CLI | Новое action (кандидат **7**) + отдельный журнал; **не** Debt (action 6) |
| Привязка | При issue — ярлык (system / subject / comment / явный `advance_id`); settle — тот же `advance_id` |
| Интеграция action 4 | Опциональный `ADVANCE_ID`: после **успешного** payout action 4 выполняет гашение (учёт + clawback) |
| Ручной settle | Также доступен как подоперация action 7 (догон / выплата уже была без ID) |
| Forgive | Закрыть открытый аванс в учёте **без** перевода токенов (подарок / списание переплаты риска) |
| Cancel с возвратом | **Нет** в v1 (не путать с forgive) |
| Лимиты | Конфиг/env fail-closed по образцу Debt (`max_open_advances`, опционально max outstanding) |
| Управление | Только операторские команды; без cron / фоновых jobs |

## 3. Основные понятия и расчёты

Каждый аванс имеет постоянный `advance_id`, принадлежит одному ребёнку и одной области учёта (mode / chainId / token / pool). Учёт аванса **локальный**, отдельно от on-chain баланса и отдельно от Debt NDJSON и payment/activity NDJSON.

`Открытый_остаток_аванса` после issue = сумма issue.  
После успешного settle (clawback подтверждён) или forgive остаток = 0 (закрыт).  
Частичный clawback в v1 **не** требуется: settle гасит **весь** открытый остаток одного `advance_id`.

Суммы — token-precision / raw bigint (как DEBT-07 / action 4): human на CLI, raw в журнале, без float.

Пример нетто (решение 5A):

- Issue аванс 400 → child +400 on-chain, аванс open 400.  
- Action 4 финал 500 + `ADVANCE_ID` → child +500, затем clawback 400 → child −400.  
- Нетто за цикл: **+500**; журнал активностей отражает payout 500; журнал авансов — issue 400 + settle 400.

Если финал 300 при авансе 400: +300 затем −400 → нетто **−100** к уже полученному авансу (итого у ребёнка от цикла 300).  
Если оператор не хочет clawback — **forgive** вместо settle (деньги остаются у ребёнка, аванс закрыт в учёте).

## 4. Операции

### FR-01. Issue (выдать аванс)

Вход: ребёнок (`tristan`|`bastian`), положительная сумма CAPY (human), обязательная причина/комментарий, ярлык привязки (как минимум comment; system/subject — по возможности), опционально явный `advance_id` (иначе сгенерировать UUID).

1. Проверить лимиты открытых авансов / суммы (fail-closed).  
2. Preview + TTY confirm в `gfl_reality`; mock — без боевого transfer.  
3. Перевести CAPY **pool→child** (тот же пул/механизм, что выплаты action 4 / parent pool — проверить привязку в коде, как в REQ-01).  
4. Только после успешного receipt записать событие issue в журнал авансов (сумма, hash, ярлык, remainder).

Недостаточный баланс пула / ошибка transfer → аванс **не** открывать.

### FR-02. Settle (погасить аванс clawback)

Вход: `advance_id` (обязателен), необязательный комментарий. Источники вызова:

- **Вшитый:** action 4 после успешного payout, если передан `ADVANCE_ID` и аванс ещё open.  
- **Ручной:** action 7 / `settle`.

Поведение:

1. Проверить, что аванс open, тот же child/scope.  
2. Сумма clawback = весь открытый остаток.  
3. Проверить баланс ребёнка; при недостатке — ошибка, аванс не закрывать, (вшитый путь: политика «payout уже прошёл» — зафиксировать в tech plan: либо fail settle с явным статусом «нужен ручной settle/forgive», либо блокировать весь action 4 до проверки баланса clawback **до** отправки payout — **предпочтение v1:** preflight clawback-баланса **до** payout action 4, чтобы не оставлять рассинхрон; ручной settle — обычная ошибка баланса).  
4. Preview/confirm по правилам существующего CLI (вшитый путь — одно confirm-покрытие или явное расширение preview action 4: показать и payout, и clawback).  
5. Перевод **child→pool**; после успеха — событие settle, remainder 0.

Повторный settle закрытого аванса — ошибка. Forgive после settle — ошибка.

### FR-03. Forgive (списать аванс без возврата)

Вход: `advance_id`, обязательная причина. Без transfer. После confirm — событие forgive, remainder 0. История issue сохраняется.

### FR-04. Summary / show

Чтение без confirm. Сводка по ребёнку: открытые авансы (id, ярлык, сумма/остаток, даты); закрытые по фильтру; связь не обязана сканировать activity journal в v1. Карточка `show` — полная история одного `advance_id`.

Рекомендуется (не блокирует v1): machine-readable JSON stdout + human stderr по образцу DEBT-08/09 — зафиксировать в tech plan / stories.

### FR-05. Интеграция action 4

- Без `ADVANCE_ID` — поведение action 4 **без изменений**.  
- С `ADVANCE_ID`: после **подтверждённого** успешного payout выполнить settle этого аванса (FR-02).  
- Activity/payment journal по-прежнему отражает **полную** сумму payout.  
- Неуспех settle после успешного payout недопустим как «тихий пропуск»: либо preflight (предпочтение), либо явный failure state + команда ручного settle/forgive в сводке.

Action 4 **не** записывает события в Debt journal и **не** меняет остатки долгов автоматически.

## 5. Ограничения новых авансов

Конфиг (файл example в Git + working local / env overrides), fail-closed, по духу REQ-01 §5.

| Параметр (логическое имя) | Смысл | Стартовая настройка |
|---|---|---|
| `max_open_advances` | Макс. число авансов с remainder > 0 у ребёнка, включая новый | Задаёт оператор (рекомендация старта: 2 или 3 — не зашивать в код без конфига) |
| `max_advance_outstanding` | Макс. сумма открытых авансов + новый | Сумма CAPY или явное disabled |
| Override | Разовая выдача в обход лимитов с обязательной причиной | Как Debt override |

Некорректный конфиг → понятная ошибка. Forgive/settle разрешены при блокировке новых issue.

## 6. Журнал, режимы, надёжность

1. Отдельное дерево журнала авансов (например `logs/capybara/advance/<scope>/<child>.ndjson` — точный path в tech plan). Не писать advance-settle как `charge` / Debt repay.  
2. Append-only события: issue / settle-intent·pending·settled (или эквивалент существующего transfer pipeline) / forgive; schema_version; amount_unit token_raw.  
3. Mock не шлёт боевые transfer и не портит prod advance journal.  
4. Intent + operation_id до transfer; pending ≠ settled; reconcile-паттерн переиспользовать из Debt/payout где возможно.  
5. Учёт разделён по mode/chain/token/pool; чужой child/scope — ошибка.  
6. Секреты не логировать. Exit codes: success / cancel / validation / pending reconcile.

## 7. Логический контракт команд

Подоперации action 7 (имена env TBD):

| Подоперация | Обязательные данные | Необязательные |
|---|---|---|
| issue | child, amount, reason/ярлык | advance_id, system, subject, override |
| settle | advance_id | comment |
| forgive | advance_id, reason | — |
| summary | child | — |
| show | advance_id | — |

Action 4: опциональный логический `ADVANCE_ID` / env-эквивалент.

Мутации — preview + TTY в бою. Чтение — без confirm.

## 8. Критерии приёмки

| ID | Сценарий и ожидаемый результат |
|---|---|
| AC-01 | Issue 400: transfer pool→child, аванс open 400, hash в журнале |
| AC-02 | Issue при нарушении max_open — отказ; override с причиной — успех, нарушение зафиксировано |
| AC-03 | Action 4 payout 500 без ADVANCE_ID — как сегодня; авансы не трогает |
| AC-04 | Action 4 payout 500 + ADVANCE_ID open 400: payout 500 затем clawback 400; activity journal = 500; advance closed settle |
| AC-05 | Action 4 + ADVANCE_ID при балансе ребёнка &lt; clawback: preflight не даёт уйти в «payout ok / settle fail» без явного статуса (см. FR-02) |
| AC-06 | Ручной settle после payout без ID: clawback + close |
| AC-07 | Forgive open 400: без transfer, remainder 0, причина сохранена |
| AC-08 | Повторный settle/forgive закрытого — ошибка |
| AC-09 | Mock issue/settle/forgive без боевых tx; prod journal не меняется |
| AC-10 | Summary показывает open advances; show восстанавливает историю из журнала |
| AC-11 | Action 6 Debt и журналы долга не изменяются операциями аванса |
| AC-12 | Смена scope/child не гасит чужой advance |

## 9. Объём поставки в IDE

1. Прочитать CLI, action 4, CapyToken, journal paths, Debt transfer/confirm patterns.  
2. Зафиксировать номер action, env, path журнала, конфиг лимитов, порядок preflight в tech-arch / stories.  
3. Реализовать journal + issue/settle/forgive/summary/show + hook action 4.  
4. Тесты offline/mock по AC; реальные transfer автоматически не гонять.  
5. Обновить USER-MANUAL / LOGGING / architecture по факту.

Не входит в v1: авто-среднее из оценок; cancel-with-clawback как отдельный op; UI; новые контракты; смешение с Debt; частичный settle; массовый settle всех авансов; автоматический зачёт без `advance_id`.

## 10. Границы решений

Продуктовые решения 1–10 интервью закрыты этим документом. Стартовые числа лимитов задаёт оператор в конфиге. Не заявлять env/action реализованными до кода. Не использовать REQ как инструкцию к боевым переводам.
