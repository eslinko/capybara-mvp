# Acceptance verification — task-scr-capybara-t01-env-parse-capy-reconcile

- **Result:** PASS
- **Date:** 2026-10-20T11:39:35Z

`resolveReconcileMode` returns `auto` when `CAPY_RECONCILE` is absent or blank. `validateCapybaraEnv` rejects any other value than `auto`, `journal`, `blockscan`, `indexer` with `CAPY_RECONCILE must be one of: auto, journal, blockscan, indexer`.
