# MHARD-09 — Daily orphan journal code-path inventory (Soft≠Live)

**Story:** `STORY-SCR-CAPY-MHARD-09-daily-orphan-journal-residual` · **AC-H09-01**  
**Lock:** diagnose / honesty only · **≠** bake (MHARD-06) · **≠ invent Live Pass** · **≠ REQ-15 Accept**

## Observable e2e symptom (mock baseline `2026-12-18`)

| Phase | MCP `payout.daily` | Result |
|-------|-------------------|--------|
| A (preview) | Bearer + confirm fence | `needs_confirm` Soft≠Live |
| B (after confirm) | same tool + consumed confirm | `EJOURNAL_PERSIST_FAILED` · message contains **`LPOST-02: orphan day with positive debt`** |

Distinct from `EDEBT_LIMITS` / catalog ENOENT (MHARD-05/06 class).

## Code path (Present on disk)

```text
MCP tools/call payout.daily
  → host/mcp/toolRegistry.js (env: CAPYBARA_WALLET, CAPYBARA_FROM, CAPYBARA_TO)
  → host/mcp/actionInvoker.js kind money_tools
  → packages/core/src/soa/executeMoneyToolsFromEnv.js (PAYOUT_DAILY_CONTRACT)
  → packages/core/src/soa/payoutDailyService.js runPayoutDailyOp
  → packages/core/src/soa/payoutDailyOrchestratorService.js runPayoutDailyFromCommand / PayoutDailyOrchestrator
  → confirmPayment (Phase B after operator confirm)
  → appendDailyPaymentsLog (packages/core/src/daily-payments/ndjsonLogWriter.js)
  → journalStore.appendActivity (per day row + payment row)
  → PostgresJournalStore.appendActivity
  → ledgerWriterFromJournalPayload.writeActivityJournalPayload
  → buildLedgerMigratePlan (ledgerJsonMigratePlan.js · LPOST-02 pure plan)
  → on plan failure: Error(plan.error) with code EJOURNAL_PERSIST_FAILED (ledgerWriterFromJournalPayload.js)
```

## LPOST-02 gate (code fact)

In `ledgerJsonMigratePlan.js`, orphan **day** events without a matching payment day for the same child, with **owed > 0**, fail the plan:

- Condition chain: `orphanDayEntries` · no `paymentDaysByChild` entry for day · `parseTokenRawString(expected) - actual > 0`
- Fail message: **`LPOST-02: orphan day with positive debt`** (~L870)

This is **intentional journal integrity gate** (LPOST-02), not a missing-limits or bake defect.

## Related SSOT

- Behavioral LPOST-02 regression (F-COV-01 WAIVED): `tests/unit/lpost02-json-mapper-soft.test.js` — «orphan day with debt stops plan»
- Residual classification: [`evidence/mhard09-daily-orphan-journal-residual-note.md`](./evidence/mhard09-daily-orphan-journal-residual-note.md)
- Arch residual: [`../architecture/15-mcp-live-hardening/03-verify-residual-coexistence.md`](../architecture/15-mcp-live-hardening/03-verify-residual-coexistence.md) § MHARD-09
- Mock window footnote: [`MCP-MOCK-E2E-REVALIDATE-AFTER-BAKE-OPERATOR-CHECKLIST.md`](./MCP-MOCK-E2E-REVALIDATE-AFTER-BAKE-OPERATOR-CHECKLIST.md)