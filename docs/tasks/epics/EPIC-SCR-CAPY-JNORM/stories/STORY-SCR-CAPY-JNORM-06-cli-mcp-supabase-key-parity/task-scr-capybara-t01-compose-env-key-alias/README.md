## Task workspace — `task-scr-capybara-t01-compose-env-key-alias`

- Story: [`../STORY-SCR-CAPY-JNORM-06-cli-mcp-supabase-key-parity.md`](../STORY-SCR-CAPY-JNORM-06-cli-mcp-supabase-key-parity.md)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** ✅ Done Soft≠Live  

**Wave:** `pkg-000128-20261206-capy-jnorm-06-cli-mcp-supabase-key-parity`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog JNORM-06 · `task-scr-capybara-t01-compose-env-key-alias`  
**Scaffolded:** `2026-12-06T12:47:28Z`  
**Prose cleanup:** `2026-12-07T09:44:52Z`  
---

## Task: compose-env-key-alias Soft≠Live

### Purpose
Alias in `resolveJournalStoreFromEnv` (= host `withSupabaseKeyAlias` policy): effective key = `SUPABASE_SECRET_KEY` if set, else `SUPABASE_SERVICE_ROLE_KEY`.  
**Arch:** [`04-runtime-packaging-verify-coexistence.md`](../../../../../architecture/16-journal-normalized-columns-user-bind-remigration/04-runtime-packaging-verify-coexistence.md)

### Code Facts
- Shared Soft≠Live: `packages/core/src/supabase/withSupabaseKeyAlias.js` (secret first; if empty → service-role)
- Host Soft≠Live: `host/authHttp.js` re-exports / uses shared helper
- CLI Soft≠Live: `packages/core/src/journals/composeJournalStore.js` `resolveJournalStoreFromEnv` uses shared alias
- Router Soft≠Live: `packages/core/src/CapybaraRouter.js` already calls `resolveJournalStoreFromEnv`


### AC/DoD
- [x] AC-ENV-01 Soft≠Live · With only `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY` (and resolvable `createClient`), `resolveJournalStoreFromEnv(..., { mode: 'gfl_reality' })` is not FailClosed for missing key name
- [x] Soft≠Live · ≠ invent Live Pass / REQ-16 Done

### Where to change
- `packages/core/src/journals/composeJournalStore.js` — `resolveJournalStoreFromEnv`
- `host/authHttp.js` — `withSupabaseKeyAlias` (reuse semantics Soft≠Live)

### Out of scope
- Journal bind / memberships (→ JNORM-07)
- Remigrate apply · invent Live Pass · tip invent Live CLI Pass

### Verification
Soft unit → t02 Soft≠Live · ≠ invent Live Pass
