# Разбор: CLI `summary` долга Tristan — статус и ретро метода

**Дата разбора (as-of):** 2026-11-09T12:58:20Z (из логов CLI)  
**Правила:** [analysis.mdc](../../../.cursor/rules/analysis.mdc) — только stdout терминала + мануал + сверка с уже зафиксированным NDJSON-разбором; без догадок  
**Источник:** операторский запуск в терминале (файл сессии `terminals/3.txt`)  
**Связанный разбор NDJSON (не переписывался):** [analysis-tristan-debt-remainder-method-2026-11-09.md](analysis-tristan-debt-remainder-method-2026-11-09.md)

---

## 0. Вердикт (понятная сводка)

**Итого открытый долг Tristan: 11 838.89 CAPY**

| debt_id | comment | original | погашено (settled) | остаток |
|---------|---------|----------|--------------------|---------|
| `debt-001-260901` | drone-repair | 15 000 CAPY | 5 561.11 CAPY | **9 438.89 CAPY** |
| `debt-002-261030` | arduino-radar-parts | 2 400 CAPY | 0 | **2 400 CAPY** |

Дополнительно из JSON:

- сроки (`due`) не заданы; `overdue: false`
- нет pending repay, санкций, `unresolvedClosures`
- `confirmed: false` — это read-only `summary`, TTY-подтверждение не спрашивалось, перевод не создавался

Raw (для сверки): `outstanding` = `1183889000000` (`amount_unit: token_raw`).

---

## 1. Цель

Оператор:

1. Запустил команду состояния долга из USER-MANUAL.  
2. Попросил проанализировать ответ терминала и оформить понятно.  
3. Попросил ретро-анализ процесса в отдельный `.md` по analysis.mdc.

---

## 2. Какая команда была запущена (факт)

Рабочая директория: `/Users/eslinko/Development/DOGEstonia` (корень репо).

```bash
cd /Users/eslinko/Development/DOGEstonia
CAPY_MODE=gfl_reality \
CAPYBARA_ACTION=6 \
CAPYBARA_WALLET=tristan \
CAPYBARA_DEBT_OP=summary \
node capybara/cli/capybara.js
```

Канон в [USER-MANUAL.md](../manuals/USER-MANUAL.md) § действие 6: `summary` / `show` — проверка остатка без TTY-confirm; после успеха CLI пишет **один** JSON-объект в stdout.

Хвост entry: `node capybara/cli/capybara.js` (не `scripts/capybara.js`).

---

## 3. Ретро: как читали ответ терминала

### 3.1. Что смешано в stdout

Сначала служебные строки Logger / баннеры:

- инициализация Router  
- `Provider connected: chainId=6281971, …`  
- WARN: `⚠️ БОЕВОЙ РЕЖИМ: CAPY_MODE=gfl_reality — реальные переводы $CAPY включены!`  
- `Capybara action 6 completed successfully`

Мануал прямо говорит: строки Logger могут идти в тот же stdout рядом с JSON; для скриптов и разбора брать строку JSON, где `op` = `summary` (или `show`).

### 3.2. Как выделили полезный payload

Взята **последняя** строка stdout, начинающаяся с `{` и содержащая `"op":"summary"`.  
Разбор полей (факт из этой строки):

| Поле | Значение | Смысл |
|------|----------|--------|
| `ok` | `true` | команда успешна |
| `action` | `6` | журнал долга |
| `op` | `summary` | сводка по ребёнку |
| `confirmed` | `false` | без мутации / без confirm |
| `child` | `tristan` | кошелёк |
| `outstanding` | `1183889000000` | сумма remainder по долгам (raw) |
| `outstanding_human` | `11 838.89 CAPY` | то же, human |
| `journalPath` | `…/debt/gfl_reality--6281971--…/tristan.ndjson` | боевой файл |
| `mode` / `scope.mode` | `gfl_reality` | не mock |
| `debts[]` | 2 карточки | см. §0 |
| `gadgets` / `gadgetHistory` / `unresolvedClosures` | пустые массивы | нет активных gadget-санкций / незакрытых handoff |

По карточкам читали: `debtId`, `comment`, `original`, `settled`, `remainder` / `remainder_human`, флаги `due` / `overdue` / `pending` / `sanctions`.

### 3.3. Human из raw (контроль)

Decimals CAPY = 8 (как в мануале / DEBT-07 / NDJSON-разборе):

- `1183889000000 / 1e8` → 11838.89  
- `943889000000 / 1e8` → 9438.89  
- `240000000000 / 1e8` → 2400  
- `556111000000 / 1e8` → 5561.11 (settled по debt-001)

Совпадает с `*_human` в JSON (пробелы в тысячах — только форматирование строки).

### 3.4. Сверка с NDJSON-разбором того же дня

[analysis-tristan-debt-remainder-method-2026-11-09.md](analysis-tristan-debt-remainder-method-2026-11-09.md) получил те же остатки **чтением файла журнала**, без CLI:

- debt-001 → 9438.89  
- debt-002 → 2400  
- итого → 11838.89  

CLI `summary` на том же `journalPath` вернул те же цифры → два независимых пути (файл vs `projectDebtRemainder` в CLI) согласованы.

WARN боевого режима **не** означает, что `summary` что-то перевёл: `confirmed: false`, op read-only.

---

## 4. Чего не делали

| Действие | Статус |
|----------|--------|
| Повторный запуск CLI в этой analysis-сессии | нет — использован уже сохранённый stdout |
| `repay` / другие мутации | нет |
| Правка NDJSON / кода | нет |
| Rewrite NDJSON-analysis | нет — только ссылка |
| Разбор mock-журнала | нет — `mode: gfl_reality` |

---

## 5. Чеклист верификации

- [x] Команда и cwd совпадают с каноном USER-MANUAL (action 6 / summary / `capybara/cli/capybara.js`)  
- [x] Payload взят из JSON-строки, не из WARN/INFO Logger  
- [x] `ok: true`, `op: summary`, `child: tristan`  
- [x] Итого `11 838.89 CAPY` = 9438.89 + 2400  
- [x] Raw `outstanding` согласован с human через `/ 1e8`  
- [x] Сверка с NDJSON-разбором 2026-11-09: совпадение  
- [x] Зафиксировано: `confirmed: false`, мутаций не было  

---

## 6. Краткие выводы

- Канонический способ «сколько осталось долга» для оператора: **action 6 / `summary`**, смотреть `outstanding_human` и `debts[]`.  
- На as-of CLI: Tristan должен **11 838.89 CAPY** (дрон 9 438.89 + радар 2 400).  
- Метод ретро: команда из мануала → stdout → вырезать JSON → таблица по `debts` → сверка raw/human и с NDJSON-разбором.
