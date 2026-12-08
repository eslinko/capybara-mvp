## Task workspace — `task-scr-capybara-t01-address-membership-helper`

- Story: [`../STORY-SCR-CAPY-JNORM-07-journal-bind-from-tx-address.md`](../STORY-SCR-CAPY-JNORM-07-journal-bind-from-tx-address.md)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** ✅ Done Soft≠Live  
**Done Soft≠Live:** `2026-12-07T16:39:25Z`  
**Wave:** `pkg-000129-20261207-capy-jnorm-07-journal-bind-from-tx-address`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog JNORM-07 t01 · G-BIND-01  
**Scaffolded:** `2026-12-07T16:36:19Z`  
---

## Task: implement — address-membership-helper

### Purpose
Expose address→membership lookup: input = tx address (same as financial op), output = `{ user_id, family_id }` or null. Reuse `indexMembershipsByAddress` / remigrate subject bind; **address-first** over name-first.  
**Arch:** [`01-components-actions-mcp-store.md`](../../../../../../../architecture/16-journal-normalized-columns-user-bind-remigration/01-components-actions-mcp-store.md)

### Code Facts
- Present: `packages/core/src/journals/membershipBindLookup.js` — name-first `resolveJournalBindOrNull` today
- Present: `packages/core/src/journals/remigrateNormalizedRunner.js` — `indexMembershipsByAddress`

### AC/DoD
- [x] AC-BIND-02: Bind path can resolve from **address of financial op**, not alias-only
- [x] Soft≠Live · ≠ invent Live Pass / REQ-16 Done

### Where to change
- `packages/core/src/journals/membershipBindLookup.js`
- Reuse exports from `remigrateNormalizedRunner.js` as needed (no duplicate index logic)

### Out of scope
- Actions/MCP wire (→ t02) · invent memberships · remigrate apply

### Verification
```bash
cd capybara && npm test
```
Soft unit coverage completes in t03 Soft≠Live.