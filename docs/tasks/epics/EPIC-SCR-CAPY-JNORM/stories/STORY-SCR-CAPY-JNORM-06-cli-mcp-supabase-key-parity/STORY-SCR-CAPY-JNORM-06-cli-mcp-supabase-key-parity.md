# STORY-SCR-CAPY-JNORM-06 — CLI/MCP Supabase key parity

## Meta
- **Key:** `STORY-SCR-CAPY-JNORM-06-cli-mcp-supabase-key-parity`
- **source:** `backlog-stories/capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-06-cli-mcp-supabase-key-parity.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-06-cli-mcp-supabase-key-parity.md`
- **Status:** ✅ Done Soft≠Live
- **pkg:** `pkg-000128-20261206-capy-jnorm-06-cli-mcp-supabase-key-parity`
- **Scaffolded:** `2026-12-06T12:47:28Z`
- **Done Soft≠Live:** `2026-12-07T11:01:45Z`
- **Prose cleanup:** `2026-12-07T09:44:52Z` (strip scaffold Soft-token spam Soft≠Live)
- **Skill:** javascript-pro
- **Lock Soft≠Live:** ≠ invent Live Pass / REQ-16 Done / tip invent Live CLI Pass
- **Depends:** soft JCUT-02 compose / host Auth env
- **Blocks:** soft JNORM-07

## Scope
- Align CLI `resolveJournalStoreFromEnv` with host `withSupabaseKeyAlias`: effective key = `SUPABASE_SECRET_KEY` if set, else `SUPABASE_SERVICE_ROLE_KEY`.
- MCP/host already alias via Auth runtime — keep that contract; do not require Railway to add a second secret name as the “fix”.
- Soft unit: URL + only `SERVICE_ROLE` → postgres journal kind when `createClient` resolvable (not FailClosed for key **name** mismatch).

## Out of scope
- Journal bind / memberships wire (→ JNORM-07)
- Remigrate apply · invent Live Pass · tip/pkg flip · second REQ
- Breaking “only SECRET present” envs
- UX (ui_scope: none)

## Verified current state
- Shared helper Present Soft≠Live: `packages/core/src/supabase/withSupabaseKeyAlias.js` (host + CLI compose).
- Soft unit Present Soft≠Live: `tests/unit/jnorm06-cli-mcp-supabase-key-parity.test.js`.
- Soft≠Live: Soft AC Present Soft · Live Pass Absent Soft≠Live · ≠ invent Live CLI Pass / REQ-16 Done.

## Acceptance Criteria
- [x] AC-ENV-01: With only `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY` (and resolvable `createClient`), `resolveJournalStoreFromEnv(..., { mode: 'gfl_reality' })` is not FailClosed for missing key name
- [x] AC-ENV-02: Soft unit covers alias Soft≠Live
- [x] AC-COMPOSE-01: Same key contract documented for CLI and host/MCP (arch-04)
- [x] Soft≠Live explicit · ≠ invent Live Pass / tip flip

## Technical subtasks

| ID | Path | Status |
|----|------|--------|
| t01 | task-scr-capybara-t01-compose-env-key-alias | ✅ Done Soft≠Live |
| t02 | task-scr-capybara-t02-soft-unit-service-role-only | ✅ Done Soft≠Live |
| t03 | task-scr-capybara-t03-docs-ops-key-parity-oneliner | ✅ Done Soft≠Live |

## Acceptance Gate
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-JNORM-06-cli-mcp-supabase-key-parity.md`](./story-acceptance-gate-STORY-SCR-CAPY-JNORM-06-cli-mcp-supabase-key-parity.md) — **PASS Soft≠Live** · Soft AC Present Soft · Live Pass Absent Soft≠Live · ≠ invent Live Pass / REQ-16 Done
