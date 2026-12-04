# Story acceptance gate — STORY-SCR-CAPY-REC-03-action2-wire-warn

- **Story:** Action 2 wire + WARN for journal-trust
- **Package:** `pkg-000033-20261020-capy-rec-03-action2-wire-warn.yaml`
- **Result:** PASS
- **Date:** 2026-10-20T11:55:46Z

`cd capybara && npm test` → 209 passing. Action 2 passes `config.actualSource`. Journal mode does not call `queryTransfers` and warns once. The pay confirm stays the only TTY. P4 not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| Q4 = A зафиксирован | PASS |
| Action 2 на journal mode не стартует blockscan | PASS |
| WARN/line для source=journal (риск на операторе) | PASS |
| Нет лишнего TTY только ради journal | PASS |
| Existing pay confirm flow не сломан | PASS |
| `cd capybara && npm test` | PASS · 209 passing |

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
