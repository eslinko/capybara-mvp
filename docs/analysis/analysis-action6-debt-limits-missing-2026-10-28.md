# Анализ: падение CAPYBARA_ACTION=6 (create) — отсутствует debt-limits.json

**Дата:** 2026-10-28  
**Источник инцидента:** терминал оператора (`CAPYBARA_ACTION=6` / `CAPYBARA_DEBT_OP=create`)  
**Правила:** [.cursor/rules/analysis.mdc](../../../.cursor/rules/analysis.mdc) — только факты из кода/диска/лога

---

## 1. Симптом (факт запуска)

Команда (из терминала):

```bash
CAPYBARA_ACTION=6 \
CAPYBARA_WALLET=tristan \
CAPYBARA_DEBT_OP=create \
CAPYBARA_DEBT_ID=debt-001-260901 \
CAPYBARA_DEBT_AMOUNT=15000 \
CAPYBARA_DEBT_REASON=drone-repair \
node capybara/cli/capybara.js
```

Лог:

1. Router инициализировался успешно: `chainId=6281971`, RPC `https://rpc.testnet.dogeos.com`, block≈8976017.
2. `Routing Capybara action: 6`.
3. Ошибка (дважды — action + CLI wrapper):

```text
debt limits file is missing: /Users/eslinko/Development/DOGEstonia/capybara/config/debt-limits.json
```

**Не** упали: RPC, кошельки, токен, парсинг env create (до лимитов выполнение не дошли).

---

## 2. Цепочка в коде (подтверждено)

| Шаг | Где | Что |
|-----|-----|-----|
| Маршрут action 6 | `DebtLedgerAction` | CLI action 6 ledger ops |
| Op `create` | [`DebtLedgerAction.js`](../../packages/core/src/actions/DebtLedgerAction.js) ≈L357–378 | После валидации amount/id/due вызывает `loadDebtLimitsFile(this.limitsPath)` |
| Путь файла | [`debtLimits.js`](../../packages/core/src/debt/debtLimits.js) L7–8, L139–146 | `WORKING_LIMITS_PATH` = `CAPYBARA_ROOT/config/debt-limits.json` |
| `CAPYBARA_ROOT` | [`env-path.js`](../../packages/core/src/env-path.js) L11 | `packages/core/src` → `../../../` = каталог `capybara/` |
| Fail-closed | `debtLimits.js` L144–145 | `ENOENT` → `Error` с текстом `debt limits file is missing: ${filePath}`, `error.code = 'EDEBT_LIMITS'` |

Текст ошибки в терминале **буквально** совпадает с веткой `ENOENT` в `loadDebtLimitsFile` — это не «лимит превышен», не TTY confirm, не transfer.

Тот же loader вызывается ещё из:

- `summary` (`DebtLedgerAction.js` ≈L317)
- `sanctionAdd` (≈L1131)

Остальные ops (show / repay / forgive / …) на старте **не** обязаны читать limits-файл так же рано; `create` — обязан.

---

## 3. Состояние файлов на диске (проверено 2026-10-28)

| Путь | Состояние |
|------|-----------|
| `capybara/config/debt-limits.example.json` | **есть** (committed template) |
| `capybara/config/debt-limits.json` | **нет** |
| `capybara/.gitignore` L3 | `config/debt-limits.json` — рабочий файл **намеренно** не в git |

Содержимое example (факт):

```json
{
  "max_outstanding": { "disabled": true },
  "max_open_debts": 2,
  "block_on_overdue": true,
  "gadget_minutes": 60,
  "children": {}
}
```

Архитектура зафиксировала разделение ([`docs/architecture/01-child-debt-accounting/00-overview.md`](../architecture/01-child-debt-accounting/00-overview.md) §Ownership):

- Limits **example/template** → Git  
- Working limits file → **Local** (operator machine; gitignore)  
- Fail-closed `max_outstanding` в loader  

Story DEBT-02 t02 (Done): example закоммичен; working path gitignored и **не** коммитится — см. task README `task-scr-capybara-t02-debt-limits-example-gitignore`.

**Вывод:** падение — ожидаемое поведение fail-closed при отсутствии локального SSOT, а не баг RPC/action routing.

---

## 4. Почему оператор «не знал» (разрыв документации)

[`USER-MANUAL.md`](../manuals/USER-MANUAL.md) § действие 6:

- Есть примеры `CAPYBARA_DEBT_OP=create` (и др.).
- **Нет** упоминания `debt-limits.json` / копирования с `debt-limits.example.json`.
- `grep` по USER-MANUAL на `debt-limits` — пусто.

Итог: код требует локальный файл; мануал показывает create без bootstrap-шага → типичный операторский miss после клона/свежего workspace.

---

## 5. Что это не было

Проверено по коду/логу — **исключено** как причина данного падения:

| Гипотеза | Почему нет |
|----------|------------|
| Неверный `CAPY_MODE` / mock vs reality | Ошибка до money path; RPC уже connected |
| Неверный `CAPYBARA_DEBT_AMOUNT` / wallet | Валидация amount/wallet до `loadDebtLimitsFile` прошла бы раньше с другим текстом (`CAPYBARA_WALLET must be…`, `AMOUNT must be…`) |
| Превышение лимита outstanding | Сообщение было бы `create denied: …`, не `file is missing` |
| Отсутствие debt journal файла | create пишет journal после limits/check; сейчас стоп на limits |
| Битый JSON limits | Текст был бы `debt limits file is not valid JSON` |

---

## 6. Корневая причина (одна фраза)

**Локальный рабочий SSOT `capybara/config/debt-limits.json` не создан на машине оператора; action 6 `create` fail-closed читает только его (не example) и падает на ENOENT.**

---

## 7. Как разблокировать (оператор, без смены кода)

Из корня репо / каталога `capybara`:

```bash
cp capybara/config/debt-limits.example.json capybara/config/debt-limits.json
```

Затем повторить ту же команду create.

Замечания после появления файла (уже не этот инцидент, но следствие example):

- В example `max_outstanding.disabled: true` → потолок outstanding **выключен**; сумма 15000 сама по себе лимитом из example не режется.
- `max_open_debts: 2` — ограничит число **открытых** долгов после успешного create.
- Секретов в limits нет (by design); правка локального json не коммитится (gitignore).

Опциональные env-overrides поверх файла (после успешной загрузки): `CAPY_DEBT_MAX_OUTSTANDING`, `CAPY_DEBT_MAX_OPEN_DEBTS`, `CAPY_DEBT_BLOCK_ON_OVERDUE`, `CAPY_DEBT_GADGET_MINUTES` — см. `DEBT_LIMIT_ENV` в `debtLimits.js`. Env **не** заменяет отсутствующий файл.

---

## 8. Рекомендации (вне scope немедленного фикса кода)

1. **Документация:** в USER-MANUAL §6 добавить шаг «один раз скопировать example → `debt-limits.json`» перед первым create/summary/sanction-add.  
2. **DX (опционально, отдельная story):** более явное сообщение с подсказкой `cp …example… …json` при `EDEBT_LIMITS` / ENOENT — сейчас путь есть, команды копирования в тексте ошибки нет.  
3. Не коммитить семейный working `debt-limits.json` (уже gitignore).

---

## 9. Чеклист верификации анализа

- [x] Текст ошибки сверен с `debtLimits.js` L144–145  
- [x] Call site `create` сверен с `DebtLedgerAction.js`  
- [x] Путь через `CAPYBARA_ROOT` сверен с `env-path.js`  
- [x] На диске: example есть, working нет  
- [x] gitignore содержит working path  
- [x] Архитектура/DEBT-02 подтверждают local SSOT + fail-closed  
- [x] USER-MANUAL: bootstrap limits отсутствует  

**Статус инцидента:** конфигурационный gap оператора (ожидаемый fail-closed), не регрессия RPC и не «сломанный» action 6 router.
