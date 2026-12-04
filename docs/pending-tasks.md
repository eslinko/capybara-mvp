1. Дрон!

CAPYBARA_ACTION=3 CAPYBARA_WALLET=tristan CAPYBARA_AMOUNT=15000 node capybara/cli/capybara.js

2. Покупка домика — DONE

CAPYBARA_ACTION=3 CAPYBARA_WALLET=all CAPYBARA_AMOUNT=5400 CAPYBARA_SPLIT=tristan:75,bastian:25 node capybara/cli/capybara.js

3. Подзорная труба — DONE

1200 на двоих

4. Игра оффлайн для самолета — DONE

-700

5. Самостоятельные по математике, Тристан (геометрия) и Бастиан, оба

+500 (11.10.2026) — DONE

6. Самостоятельная по алгебре C-2, Тристан

50% 500

CAPYBARA_ACTION=4 \

CAPYBARA_WALLET=tristan \

CAPYBARA_SYSTEM=ru \

CAPYBARA_LEVEL=grade-8 \

CAPYBARA_SUBJECT=algebra \

CAPYBARA_ACTIVITY_TYPE=control \

CAPYBARA_SUBTYPE=samostoyatelnaya \

CAPYBARA_METRIC_VALUE=100 \

CAPYBARA_AMOUNT=500 \

node capybara/cli/capybara.js

Бастиан самостоятельная по математике 400 С-2 

CAPYBARA_ACTION=4 \

CAPYBARA_WALLET=bastian \

CAPYBARA_SYSTEM=ru \

CAPYBARA_LEVEL=grade-6 \

CAPYBARA_SUBJECT=matematika \

CAPYBARA_ACTIVITY_TYPE=control \

CAPYBARA_SUBTYPE=samostoyatelnaya \

CAPYBARA_METRIC_VALUE=80 \

CAPYBARA_AMOUNT=400 \

node capybara/cli/capybara.js

7. Самостоятельная по алгебре C-3, Тристан —

300

CAPYBARA_ACTION=4 \

CAPYBARA_WALLET=tristan \

CAPYBARA_SYSTEM=ru \

CAPYBARA_LEVEL=grade-8 \

CAPYBARA_SUBJECT=algebra \

CAPYBARA_ACTIVITY_TYPE=control \

CAPYBARA_SUBTYPE=samostoyatelnaya \

CAPYBARA_METRIC_VALUE=60 \

CAPYBARA_AMOUNT=300 \

node capybara/cli/capybara.js

---

## 8. геометрия

CAPYBARA_ACTION=4 \

CAPYBARA_WALLET=tristan \

CAPYBARA_SYSTEM=ru \

CAPYBARA_LEVEL=grade-8 \

CAPYBARA_SUBJECT=geometriya \

CAPYBARA_ACTIVITY_TYPE=control \

CAPYBARA_SUBTYPE=samostoyatelnaya \

CAPYBARA_METRIC_VALUE=66 \

CAPYBARA_AMOUNT=330 \

node capybara/cli/capybara.js

9. алгебра

CAPYBARA_ACTION=4 \

CAPYBARA_WALLET=tristan \

CAPYBARA_SYSTEM=ru \

CAPYBARA_LEVEL=grade-8 \

CAPYBARA_SUBJECT=geometriya \

CAPYBARA_ACTIVITY_TYPE=control \

CAPYBARA_SUBTYPE=samostoyatelnaya \

CAPYBARA_METRIC_VALUE=66 \

CAPYBARA_AMOUNT=330 \

node capybara/cli/capybara.js



CAPYBARA_ACTION=4 \

CAPYBARA_WALLET=tristan \

CAPYBARA_SYSTEM=ru \

CAPYBARA_LEVEL=grade-8 \

CAPYBARA_SUBJECT=algebra \

CAPYBARA_ACTIVITY_TYPE=control \

CAPYBARA_SUBTYPE=samostoyatelnaya \

CAPYBARA_METRIC_VALUE=97.5 \

CAPYBARA_AMOUNT=487.5 \

node capybara/cli/capybara.js



CAPYBARA_ACTION=4 \

CAPYBARA_WALLET=tristan \

CAPYBARA_SYSTEM=ru \

CAPYBARA_LEVEL=grade-8 \

CAPYBARA_SUBJECT=geometriya \

CAPYBARA_ACTIVITY_TYPE=control \

CAPYBARA_SUBTYPE=samostoyatelnaya \

CAPYBARA_METRIC_VALUE=80 \

CAPYBARA_AMOUNT=400 \

node capybara/cli/capybara.js


---

## Перезалив контрольных без on-chain (2026-10-26)

Журналы очищены (prod+mock, 8 пар activity+payout). On-chain не было.  
Запускать **без** `CAPY_MODE=mock` (режим из `.env` = `gfl_reality`). Сначала провалидировать параметры, потом выполнять по одной.

### 1 — Tristan · algebra · metric=40 · 400.5
(было T-P1 prod + T-M1 mock) · journal cleaned; on-chain was missing; validate then run gfl_reality

```bash
CAPYBARA_ACTION=4 \
CAPYBARA_WALLET=tristan \
CAPYBARA_SYSTEM=ru \
CAPYBARA_LEVEL=grade-8 \
CAPYBARA_SUBJECT=algebra \
CAPYBARA_ACTIVITY_TYPE=control \
CAPYBARA_SUBTYPE=samostoyatelnaya \
CAPYBARA_METRIC_VALUE=40 \
CAPYBARA_AMOUNT=400.5 \
node capybara/cli/capybara.js
```

### 2 — Tristan · geometriya · metric=100 · 500
(было T-M2) · journal cleaned; on-chain was missing; validate then run gfl_reality

```bash
CAPYBARA_ACTION=4 \
CAPYBARA_WALLET=tristan \
CAPYBARA_SYSTEM=ru \
CAPYBARA_LEVEL=grade-8 \
CAPYBARA_SUBJECT=geometriya \
CAPYBARA_ACTIVITY_TYPE=control \
CAPYBARA_SUBTYPE=samostoyatelnaya \
CAPYBARA_METRIC_VALUE=100 \
CAPYBARA_AMOUNT=500 \
node capybara/cli/capybara.js
```

### 3 — Tristan · algebra · metric=100 · 500
(было T-M3) · journal cleaned; on-chain was missing; validate then run gfl_reality

```bash
CAPYBARA_ACTION=4 \
CAPYBARA_WALLET=tristan \
CAPYBARA_SYSTEM=ru \
CAPYBARA_LEVEL=grade-8 \
CAPYBARA_SUBJECT=algebra \
CAPYBARA_ACTIVITY_TYPE=control \
CAPYBARA_SUBTYPE=samostoyatelnaya \
CAPYBARA_METRIC_VALUE=100 \
CAPYBARA_AMOUNT=500 \
node capybara/cli/capybara.js
```

### 4 — Bastian · matematika · metric=50 · 500
(было B-P1 prod + B-M1 mock) · journal cleaned; on-chain was missing; validate then run gfl_reality

```bash
CAPYBARA_ACTION=4 \
CAPYBARA_WALLET=bastian \
CAPYBARA_SYSTEM=ru \
CAPYBARA_LEVEL=grade-6 \
CAPYBARA_SUBJECT=matematika \
CAPYBARA_ACTIVITY_TYPE=control \
CAPYBARA_SUBTYPE=samostoyatelnaya \
CAPYBARA_METRIC_VALUE=50 \
CAPYBARA_AMOUNT=500 \
node capybara/cli/capybara.js
```

### 5 — Bastian · matematika · metric=100 · 500
(было B-M2) · journal cleaned; on-chain was missing; validate then run gfl_reality

```bash
CAPYBARA_ACTION=4 \
CAPYBARA_WALLET=bastian \
CAPYBARA_SYSTEM=ru \
CAPYBARA_LEVEL=grade-6 \
CAPYBARA_SUBJECT=matematika \
CAPYBARA_ACTIVITY_TYPE=control \
CAPYBARA_SUBTYPE=samostoyatelnaya \
CAPYBARA_METRIC_VALUE=100 \
CAPYBARA_AMOUNT=500 \
node capybara/cli/capybara.js
```

### 6 — Bastian · matematika · metric=80 · 400
(было B-M3) · journal cleaned; on-chain was missing; validate then run gfl_reality

```bash
CAPYBARA_ACTION=4 \
CAPYBARA_WALLET=bastian \
CAPYBARA_SYSTEM=ru \
CAPYBARA_LEVEL=grade-6 \
CAPYBARA_SUBJECT=matematika \
CAPYBARA_ACTIVITY_TYPE=control \
CAPYBARA_SUBTYPE=samostoyatelnaya \
CAPYBARA_METRIC_VALUE=80 \
CAPYBARA_AMOUNT=400 \
node capybara/cli/capybara.js
```


---

## Gap-fix: доплата до целевой сводки (2026-10-27)

Цель: Tristan 7 самостоятельных / 2918 CAPY; Bastian 2×C-1 / 900 CAPY.  
Сейчас: Tristan live 3 / 1400.5 (недоплата **1517.5**); Bastian live 2 после чистки журнала (on-chain переплата **500** за metric=50).  
Запускать **без** `CAPY_MODE=mock` (`.env` = `gfl_reality`). Не выполнять из агента — только после валидации оператором.

### Tristan — доплата ACTION=4 (4 шт.)

#### T-gap-1 — algebra C-3 · metric=60 · 300

```bash
CAPYBARA_ACTION=4 \
CAPYBARA_WALLET=tristan \
CAPYBARA_SYSTEM=ru \
CAPYBARA_LEVEL=grade-8 \
CAPYBARA_SUBJECT=algebra \
CAPYBARA_ACTIVITY_TYPE=control \
CAPYBARA_SUBTYPE=samostoyatelnaya \
CAPYBARA_METRIC_VALUE=60 \
CAPYBARA_AMOUNT=300 \
node capybara/cli/capybara.js
```

#### T-gap-2 — algebra C-4 · metric=66 · 330
(раньше ошибочно geometriya; цель = algebra)

```bash
CAPYBARA_ACTION=4 \
CAPYBARA_WALLET=tristan \
CAPYBARA_SYSTEM=ru \
CAPYBARA_LEVEL=grade-8 \
CAPYBARA_SUBJECT=algebra \
CAPYBARA_ACTIVITY_TYPE=control \
CAPYBARA_SUBTYPE=samostoyatelnaya \
CAPYBARA_METRIC_VALUE=66 \
CAPYBARA_AMOUNT=330 \
node capybara/cli/capybara.js
```

#### T-gap-3 — algebra C-5 · metric=97.5 · 487.5

```bash
CAPYBARA_ACTION=4 \
CAPYBARA_WALLET=tristan \
CAPYBARA_SYSTEM=ru \
CAPYBARA_LEVEL=grade-8 \
CAPYBARA_SUBJECT=algebra \
CAPYBARA_ACTIVITY_TYPE=control \
CAPYBARA_SUBTYPE=samostoyatelnaya \
CAPYBARA_METRIC_VALUE=97.5 \
CAPYBARA_AMOUNT=487.5 \
node capybara/cli/capybara.js
```

#### T-gap-4 — geometriya · metric=80 · 400

```bash
CAPYBARA_ACTION=4 \
CAPYBARA_WALLET=tristan \
CAPYBARA_SYSTEM=ru \
CAPYBARA_LEVEL=grade-8 \
CAPYBARA_SUBJECT=geometriya \
CAPYBARA_ACTIVITY_TYPE=control \
CAPYBARA_SUBTYPE=samostoyatelnaya \
CAPYBARA_METRIC_VALUE=80 \
CAPYBARA_AMOUNT=400 \
node capybara/cli/capybara.js
```

### Bastian — возврат переплаты ACTION=3 · 500
Журнал: пара metric=50/500 удалена (`bastian.ndjson.bak-20261027-gap`). On-chain tx `0x7341a26d…` остаётся — списать 500 обратно в пул.

```bash
CAPYBARA_ACTION=3 \
CAPYBARA_WALLET=bastian \
CAPYBARA_AMOUNT=500 \
node capybara/cli/capybara.js
```
