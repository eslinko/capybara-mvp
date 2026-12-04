# STORY-SCR-CAPY-REC-04 — Tests + USER-MANUAL for journal-trust

## Meta
- **Key:** `STORY-SCR-CAPY-REC-04-tests-and-manual`
- **Epic:** `EPIC-SCR-CAPY-REC`
- **Status:** 🟢 Done (P3 2026-10-20T12:03:34Z) · pkg-000034 · gate PASS
- **Depends:** REC-03
- **Blocks:** Epic Goal close
- **Interview:** Q0–Q5 all A locked 2026-10-20
- **Execution skill:** `test-master` + `code-documenter`

## Зачем
Закрыть эпик: регрессии + мануал «когда journal / когда API / когда blockscan» + фраза для фаундера сети (опц. в manual).

## Scope
- Unit coverage REC-01..03 gaps.
- [`USER-MANUAL.md`](../../../manuals/USER-MANUAL.md): env режимов; риск journal-trust; DogeOS без ключа = journal (если Q1=A); как запросить у фаундера *Etherscan-compatible tokentx API*.
- [`ARCHITECTURE.md`](../../../ARCHITECTURE.md): третий source `journal`.
- Smoke checklist (execute-time only): action 2 journal mode finishes seconds, not hours.

## Acceptance Criteria
- [x] `npm test` green
- [x] USER-MANUAL описывает journal-trust + риск
- [x] ARCHITECTURE: indexer \| journal \| blockscan
- [x] Epic Goal checkboxes closable

## Вне scope
- Live CI against DogeOS
- Implementing Blockscout driver

## Точки
- tests/unit/**
- USER-MANUAL.md, ARCHITECTURE.md
- EPIC-SCR-CAPY-REC.md goals

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Gap unit sweep | Добить REC-01..03 |
| t02 | USER-MANUAL reconcile section | Режимы + риск + founder ask blurb |
| t03 | ARCHITECTURE update | Три источника actual |
| t04 | Smoke note (execute) | Journal mode duration vs blockscan |
| t05 | Epic Goal closeout | Чекбоксы EPIC |

## Validation Gate
- [x] `cd capybara && npm test`
- [x] Doc review no secrets
**Validated:** 2026-10-20T12:03:34Z · npm test 209 passing
