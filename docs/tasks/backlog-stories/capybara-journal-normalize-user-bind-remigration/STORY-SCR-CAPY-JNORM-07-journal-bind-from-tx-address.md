# STORY-SCR-CAPY-JNORM-07 — Journal bind from tx address

## Meta
- **Key:** `STORY-SCR-CAPY-JNORM-07-journal-bind-from-tx-address`
- **Epic:** `EPIC-SCR-CAPY-JNORM` (backlog only this wave — **name≠create** epic tree)
- **Status:** 🟢 Done Soft≠Live Soft
- **Done Soft≠Live Soft:** `2026-12-07T16:39:25Z` Soft (epic Soft gate Soft PASS Soft · Soft Soft run-summary Soft Soft Present Soft Soft · Soft Soft P6 Soft Soft F-DOC-01 Soft Soft CLOSED Soft Soft `2026-12-07T16:42:41Z` Soft Soft)
- **Parent REQ:** [`../../requirements/16-journal-normalized-columns-user-bind-remigration.md`](../../requirements/16-journal-normalized-columns-user-bind-remigration.md) FR-N04 · AC-N07 — **no second REQ**
- **Architecture (Nested tech):** [`../../architecture/16-journal-normalized-columns-user-bind-remigration/01-components-actions-mcp-store.md`](../../architecture/16-journal-normalized-columns-user-bind-remigration/01-components-actions-mcp-store.md)
- **Gap:** [`../../analysis/jnorm-cli-gfl-reality-seam-code-gaps-2026-12-05.md`](../../analysis/jnorm-cli-gfl-reality-seam-code-gaps-2026-12-05.md) **G-BIND-01 Soft Done Soft≠Live Soft**
- **Depends:** soft JNORM-06 · soft JNORM-03 writers/store
- **Blocks:** remigrate apply / Live CLI smoke (after code Soft)
- **Execution skill:** `javascript-pro` (`.cursor/skills/sources/jeffallan-claude-skills/skills/javascript-pro/SKILL.md`)
- **Materialized:** `2026-12-06T12:40:50Z`
- **Pipeline:** name≠create epic tree · tip no flip · Soft≠Live

## Scope
- On durable journal append (Actions 2/4/6/7 / writers): resolve **`user_id` + `family_id`** from `memberships` by the **same address** used for the financial operation (`WalletRegistry.resolve` → tx address), not by alias alone and not `membershipId` (journal has no FK to memberships).
- External selector stays name `tristan`|`bastian` (Q6); bind key = address.
- Load memberships read-only via existing Postgres membership surface + same service client Soft when store Present.
- FailClosed on `gfl_reality` if membership/`user_id` Absent (AC-N07).

## Out of scope
- Invent/upsert `families`/`memberships` · FK journal→memberships · session.userId as journal subject
- Remigrate apply · invent Live Pass · tip/pkg flip · second REQ · Railway SECRET-only “fix”

## Verified current state
- Schema: journal `user_id` text (no FK); `family_id` FK → `families`; comment = memberships.user_id ([REQ-16 migration](../../../../supabase/migrations/20261204154057_req16_journal_normalized_columns.sql)).
- **Address-first bind (Soft P3 Done Soft≠Live):** [`membershipBindLookup.js`](../../../../packages/core/src/journals/membershipBindLookup.js) `resolveMembershipBindByAddress`; `resolveJournalBindOrNull` uses `txAddress` + memberships rows before wallet-name fallback.
- **Append wire (Actions 2/4/6/7):** [`journalAppendBindContext.js`](../../../../packages/core/src/journals/journalAppendBindContext.js) `enrichJournalAppendParams` → tx address from `walletRegistry.resolve` + read-only memberships via `loadMembershipsForJournalAppend` when postgres `journalStore` Present (Debt/Advance/Daily/Activity actions).
- **MCP:** [`actionInvoker.js`](../../../../host/mcp/actionInvoker.js) passes `journalStore` into actions; bind enrichment runs in shared action append paths (CLI parity Soft≠Live).
- Live memberships Soft: Tristan/Bastian/parent non-null `user_id` (ops checklist). Soft≠Live ≠ invent Live Pass / Live CLI smoke Done.
- Pipeline mirror: [`STORY-SCR-CAPY-JNORM-07-journal-bind-from-tx-address.md`](../../epics/EPIC-SCR-CAPY-JNORM/stories/STORY-SCR-CAPY-JNORM-07-journal-bind-from-tx-address/STORY-SCR-CAPY-JNORM-07-journal-bind-from-tx-address.md) · §Verified synced P6 `run_mode=capyjnorm07_audit_followup` Soft≠Live.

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
- [`membershipBindLookup.js`](../../../../packages/core/src/journals/membershipBindLookup.js) · [`remigrateNormalizedRunner.js`](../../../../packages/core/src/journals/remigrateNormalizedRunner.js) address index
- Writers: [`debtWriter.js`](../../../../packages/core/src/debt/debtWriter.js) · [`ndjsonLogWriter.js`](../../../../packages/core/src/daily-payments/ndjsonLogWriter.js) · `advanceWriter`
- Actions: Debt/Advance/Daily/Activity · [`host/mcp/actionInvoker.js`](../../../../host/mcp/actionInvoker.js)
- Store FailClosed: [`PostgresJournalStore.js`](../../../../packages/core/src/journals/PostgresJournalStore.js)

## Dependencies
soft JNORM-06 · soft JNORM-03

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | address-membership-helper | Address→membership helper (reuse index-by-address; input=address). **Arch:** [`01-…`](../../../architecture/16-journal-normalized-columns-user-bind-remigration/01-components-actions-mcp-store.md) |
| t02 | wire-actions-writers-tx-address | Wire Actions/writers: pass tx address + memberships/lookup on append |
| t03 | soft-unit-append-bind-from-address | Soft unit: address+fixture → store gets `user_id` (+ `family_id`) Soft≠Live |
| t04 | failclosed-missing-bind-gfl | FailClosed without membership/`user_id` on `gfl_reality` Soft≠Live |

## Validation Gate
- Soft units t03–t04 Present Soft after implement wave
- Soft≠Live · tip no flip · ≠ invent Live Pass / REQ-16 Done
- Remigrate apply / Live CLI smoke only after OP go Soft≠Live
