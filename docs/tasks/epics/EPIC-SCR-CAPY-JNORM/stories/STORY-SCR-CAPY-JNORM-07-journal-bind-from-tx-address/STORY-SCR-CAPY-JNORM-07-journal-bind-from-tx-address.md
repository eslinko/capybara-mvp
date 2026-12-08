# STORY-SCR-CAPY-JNORM-07 — Journal bind from tx address

## Meta
- **Key:** `STORY-SCR-CAPY-JNORM-07-journal-bind-from-tx-address`
- **source:** `backlog-stories/capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-07-journal-bind-from-tx-address.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-07-journal-bind-from-tx-address.md`
- **Epic:** `EPIC-SCR-CAPY-JNORM` (REUSE pipeline epic — name≠create)
- **Status:** ✅ Done Soft≠Live
- **Done Soft≠Live:** `2026-12-07T16:39:25Z`
- **Parent REQ:** [`../../../../../../requirements/16-journal-normalized-columns-user-bind-remigration.md`](../../../../../../requirements/16-journal-normalized-columns-user-bind-remigration.md) FR-N04 · AC-N07 — **no second REQ**
- **Architecture (Nested tech):** [`../../../../../../architecture/16-journal-normalized-columns-user-bind-remigration/01-components-actions-mcp-store.md`](../../../../../../architecture/16-journal-normalized-columns-user-bind-remigration/01-components-actions-mcp-store.md)
- **Gap:** [`../../../../../../docs/analysis/jnorm-cli-gfl-reality-seam-code-gaps-2026-12-05.md`](../../../../../../docs/analysis/jnorm-cli-gfl-reality-seam-code-gaps-2026-12-05.md) **G-BIND-01** (+ Soft AC from former G-TEST)
- **Depends:** soft JNORM-06 · soft JNORM-03 writers/store
- **Blocks:** remigrate apply / Live CLI smoke (after code Soft)
- **pkg:** `pkg-000129-20261207-capy-jnorm-07-journal-bind-from-tx-address`
- **Scaffolded:** `2026-12-07T16:36:19Z`
- **Skill:** javascript-pro
- **Lock Soft≠Live:** ≠ invent Live Pass / REQ-16 Done

## Scope
- On durable journal append (Actions 2/4/6/7 / writers): resolve **`user_id` + `family_id`** from `memberships` by the **same address** used for the financial operation (`WalletRegistry.resolve` → tx address), not by alias alone and not `membershipId` (journal has no FK to memberships).
- External selector stays name `tristan`|`bastian` (Q6); bind key = address.
- Load memberships read-only via existing Postgres membership surface + same service client Soft when store Present.
- FailClosed on `gfl_reality` if membership/`user_id` Absent (AC-N07).

## Out of scope
- Invent/upsert `families`/`memberships` · FK journal→memberships · session.userId as journal subject
- Remigrate apply · invent Live Pass · tip/pkg flip · second REQ · Railway SECRET-only “fix”

## Verified current state
- Schema: journal `user_id` text (no FK); `family_id` FK → `families`; comment = memberships.user_id ([REQ-16 migration](../../../../../../supabase/migrations/20261204154057_req16_journal_normalized_columns.sql)).
- **Address-first bind (Soft P3 Done Soft≠Live):** [`membershipBindLookup.js`](../../../../../../packages/core/src/journals/membershipBindLookup.js) `resolveMembershipBindByAddress`; `resolveJournalBindOrNull` uses `txAddress` + memberships rows before wallet-name fallback.
- **Append wire (Actions 2/4/6/7):** [`journalAppendBindContext.js`](../../../../../../packages/core/src/journals/journalAppendBindContext.js) `enrichJournalAppendParams` → tx address from `walletRegistry.resolve` + read-only memberships via `loadMembershipsForJournalAppend` when postgres `journalStore` Present ([`DebtLedgerAction.js`](../../../../../../packages/core/src/actions/DebtLedgerAction.js) · Advance · Daily · Activity).
- **MCP:** [`actionInvoker.js`](../../../../../../host/mcp/actionInvoker.js) passes `journalStore` into actions; bind enrichment runs in shared action append paths (CLI parity Soft≠Live).
- Live memberships Soft: Tristan/Bastian/parent non-null `user_id` (ops checklist). Soft≠Live ≠ invent Live Pass / Live CLI smoke Done.

## Acceptance Criteria
- [x] AC-BIND-01: Soft harness — append with tx address + memberships fixture → store receives `user_id` (+ `family_id` when Present)
- [x] AC-BIND-02: Bind uses **address of financial op**, not alias-only path
- [x] AC-BIND-03: FailClosed on `gfl_reality` without membership/`user_id`
- [x] AC-BIND-04: MCP and CLI Actions share the same bind wire Soft≠Live
- [x] Soft≠Live · ≠ invent Live Pass / REQ-16 Done

## Technical solution

1. **Address→membership helper:** Expose lookup by address (reuse `indexMembershipsByAddress` / remigrate subject bind); input = tx address, output = `{ user_id, family_id }` or null.
2. **Wire:** At append sites, pass the resolved child **address** (same as chain) + memberships or `membershipLookup(address)` into writers / `resolveJournalBindOrNull` (extend API if needed — address-first preferred over name-first).
3. **Actions 2/4/6/7 + MCP `actionInvoker`:** load memberships read-only when durable journal Present; do not use session token owner as journal subject.
4. **Soft tests:** fixture memberships by address; assert columnar bind; assert FailClosed without bind on `gfl_reality`.

## Точки в коде
- [`membershipBindLookup.js`](../../../../../../packages/core/src/journals/membershipBindLookup.js) · [`remigrateNormalizedRunner.js`](../../../../../../packages/core/src/journals/remigrateNormalizedRunner.js) address index
- Writers: [`debtWriter.js`](../../../../../../packages/core/src/debt/debtWriter.js) · [`ndjsonLogWriter.js`](../../../../../../packages/core/src/daily-payments/ndjsonLogWriter.js) · `advanceWriter` (`packages/core/src/advance/advanceWriter.js`)
- Actions: Debt/Advance/Daily/Activity · [`host/mcp/actionInvoker.js`](../../../../../../host/mcp/actionInvoker.js)
- Store FailClosed: [`PostgresJournalStore.js`](../../../../../../packages/core/src/journals/PostgresJournalStore.js)

## Technical subtasks

| ID | Path | Status |
|----|------|--------|
| t01 | task-scr-capybara-t01-address-membership-helper | ✅ Done Soft≠Live |
| t02 | task-scr-capybara-t02-wire-actions-writers-tx-address | ✅ Done Soft≠Live |
| t03 | task-scr-capybara-t03-soft-unit-append-bind-from-address | ✅ Done Soft≠Live |
| t04 | task-scr-capybara-t04-failclosed-missing-bind-gfl | ✅ Done Soft≠Live |
| t05 | task-scr-capybara-t05-story-acceptance-verification | ✅ Done Soft≠Live |
| t06 | task-scr-capybara-t06-audit-f-doc-01-pipeline-verified-post-jnorm07 | ✅ Done Soft≠Live · F-DOC-01 CLOSED |

## Acceptance Gate
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-JNORM-07-journal-bind-from-tx-address.md`](./story-acceptance-gate-STORY-SCR-CAPY-JNORM-07-journal-bind-from-tx-address.md) — **PASS Soft≠Live** · ≠ invent Live Pass / REQ-16 Done

## Validation Gate
- Soft units t03–t04 Present Soft after implement wave
- Soft≠Live · tip no flip · ≠ invent Live Pass / REQ-16 Done
- Remigrate apply / Live CLI smoke only after OP go Soft≠Live