# STORY-SCR-CAPY-EVM-06 — Unit tests + DogeOS action-2 smoke checklist

## Meta
- **Key:** `STORY-SCR-CAPY-EVM-06-tests-and-smoke`
- **Epic:** `EPIC-SCR-CAPY-EVM`
- **Status:** 🟢 Done (P3 2026-10-14T14:47:37Z)
- **Depends:** EVM-02, EVM-03 (EVM-01/04 coverage тоже). EVM-01..05 are Done on disk.
- **Blocks:** Epic Goal close
- **Interview SSOT:** [INTERVIEW-CAPY-EVM-NETWORK-2026-10-14.md](../../../../backlog-stories/capybara-evm/INTERVIEW-CAPY-EVM-NETWORK-2026-10-14.md) · **Q2 = A, Q5 = A, Q7 = A+B+C** (locked 2026-10-14)
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-evm/STORY-SCR-CAPY-EVM-06-tests-and-smoke.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-evm/STORY-SCR-CAPY-EVM-06-tests-and-smoke.md`
- **Package:** `pkg-000028-20261014-capy-evm-06-tests-and-smoke`

Story Meta names `test-master` + operator manual. This wave declares `javascript-pro` from the operator fence. Core stays CommonJS. Do not mix ESM. Do not commit `.env`. Do not log secrets.

## Interview lock (этот story)

| Q | Решение | Следствие для smoke |
|---|---------|---------------------|
| **Q2 = A** | Guaranteed = blockscan | Success на DogeOS **без** scanner API key = OK (может быть долго) |
| **Q5 = A** | Нейтральный WARN | В терминале не «обязан Polygonscan» |
| **Q7** | не D | WARN на slow path не провал эпика |

## Зачем простыми словами
Закрыть эпик доказательствами: автотесты + ручной прогон action 2 на DogeOS (как в терминале 2026-10-14).

## Scope
- Свести unit coverage EVM-01..04 (дыры закрыть здесь, если не закрыты в своих story).
- Manual smoke (verification note **создавать только на execute-волне**, name≠create сейчас):
  1. Локальный `.env`: DogeOS RPC + `CAPY_CHAIN_ID=6281971` + token/wallets
  2. Без `SCANNER_API_KEY` / `POLYGONSCAN_API_KEY` → нейтральный WARN (Q5)
  3. Action 2: завершение через blockscan **или** осознанный abort по времени — зафиксировать; оба допустимы при Q2=A
  4. Fast API path **не** требуется на DogeOS (Q2=A)
- Не коммитить `.env`; не логировать секреты.

## Acceptance Criteria
- [x] `cd capybara && npm test` green после EVM-01..04
- [x] Smoke checklist подписан оператором (pass/fail + дата) при execute
- [x] Polygon path unit regression (137 + etherscan mock)
- [x] Epic Goal checkboxes в EPIC можно закрыть

## Вне scope
- CI против публичного DogeOS RPC
- Бенч скорости blockscan
- Создание verification файлов до команды implement

## Точки в коде / доках
- `tests/unit/env-config.test.js`
- `tests/unit/polygonscan-indexer.test.js` (± rename)
- provider unit tests
- EPIC-SCR-CAPY-EVM.md goals

## Task queue (pkg-000028)

| # | Task | Status |
|---|------|--------|
| t01 | [task-scr-capybara-t01-gap-unit-sweep](task-scr-capybara-t01-gap-unit-sweep/README.md) | ✅ Done |
| t02 | [task-scr-capybara-t02-polygon-regression-suite](task-scr-capybara-t02-polygon-regression-suite/README.md) | ✅ Done |
| t03 | [task-scr-capybara-t03-smoke-checklist](task-scr-capybara-t03-smoke-checklist/README.md) | ✅ Done |
| t04 | [task-scr-capybara-t04-epic-goal-closeout](task-scr-capybara-t04-epic-goal-closeout/README.md) | ✅ Done |

## Validation Gate
- [x] `cd capybara && npm test`
- [x] Operator smoke signed
**Validated:** PASS 2026-10-14T14:47:37Z · npm test 193 passing · smoke abort-allowed  
**Gate stub:** [story-acceptance-gate-STORY-SCR-CAPY-EVM-06-tests-and-smoke.md](story-acceptance-gate-STORY-SCR-CAPY-EVM-06-tests-and-smoke.md)
