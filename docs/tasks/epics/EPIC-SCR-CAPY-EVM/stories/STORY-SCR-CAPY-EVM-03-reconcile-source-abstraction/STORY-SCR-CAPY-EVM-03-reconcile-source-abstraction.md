# STORY-SCR-CAPY-EVM-03 — Reconcile source abstraction + neutral WARN

## Meta
- **Key:** `STORY-SCR-CAPY-EVM-03-reconcile-source-abstraction`
- **Epic:** `EPIC-SCR-CAPY-EVM`
- **Status:** 🟢 Done (P3 2026-10-14T13:25:36Z)
- **Depends:** EVM-02. EVM-01 and EVM-02 Done on disk (gates PASS 2026-10-14T12:12:25Z and 2026-10-14T12:44:29Z).
- **Blocks:** EVM-05, EVM-06
- **Interview SSOT:** [INTERVIEW-CAPY-EVM-NETWORK-2026-10-14.md](../../../../backlog-stories/capybara-evm/INTERVIEW-CAPY-EVM-NETWORK-2026-10-14.md) · **Q2 = A, Q4 = A, Q5 = A** (locked 2026-10-14)
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-evm/STORY-SCR-CAPY-EVM-03-reconcile-source-abstraction.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-evm/STORY-SCR-CAPY-EVM-03-reconcile-source-abstraction.md`
- **Package:** `pkg-000025-20261014-capy-evm-03-reconcile-source-abstraction`

## Interview lock (этот story)

| Q | Решение | Следствие для implement |
|---|---------|-------------------------|
| **Q2 = A** | Guaranteed = blockscan без известного драйвера | Нет Blockscout adapter; нет `SCANNER_DRIVER`; Etherscan path только если ключ+base настроены и вызов успешен, иначе fallback |
| **Q4 = A** | `SCANNER_API_KEY` / `SCANNER_API_BASE` (+ chain via CAPY) | `POLYGONSCAN_*` = deprecated aliases (оба читаются) |
| **Q5 = A** | Нейтральный WARN | Без «Polygonscan» как обязательного бренда на DogeOS |

CommonJS. Source label предпочтительно `'indexer'|'blockscan'`. t06 rename optional.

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

## Subtasks

### t01 — `SCANNER_API_*` + aliases
- **AC:** Resolve KEY/BASE: новые имена first, иначе `POLYGONSCAN_*`

### t02 — `.env.example` scanner block
- **AC:** Документировать SCANNER_API_* и deprecated POLYGONSCAN_*

### t03 — Neutral WARN / source line
- **AC:** Обновить RU strings + тесты под Q5=A

### t04 — Reconcile path Q2=A
- **AC:** No key → blockscan; key → try indexer; error → fallback; без Blockscout

### t05 — Source enum hygiene
- **AC:** `'indexer'|'blockscan'` (или миграция тестов со `'polygonscan'`)

### t06 — Optional client rename
- **AC:** Не обязательно для AC; если делаем — обновить requires/tests

## Task queue (pkg-000025)

| # | Task | Status |
|---|------|--------|
| t01 | [task-scr-capybara-t01-scanner-api-aliases](task-scr-capybara-t01-scanner-api-aliases/README.md) | ✅ Done |
| t02 | [task-scr-capybara-t02-env-example-scanner-block](task-scr-capybara-t02-env-example-scanner-block/README.md) | ✅ Done |
| t03 | [task-scr-capybara-t03-neutral-warn-source-line](task-scr-capybara-t03-neutral-warn-source-line/README.md) | ✅ Done |
| t04 | [task-scr-capybara-t04-reconcile-path-q2](task-scr-capybara-t04-reconcile-path-q2/README.md) | ✅ Done |
| t05 | [task-scr-capybara-t05-source-enum-hygiene](task-scr-capybara-t05-source-enum-hygiene/README.md) | ✅ Done |
| t06 | [task-scr-capybara-t06-optional-client-rename](task-scr-capybara-t06-optional-client-rename/README.md) | ✅ Done (rename skipped) |

## Audit follow-up (not in pkg-000025)

`run_mode=capyevm03_audit_followup`. P6 not started.

| # | Task | Status |
|---|------|--------|
| t07 | [task-scr-capybara-t07-indexer-error-neutral](task-scr-capybara-t07-indexer-error-neutral/README.md) | ✅ Done |
| t08 | [task-scr-capybara-t08-backlog-epic-goals](task-scr-capybara-t08-backlog-epic-goals/README.md) | ✅ Done |

## Validation Gate
- [x] `cd capybara && npm test`
- [x] Note: action 2 без key на DogeOS → нейтральный WARN (полный прогон — EVM-06)
**Validated:** PASS 2026-10-14T13:25:36Z · npm test 188 passing  
**Gate stub:** [story-acceptance-gate-STORY-SCR-CAPY-EVM-03-reconcile-source-abstraction.md](story-acceptance-gate-STORY-SCR-CAPY-EVM-03-reconcile-source-abstraction.md)
