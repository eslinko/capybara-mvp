# Interview SSOT — CAPY reconcile: journal-trust without indexer

- **Дата:** 2026-10-20  
- **Тип:** product + tech interview (не execute до ответов на открытые Q)  
- **Epic:** [EPIC-SCR-CAPY-REC.md](EPIC-SCR-CAPY-REC.md)  
- **Триггер:** DogeOS action 2 без `SCANNER_API_KEY` → WARN + сверхмедленный blockscan (~21 дн.); оператор хочет при отсутствии API **доверять боевому NDJSON-журналу** (ручные on-chain выплаты мимо CLI не делаются).

## Решения оператора

| # | Тема | Решение |
|---|------|---------|
| 0 | Цель | **LOCKED 2026-10-20:** без indexer API не делать slow blockscan; считать `actual` из журнала / «дыра = не выплачено»; риск ручных переводов мимо логов — на операторе |
| 1 | Как включать journal-trust | **A** — авто: нет `SCANNER_API_KEY` → journal-trust (+ WARN) |
| 2 | Escape hatch: принудительный blockscan | **A** — `CAPY_RECONCILE=blockscan` всегда доступен |
| 3 | При наличии `SCANNER_API_KEY` | **A** — всегда indexer first; journal не для `actual` |
| 4 | TTY / WARN перед выплатой в journal-режиме | **A** — только WARN в лог (без отдельного TTY) |
| 5 | Перекрытие периода с уже записанными `day` | **A** — `actual` из сумм `day`/`payment` в prod journal; нет записи → 0 |

> Q0 — чат. Q1–Q5 — «принимаю рекомендации» 2026-10-20.

---

## Глоссарий

| Термин | Смысл |
|--------|--------|
| **Indexer API** (`SCANNER_API_KEY`) | HTTP API обозревателя: список ERC-20 Transfer (сейчас Etherscan-like `tokentx`). Не RPC. |
| **Blockscan** | Медленный `eth_getLogs` через RPC (`queryTransfers` + chunks). |
| **Journal / NDJSON** | `capybara/logs/capybara/<wallet>.ndjson` — строки `day`/`payment` после выплат CLI. |
| **`actual`** | Сколько уже выплачено за день (сейчас с цепи). |
| **`owed`** | `Σ max(0, expected − actual)` — сколько доплатить одним transfer. |
| **Journal-trust** | Режим: `actual` не с цепи, а из журнала (или 0 на «открытых» днях после `lastLogDate`). |

## Факты из кода (не обсуждаемо)

1. Сейчас без ключа: WARN + blockscan ([`reconcileEngine.js`](../../../packages/core/src/daily-payments/reconcileEngine.js)).
2. Журнал уже якорит **начало периода** (`readLastLogDate` → `resolvePeriod`); не заполняет `actual`.
3. CAPY-04 / EVM Q2=A: blockscan guaranteed, чтобы ловить переводы **мимо** скрипта. Journal-trust это **меняет**.

---

## Q0 — Цель (LOCKED)

Без рабочего indexer: **не** ждать десятки тысяч `eth_getLogs`. Доверять журналу: оператор не шлёт $CAPY мимо CLI/логов.

### Решение оператора
**LOCKED** 2026-10-20 (чат).

---

## Q1 — Как включать journal-trust

### Опции

| | Вариант | Плюсы | Минусы |
|---|--------|-------|--------|
| **A** | Авто: нет `SCANNER_API_KEY` (и нет успешного indexer) → journal-trust | Ноль лишних env на DogeOS | Легко «забыть» ключ на Polygon и потерять ловлю ручных tx |
| **B** | Только явный `CAPY_RECONCILE=journal` (или аналог) | Сознательный opt-in | Без флага снова slow blockscan |
| **C** | Авто на non-137 / non-Etherscan; на 137 без ключа — blockscan как сейчас | Polygon сохраняет CAPY-04; DogeOS быстрый | Эвристика «какая сеть» хрупкая |

### Рекомендация
**B** (явный флаг) или **A** если оператор всегда контролирует `.env`. Для «просто работает на DogeOS» ближе **A** + WARN.

### Решение оператора
**A** (2026-10-20) — авто без ключа → journal-trust

---

## Q2 — Escape hatch: принудительный blockscan

### Опции

| | Вариант | Плюсы | Минусы |
|---|--------|-------|--------|
| **A** | `CAPY_RECONCILE=blockscan` всегда доступен | Можно разово сверить цепь | Нужен ключ/время |
| **B** | Нет escape; только indexer или journal | Проще | Нельзя «догнать правду цепи» без кода |
| **C** | Blockscan только если `CAPY_RECONCILE=blockscan` **и** TTY confirm | Безопаснее от случайного часа скана | Лишний шаг |

### Рекомендация
**A** (или **C**).

### Решение оператора
**A** (2026-10-20) — `CAPY_RECONCILE=blockscan` доступен

---

## Q3 — Когда задан `SCANNER_API_KEY`

### Опции

| | Вариант | Плюсы | Минусы |
|---|--------|-------|--------|
| **A** | Всегда indexer first; journal не используется для `actual` | Как сейчас + EVM | — |
| **B** | Ключ игнорируется, если `CAPY_RECONCILE=journal` | Явный override | Можно ошибочно игнорить API |
| **C** | Ключ обязателен для non-journal; иначе fail-fast | Жёстко | Ломает DogeOS без ключа |

### Рекомендация
**A** + если Q1=B, journal только при флаге (**B** для флага).

### Решение оператора
**A** (2026-10-20) — ключ → indexer first

---

## Q4 — WARN / TTY в journal-trust

### Опции

| | Вариант | Плюсы | Минусы |
|---|--------|-------|--------|
| **A** | Только WARN в лог (нейтральный текст про риск) | Быстро | Можно не заметить |
| **B** | WARN + в `gfl_reality` отдельная TTY-строка «доверяю журналу, цепь не сверяю» перед confirm выплаты | Сознательность | Два confirm (reconcile + pay) |
| **C** | Без WARN (тихо) | — | Плохо для оператора |

### Рекомендация
**A** минимум; **B** если выплаты крупные.

### Решение оператора
**A** (2026-10-20) — только WARN, без отдельного TTY

---

## Q5 — Период пересекается с уже записанными `day`

Обычно `from = lastLogDate+1` → в периоде нет `day`. Но `CAPYBARA_FROM` может открыть старые дни.

### Опции

| | Вариант | Плюсы | Минусы |
|---|--------|-------|--------|
| **A** | Для дней с `day`/`payment` в prod journal: `actual` = сумма из журнала; без записи → 0 | Честный re-run периода | Нужен парсер NDJSON сумм |
| **B** | Всегда `actual=0` на всём периоде в journal-режиме (игнор старых day) | Проще | Риск double-pay при CAPYBARA_FROM |
| **C** | Запретить journal-trust если задан `CAPYBARA_FROM` / `CAPYBARA_TO` | Безопасно | Менее гибко |

### Рекомендация
**A** (или **C** на v1, потом A).

### Решение оператора
**A** (2026-10-20) — actual из journal day/payment; нет строки → 0

---

## Согласованный пакет (locked 2026-10-20)

Q0 **LOCKED** · Q1 **A** · Q2 **A** · Q3 **A** · Q4 **A** · Q5 **A**

Исполнение кода — волна REC-01→04 по [EPIC-SCR-CAPY-REC.md](EPIC-SCR-CAPY-REC.md); не стартовать без явной команды implement.
