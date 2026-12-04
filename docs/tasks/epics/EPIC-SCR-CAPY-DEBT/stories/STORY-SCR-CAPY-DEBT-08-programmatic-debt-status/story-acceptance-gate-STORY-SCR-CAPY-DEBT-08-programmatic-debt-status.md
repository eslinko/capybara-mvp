# Story acceptance gate — STORY-SCR-CAPY-DEBT-08-programmatic-debt-status

- **Story:** Programmatic debt status (action 6 summary/show)
- **Package:** `pkg-000042-20261109-capy-debt-08-programmatic-debt-status.yaml`
- **Result:** PASS
- **Date:** 2026-11-09T12:14:37Z

`npm test` 266 passing. summary/show JSON includes raw and human amounts. `943889000000` formats as numeric human `9438.89`. Epic goals stay `[ ]`. P4 is not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| `CAPYBARA_DEBT_OP=summary` через CLI печатает JSON со `op: "summary"`, `outstanding` (raw), `outstanding_human`, `debts[]`, `journalPath`, `amount_unit` | PASS |
| `CAPYBARA_DEBT_OP=show` через CLI печатает JSON со `op: "show"`, `card.remainder` / `remainder_human`, `comment` с create, `journalPath` | PASS |
| Human = format raw при текущих decimals (CAPY 8 → как analysis: `943889000000` → `9438.89`) | PASS |
| `outstanding` = Σ `debts[].remainder` (bigint-safe) | PASS |
| Мутации action 6 не обязаны менять формат вывода в этой стори (достаточно read ops) | PASS |
| USER-MANUAL § действие 6 обновлён: канон проверки остатка + пример + ссылка на analysis | PASS |
| Unit + CLI/stdout assert green; story gate PASS | PASS |

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
