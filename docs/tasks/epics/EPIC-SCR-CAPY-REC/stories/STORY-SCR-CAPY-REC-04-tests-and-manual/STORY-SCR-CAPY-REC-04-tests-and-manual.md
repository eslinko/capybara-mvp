# STORY-SCR-CAPY-REC-04 — Tests + USER-MANUAL for journal-trust

## Meta
- **Key:** `STORY-SCR-CAPY-REC-04-tests-and-manual`
- **Epic:** `EPIC-SCR-CAPY-REC`
- **Status:** 🟢 Done (P3 2026-10-20T12:03:34Z)
- **Depends:** REC-03
- **Blocks:** Epic Goal close
- **Interview:** [INTERVIEW-CAPY-REC-JOURNAL-TRUST-2026-10-20.md](../../../../backlog-stories/capybara-rec/INTERVIEW-CAPY-REC-JOURNAL-TRUST-2026-10-20.md) · **Q0–Q5 = A locked 2026-10-20**
- **Execution skill:** `test-master` + `code-documenter`
- **source:** `backlog-stories/capybara-rec/STORY-SCR-CAPY-REC-04-tests-and-manual.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-rec/STORY-SCR-CAPY-REC-04-tests-and-manual.md`
- **Package:** `pkg-000034-20261020-capy-rec-04-tests-and-manual`

Tests stay CommonJS. Do not mix ESM. Do not add a Blockscout driver. Do not edit `reconcileEngine.js`.

## Зачем
Закрыть эпик: регрессии + мануал «когда journal / когда API / когда blockscan» + фраза для фаундера сети (опц. в manual).

## Scope
- Unit coverage REC-01..03 gaps.
- [`USER-MANUAL.md`](../../../../../manuals/USER-MANUAL.md): env режимов; риск journal-trust; DogeOS без ключа = journal (если Q1=A); как запросить у фаундера *Etherscan-compatible tokentx API*.
- [`ARCHITECTURE.md`](../../../../../ARCHITECTURE.md): третий source `journal`.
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

## Task queue (pkg-000034)

| # | Task | Status |
|---|------|--------|
| t01 | [task-scr-capybara-t01-gap-unit-sweep](task-scr-capybara-t01-gap-unit-sweep/README.md) | ✅ Done |
| t02 | [task-scr-capybara-t02-user-manual-reconcile](task-scr-capybara-t02-user-manual-reconcile/README.md) | ✅ Done |
| t03 | [task-scr-capybara-t03-architecture-journal-source](task-scr-capybara-t03-architecture-journal-source/README.md) | ✅ Done |
| t04 | [task-scr-capybara-t04-smoke-journal-duration](task-scr-capybara-t04-smoke-journal-duration/README.md) | ✅ Done |
| t05 | [task-scr-capybara-t05-epic-goal-closeout](task-scr-capybara-t05-epic-goal-closeout/README.md) | ✅ Done |
| t06 | [task-scr-capybara-t06-env-example-blockscan-comment](task-scr-capybara-t06-env-example-blockscan-comment/README.md) | ✅ Done |
| t07 | [task-scr-capybara-t07-blockscan-forces-rpc-comment](task-scr-capybara-t07-blockscan-forces-rpc-comment/README.md) | ✅ Done |

## Validation Gate
- [x] `cd capybara && npm test`
- [x] Doc review no secrets
**Validated:** 2026-10-20T12:03:34Z · npm test 209 passing  
**Gate stub:** [story-acceptance-gate-STORY-SCR-CAPY-REC-04-tests-and-manual.md](story-acceptance-gate-STORY-SCR-CAPY-REC-04-tests-and-manual.md)
