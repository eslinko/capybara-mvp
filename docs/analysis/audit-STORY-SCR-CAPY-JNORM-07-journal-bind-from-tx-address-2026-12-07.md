# P4 Audit — STORY-SCR-CAPY-JNORM-07 (Journal bind from tx address)

- **Тип:** hard audit Soft≠Live · analysis.mdc claims-from-disk only
- **Дата:** 2026-12-07
- **UTC run:** 2026-12-07T16:40:39Z
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix)
- **Story:** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-JNORM/stories/STORY-SCR-CAPY-JNORM-07-journal-bind-from-tx-address/STORY-SCR-CAPY-JNORM-07-journal-bind-from-tx-address.md`
- **AC:** AC-BIND-01…04 Soft≠Live
- **Pkg tip:** pkg-000129-20261207-capy-jnorm-07-journal-bind-from-tx-address
- **Gate:** `…/story-acceptance-gate-STORY-SCR-CAPY-JNORM-07-journal-bind-from-tx-address.md` — PASS Soft≠Live · `2026-12-07T16:39:25Z`
- **Run-summary:** `capybara/docs/tasks/run-reports/run-summary-20261207-1639-capy-jnorm-07-journal-bind-from-tx-address.md`
- Soft≠Live: Soft units/docs alone ≠ invent Live Pass / REQ-16 Done · Live Pass Absent = Residual OK · ≠ invent Crit/High product OPEN

## Scope

Address-first membership bind on durable append (Actions 2/4/6/7, writers, MCP `journalStore` inject). OOS: remigrate apply, Live CLI smoke, invent REQ-16 Done.

## Facts

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-BIND-01 Soft harness append → `user_id` | `tests/unit/jnorm07-journal-bind-from-tx-address.test.js` t03 · `appendDebtEvent` + `txAddress` + memberships · `MemoryJournalStore.listDebtPayloads({ user_id })` length 1 | Pass Soft≠Live |
| AC-BIND-02 address of financial op, not alias-only | `membershipBindLookup.js` `resolveMembershipBindByAddress` L62–99 · `resolveJournalBindOrNull` prefers `txAddress`+memberships L154–167 · t02 unknown alias + txAddress still binds · `journalAppendBindContext.js` `resolveTxAddressFromRouter` L29–40 | Pass Soft≠Live |
| AC-BIND-03 FailClosed `gfl_reality` | `debtWriter.js` L151–152 `throwBindRequired()` · t04 `EJOURNAL_BIND_REQUIRED` · `PostgresJournalStore` / `MemoryJournalStore` `_append` gfl_reality + !userId | Pass Soft≠Live |
| AC-BIND-04 CLI + MCP shared wire | `DebtLedgerAction.js` / `AdvanceLedgerAction.js` / `DailyPaymentsAction.js` / `ActivityPayoutAction.js` → `enrichJournalAppendParams` · `host/mcp/actionInvoker.js` actions 2/4/6/7 pass `journalStore: store` L245–323 · Activity passes `txAddress: childInfo.address` L374–381 | Pass Soft≠Live |
| `journalAppendBindContext.js` Present | `packages/core/src/journals/journalAppendBindContext.js` · exported via `packages/core/src/journals/index.js` | Pass Soft≠Live |
| Writers pass `txAddress` into bind | `debtWriter.js` L135–144 · `advanceWriter.js` / `ndjsonLogWriter.js` grep `membershipLookupByAddress` / bind params | Pass Soft≠Live |
| Soft unit VAL re-run | `cd capybara && npm test -- --grep JNORM-07` → **4 passing** (VAL `2026-12-07T16:40:39Z`) | Pass Soft≠Live |
| Gate PASS aligns with code | Gate table matches paths above | Pass Soft≠Live |
| Live Pass Absent | Gate OPEN residual · run-summary · no Live CLI smoke artifact on disk | Residual OK Soft≠Live |

OPEN invent product code = **0**.  
OPEN Med+ product = **0**.

**Verdict: PASS Soft≠Live**

## Findings counts

Crit 0 · High 0 · Med 0 · Low 2 · Info 1

### Gaps (documentation / honesty only)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-DOC-01 | Low | Pipeline story §«Verified current state» still says bind helper is **name-first today** and Actions pass store without memberships — contradicts post-JNORM-07 code | TASKED doc fix: refresh §Verified in pipeline + backlog story (P5 WAIVED working-doc or P8 docs) |
| F-DOC-02 | Low | `docs/analysis/jnorm-cli-gfl-reality-seam-code-gaps-2026-12-05.md` §3 still lists **G-BIND-01 still open** | Update seam analysis: G-BIND-01 → JNORM-07 Soft Done Soft≠Live with audit link |
| F-INFO-01 | Info | `jnorm07` tests exercise debt append + bind resolver only; advance/daily/activity wired via shared `enrichJournalAppendParams` without dedicated Soft append tests | Optional follow-up Soft test slice — not blocking Soft PASS |

### Residual Soft≠Live (OOS · not OPEN product)

- Live Pass Absent · remigrate apply / Live CLI smoke · ≠ invent REQ-16 Done / Phase 3 Done

## Bullrun touchpoints (P4)

| Key | Audit status |
|-----|----------------|
| STORY-SCR-CAPY-JNORM-07 | 🟢 Done Soft≠Live · P3 `2026-12-07T16:39:25Z` · **P4 closed** · gate PASS · audit this file |
| t01–t05 | ✅ Done Soft≠Live (unchanged — verified on disk) |
| EPIC-SCR-CAPY-JNORM row | JNORM-07 **Done** Soft≠Live (not scaffolded Todo) |

**Next:** OPEN product=0 → await **OP P5** (disposition F-DOC-*) or **OP P8** if docs waived.