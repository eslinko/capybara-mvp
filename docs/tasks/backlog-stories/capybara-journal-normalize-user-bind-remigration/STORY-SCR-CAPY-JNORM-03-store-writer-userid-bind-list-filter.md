# STORY-SCR-CAPY-JNORM-03 — Store/writer user_id bind + list filter

## Meta
- **Key:** `STORY-SCR-CAPY-JNORM-03-store-writer-userid-bind-list-filter`
- **Epic:** `EPIC-SCR-CAPY-JNORM`
- **Status:** 🟢 Done Soft Soft≠Live Soft
- **Closed Soft:** `2026-12-05T09:36:16Z` Soft Soft≠Live Soft · Soft Soft Live Soft Soft MCP Soft Soft Pass Soft Soft Absent Soft Soft residual Soft Soft Soft≠Live Soft Soft Soft · Soft Soft Soft≠Live Soft Soft · Soft Soft ≠ invent Live Pass Soft Soft / Soft Soft REQ-16 Soft Soft Done Soft Soft · Soft Soft Live Soft Soft MCP Soft Soft Pass Soft Soft Absent Soft Soft residual Soft Soft Soft≠Live Soft Soft → Soft Soft JNORM-05 Soft Soft
- **Parent REQ:** [`../../requirements/16-journal-normalized-columns-user-bind-remigration.md`](../../requirements/16-journal-normalized-columns-user-bind-remigration.md) FR-N04 · AC-N07
- **Architecture:** [`../../architecture/16-journal-normalized-columns-user-bind-remigration/01-components-actions-mcp-store.md`](../../architecture/16-journal-normalized-columns-user-bind-remigration/01-components-actions-mcp-store.md) (Q6 name external)
- **Depends:** JNORM-01 · soft JCUT-02 journalStore inject
- **Blocks:** JNORM-04
- **Execution skill:** `javascript-pro` (`.cursor/skills/sources/jeffallan-claude-skills/skills/javascript-pro/SKILL.md`)
- **Materialized:** `2026-12-04T15:27:16Z`
- **Deepened:** `2026-12-04T15:32:04Z` — Technical solution + subtasks Present Soft≠Live · name≠create implement
- **P3 Soft Done Soft:** `2026-12-05T09:36:16Z` Soft Soft≠Live Soft Soft

## Scope
- `PostgresJournalStore` append/list use normalized columns; filter by `user_id` (+ `mode`).
- Actions 2/4/6/7 writers: external `CAPYBARA_WALLET` / `wallet` **name** unchanged; internal name→address→membership→`user_id`/`family_id`.
- FailClosed if bind context / `user_id` missing on write (`gfl_reality` durable path).

## Out of scope
- Change MCP arg to address-only · remigrate CLI · MCP confirm (REQ-15) · invent DualAuth · Live Pass

## Verified current state
- Append blob only: `packages/core/src/journals/PostgresJournalStore.js` L150–154 (`id`/`mode`/`payload`).
- Filter JS: `packages/core/src/journals/journalListFilter.js` L19–28 (`payload.child ?? payload.wallet`).
- Debt name-only: `packages/core/src/actions/DebtLedgerAction.js` L143–146 (`CAPYBARA_WALLET` → tristan|bastian).
- MCP wallet→env: `host/mcp/toolRegistry.js` `mapArgsToCapybaraEnv` / `CAPYBARA_WALLET` (e.g. L323 · L373+).
- Compose FailClosed without durable store: `packages/core/src/journals/composeJournalStore.js` (arch-16 coexistence).

## Acceptance Criteria
- [x] AC-N07: bind + list by `user_id`; FailClosed without bind Soft Soft≠Live Soft Soft
- [x] Soft≠Live ≠ invent Live MCP Pass / REQ-16 Done Soft Soft≠Live Soft Soft · Soft Soft Live Soft Soft MCP Soft Soft residual Soft Soft → Soft Soft JNORM-05 Soft Soft

## Technical solution

1. **External selector (Q6):** keep USER-MANUAL/MCP **name** `tristan`|`bastian` — do not change MCP arg to address. **Arch:** [`01-…`](../../../architecture/16-journal-normalized-columns-user-bind-remigration/01-components-actions-mcp-store.md).
2. **Write path:** MCP/CLI → Actions → resolve name→address (registry/env) → membership by lower(address) → set `user_id`+`family_id` on store append; FailClosed if membership/`user_id` Absent (AC-N07).
3. **Store:** `PostgresJournalStore` append columnar fields (post JNORM-01); retire blob-only insert after cutover (dual-write forever forbidden → JNORM-04).
4. **Read path:** list/filter by `user_id` (+ `mode`, optionally `family_id`) in store/SQL — not solely JS `payload.child`; transition dual-read OK until JNORM-04 gate.
5. **Writers:** debt (`debtWriter` / `DebtLedgerAction.childName`), advance (parallel), activity (`ndjsonLogWriter`) pass bind into store.
6. **Soft unit:** missing bind FailClosed Soft≠Live ≠ invent Live MCP Pass.

## Точки в коде
- `packages/core/src/journals/PostgresJournalStore.js` (append L150–154 blob as-is)
- `packages/core/src/journals/journalListFilter.js` (L19–28 payload filter as-is)
- `packages/core/src/journals/composeJournalStore.js`
- `packages/core/src/daily-payments/ndjsonLogWriter.js`
- `packages/core/src/debt/debtWriter.js` · advance writer (if Present)
- `packages/core/src/actions/DebtLedgerAction.js` (`childName` L143–146)
- `host/mcp/actionInvoker.js` · `host/mcp/toolRegistry.js` (`mapArgsToCapybaraEnv`)
- Arch: [`../../../architecture/16-journal-normalized-columns-user-bind-remigration/01-components-actions-mcp-store.md`](../../../architecture/16-journal-normalized-columns-user-bind-remigration/01-components-actions-mcp-store.md)

## Dependencies
JNORM-01 · soft JCUT-02

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | membership-lookup-by-wallet-name | Helper: name→address→membership → `user_id`+`family_id`. **Arch:** [`01-…`](../../../architecture/16-journal-normalized-columns-user-bind-remigration/01-components-actions-mcp-store.md) Q6 |
| t02 | store-append-columnar-bind-failclosed | `PostgresJournalStore` append columns; FailClosed without bind. **Arch:** 01 · AC-N07 |
| t03 | list-filter-userid-mode | List/filter by `user_id`+`mode` (not solely payload child). **Arch:** 01 read path · AC-N07 |
| t04 | debt-writer-column-bind | `debtWriter` / DebtLedgerAction bind on append. **Arch:** 01 |
| t05 | advance-writer-column-bind | Advance writer parallel bind. **Arch:** 01 |
| t06 | activity-writer-column-bind | `ndjsonLogWriter` / activity append bind. **Arch:** 01 |
| t07 | soft-unit-missing-bind-failclosed | Soft unit FailClosed missing bind Soft≠Live. **Arch:** AC-N07 · [`04-…`](../../../architecture/16-journal-normalized-columns-user-bind-remigration/04-runtime-packaging-verify-coexistence.md) |

## Validation Gate
- Soft unit: append/list with bind · FailClosed without bind
- Soft≠Live ≠ invent Live MCP Pass / REQ-16 Done
- Live MCP / cutover Pass → REQ-14/15 · JNORM-05
