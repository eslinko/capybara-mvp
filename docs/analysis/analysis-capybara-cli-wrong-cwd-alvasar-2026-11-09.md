# Диагностика: `MODULE_NOT_FOUND` при запуске Capybara из `clients/Alvasar`

**Дата:** 2026-11-09  
**Правила:** analysis.mdc — только факты из терминала / FS / мануала  
**Скоуп:** разбор ошибки запуска; **без** правок кода, symlink, wrapper, USER-MANUAL

---

## 1. Симптом

Терминал (cwd в метаданных: `clients/Alvasar`), команда:

```bash
CAPY_MODE=gfl_reality \
CAPYBARA_ACTION=4 \
CAPYBARA_WALLET=tristan \
… \
node capybara/cli/capybara.js
```

Node.js v22.12.0, exit code **1**:

```text
Error: Cannot find module '/Users/eslinko/Development/DOGEstonia/clients/Alvasar/capybara/cli/capybara.js'
  code: 'MODULE_NOT_FOUND'
  requireStack: []
```

`requireStack: []` значит: **entry-файл даже не открылся** — упали на разрешении пути к скрипту, до любого кода Capybara / `.env` / action 4.

Повтор той же команды из той же оболочки дал ту же ошибку.

---

## 2. Как оказался cwd

Цепочка в том же terminal session:

1. Работа в `clients/Alvasar/backend` (WhatsApp pair/sync).
2. `cd ../` → prompt `Alvasar` → cwd = `/Users/eslinko/Development/DOGEstonia/clients/Alvasar`.
3. Вставлен блок CAPY + относительный хвост `node capybara/cli/capybara.js`.

Относительный путь Node резолвит от **текущей** директории оболочки, не от «корня репо в голове оператора».

---

## 3. Факты по файловой системе (проверено)

| Путь | Состояние |
|------|-----------|
| `/Users/eslinko/Development/DOGEstonia/capybara/cli/capybara.js` | **есть** (канонический entry) |
| `/Users/eslinko/Development/DOGEstonia/clients/Alvasar/capybara/…` | **нет** |
| Содержимое `clients/Alvasar/` | `CLIENT.yaml`, `README.md`, `backend`, `docs`, `methodology`, `ui` — без `capybara` |

Итог: Node честно искал файл там, куда указывает relative path от Alvasar — такого дерева нет. Репозиторий Capybara лежит у **корня** DOGEstonia, рядом с `clients/`, не внутри клиента Alvasar.

---

## 4. Что говорит мануал

[`capybara/docs/manuals/USER-MANUAL.md`](../manuals/USER-MANUAL.md) §0:

> Все команды запускаются из **корня репозитория** (`/Users/eslinko/Development/DOGEstonia`) через канонический entry:  
> `node capybara/cli/capybara.js`

Альтернатива из каталога `capybara/`: `npm run cli` (тот же `cli/capybara.js`).

Запуск из `clients/Alvasar` **не** описан и **не** поддержан layout’ом репо.

---

## 5. Что это *не* есть

| Гипотеза | Почему отброшена |
|----------|------------------|
| Сломан / удалён `capybara/cli/capybara.js` | Файл на месте у корня DOGEstonia |
| Поломка action 4 / env / gfl_reality | Код CLI не стартовал (`requireStack: []`) |
| Предупреждение «Zeya888 не подключена» | Shell banner; к `MODULE_NOT_FOUND` не привязано |
| Нужен symlink Alvasar → capybara | Layout и мануал требуют cwd = корень DOGEstonia; в этой волне правок нет |

---

## 6. Вердикт

**Не баг Capybara.** Операторская ошибка cwd: relative path `capybara/cli/capybara.js` из `clients/Alvasar` указывает на несуществующий файл.

Ожидаемый путь entry:  
`/Users/eslinko/Development/DOGEstonia/capybara/cli/capybara.js`

---

## 7. Reminder оператору (без изменений в репо)

Перед блоком CAPY:

```bash
cd /Users/eslinko/Development/DOGEstonia
```

затем тот же `node capybara/cli/capybara.js` (или из `capybara/`: `npm run cli`).

Повторный прогон action=4 и правки мануала/кода — **вне** этого отчёта.

---

## 8. Чеклист верификации разбора

- [x] Прочитан terminal 2 (cwd, команда, полный текст ошибки, повтор)
- [x] Подтверждено наличие root `capybara/cli/capybara.js`
- [x] Подтверждено отсутствие `clients/Alvasar/capybara`
- [x] Сверена формулировка USER-MANUAL §0 про корень DOGEstonia
- [x] Код / мануал / symlink в этой волне не менялись
