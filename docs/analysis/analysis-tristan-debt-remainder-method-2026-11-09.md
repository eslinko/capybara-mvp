# Разбор: сколько осталось долга у Tristan — метод и итог

**Дата разбора (as-of):** 2026-11-09  
**Правила:** [analysis.mdc](../../../.cursor/rules/analysis.mdc) — только факты из журнала / кода проекции / мануала; без догадок  
**Ребёнок:** Tristan  
**Режим журнала:** `gfl_reality`  
**Предыдущий разбор (только debt-001, 7 строк):** [analysis-debt-001-two-repays-remainder-2026-10-28.md](analysis-debt-001-two-repays-remainder-2026-10-28.md) — этот файл **не** переписывался; ниже актуальный снимок + подробный метод.

---

## 0. Вердикт (сначала)

| debt_id | comment | остаток (human) | remainder_after (raw) |
|---------|---------|-----------------|------------------------|
| `debt-001-260901` | drone-repair | **9438.89 CAPY** | `943889000000` |
| `debt-002-261030` | arduino-radar-parts | **2400 CAPY** | `240000000000` |

**Итого открытый долг Tristan: 11838.89 CAPY**  
(raw сумма остатков: `1183889000000`)

Арифметика:

```text
15 000          create debt-001
−      5.555    repay-settled #1
−  5 555.555    repay-settled #2
+  2 400        create debt-002
─────────────
  11 838.89     CAPY
```

---

## 1. Цель

Оператор попросил:

1. Изучить журнал и выяснить, сколько осталось долга.  
2. Ретроспективно описать в отдельном `.md`, **как именно** это сделано, подробно.  
3. Следовать `analysis.mdc`.

Deliverable этого файла — и вердикт, и пошаговый метод.

---

## 2. Как нашли файл журнала (без CLI)

### 2.1. Откуда известно, где лежит долг

В [USER-MANUAL.md](../manuals/USER-MANUAL.md) §4 («Где логи операций») явно сказано:

- журнал долга (действие 6) лежит отдельно: `capybara/logs/capybara/debt/<scope>/<ребёнок>.ndjson`;  
- mock — в `capybara/logs/capybara/debt/mock/`.

В § действие 6: `summary` / `show` — CLI-способ смотреть сводку/карточку **без** TTY-confirm. В этой сессии CLI **не** запускался (разбор = чтение файла на диске).

### 2.2. Какие файлы есть на диске

Glob по `capybara/logs/capybara/debt/**/*.ndjson` дал ровно два файла:

1. **Боевой:**  
   `capybara/logs/capybara/debt/gfl_reality--6281971--0xefd53dad18ee371a01adcc3db7a124103c79cedd--0xbd9a51792c36d21dc203320d7055ed8e305e41ef/tristan.ndjson`
2. **Mock:**  
   `capybara/logs/capybara/debt/mock/mock--6281971--…/tristan.ndjson`

### 2.3. Почему взят только `gfl_reality`

- Оператор ранее явно требовал боевой режим (`CAPY_MODE=gfl_reality`), create/repay дрона и радара писались в бой.  
- Мануал: mock-записи долга лежат отдельно и **не** меняют боевой файл.  
- Предыдущий разбор 2026-10-28 уже фиксировал тот же prod-путь.  

Mock-файл для этого вердикта **не** использовался.

Имя каталога scope = `mode--chainId--token--pool` из поля `scope` внутри каждой NDJSON-строки (совпадает с содержимым файла).

---

## 3. Как читали NDJSON

1. Открыли боевой `tristan.ndjson` целиком (на as-of: **8 строк**, по одной JSON-записи на строку).  
2. Для каждой строки зафиксировали поля, нужные для остатка:

| Поле | Зачем |
|------|--------|
| `debt_id` | группировка обязательств |
| `type` | влияет ли событие на remainder |
| `amounts.amount` | raw-сумма события |
| `amount_unit` / `amounts.amount_unit` | ожидается `token_raw` |
| `remainder_before` / `remainder_after` | снимок остатка на событии (удобная проверка) |
| `comment` | человеческая метка create (`drone-repair`, `arduino-radar-parts`) |
| `operation_id` / `tx_hash` | связка цикла repay (факт settle, не «остаток в сети») |

3. Не смешивали события разных `debt_id` в один «хвост» без суммирования по карточкам.

---

## 4. Как переводить raw → human (decimals)

Источник правила:

- USER-MANUAL § действие 6: журнал хранит целое raw и `amount_unit: token_raw`; human — с числом знаков ≤ decimals токена.  
- Разбор DEBT-07 / предыдущий analysis: у CAPY **8 decimals**.  
- Формула, использованная здесь: **human = raw ÷ 100_000_000** (`10^8`).

Примеры из того же файла:

| raw | human |
|-----|-------|
| `1500000000000` | 15000 |
| `555500000` | 5.555 |
| `555555500000` | 5555.555 |
| `943889000000` | 9438.89 |
| `240000000000` | 2400 |

Все прочитанные события помечены `amount_unit: "token_raw"` — отдельная legacy-миграция «human без метки × 10^decimals» для этих строк не требовалась.

---

## 5. Правило проекции остатка (код)

Файл: [`capybara/packages/core/src/debt/debtProjection.js`](../../packages/core/src/debt/debtProjection.js), функция `projectDebtRemainder(events, debtId)`.

Логика (факт из кода):

```text
remainder = original + fines - settled - forgiven
```

где:

- `create` → `original += amount`  
- `fine` → `fines += amount`  
- `cancel-fine` → `fines -= amount`  
- `repay-settled` → `settled += amount`  
- `forgive` → `forgiven += amount`  
- типы из `ZERO_DELTA_TYPES` (в т.ч. `repay-intent`, `repay-pending`) → **не** меняют remainder  

В журнале Tristan на as-of: нет `fine` / `forgive` / `cancel-fine`. Значит для каждого долга:

```text
remainder = create − Σ(repay-settled)
```

Поля `remainder_after` на `repay-settled` / последнем `create` должны совпасть с этой формулой — ниже сверены.

---

## 6. Таблица событий (боевой файл, 8 строк)

### 6.1. `debt-001-260901` (drone-repair)

| # | type | recorded_at (UTC) | amount raw | amount human | remainder_after human | notes |
|---|------|-------------------|------------|--------------|------------------------|-------|
| 1 | `create` | 2026-10-28T10:41:53.958Z | `1500000000000` | 15000 | **15000** | comment `drone-repair` |
| 2 | `repay-intent` | 2026-10-28T11:47:10.427Z | `555500000` | 5.555 | 15000 | op `5b6d040b-…`; zero-delta |
| 3 | `repay-pending` | 2026-10-28T11:47:16.473Z | `555500000` | 5.555 | 15000 | tx `0x2106dde2…` |
| 4 | `repay-settled` | 2026-10-28T11:47:16.475Z | `555500000` | 5.555 | **14994.445** | remainder падает здесь |
| 5 | `repay-intent` | 2026-10-28T11:49:54.489Z | `555555500000` | 5555.555 | 14994.445 | op `88345eb1-…` |
| 6 | `repay-pending` | 2026-10-28T11:50:00.540Z | `555555500000` | 5555.555 | 14994.445 | tx `0x26039305…` |
| 7 | `repay-settled` | 2026-10-28T11:50:00.542Z | `555555500000` | 5555.555 | **9438.89** | raw after `943889000000` |

Проекция: `15000 − 5.555 − 5555.555 = 9438.89` — совпадает с последним `remainder_after`.

Погашено по debt-001: **5561.11 CAPY**. Долг **не** закрыт.

### 6.2. `debt-002-261030` (arduino-radar-parts)

| # | type | recorded_at (UTC) | amount raw | amount human | remainder_after human | notes |
|---|------|-------------------|------------|--------------|------------------------|-------|
| 8 | `create` | 2026-10-30T09:55:45.967Z | `240000000000` | 2400 | **2400** | comment `arduino-radar-parts`; repay нет |

Проекция: `2400 − 0 = 2400`.

---

## 7. Сводка по ребёнку

Как в CLI `summary` (код `DebtLedgerAction`: сумма `card.remainder` по долгам) — здесь то же сложение human-остатков:

| | raw | human |
|--|-----|-------|
| debt-001 | `943889000000` | 9438.89 |
| debt-002 | `240000000000` | 2400 |
| **сумма** | `1183889000000` | **11838.89 CAPY** |

---

## 8. Чего в этой сессии не делали (и почему это ок)

| Действие | Статус | Комментарий |
|----------|--------|-------------|
| CLI `CAPYBARA_DEBT_OP=summary` / `show` | не запускали | Мануал допускает; SSOT учёта — NDJSON; чтение файла достаточно для remainder |
| Чтение mock debt-журнала | намеренно пропущен | Не смешивать с боем |
| On-chain как источник «остатка долга» | не использовали | tx_hash подтверждают перевод токена в пул; **учёт остатка обязательства** — только debt NDJSON (как в разборе 2026-10-28 §5) |
| Правки кода / коммит | вне scope | Только analysis-.md |

Альтернатива оператору «увидеть» то же через CLI (из корня репо, канонический entry):

```bash
cd /Users/eslinko/Development/DOGEstonia
CAPY_MODE=gfl_reality \
CAPYBARA_ACTION=6 CAPYBARA_WALLET=tristan \
CAPYBARA_DEBT_OP=summary \
node capybara/cli/capybara.js
```

или `show` с `CAPYBARA_DEBT_ID=debt-001-260901` / `debt-002-261030`.

---

## 9. Связь с разбором 2026-10-28

Тогда в файле было **7** строк, только `debt-001`, остаток **9438.89 CAPY** — это совпадает с текущим remainder debt-001.

С тех пор добавлена **8-я** строка: create `debt-002-261030` на **2400 CAPY**. Итоговый долг ребёнка вырос на эту сумму до **11838.89 CAPY**.

---

## 10. Чеклист верификации разбора

- [x] Взят prod-путь `debt/gfl_reality--6281971--…/tristan.ndjson`, не mock  
- [x] Прочитаны все 8 строк as-of 2026-11-09  
- [x] Два `debt_id` учтены отдельно, затем суммированы  
- [x] Human = raw / 1e8 для create и обоих `repay-settled`  
- [x] Уменьшение debt-001 только на `repay-settled` (intent/pending zero-delta) — согласовано с `projectDebtRemainder`  
- [x] `9438.89` сверен вычитанием и полем `remainder_after`  
- [x] `2400` сверен create `remainder_after`  
- [x] Итого `11838.89` = 9438.89 + 2400  
- [x] Зафиксировано: CLI в сессии не запускался  
- [x] Ссылка на предыдущий analysis без rewrite  

---

## 11. Краткие выводы

- SSOT остатка долга Tristan на as-of: боевой debt NDJSON выше.  
- Открыты два обязательства: дрон **9438.89** + радар **2400**.  
- **Всего к погашению по журналу: 11838.89 CAPY.**  
- Метод (на момент разбора): путь из мануала → выбрать `gfl_reality` → построчный NDJSON → raw/1e8 → формула проекции / `remainder_after` → сумма по `debt_id`.

---

## 12. Postscript (после DEBT-08, без rewrite as-of)

Стори `STORY-SCR-CAPY-DEBT-08` закрыла операторский gap: CLI `CAPYBARA_DEBT_OP=summary|show` печатает один JSON в stdout с тем же `projectDebtRemainder` (плюс `*_human`, `journalPath`, `comment`).

- **Операторский канон «сколько осталось» сейчас:** `summary` / `show` из корня DOGEstonia — см. [USER-MANUAL.md](../manuals/USER-MANUAL.md) § действие 6.  
- **Этот файл** остаётся эталоном **алгоритма** и снимка Tristan на 2026-11-09; ручной NDJSON — fallback / аудит, не обязательный путь для вердикта остатка.  
- §8 («CLI в сессии не запускали») относится к сессии разбора, не к текущему CLI.
