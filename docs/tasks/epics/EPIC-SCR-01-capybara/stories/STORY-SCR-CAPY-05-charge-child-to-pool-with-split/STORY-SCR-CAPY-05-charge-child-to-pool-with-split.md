# STORY-SCR-CAPY-05 — Action 3: списание с ребёнка в пул (родитель) + сплит по «all» + единый журнал

## Meta
- **Key:** `STORY-SCR-CAPY-05-charge-child-to-pool-with-split`
- **Epic:** `EPIC-SCR-01-capybara`
- **Status:** 🟢 Done (P3 2026-07-02T09:39:43Z)
- **source:** `backlog-stories/capybara/STORY-SCR-CAPY-05-charge-child-to-pool-with-split.md`
- **Источник:** продуктовое интервью 2026-07-02 — [`interview-action3-charge-to-pool-2026-07-02.md`](../../../../../analysis/interview-action3-charge-to-pool-2026-07-02.md)
- **Зависит от:** `STORY-SCR-CAPY-00` (реестр кошельков, `CapyToken.transfer`), `STORY-SCR-CAPY-01` (образец sweep child→parent + receipt-retry), `STORY-SCR-CAPY-03` (`CAPY_MODE` mock-гейт), `STORY-SCR-CAPY-04` (журнал/лог, который обобщаем)
- **Execution skill:** `javascript-pro`
- **Decision Ref:** [`backlog-stories/capybara/STORY-SCR-CAPY-05-charge-child-to-pool-with-split.md`](../../../../../backlog-stories/capybara/STORY-SCR-CAPY-05-charge-child-to-pool-with-split.md) · [`interview-action3-charge-to-pool-2026-07-02.md`](../../../../../analysis/interview-action3-charge-to-pool-2026-07-02.md)

## Зачем простыми словами
Родитель — общий котёл (пул). Иногда нужно **снять с ребёнка** сумму $CAPY в этот котёл (например, за общую покупку). Действие 3 списывает указанную сумму с одного ребёнка родителю; либо, если указать `all`, берёт **общую** сумму и делит её между детьми (по умолчанию поровну, опц. по процентам, если расходы пошерены неравно) и снимает с каждого его долю. Каждое списание попадает в **единый журнал** — тот же, что из CAPY-04, но обобщённый под разные типы действий. Заодно ретрофитим action 1 (sweep) в этот журнал, чтобы получить полноценную историю.

## Решения интервью (PA 2026-07-02)
- **Направление:** ребёнок → родитель (пул); перевод подписывает **сам ребёнок** (его privateKey). `all` = **N транзакций** (по одной с каждого ребёнка), не одна.
- **Одиночный ребёнок:** `CAPYBARA_AMOUNT` списывается с него; если баланс < суммы → **списать доступное** (частично), недобор зафиксировать в журнале (не ошибка).
- **`all`:** `CAPYBARA_AMOUNT` — **общая**, делится между детьми; по умолчанию **поровну**; опц. `CAPYBARA_SPLIT=tristan:60,bastian:40` (проценты, сумма долей = 100).
- **`all` + нехватка:** **предпроверка** балансов всех долей перед стартом; если у кого-то не хватает его доли → **не начинать**, отчёт кто короткий.
- **Ошибка в процессе `all`:** продолжить остальных, в конце — отчёт кто прошёл/нет; все успешные — в журнал.
- **Деление:** на raw base-units с учётом `decimals` (у $CAPY = 8); неделимый остаток base-units → **первому** ребёнку по порядку; сумма списаний = ровно заданной.
- **Подтверждение:** **TTY да/нет** с показом сумм (по каждому ребёнку при `all`); без TTY в боевом режиме → ошибка. Уважает `CAPY_MODE` (в `mock` перевод не уходит).
- **Журнал:** **единый типизированный** — обобщить логирование CAPY-04; поле типа записи (`charge` для action 3, `sweep` для action 1, `daily_payment` для action 2). Ретрофит action 1 сейчас.

## Scope
- **Новый action-handler `ChargeToPoolAction`** (`lib/capybara/actions/ChargeToPoolAction.js`): вход — `CAPYBARA_WALLET ∈ {tristan, bastian, all}`, `CAPYBARA_AMOUNT`, опц. `CAPYBARA_SPLIT`.
- **Диспетч action 3** в [`actions/index.js`](../../../../../../lib/capybara/actions/index.js): добавить `[3, …]`, разбор env, `_warnGflRealityBeforeWrite()`.
- **Список детей:** `WalletRegistry.listChildren()` → `['tristan','bastian']` (для резолва `all`), т.к. сейчас есть только `listKnownWallets()` (включает `parent`).
- **Расчёт долей:** поровну или по `CAPYBARA_SPLIT` (проценты, валидация суммы = 100 и известных имён); деление на raw-единицах с decimals; остаток — первому.
- **Одиночное списание:** сумма с ребёнка; при `balance < amount` — списать `balance` (частично), пометить недобор `shortfall` в журнале.
- **`all` предпроверка:** посчитать доли, прочитать балансы всех детей; если любая доля > баланса → прервать до отправки, показать кто короткий.
- **Подтверждение:** переиспользовать [`confirmPayment`](../../../../../../lib/capybara/daily-payments/confirmPayment.js) (TTY; без TTY в бою → ошибка); показать суммы по каждому ребёнку.
- **Перевод:** на каждого ребёнка `capyToken.transfer(childName, parentAddress, shareRaw)`; receipt с retry ([`waitForTransactionReceipt`](../../../../../../lib/utils/RateLimitHelpers.js#L470)); mock-гейт `CAPY_MODE`.
- **Единый журнал (обобщение CAPY-04):** запись `type:'charge'` с полями `amount, from(child), to(parent), txHash, block, timestamp, launched_by, mode` и, для `all`, `split{pct|equal}` + `batch_id`/итоговый отчёт. Писать через обобщённый writer (см. change propagation).
- **Ретрофит action 1:** [`SweepToParentAction`](../../../../../../lib/capybara/actions/SweepToParentAction.js) пишет запись `type:'sweep'` в тот же журнал после успешного перевода (mock/бой — как в CAPY-04).
- **Презентация:** русский + эмодзи, в духе action 1/2; для `all` — построчно по ребёнку + итог.

## Change propagation (затрагивает Done-стори CAPY-01/CAPY-04)
| Файл | Что меняется |
|------|--------------|
| [`lib/capybara/WalletRegistry.js`](../../../../../../lib/capybara/WalletRegistry.js) | добавить `listChildren()` (children без `parent`) |
| [`lib/capybara/actions/index.js`](../../../../../../lib/capybara/actions/index.js) | dispatch `[3, action3ChargeToPool()]` + разбор `CAPYBARA_WALLET/AMOUNT/SPLIT` |
| `lib/capybara/actions/ChargeToPoolAction.js` | **новый** — вся логика action 3 |
| [`lib/capybara/daily-payments/ndjsonLogWriter.js`](../../../../../../lib/capybara/daily-payments/ndjsonLogWriter.js) | обобщить: writer типизированной записи (`type`), пригодный для `charge`/`sweep`/`daily_payment`; сохранить `day`/`payment` для CAPY-02 |
| [`lib/capybara/actions/SweepToParentAction.js`](../../../../../../lib/capybara/actions/SweepToParentAction.js) | ретрофит — писать `type:'sweep'` в журнал после перевода |
| [`capybara.env.example`](../../../../../../capybara.env.example) | документировать runtime-env action 3 (`CAPYBARA_WALLET=…|all`, `CAPYBARA_AMOUNT`, `CAPYBARA_SPLIT`) |

> ⚠️ **Совместимость журнала:** `readLastLogDate` для CAPY-02 читает только `type:'day'` — новые `type:'charge'/'sweep'` в том же файле не должны ломать резолв периода (проверить/протестировать). Директория логов и mock/бой-разделение — как в CAPY-04.

## Вне scope
- Начисления/выплаты родитель→ребёнок другого рода и **штрафы** — отдельные будущие действия (журнал закладывается расширяемым, но их логика не здесь).
- `all` одной транзакцией — невозможно (разные подписанты).
- Явные суммы на ребёнка для `all` (вместо процентов) — отвергнуто (Q3 = проценты); можно добавить позже.
- Динамический список детей из config/сети (сейчас `tristan`/`bastian` захардкожены).
- Индексатор/сверка on-chain для charge (это про reconcile CAPY-04; charge пишет факт своей tx).

## Точки в коде (текущее состояние, verified 2026-07-02)
- **Дети:** `KNOWN_WALLETS = ['tristan','bastian','parent']` ([`WalletRegistry.js:5`](../../../../../../lib/capybara/WalletRegistry.js#L5)); `listChildren()` **нет**.
- **Направление/подпись:** child→parent, ключ ребёнка — образец [`SweepToParentAction.js:156`](../../../../../../lib/capybara/actions/SweepToParentAction.js#L156).
- **Action 1 без журнала:** в `SweepToParentAction` нет вызова логгера (verified).
- **Логгер под daily:** `type:'day'`/`type:'payment'` ([`ndjsonLogWriter.js:60-105`](../../../../../../lib/capybara/daily-payments/ndjsonLogWriter.js#L60)); mock/бой-разделение — [`ndjsonLogReader.resolveLogDirForMode`](../../../../../../lib/capybara/daily-payments/ndjsonLogReader.js#L30).
- **Диспетч:** actions 0/1/2 ([`actions/index.js:19-23`](../../../../../../lib/capybara/actions/index.js#L19)); action 3 свободен.
- **TTY/receipt/mock:** `confirmPayment`, `waitForTransactionReceipt`, `CapyToken.transfer` mock-гейт — уже есть.

## Acceptance Criteria
- [ ] `CAPYBARA_ACTION=3` + `CAPYBARA_WALLET=tristan|bastian` + `CAPYBARA_AMOUNT` → перевод child→parent на сумму; если `balance < amount` — списать доступное (частично) и записать `shortfall`.
- [ ] `CAPYBARA_WALLET=all` → общая `CAPYBARA_AMOUNT` делится между детьми поровну; с `CAPYBARA_SPLIT=tristan:60,bastian:40` — по процентам (валидация суммы=100 и имён).
- [ ] Деление точное: сумма всех долей = `amount` (остаток base-units первому ребёнку); учитывать `decimals`.
- [ ] `all` предпроверка: если любая доля > баланса ребёнка → **не начинать**, показать кто короткий, транзакций нет.
- [ ] `all` при сбое одной tx в процессе → продолжить остальных, итоговый отчёт кто прошёл/нет; успешные записаны в журнал.
- [ ] Подтверждение **TTY** с показом сумм (по каждому при `all`); «нет» → ничего не отправлено; без TTY в бою → ошибка + ненулевой exit.
- [ ] Уважает `CAPY_MODE`: в `mock` реальные переводы не уходят, записи журнала помечены mock и идут в mock-канал.
- [ ] **Единый журнал:** action 3 пишет `type:'charge'` (amount, from, to, txHash, block, timestamp, launched_by, mode; для `all` — split + отчёт); формат совместим с CAPY-04 rich schema.
- [ ] **Ретрофит action 1:** sweep пишет `type:'sweep'` в тот же журнал; `readLastLogDate` (CAPY-02) не ломается новыми типами.
- [ ] Неизвестный `CAPYBARA_WALLET` (не ребёнок и не `all`) / кривой `CAPYBARA_SPLIT` → понятная ошибка.
- [ ] Offline-тесты: одиночный полный/частичный, `all` поровну и по процентам, предпроверка-блок, сбой одной tx в `all`, mock-канал, ретрофит sweep-записи, точность деления/остатка; без реальной сети и без `capybara.env`.

## Открытые подвопросы для P1 (не блокеры PA)
- **Асимметрия политики нехватки:** одиночный = частичное списание (Q5), `all` = предпроверка-блок (Q4). Оставить осознанно или унифицировать?
- Округление, когда проценты дают дробные base-units (кому остаток при `SPLIT`).
- `batch_id`/связывание N записей одного `all`-прогона в журнале для удобной выборки.
- Формат `launched_by` (как в CAPY-04) и надо ли для charge отдельное поле «причина/назначение».
- Источник списка детей на будущее (>2 ребёнка): config-driven вместо хардкода.

## Парадигма-якорь
[runtime-infrastructure 03-04](../../../../runtime-infrastructure/03-contract-management.md) — write/receipt; [05](../../../../runtime-infrastructure/05-config-env-logging.md) — config/env/Logger; журнал — обобщение [`STORY-SCR-CAPY-04`](../STORY-SCR-CAPY-04-payment-ledger-and-indexer-reconcile/STORY-SCR-CAPY-04-payment-ledger-and-indexer-reconcile.md).
