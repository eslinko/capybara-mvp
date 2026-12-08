## Task workspace — `task-scr-capybara-t02-soft-unit-service-role-only`

- Story: [`../STORY-SCR-CAPY-JNORM-06-cli-mcp-supabase-key-parity.md`](../STORY-SCR-CAPY-JNORM-06-cli-mcp-supabase-key-parity.md)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** ✅ Done Soft≠Live  

**Wave:** `pkg-000128-20261206-capy-jnorm-06-cli-mcp-supabase-key-parity`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog JNORM-06 · `task-scr-capybara-t02-soft-unit-service-role-only`  
**Scaffolded:** `2026-12-06T12:49:16Z`  
**Prose cleanup:** `2026-12-07T09:44:52Z`  
---

## Task: soft-unit-service-role-only Soft≠Live

### Purpose
Soft unit AC-ENV-02 Soft≠Live: env with only `SUPABASE_SERVICE_ROLE_KEY` + `SUPABASE_URL` → not FailClosed for key **name** mismatch Soft≠Live.  
**Depends:** t01 Soft≠Live

### Code Facts
- Compose / JCUT-02 style tests under `capybara/tests/unit/` Soft≠Live
- Depends t01 Soft≠Live: alias must exist in `resolveJournalStoreFromEnv`
- Soft≠Live · ≠ invent Live Pass / REQ-16 Done

### AC/DoD
- [x] AC-ENV-02 Soft≠Live · Soft unit covers alias Soft≠Live · env only `SERVICE_ROLE` + URL → not FailClosed for key name Soft≠Live
- [x] Soft≠Live · ≠ invent Live Pass / REQ-16 Done

### Where to change
- `capybara/tests/unit/` (compose / JCUT-02 style Soft≠Live)
- Depends Soft≠Live: `packages/core/src/journals/composeJournalStore.js` (t01)

### Out of scope
- Live CLI Pass · invent REQ-16 Done · remigrate apply

### Verification
`npm test` Soft (grep jnorm06 / service-role alias) Soft≠Live · ≠ invent Live Pass
