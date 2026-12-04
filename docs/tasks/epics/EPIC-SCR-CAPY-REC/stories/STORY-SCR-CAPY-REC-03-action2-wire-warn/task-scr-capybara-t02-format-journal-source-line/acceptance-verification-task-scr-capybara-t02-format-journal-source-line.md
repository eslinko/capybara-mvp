# Acceptance verification — task-scr-capybara-t02-format-journal-source-line

- **Result:** PASS
- **Date:** 2026-10-20T11:55:46Z

`formatReconcileSourceLine('journal')` returns `сверка по журналу (цепь не сканировалась; риск ручных tx на операторе)`. The action emits it with `logger.warn` once. Indexer and blockscan strings are unchanged and stay on `logger.info`.
