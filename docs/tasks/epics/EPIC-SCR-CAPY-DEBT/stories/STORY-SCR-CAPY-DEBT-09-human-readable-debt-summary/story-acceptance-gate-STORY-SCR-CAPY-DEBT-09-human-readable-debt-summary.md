# Story acceptance gate — STORY-SCR-CAPY-DEBT-09-human-readable-debt-summary

- **Story:** Human-readable debt summary (action 6)
- **Package:** `pkg-000043-20261109-capy-debt-09-human-readable-debt-summary.yaml`
- **Result:** PASS
- **Date:** 2026-11-09T13:52:34Z

`cardFor` adds `original_human`, `settled_human`, `fines_human`, `forgiven_human` via `formatRawAmount`. `cli/capybara.js` keeps one JSON line on stdout and writes the human block to stderr. `tests/unit/debt-status-human.test.js` covers the Tristan-like total `11 838.89 CAPY`. `npm test` 269 passing. Epic goals stay unchecked. P4 is not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| `cardFor` отдаёт `original_human`, `settled_human`, `fines_human`, `forgiven_human` (+ существующий `remainder_human`) | PASS |
| `summary` CLI: stdout — один JSON `op=summary`; stderr — human с `outstanding_human` и строками по каждому `debtId` | PASS |
| `show` CLI: stdout — один JSON `op=show`; stderr — human по одной карточке | PASS |
| Human-таблица колонок соответствует analysis summary-cli §0 (debt_id, comment, original, settled, remainder в CAPY) | PASS |
| Human-блок содержит read-only / confirmed false (не подразумевает transfer) | PASS |
| USER-MANUAL § действие 6 обновлён: dual stdout/stderr + ссылка на summary-cli analysis | PASS |
| Unit format + CLI stdout/stderr asserts green; story gate PASS | PASS |

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
