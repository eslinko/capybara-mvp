# STORY-SCR-CAPY-REC-01 — Config: reconcile mode SSOT

## Meta
- **Key:** `STORY-SCR-CAPY-REC-01-reconcile-mode-config`
- **Epic:** `EPIC-SCR-CAPY-REC`
- **Status:** 🟢 Done (P3 2026-10-20T11:39:35Z)
- **Depends:** —
- **Blocks:** REC-02..04
- **Interview:** [INTERVIEW-CAPY-REC-JOURNAL-TRUST-2026-10-20.md](../../../../backlog-stories/capybara-rec/INTERVIEW-CAPY-REC-JOURNAL-TRUST-2026-10-20.md) · **Q0–Q3 = A locked 2026-10-20**
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-rec/STORY-SCR-CAPY-REC-01-reconcile-mode-config.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-rec/STORY-SCR-CAPY-REC-01-reconcile-mode-config.md`
- **Package:** `pkg-000029-20261020-capy-rec-01-reconcile-mode-config`

Core stays CommonJS. Do not mix ESM. Q4 WARN and NDJSON read stay in REC-03 and REC-02.

## Interview lock (этот story)

| Q | Решение | Следствие |
|---|---------|-----------|
| **Q0** | LOCKED | Journal-trust без slow blockscan |
| **Q1 = A** | Авто без `SCANNER_API_KEY` → journal | Default path на DogeOS |
| **Q2 = A** | `CAPY_RECONCILE=blockscan` escape | Принудительный RPC scan |
| **Q3 = A** | Ключ → indexer first | Journal не подменяет API |

## Зачем
Один понятный SSOT в config: откуда брать `actual` для action 2.

## Scope
- Env `CAPY_RECONCILE` optional: `auto` (default) \| `journal` \| `blockscan` \| `indexer` (если нужны явные override).
- Effective source (Q1/Q3=A):
  - `blockscan` если `CAPY_RECONCILE=blockscan`
  - иначе если есть `SCANNER_API_KEY` → `indexer`
  - иначе → `journal`
- `buildConfigFromEnv` + validate; `.env.example`.
- Unit: matrix ключ on/off × env mode.

## Acceptance Criteria
- [x] Q1–Q3 = A зафиксированы (SSOT)
- [x] Config экспортирует reconcile mode + derived `actualSource`
- [x] Default без ключа → journal; с ключом → indexer; `=blockscan` → blockscan
- [x] `.env.example` документирует режимы + риск journal
- [x] Invalid value → clear validation error; unit tests green

## Вне scope
- Логика чтения NDJSON (REC-02)
- Текст WARN (REC-03)

## Точки в коде
- `packages/core/src/config/build.js`
- `capybara/.env.example`
- `tests/unit/env-config.test.js`

## Task queue (pkg-000029)

| # | Task | Status |
|---|------|--------|
| t01 | [task-scr-capybara-t01-env-parse-capy-reconcile](task-scr-capybara-t01-env-parse-capy-reconcile/README.md) | ✅ Done |
| t02 | [task-scr-capybara-t02-derive-effective-source](task-scr-capybara-t02-derive-effective-source/README.md) | ✅ Done |
| t03 | [task-scr-capybara-t03-export-config-fields](task-scr-capybara-t03-export-config-fields/README.md) | ✅ Done |
| t04 | [task-scr-capybara-t04-env-example](task-scr-capybara-t04-env-example/README.md) | ✅ Done |
| t05 | [task-scr-capybara-t05-unit-matrix](task-scr-capybara-t05-unit-matrix/README.md) | ✅ Done |

## Validation Gate
- [x] `cd capybara && npm test`
**Validated:** PASS 2026-10-20T11:39:35Z · npm test 204 passing  
**Gate stub:** [story-acceptance-gate-STORY-SCR-CAPY-REC-01-reconcile-mode-config.md](story-acceptance-gate-STORY-SCR-CAPY-REC-01-reconcile-mode-config.md)
