# STORY-SCR-CAPY-REC-01 — Config: reconcile mode SSOT

## Meta
- **Key:** `STORY-SCR-CAPY-REC-01-reconcile-mode-config`
- **Epic:** `EPIC-SCR-CAPY-REC`
- **Status:** 🟢 Done (P3 2026-10-20T11:39:35Z) · pkg-000029 · gate PASS
- **Depends:** —
- **Blocks:** REC-02..04
- **Interview:** [INTERVIEW…](INTERVIEW-CAPY-REC-JOURNAL-TRUST-2026-10-20.md) · **Q0–Q3 = A locked 2026-10-20**
- **Execution skill:** `javascript-pro`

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

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Env parse `CAPY_RECONCILE` | `auto` default; allow journal\|blockscan\|indexer |
| t02 | Derive effective source | Q1/Q3=A: no key→journal; key→indexer; force blockscan |
| t03 | Export config fields | `reconcileMode` + `actualSource` (или эквивалент) |
| t04 | `.env.example` | Комментарий режимов + риск journal |
| t05 | Unit matrix | Ключ/без ключа × режимы |

## Validation Gate
- [x] `cd capybara && npm test`
**Validated:** PASS 2026-10-20T11:39:35Z · npm test 204 passing
