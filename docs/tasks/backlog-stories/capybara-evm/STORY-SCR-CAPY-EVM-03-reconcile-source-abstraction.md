# STORY-SCR-CAPY-EVM-03 — Reconcile source abstraction + neutral WARN

## Meta
- **Key:** `STORY-SCR-CAPY-EVM-03-reconcile-source-abstraction`
- **Epic:** `EPIC-SCR-CAPY-EVM`
- **Status:** 🟢 Pipeline Done (P3 2026-10-14T13:25:36Z) · pkg-000025 · gate PASS
- **Depends:** EVM-02
- **Blocks:** EVM-05, EVM-06
- **Interview SSOT:** [INTERVIEW…](INTERVIEW-CAPY-EVM-NETWORK-2026-10-14.md) · **Q2 = A, Q4 = A, Q5 = A** (locked 2026-10-14)
- **Execution skill:** `javascript-pro`

## Interview lock (этот story)

| Q | Решение | Следствие для implement |
|---|---------|-------------------------|
| **Q2 = A** | Guaranteed = blockscan без известного драйвера | Нет Blockscout adapter; нет `SCANNER_DRIVER`; Etherscan path только если ключ+base настроены и вызов успешен, иначе fallback |
| **Q4 = A** | `SCANNER_API_KEY` / `SCANNER_API_BASE` (+ chain via CAPY) | `POLYGONSCAN_*` = deprecated aliases (оба читаются) |
| **Q5 = A** | Нейтральный WARN | Без «Polygonscan» как обязательного бренда на DogeOS |

## Зачем простыми словами
Action 2 на DogeOS не должен кричать про Polygonscan. Имена env — честные; без ключа — медленный, но правильный скан через RPC.

## Scope
- Env: новые `SCANNER_API_KEY`, `SCANNER_API_BASE` (optional); читать также `POLYGONSCAN_API_KEY`, `POLYGONSCAN_API_BASE` как aliases.
- `formatReconcileSourceLine` / WARN: нейтральный текст (Q5=A), напр. «Indexer API key не задан — сверка через полный скан RPC (медленно)».
- Reconcile: нет ключа → blockscan; есть ключ → попытка Etherscan-compatible client; ошибка → fallback blockscan (Q2=A).
- Source label: предпочтительно `'indexer'|'blockscan'` (или dual-write совместимость со старым `'polygonscan'` в тестах — обновить тесты).
- Rename файла/класса `PolygonscanClient` — optional; AC не блокируется, если aliases + нейтральные сообщения есть.

## Acceptance Criteria
- [x] Interview Q2/Q4/Q5 = A зафиксированы
- [x] WARN на DogeOS не требует именно «Polygonscan»
- [x] Fallback blockscan при no key / indexer error
- [x] `POLYGONSCAN_API_KEY` всё ещё работает (alias)
- [x] Unit: resolve aliases + formatReconcileSourceLine; старые строковые asserts обновлены

## Вне scope
- HTML mint (Q6=A)
- Обязательный fast API на DogeOS
- Blockscout/L2Scan driver (Q2≠C)
- Pluggable `SCANNER_DRIVER` (Q2≠D)

## Точки в коде (ожидаемые)
- `packages/core/src/config/build.js`
- `packages/core/src/actions/DailyPaymentsAction.js`
- `packages/core/src/daily-payments/reconcileEngine.js`
- `packages/core/src/indexer/PolygonscanClient.js`
- `capybara/.env.example`
- `tests/unit/polygonscan-indexer.test.js`, daily-payments / env-config tests

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | `SCANNER_API_*` + aliases | Resolve KEY/BASE: новые имена first, иначе `POLYGONSCAN_*` |
| t02 | `.env.example` scanner block | Документировать SCANNER_API_* и deprecated POLYGONSCAN_* |
| t03 | Neutral WARN / source line | Обновить RU strings + тесты под Q5=A |
| t04 | Reconcile path Q2=A | No key → blockscan; key → try indexer; error → fallback; без Blockscout |
| t05 | Source enum hygiene | `'indexer'\|'blockscan'` (или миграция тестов со `'polygonscan'`) |
| t06 | Optional client rename | Не обязательно для AC; если делаем — обновить requires/tests |

## Validation Gate
- [x] `cd capybara && npm test`
- [x] Note: action 2 без key на DogeOS → нейтральный WARN (полный прогон — EVM-06)
**Validated:** PASS 2026-10-14T13:25:36Z · npm test 188 passing
