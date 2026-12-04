# Story acceptance gate — STORY-SCR-CAPY-EVM-06-tests-and-smoke

- **Story:** Unit tests + DogeOS action-2 smoke checklist
- **Package:** `pkg-000028-20261014-capy-evm-06-tests-and-smoke.yaml`
- **Result:** PASS
- **Date:** 2026-10-14T14:47:37Z

`cd capybara && npm test` → 193 passing. Smoke result is an allowed time abort after the neutral no-key WARN on chain 6281971. Fast API path was not used. P4 not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| `cd capybara && npm test` green после EVM-01..04 | PASS · 193 passing |
| Smoke checklist подписан оператором (pass/fail + дата) при execute | PASS · abort-allowed `2026-10-14T14:47:37Z` |
| Polygon path unit regression (137 + etherscan mock) | PASS · existing cases stayed green |
| Epic Goal checkboxes в EPIC можно закрыть | PASS · goal 6 checked after the signed note |
| `cd capybara && npm test` | PASS · 193 passing |
| Operator smoke signed | PASS · abort-allowed |

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
