# Gap-анализ: Capybara в `scripts/` vs цель «только в `capybara/`»

- **Тип:** gap analysis only · **Правила:** `@.cursor/rules/analysis.mdc`
- **Дата:** 2026-09-27
- **Цель оператора:** логика и документация операторского Capybara только в проекте `capybara/`; из `scripts/` убирать только после полного прогона
- **Связано:** [plan-migration-scripts-to-capybara-2026-07-07.md](plan-migration-scripts-to-capybara-2026-07-07.md), [audit-backlog-vs-migration-plan-2026-07-07.md](audit-backlog-vs-migration-plan-2026-07-07.md)
- **Режим:** только анализ. Не execute миграции.
- **Исполняемый cutover plan (отдельный Implement):** [`.cursor/plans/Capybara_scripts_to_package_cutover.plan.md`](../../../.cursor/plans/Capybara_scripts_to_package_cutover.plan.md). Meta (только производство плана): [`.cursor/plans/Capybara_cutover_meta.plan.md`](../../../.cursor/plans/Capybara_cutover_meta.plan.md). Перенос кода — только после Implement **cutover**-файла, не meta.

---

## 0. Два разных «scripts» (не путать)

| Поверхность | Путь | Роль | SSOT операторского $CAPY? |
|-------------|------|------|---------------------------|
| **Operator CLI** | `scripts/lib/capybara/` + `scripts/capybara.js` | Actions 0–3, NDJSON, mock/gfl_reality | **Да** (на момент анализа) |
| **Hardhat deploy** | `capybara/scripts/` | deploy / factory / invite / pinata / check-* | **Нет** — контрактный деплой, не замена `lib/capybara` |

Утверждение «скрипты уже перенесли в `capybara/scripts`» для операторского CLI — **неверно**. Там другой код (`hre`, `web3`, artifacts).

---

## 1. Вердикт

**Цель не достигнута.** Рабочий операторский стек ($CAPY CLI, lib, env, logs, runtime-docs, unit-тесты) на момент анализа жил в `scripts/`. В `capybara/` — contracts, Hardhat deploy-скрипты, Builder backlog и планы MIG/DOC (все Backlog). Физического переноса `scripts/lib/capybara` **не было**.

Удалять Capybara из `scripts/` без green gate = поломка CLI и тестов.

План переноса (не execute): [plan-migration-scripts-to-capybara-2026-07-07.md](plan-migration-scripts-to-capybara-2026-07-07.md).  
Stories MIG-01…06 / DOC-01…05 — в [INDEX.md](../tasks/backlog-stories/INDEX.md).

---

## 2. SSOT в `scripts/` (операторский контур)

**Код (22 файла):** `CapybaraRouter`, `env-path`, `config/*`, `CapyToken`, `WalletRegistry`, `ProviderFactory`, actions 0–3, `daily-payments/*`, `charge-pool/splitAllocation.js`, `indexer/PolygonscanClient.js`.

**Shared require** (не Capybara-only; deploy тоже использует):

- `scripts/lib/utils/Logger.js`
- `scripts/lib/utils/RateLimitHelpers.js`
- `scripts/lib/utils/RpcProviderManager.js`

**CLI / env / logs:** `scripts/capybara.js`; `scripts/capybara.env`(+example); `scripts/logs/capybara/{tristan,bastian}.ndjson` + `mock/`.

**Runtime-доки:** `scripts/docs/capybara/` — USER-MANUAL, ARCHITECTURE, LOGGING, pending-tasks.

**Тесты:** `scripts/tests/unit/capybara/` — 13 файлов; ARCHITECTURE claim **113 passing**.  
Profile `capybara` в `profiles.yaml`: mocha по пути в `scripts/`.

---

## 3. Что в `capybara/` (не миграция CLI)

| Зона | Содержимое | vs цель |
|------|------------|---------|
| `contracts/` | Solidity | OK, ортогонально CLI |
| `scripts/` (7) | Hardhat deploy | OK deploy; **не** `lib/capybara` |
| `docs/tasks` + backlog MIG/DOC/UI/SRV/MDB | планирование | execute MIG = 0 |
| `docs/analysis` | plan + audit 2026-07-07 | код не перемещён |
| `package.json` / `packages/core` / `cli/` | отсутствовали | MIG не стартовал |
| USER-MANUAL / ARCHITECTURE в `capybara/docs/` | отсутствовали | DOC-02 Backlog |

---

## 4. Матрица соответствия цели

| Класс | Цель | Факт (as-of analysis) | Статус |
|-------|------|------------------------|--------|
| Operator core | `capybara/packages/core` | только `scripts/lib/capybara` | GAP Critical |
| CLI | `capybara/cli` + shim | только `scripts/capybara.js` | GAP Critical |
| Env + logs | `capybara/.env`, `capybara/logs` | `scripts/capybara.env`, `scripts/logs` | GAP Critical |
| Unit tests | `capybara/tests` | `scripts/tests/unit/capybara` | GAP Critical |
| Runtime docs | `capybara/docs/…` | `scripts/docs/capybara` | GAP High |
| Analysis CAPY | `capybara/docs/analysis` | часть ещё в `scripts/docs/analysis` | GAP Medium |
| Shared utils copy | vendored in core | live require `scripts/lib/utils` | GAP High |
| Hardhat deploy | `capybara/scripts` | уже там | OK |
| Contracts | `capybara/contracts` | уже там | OK |
| Builder CAPY stories | `capybara/docs/tasks` | уже | OK task SSOT |
| Cleanup из scripts | после green gate | код/docs/tests на месте | не готово |

Честность «перенесли в `capybara/scripts`»: **низкая** для операторского CLI.

---

## 5. Преждевременное удаление из `scripts/`

Сломает: CLI (USER-MANUAL / pending-tasks), mocha + profile `test_command`, ссылки docs, hardcode env/logs.  
Gate перед cleanup (из plan): CLI action 0 + mocha 113 + `rg` без живых require на `scripts/lib/capybara`.

---

## 6. Закрывающий контур (backlog, **не** часть этого анализа)

- MIG-01…06: scaffold → move core → paths → tests → CLI shim → delete `scripts/lib/capybara`
- DOC-01…05: sync epic → move runtime docs → relocate analysis → UX README → INDEX

Cleanup = **MIG-06 последним**, только после полного прогона.

Вне scope анализа: CAPYUI / SRV / MDB / ActionContext.

---

## 7. Выводы

1. Единственный рабочий операторский Capybara — в `scripts/`.
2. `capybara/scripts/` ≠ миграция `lib/capybara`.
3. Документы цели уже в `capybara/docs/analysis` + backlog MIG/DOC; исполнение переноса = **0%**.
4. Соответствие цели: **FAIL** до MIG-01…06 + DOC-02 и green gate, затем MIG-06.
5. Shared utils — копировать в core при будущей миграции; deploy utils оставить в `scripts/`.

Live mocha/CLI в сессии анализа не гонялись. «113 passing» — claim из ARCHITECTURE.md.

---

## 8. Post-cutover (2026-09-27)

Static cutover по [Capybara_scripts_to_package_cutover.plan.md](../../../.cursor/plans/Capybara_scripts_to_package_cutover.plan.md) выполнен: SSOT операторского контура — `capybara/` (packages/core, cli, .env, logs, docs, tests); `scripts/` — shim + stubs. Mocha / live `CAPYBARA_ACTION` — отдельная волна.
