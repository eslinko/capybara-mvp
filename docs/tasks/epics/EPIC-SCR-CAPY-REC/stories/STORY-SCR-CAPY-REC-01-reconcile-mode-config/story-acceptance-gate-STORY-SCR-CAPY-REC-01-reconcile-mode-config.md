# Story acceptance gate — STORY-SCR-CAPY-REC-01-reconcile-mode-config

- **Story:** Config reconcile mode SSOT
- **Package:** `pkg-000029-20261020-capy-rec-01-reconcile-mode-config.yaml`
- **Result:** PASS
- **Date:** 2026-10-20T11:39:35Z

`cd capybara && npm test` → 204 passing. `reconcileMode` and `actualSource` are on the config. No key → journal. Key → indexer. `blockscan` forces blockscan. P4 not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| Q1–Q3 = A зафиксированы (SSOT) | PASS |
| Config экспортирует reconcile mode + derived `actualSource` | PASS |
| Default без ключа → journal; с ключом → indexer; `=blockscan` → blockscan | PASS |
| `.env.example` документирует режимы + риск journal | PASS |
| Invalid value → clear validation error; unit tests green | PASS |
| `cd capybara && npm test` | PASS · 204 passing |

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
