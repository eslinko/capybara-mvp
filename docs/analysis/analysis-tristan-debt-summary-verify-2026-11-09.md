# Валидация: CLI `summary` Tristan vs боевой debt-журнал

**Дата разбора (as-of):** 2026-11-09T14:19:26Z (лог CLI)  
**Правила:** [analysis.mdc](../../../.cursor/rules/analysis.mdc) — только stdout терминала + NDJSON на диске; без догадок  
**Связанные разборы:** [analysis-tristan-debt-summary-cli-2026-11-09.md](analysis-tristan-debt-summary-cli-2026-11-09.md) · [analysis-tristan-debt-remainder-method-2026-11-09.md](analysis-tristan-debt-remainder-method-2026-11-09.md)

---

## 0. Вердикт

**Да:** по `debt-001-260901` (drone-repair) остаток **3 883.34 CAPY**, не целое «3883».

| debt_id | comment | remainder (human) | remainder (raw) |
|---------|---------|-------------------|-----------------|
| `debt-001-260901` | drone-repair | **3 883.34 CAPY** | `388334000000` |
| `debt-002-261030` | arduino-radar-parts | 2 400 CAPY | `240000000000` |
| `debt-003-261106` | omnipood | 1 717 CAPY | `171700000000` |
| **итого** | | **8 000.34 CAPY** | `800034000000` |

CLI `summary` и проекция по боевому NDJSON **совпадают**. Запуск read-only (`confirmed: false`) — переводов в этом вызове не было.

---

## 1. Источники

1. **CLI** (terminal 3):  
   `CAPY_MODE=gfl_reality` · `CAPYBARA_ACTION=6` · `CAPYBARA_WALLET=tristan` · `CAPYBARA_DEBT_OP=summary` · `node capybara/cli/capybara.js`  
   cwd = корень DOGEstonia.  
   JSON на stdout + human-блок на stderr (DEBT-08/09).

2. **Журнал:**  
   `capybara/logs/capybara/debt/gfl_reality--6281971--0xefd53dad18ee371a01adcc3db7a124103c79cedd--0xbd9a51792c36d21dc203320d7055ed8e305e41ef/tristan.ndjson`  
   **12** строк NDJSON as-of проверки.

Decimals CAPY = **8**; human = raw ÷ `1e8`. Формула остатка: `create − Σ(repay-settled)` при отсутствии fine/forgive (`projectDebtRemainder`).

---

## 2. debt-001: три погашения → 3 883.34

События `repay-settled` в журнале:

| # | operation_id (prefix) | amount raw | human | remainder_after raw | remainder_after human |
|---|----------------------|------------|-------|---------------------|------------------------|
| 1 | `5b6d040b…` | `555500000` | 5.555 | `1499444500000` | 14 994.445 |
| 2 | `88345eb1…` | `555555500000` | 5 555.555 | `943889000000` | 9 438.89 |
| 3 | `f6dd3c2c…` | `555555000000` | 5 555.55 | `388334000000` | **3 883.34** |

Арифметика:

```text
15 000
−      5.555
−  5 555.555
−  5 555.55
─────────────
   3 883.34 CAPY
```

Сумма settled raw: `1111666000000` → **11 116.66 CAPY** (= 15 000 − 3 883.34).  
Совпадает с CLI: `settled_human` / `remainder_human` по debt-001.

---

## 3. Сводка по ребёнку (CLI = журнал)

```text
3 883.34  (debt-001)
+ 2 400     (debt-002)
+ 1 717     (debt-003)
─────────
8 000.34 CAPY  = outstanding_human / outstanding raw 800034000000
```

Human-блок stderr из того же запуска:

```text
read-only · confirmed: false
tristan
8 000.34 CAPY
debt_id | comment | original | settled | remainder
debt-001-260901 | drone-repair | 15 000 CAPY | 11 116.66 CAPY | 3 883.34 CAPY
debt-002-261030 | arduino-radar-parts | 2 400 CAPY | 0 CAPY | 2 400 CAPY
debt-003-261106 | omnipood | 1 717 CAPY | 0 CAPY | 1 717 CAPY
```

---

## 4. Чеклист

- [x] Прочитан prod `tristan.ndjson` (12 строк)  
- [x] Три `repay-settled` на debt-001 сверены raw → human  
- [x] `388334000000` / 1e8 = 3883.34; совпадает с `remainder_after` и CLI  
- [x] Итого 8000.34 = 3883.34 + 2400 + 1717  
- [x] CLI JSON `outstanding` = сумме remainder по журналу  
- [x] Код/мануал в этой волне не менялись  

---

## 5. Краткий вывод

Остаток дрона **не «около 3883»**, а точно **3 883.34 CAPY** по журналу и по `summary`. Общий открытый долг Tristan на as-of: **8 000.34 CAPY**.
