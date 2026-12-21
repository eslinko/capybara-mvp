# Acceptance verification — t08 E32–E40 preconditions

- **Closed:** P6 re-run `2026-12-21T11:14:31Z`
- **Gap F-SCOPE-01:** **PASS** — E32–E40 **9/9** pass/fail · skip in band **0**

## Outcomes E32–E40

| ID | Result | Note |
|----|--------|------|
| E32 | pass | debt.show |
| E33 | pass | set_due |
| E34 | pass | fine |
| E35 | fail | no fineId after E34 |
| E36 | fail | EDEBT_VALIDATION |
| E37 | fail | E36=EDEBT_VALIDATION |
| E38 | pass | repay mock |
| E39 | fail | EMCP_CONFIRM_TOKEN_MISMATCH |
| E40 | fail | EDEBT_VALIDATION |

Dump: `/tmp/mhard15-matrix-2026-12-21T111418640Z.json` (not committed)
Evidence: `capybara/docs/manuals/evidence/mhard15-local-mock-debt-repay-journal-revalidate-evidence.md`