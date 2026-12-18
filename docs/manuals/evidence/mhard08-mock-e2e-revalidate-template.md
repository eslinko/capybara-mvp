# MHARD-08 mock e2e revalidate — evidence template (Soft≠Live)

**≠ invent Live Pass · ≠ REQ-15 Accept · ≠ lifecycle DONE**

Copy this table for each mock window run. **Do not** commit secrets (Bearer, wallet keys).

## Run metadata

| Field | Value |
|-------|-------|
| UTC start | |
| UTC end | |
| Operator | |
| Host URL | |
| `CAPY_MODE` before | |
| `CAPY_MODE` during window | `mock` (required) |
| `CAPY_MODE` after restore | `gfl_reality` (required) |
| Image / deploy ref | (optional git SHA or Railway deploy id) |

## Pass / fail matrix (baseline mirror)

| Step | Tool / check | Result (pass/fail/skip) | Notes |
|------|----------------|----------------------|-------|
| Bearer | DualAuth | | G-AUTH-01 first |
| 3 | `family.check` mode=mock | | |
| 4 | `debt.summary` | | post MHARD-07 |
| 5–6 | `debt.create` Phase A→B | | mock-only |
| 7 | `advance.issue` Phase A→B | | mock-only |
| 8 | `activity.validate_payout` (skipPayout) | | |
| 9 | restore `gfl_reality` | | **mandatory** |

## Honesty footer

- Checklist SSOT: [`../MCP-MOCK-E2E-REVALIDATE-AFTER-BAKE-OPERATOR-CHECKLIST.md`](../MCP-MOCK-E2E-REVALIDATE-AFTER-BAKE-OPERATOR-CHECKLIST.md)
- Filled template ≠ Live Pass · operator U3 evidence name remains Absent until separate hardening Pass wave