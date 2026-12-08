## Task workspace — `task-scr-capybara-t02-wire-actions-writers-tx-address`

- Story: [`../STORY-SCR-CAPY-JNORM-07-journal-bind-from-tx-address.md`](../STORY-SCR-CAPY-JNORM-07-journal-bind-from-tx-address.md)
- Prerequisite: t01 address helper

---
**Приоритет:** P0  
**Сложность:** L  
**Статус:** ✅ Done Soft≠Live  
**Done Soft≠Live:** `2026-12-07T16:39:25Z`  
**Wave:** `pkg-000129-20261207-capy-jnorm-07-journal-bind-from-tx-address`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog JNORM-07 t02  
**Scaffolded:** `2026-12-07T16:36:19Z`  
---

## Task: implement — wire Actions/writers tx address + memberships

### Purpose
At durable journal append (Actions 2/4/6/7 / writers): pass resolved child **tx address** + memberships or `membershipLookup(address)` into writers / `resolveJournalBindOrNull`. Load memberships read-only when Postgres journal Present. MCP and CLI share the same bind wire Soft≠Live.

### Code Facts
- Present: `packages/core/src/debt/debtWriter.js` · `packages/core/src/daily-payments/ndjsonLogWriter.js` · `packages/core/src/advance/advanceWriter.js`
- Present: `packages/core/src/actions/DebtLedgerAction.js` (`appendDebt`) — passes `journalStore` without memberships
- Present: `host/mcp/actionInvoker.js` — passes `journalStore` without memberships

### AC/DoD
- [x] AC-BIND-02: Wire uses tx address + lookup, not alias-only path
- [x] AC-BIND-04: MCP and CLI Actions share the same bind wire Soft≠Live
- [x] Do not use session token owner as journal subject
- [x] Soft≠Live · ≠ invent Live Pass / REQ-16 Done

### Where to change
- Writers: `debtWriter.js` · `ndjsonLogWriter.js` · `advanceWriter.js`
- Actions: Debt / Advance / Daily / Activity action modules as needed for append sites
- `host/mcp/actionInvoker.js`
- Activity/daily action files under `packages/core/src/actions/` when they append journal rows

### Out of scope
- invent/upsert families or memberships · remigrate apply · Live Pass

### Verification
```bash
cd capybara && npm test
```